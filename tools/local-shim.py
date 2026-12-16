#!/usr/bin/env python3
"""Minimal SOCKS5 shim on a Unix socket for headless-Chromium screenshots.

The sandbox Chromium cannot read $HOME files or reach 127.0.0.1 directly;
it connects through --hatch-sandbox-proxy=socks5:<socket>. This shim
accepts that SOCKS5 handshake and forwards every connection to the same
port on 127.0.0.1, where tools/render-shots.mjs serves game/ locally.
Usage: local-shim.py <unix-socket-path>
"""
import os
import socket
import sys
import threading


def recv_exact(conn, count):
    data = b""
    while len(data) < count:
        chunk = conn.recv(count - len(data))
        if not chunk:
            raise ConnectionError("eof")
        data += chunk
    return data


def pump(src, dst):
    try:
        while True:
            data = src.recv(65536)
            if not data:
                break
            dst.sendall(data)
    except OSError:
        pass
    finally:
        for sock in (src, dst):
            try:
                sock.shutdown(socket.SHUT_RDWR)
            except OSError:
                pass


def handle(client):
    try:
        ver, nmethods = recv_exact(client, 2)
        recv_exact(client, nmethods)
        client.sendall(b"\x05\x00")  # SOCKS5, no auth
        ver, cmd, _rsv, atyp = recv_exact(client, 4)
        if atyp == 1:
            recv_exact(client, 4)
        elif atyp == 3:
            recv_exact(client, recv_exact(client, 1)[0])
        elif atyp == 4:
            recv_exact(client, 16)
        else:
            raise ConnectionError(f"bad atyp {atyp}")
        port = int.from_bytes(recv_exact(client, 2), "big")
        upstream = socket.create_connection(("127.0.0.1", port), timeout=10)
        client.sendall(b"\x05\x00\x00\x01\x7f\x00\x00\x01" + port.to_bytes(2, "big"))
        threading.Thread(target=pump, args=(client, upstream), daemon=True).start()
        pump(upstream, client)
    except (OSError, ConnectionError):
        try:
            client.close()
        except OSError:
            pass


def main():
    path = sys.argv[1]
    try:
        os.unlink(path)
    except FileNotFoundError:
        pass
    server = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
    server.bind(path)
    server.listen(16)
    while True:
        client, _ = server.accept()
        threading.Thread(target=handle, args=(client,), daemon=True).start()


if __name__ == "__main__":
    main()
