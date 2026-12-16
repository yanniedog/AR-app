package com.eyex.australianrates.historycodec;

import java.io.File;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Independently verifiable pieces of the canonical published products object.
 * Other JSON layouts use the ordinary cache reader. No file handles survive a call. */
public final class DetailsCachePages {
  private static final int TARGET = 128 * 1024;
  private static final int LIMIT = 2 * 1024 * 1024;
  // Both published layouts end in the products object. Keep the optional
  // v2 marker in the first authenticated page and reject any unknown layout.
  private static final Pattern PREFIX = Pattern.compile("^\\{\"schema_version\":1,(?:\"detail_schema_version\":2,)?"
      + "\"run_date\":\"[0-9]{4}-[0-9]{2}-[0-9]{2}\",\"products\":\\{");

  public static final class Page {
    public final int start, length;
    public final String sha256;
    Page(int start, int length, byte[] hash) {
      this.start = start;
      this.length = length;
      this.sha256 = hex(hash);
    }
  }

  private static String hex(byte[] digest) {
    StringBuilder result = new StringBuilder(64);
    for (byte b : digest) {
      result.append(Character.forDigit((b & 255) >>> 4, 16));
      result.append(Character.forDigit(b & 15, 16));
    }
    return result.toString();
  }

  /** Every returned page hashes the original bytes, including each separating
   * comma. A same-size change between this scan and a later page read is rejected. */
  public static List<Page> plan(File file, String expected) throws Exception {
    if (expected == null || !expected.matches("[a-f0-9]{64}")) throw new IOException("Invalid details receipt");
    try (RandomAccessFile input = new RandomAccessFile(file, "r")) {
      long size = input.length();
      if (size > DetailsCacheReader.MAX_FILE) throw new IOException("Oversized details cache");
      if (size < TARGET) return null;
      byte[] buffer = new byte[65536];
      input.readFully(buffer, 0, 128);
      Matcher prefix = PREFIX.matcher(new String(buffer, 0, 128, StandardCharsets.US_ASCII));
      if (!prefix.find()) return null;
      input.seek(0);
      MessageDigest full = MessageDigest.getInstance("SHA-256");
      MessageDigest part = MessageDigest.getInstance("SHA-256");
      List<Page> pages = new ArrayList<>();
      int position = 0, start = 0, depth = 0;
      boolean string = false, escape = false, productsEnded = false, rootEnded = false;
      for (int count; (count = input.read(buffer)) > 0; position += count) {
        if ((long)position + count > size) throw new IOException("Details cache grew while reading");
        full.update(buffer, 0, count);
        int segment = 0;
        for (int i = Math.max(0, prefix.end() - position); i < count; i++) {
          byte b = buffer[i];
          if (position + i - start >= LIMIT) return null;
          if (productsEnded) {
            if (b == ' ' || b == '\t' || b == '\r' || b == '\n') continue;
            if (b == '}' && !rootEnded) rootEnded = true;
            else return null;
          } else if (string) {
            if (escape) escape = false;
            else if (b == '\\') escape = true;
            else if (b == '"') string = false;
          } else if (b == '"') string = true;
          else if (b == '{' || b == '[') depth++;
          else if (b == '}' && depth == 0) productsEnded = true;
          else if (b == '}' || b == ']') depth--;
          else if (b == ',' && depth == 0 && position + i + 1 - start >= TARGET) {
            part.update(buffer, segment, i + 1 - segment);
            int end = position + i + 1;
            pages.add(new Page(start, end - start, part.digest()));
            start = end;
            segment = i + 1;
          }
        }
        part.update(buffer, segment, count - segment);
      }
      if (position != size || !hex(full.digest()).equals(expected)) throw new IOException("Details digest mismatch");
      if (!rootEnded || pages.isEmpty()) return null;
      pages.add(new Page(start, position - start, part.digest()));
      return pages;
    }
  }

  public static String read(File file, int start, int length, String expected) throws Exception {
    if (start < 0 || length < 1 || length > LIMIT || (long)start + length > DetailsCacheReader.MAX_FILE)
      throw new IOException("Invalid details page bounds");
    try (RandomAccessFile input = new RandomAccessFile(file, "r")) {
      input.seek(start);
      byte[] bytes = new byte[length];
      input.readFully(bytes);
      if (!hex(MessageDigest.getInstance("SHA-256").digest(bytes)).equals(expected))
        throw new IOException("Details page changed while reading");
      return StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(bytes)).toString();
    }
  }
}
