import com.eyex.australianrates.historycodec.DetailsCachePages;
import java.io.File;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.security.MessageDigest;
import java.util.List;

public final class DetailsCachePagesTest {
  public static void verify(File file) throws Exception {
    verifyLayout(file, "");
    verifyLayout(file, "\"detail_schema_version\":2,");
    System.out.println("authenticated product-page assertions passed");
  }

  private static void verifyLayout(File file, String marker) throws Exception {
    StringBuilder text = new StringBuilder("{\"schema_version\":1," + marker + "\"run_date\":\"2026-12-04\",\"products\":{");
    for (int n = 0; n < 12000; n++) {
      if (n > 0) text.append(',');
      text.append('"').append(n).append("\":{\"nested\":[\"comma, curly } quote \\\" slash \\\\ Unicode 日本語\"]}");
    }
    text.append("}}");
    byte[] original = text.toString().getBytes(StandardCharsets.UTF_8);
    Files.write(file.toPath(), original);
    String sha = String.format("%064x", new java.math.BigInteger(1, MessageDigest.getInstance("SHA-256").digest(original)));
    List<DetailsCachePages.Page> pages = DetailsCachePages.plan(file, sha);
    if (pages == null || pages.size() < 3) throw new AssertionError("Expected several product pages");
    StringBuilder collected = new StringBuilder();
    for (DetailsCachePages.Page page : pages) {
      String slice = DetailsCachePages.read(file, page.start, page.length, page.sha256);
      if (page != pages.get(pages.size() - 1) && !slice.endsWith("},")) throw new AssertionError("Split a nested product");
      collected.append(slice);
    }
    if (!text.toString().contentEquals(collected)) throw new AssertionError("Changed raw details");
    DetailsCachePages.Page second = pages.get(1);
    original[second.start + 10] ^= 1;
    Files.write(file.toPath(), original);
    DetailsCacheReaderTest.rejects(() -> DetailsCachePages.read(file, second.start, second.length, second.sha256));
    DetailsCacheReaderTest.rejects(() -> DetailsCachePages.plan(file, sha));
    StringBuilder legacy = new StringBuilder("{\"products\":{");
    for (int n = 0; n < 12000; n++) {
      if (n > 0) legacy.append(',');
      legacy.append('"').append(n).append("\":{\"nested\":[\"comma, curly } quote \\\" slash \\\\ Unicode 日本語\"]}");
    }
    legacy.append("}}");
    byte[] legacyBytes = legacy.toString().getBytes(StandardCharsets.UTF_8);
    if (legacyBytes.length < 128 * 1024) throw new AssertionError("Legacy fixture must clear the paging size threshold");
    Files.write(file.toPath(), legacyBytes);
    if (DetailsCachePages.plan(file, sha) != null) throw new AssertionError("Legacy layout needs ordinary verification");
    if (!marker.isEmpty()) {
      String future = text.toString().replace(marker, "\"detail_schema_version\":3,");
      Files.write(file.toPath(), future.getBytes(StandardCharsets.UTF_8));
      if (DetailsCachePages.plan(file, sha) != null) throw new AssertionError("Unknown schema used v2 paging");
    }
  }
}
