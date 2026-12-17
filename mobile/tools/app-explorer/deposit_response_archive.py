"""Optional private, content-addressed evidence for a single catalogue run."""
import hashlib
from pathlib import Path
from threading import Lock


class ResponseArchive:
    """Keep the exact decoded HTTP bodies that the checker received, including bad JSON."""

    MAX_BYTES = 256 * 1024 * 1024

    def __init__(self, directory: Path):
        directory.mkdir(mode=0o700, exist_ok=False)
        self.directory = directory
        self._lock = Lock()
        self._lengths = {}
        self._size = 0
        self._error = None

    def retain(self, body: bytes) -> str:
        # Only digests become filenames. Never archive request headers, tokens
        # or cookies. Preserve different versions served from a single URL.
        digest = hashlib.sha256(body).hexdigest()
        with self._lock:
            if digest in self._lengths or self._error:
                return digest
            if self._size + len(body) > self.MAX_BYTES:
                self._error = "response archive size limit exceeded"
                return digest
            try:
                path = self.directory / digest
                with path.open("xb") as stream:
                    stream.write(body)
                if path.read_bytes() != body:
                    self._error = "response archive readback failed"
                    return digest
            except OSError:
                self._error = "response archive write failed"
                return digest
            self._lengths[digest] = len(body)
            self._size += len(body)
        return digest

    def bind(self, report: dict, manifest_sha: str, register_sha: str):
        # Each row names its own response. A missing fetch has no digest and
        # remains unverified regardless of the byte preservation result.
        required = {manifest_sha, register_sha}
        required.update(row["responseSha256"] for row in report["observations"] if row.get("responseSha256"))
        error = self._error
        if not required.issubset(self._lengths):
            error = error or "response archive lacks referenced bytes"
        report["retainedResponses"] = {
            "schema": 1, "manifestSha256": manifest_sha, "registerSha256": register_sha,
            "bytes": self._size, "lengths": dict(sorted(self._lengths.items())), "error": error,
        }
        if error and report["status"] == "CHECKED":
            report["status"] = "INCOMPLETE"
