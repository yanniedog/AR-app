package com.eyex.australianrates.historycodec

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File
import java.security.MessageDigest

class HistoryCodecModule : Module() {
  private fun verifiedSpool(write: (MessageDigest) -> File): Map<String, String> {
    val digest = MessageDigest.getInstance("SHA-256")
    val file = write(digest)
    return mapOf("uri" to android.net.Uri.fromFile(file).toString(), "contentSha" to digest.digest().joinToString("") { "%02x".format(it) })
  }

  override fun definition() = ModuleDefinition {
    Name("ArHistoryCodec")

    // Expo AsyncFunction's default modules queue is a background HandlerThread,
    // separate from both Hermes and Android's UI thread. No main-queue override.
    AsyncFunction("compressAsync") { json: String ->
      val value = HistoryCodec.compress(json)
      mapOf("sha256" to value.sha256, "bytes" to value.bytes, "gzip_base64" to value.gzipBase64)
    }
    AsyncFunction("decompressAsync") { gzipBase64: String, bytes: Double, sha256: String ->
      HistoryCodec.decompress(gzipBase64, bytes, sha256)
    }
    AsyncFunction("decompressChunksAsync") { gzipBase64: String, bytes: Double, sha256: String ->
      HistoryCodec.decompressChunks(gzipBase64, bytes, sha256)
    }
    AsyncFunction("inflatePayloadAsync") { compressed: ByteArray, maxBytes: Double, expectedBytes: Double ->
      HistoryCodec.inflatePayload(compressed, maxBytes, expectedBytes)
    }
    AsyncFunction("inflatePayloadToFileAsync") { compressed: ByteArray, maxBytes: Double, expectedBytes: Double ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      android.net.Uri.fromFile(HistoryCodec.inflatePayloadToFile(compressed, maxBytes, expectedBytes, context.cacheDir)).toString()
    }
    AsyncFunction("inflateDetailsAsync") { compressed: ByteArray, sha: String, maxBytes: Double, expectedBytes: Double ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      verifiedSpool { HistoryCodec.inflateDetails(compressed, maxBytes, expectedBytes, context.cacheDir, sha, it) }
    }
    AsyncFunction("inflateDetailsFileAsync") { uri: String, sha: String, size: Double ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      val source = DetailsCacheReader.privateFile(uri, context.filesDir, context.cacheDir)
      verifiedSpool { HistoryCodec.inflateDetailsFile(source, sha, size, context.cacheDir, it) }
    }
    AsyncFunction("inflateCachedPayloadAsync") { encoded: String, compressedBytes: Double, sha256: String, maxBytes: Double ->
      HistoryCodec.inflateCachedPayload(encoded, compressedBytes, sha256, maxBytes)
    }
    AsyncFunction("planDetailsPagesAsync") { uri: String, expected: String ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      val file = DetailsCacheReader.privateFile(uri, context.filesDir, context.cacheDir)
      DetailsCachePages.plan(file, expected)?.map {
        mapOf("start" to it.start, "length" to it.length, "sha256" to it.sha256)
      }
    }
    AsyncFunction("readDetailsPageAsync") { uri: String, start: Int, length: Int, expected: String ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      val file = DetailsCacheReader.privateFile(uri, context.filesDir, context.cacheDir)
      DetailsCachePages.read(file, start, length, expected)
    }
    AsyncFunction("readDetailsChunkAsync") { uri: String, position: Double, length: Double ->
      val context = appContext.reactContext ?: throw IllegalStateException("Missing application context")
      val chunk = DetailsCacheReader.read(uri, position, length, context.filesDir, context.cacheDir)
      mapOf("text" to chunk.text, "bytes" to chunk.bytes)
    }
  }
}
