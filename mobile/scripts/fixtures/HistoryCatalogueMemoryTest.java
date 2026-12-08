import com.eyex.australianrates.historycodec.HistoryCodec;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.nio.file.Files;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Base64;
import java.util.List;
import java.util.zip.GZIPOutputStream;

/** Run with a 192MiB heap and UTF-16 strings, without a full decoded test copy. */
public final class HistoryCatalogueMemoryTest {
  static String hex(byte[] bytes) {
    StringBuilder result = new StringBuilder();
    for (byte value : bytes) result.append(String.format("%02x", value & 255));
    return result.toString();
  }
  interface Checked { void run() throws Exception; }
  static void rejects(Checked task) throws Exception {
    try { task.run(); } catch (Exception expected) { return; }
    throw new AssertionError("Expected rejection before exposing chunks");
  }
  public static void main(String[] args) throws Exception {
    int length = 50_000_000;
    byte[] block = new byte[8192]; Arrays.fill(block, (byte) 'x');
    MessageDigest expected = MessageDigest.getInstance("SHA-256");
    ByteArrayOutputStream compressed = new ByteArrayOutputStream();
    try (GZIPOutputStream gzip = new GZIPOutputStream(compressed)) {
      for (int written = 0; written < length;) {
        int amount = Math.min(block.length, length - written);
        gzip.write(block, 0, amount); expected.update(block, 0, amount); written += amount;
      }
    }
    String digest = hex(expected.digest());
    List<String> chunks = HistoryCodec.decompressChunks(Base64.getEncoder().encodeToString(compressed.toByteArray()), length, digest);
    MessageDigest actual = MessageDigest.getInstance("SHA-256");
    int count = 0;
    for (String chunk : chunks) {
      if (chunk.isEmpty() || chunk.length() > 65537 || Character.isHighSurrogate(chunk.charAt(chunk.length() - 1)))
        throw new AssertionError("Invalid bridge chunk");
      actual.update(chunk.getBytes(StandardCharsets.UTF_8)); count += chunk.length();
    }
    if (count != length || !hex(actual.digest()).equals(digest)) throw new AssertionError("Archive receipt mismatch");
    chunks = null;

    String boundary = String.join("", java.util.Collections.nCopies(65535, "x")) + "\ud83e\uddea" + "tail";
    HistoryCodec.Encoded encoded = HistoryCodec.compress(boundary);
    List<String> unicode = HistoryCodec.decompressChunks(encoded.gzipBase64, encoded.bytes, encoded.sha256);
    if (!boundary.equals(String.join("", unicode)) || Character.isHighSurrogate(unicode.get(0).charAt(unicode.get(0).length() - 1)))
      throw new AssertionError("Unicode bridge boundary changed");
    rejects(() -> HistoryCodec.decompressChunks(encoded.gzipBase64, encoded.bytes, new String(new char[64]).replace('\0', '0')));
    rejects(() -> HistoryCodec.decompressChunks(encoded.gzipBase64, encoded.bytes - 1, encoded.sha256));
    rejects(() -> HistoryCodec.decompressChunks(encoded.gzipBase64, HistoryCodec.MAX_DECODED + 1.0, encoded.sha256));
    rejects(() -> HistoryCodec.decompressChunks("AB==", encoded.bytes, encoded.sha256));
    byte[] wire = Base64.getDecoder().decode(encoded.gzipBase64);
    wire[wire.length - 8] ^= 1;
    rejects(() -> HistoryCodec.decompressChunks(Base64.getEncoder().encodeToString(wire), encoded.bytes, encoded.sha256));
    rejects(() -> HistoryCodec.decompressChunks(encoded.gzipBase64.substring(4), encoded.bytes, encoded.sha256));
    byte[] invalid = { (byte) 0xc0, (byte) 0xaf };
    ByteArrayOutputStream badUtf8 = new ByteArrayOutputStream();
    try (GZIPOutputStream gzip = new GZIPOutputStream(badUtf8)) { gzip.write(invalid); }
    rejects(() -> HistoryCodec.decompressChunks(Base64.getEncoder().encodeToString(badUtf8.toByteArray()), invalid.length,
      hex(MessageDigest.getInstance("SHA-256").digest(invalid))));
    // A valid near-limit ASCII archive cannot be retained as UTF-16 on this
    // heap. Admission must fail with a controlled budget error, never an OOM.
    int oversizedLength = 100_000_000;
    MessageDigest largeHash = MessageDigest.getInstance("SHA-256");
    ByteArrayOutputStream oversized = new ByteArrayOutputStream();
    try (GZIPOutputStream gzip = new GZIPOutputStream(oversized)) {
      for (int written = 0; written < oversizedLength;) {
        int amount = Math.min(block.length, oversizedLength - written);
        gzip.write(block, 0, amount); largeHash.update(block, 0, amount); written += amount;
      }
    }
    byte[] largeBytes = oversized.toByteArray();
    String largeBase64 = Base64.getEncoder().encodeToString(largeBytes), largeDigest = hex(largeHash.digest());
    try {
      HistoryCodec.decompressChunks(largeBase64, oversizedLength, largeDigest);
      throw new AssertionError("Oversized catalogue should not be retained");
    } catch (IllegalArgumentException expectedBudget) {
      if (!expectedBudget.getMessage().contains("heap budget")) throw expectedBudget;
    }
    try {
      HistoryCodec.inflatePayload(largeBytes, oversizedLength, oversizedLength);
      throw new AssertionError("Oversized payload should not be retained");
    } catch (IllegalArgumentException expectedBudget) {
      if (!expectedBudget.getMessage().contains("heap budget")) throw expectedBudget;
    }
    // The identical payload must still be installable through the bounded file path.
    File directory = Files.createTempDirectory("ar-inflate-test").toFile();
    try {
      File interrupted = File.createTempFile("ar-inflate-", ".tmp", directory);
      File recent = File.createTempFile("ar-inflate-", ".tmp", directory);
      File unrelated = File.createTempFile("other-", ".tmp", directory);
      if (!interrupted.setLastModified(1) || !unrelated.setLastModified(1)) throw new AssertionError("test mtime");
      File file = HistoryCodec.inflatePayloadToFile(largeBytes, oversizedLength, -1, directory);
      if (interrupted.exists() || !recent.exists() || !unrelated.exists()) throw new AssertionError("wrong spool cleanup");
      Files.delete(recent.toPath());
      Files.delete(unrelated.toPath());
      try (FileInputStream input = new FileInputStream(file)) {
        MessageDigest fileHash = MessageDigest.getInstance("SHA-256");
        int n;
        while ((n = input.read(block)) != -1) fileHash.update(block, 0, n);
        if (file.length() != oversizedLength || !largeDigest.equals(hex(fileHash.digest())))
          throw new AssertionError("Spooled payload differs from the original bytes");
      } finally { Files.delete(file.toPath()); }
      File stored = new File(directory, "details.json.gz");
      Files.write(stored.toPath(), largeBytes);
      String assetSha = hex(MessageDigest.getInstance("SHA-256").digest(largeBytes));
      MessageDigest content = MessageDigest.getInstance("SHA-256");
      File cached = HistoryCodec.inflateDetailsFile(stored, assetSha, largeBytes.length, directory, content);
      if (cached.length() != oversizedLength || !largeDigest.equals(hex(content.digest())))
        throw new AssertionError("Cached gzip content digest mismatch");
      Files.delete(cached.toPath());
      rejects(() -> HistoryCodec.inflateDetailsFile(stored, largeDigest, largeBytes.length, directory, content));
      rejects(() -> HistoryCodec.inflateDetailsFile(stored, assetSha, largeBytes.length - 1, directory, content));
      Files.delete(stored.toPath());
      rejects(() -> HistoryCodec.inflatePayloadToFile(largeBytes, 100, -1, directory));
      rejects(() -> HistoryCodec.inflatePayloadToFile(largeBytes, oversizedLength + 1, oversizedLength + 1, directory));
      byte[] corrupt = largeBytes.clone();
      corrupt[corrupt.length - 8] ^= 1;
      rejects(() -> HistoryCodec.inflatePayloadToFile(corrupt, oversizedLength, -1, directory));
    } finally {
      // Also asserts that every failed decode removed its partial output file.
      Files.delete(directory.toPath());
    }
    System.out.println("history catalogue memory assertions passed: " + count + " characters; Unicode and 9 rejection cases");
  }
}
