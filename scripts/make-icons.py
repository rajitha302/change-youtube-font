#!/usr/bin/env python3
"""Generate the extension icons (no dependencies): a red rounded square with a white "T"."""
import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "icons"
RED = (255, 0, 51)
WHITE = (255, 255, 255)
SS = 4  # supersampling factor for anti-aliasing


def inside_rounded(x, y, size, r):
    cx = min(max(x, r), size - r)
    cy = min(max(y, r), size - r)
    return (x - cx) ** 2 + (y - cy) ** 2 <= r * r


def pixel(x, y, s):
    """Colour at (x, y) in a 1.0-unit icon; returns RGBA."""
    if not inside_rounded(x, y, 1.0, 0.22):
        return (0, 0, 0, 0)
    # "T": crossbar and stem
    if 0.24 <= x <= 0.76 and 0.24 <= y <= 0.37:
        return WHITE + (255,)
    if 0.435 <= x <= 0.565 and 0.24 <= y <= 0.78:
        return WHITE + (255,)
    return RED + (255,)


def render(size):
    rows = []
    n = size * SS
    for py in range(size):
        row = bytearray([0])
        for px in range(size):
            acc = [0, 0, 0, 0]
            for sy in range(SS):
                for sx in range(SS):
                    c = pixel((px * SS + sx + 0.5) / n, (py * SS + sy + 0.5) / n, size)
                    a = c[3]
                    for i in range(3):
                        acc[i] += c[i] * a
                    acc[3] += a
            a = acc[3]
            if a:
                row += bytes([round(acc[0] / a), round(acc[1] / a), round(acc[2] / a), round(a / (SS * SS))])
            else:
                row += bytes(4)
        rows.append(bytes(row))
    return png(size, size, b"".join(rows))


def png(w, h, raw):
    def chunk(tag, data):
        c = tag + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c) & 0xFFFFFFFF)

    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(raw, 9))
        + chunk(b"IEND", b"")
    )


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for size in (16, 32, 48, 128):
        (OUT / f"icon-{size}.png").write_bytes(render(size))
        print(f"wrote icons/icon-{size}.png")
