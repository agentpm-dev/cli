"""Transparent local test relay; capture actual SDK/CLI frames in both directions."""

import json
import os
import subprocess
import sys
import threading

child = subprocess.Popen(
    [os.environ["SDK_EXCHANGE_CLI"], *sys.argv[1:]],
    stdin=subprocess.PIPE,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
)
lock = threading.Lock()
sequence = 0
capture = open(os.environ["SDK_EXCHANGE_CAPTURE"], "w", encoding="utf-8")


def record(direction, line):
    global sequence
    frame = json.loads(line)
    with lock:
        sequence += 1
        capture.write(
            json.dumps(
                {
                    "sequence": sequence,
                    "direction": direction,
                    "frame": frame,
                    "raw": line.decode("utf-8").rstrip("\n"),
                }
            )
            + "\n"
        )
        capture.flush()


def forward_input():
    try:
        for line in sys.stdin.buffer:
            record("sdk-to-cli", line)
            child.stdin.write(line)
            child.stdin.flush()
    except BrokenPipeError:
        pass
    finally:
        child.stdin.close()


def forward_stderr():
    for chunk in iter(lambda: child.stderr.read(4096), b""):
        sys.stderr.buffer.write(chunk)
        sys.stderr.buffer.flush()


threading.Thread(target=forward_input, daemon=True).start()
threading.Thread(target=forward_stderr, daemon=True).start()
for line in child.stdout:
    record("cli-to-sdk", line)
    sys.stdout.buffer.write(line)
    sys.stdout.buffer.flush()
status = child.wait(timeout=10)
capture.close()
raise SystemExit(status)
