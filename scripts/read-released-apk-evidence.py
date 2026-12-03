"""Read bounded JSON evidence from an Actions artifact without extracting files."""
import hashlib
import io
import json
import sys
import zipfile

MAX_ARCHIVE = 64 * 1024 * 1024
MAX_REPORT = 32 * 1024 * 1024


def main():
    raw = sys.stdin.buffer.read(MAX_ARCHIVE + 1)
    if len(raw) > MAX_ARCHIVE or 'sha256:' + hashlib.sha256(raw).hexdigest() != sys.argv[1]:
        raise ValueError('artifact digest mismatch')
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        def report(name):
            matches = [member for member in archive.infolist() if member.filename == name]
            if len(matches) != 1 or matches[0].file_size > MAX_REPORT:
                raise ValueError('missing, duplicate or oversized report')
            with archive.open(matches[0]) as stream:
                return json.load(stream)

        receipt = report('run.json')
        evidence = report('rate-evidence.json')
        print(json.dumps(dict(receipt=receipt, evidence={
            'outcome': evidence.get('outcome'),
            'source': {'sha256': evidence.get('source', {}).get('sha256')},
            'captureBinding': evidence.get('captureBinding'),
            'completeCheckpoints': bool(evidence.get('checkpoints')) and all(
                check.get('errors') == [] and bool(check.get('rows')) for check in evidence['checkpoints']),
        })))


if __name__ == '__main__':
    main()
