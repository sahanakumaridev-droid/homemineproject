#!/usr/bin/env python3
"""Upload the static site to GoDaddy over FTPS using the saved deploy login."""

from __future__ import annotations

import json
import os
import ssl
import sys
from ftplib import FTP_TLS, error_perm
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "out"


def read_json(path: Path):
    if not path.exists():
        return {}
    return json.loads(path.read_text())


def load_config():
    committed = read_json(ROOT / "deploy" / "godaddy.json")
    local = read_json(ROOT / "deploy" / "godaddy.local.json")
    secrets = read_json(ROOT / "deploy" / "godaddy.secrets.json")
    ftp = {**(committed.get("ftp") or {}), **(local.get("ftp") or {})}
    host = os.environ.get("GODADDY_FTP_HOST") or secrets.get("ftpHost") or ftp.get("host")
    port = int(os.environ.get("GODADDY_FTP_PORT") or secrets.get("ftpPort") or ftp.get("port") or 21)
    user = os.environ.get(ftp.get("userEnv") or "GODADDY_FTP_USER") or secrets.get("ftpUser") or ""
    password = os.environ.get(ftp.get("passwordEnv") or "GODADDY_FTP_PASSWORD") or secrets.get("ftpPassword") or ""
    exclude = set(committed.get("excludeFromUpload") or [])
    preserve = set(committed.get("preserveOnServer") or [])
    site = os.environ.get("GODADDY_SITE_URL") or committed.get("site") or "https://homemine.com"
    return {
        "host": host,
        "port": port,
        "user": user,
        "password": password,
        "exclude": exclude,
        "preserve": preserve,
        "site": site,
        "tls": ftp.get("tls", True),
    }


def connect(cfg):
    if not cfg["user"] or not cfg["password"]:
        raise SystemExit("Saved FTP login is missing. Add deploy/godaddy.secrets.json.")
    ftp = FTP_TLS(timeout=40)
    ftp.connect(cfg["host"], cfg["port"])
    if cfg["tls"]:
        ftp.auth()
    ftp.login(cfg["user"], cfg["password"])
    if cfg["tls"]:
        ftp.prot_p()
    ftp.set_pasv(True)
    return ftp


def ensure_dir(ftp: FTP_TLS, remote_dir: str):
    if not remote_dir or remote_dir in (".", "/"):
        return
    parts = [part for part in remote_dir.split("/") if part]
    path = ""
    for part in parts:
        path = f"{path}/{part}" if path else part
        try:
            ftp.mkd(path)
        except error_perm:
            pass


def upload_tree(ftp: FTP_TLS, cfg) -> int:
    uploaded = 0
    for dirpath, dirnames, filenames in os.walk(OUT_DIR):
        dirnames[:] = [name for name in dirnames if name not in cfg["exclude"]]
        rel_dir = os.path.relpath(dirpath, OUT_DIR)
        remote_dir = "" if rel_dir == "." else rel_dir.replace(os.sep, "/")
        ensure_dir(ftp, remote_dir)
        for name in filenames:
            if name in cfg["exclude"] or name in cfg["preserve"]:
                continue
            local_path = Path(dirpath) / name
            remote_path = name if not remote_dir else f"{remote_dir}/{name}"
            with local_path.open("rb") as handle:
                ftp.storbinary(f"STOR {remote_path}", handle)
            uploaded += 1
            if uploaded % 25 == 0:
                print(f"Uploaded {uploaded} files...")
    return uploaded


def main():
    check_only = "--check" in sys.argv
    cfg = load_config()
    ftp = connect(cfg)
    pwd = ftp.pwd()
    names = set(ftp.nlst())
    preserved = sorted(name for name in cfg["preserve"] if name in names)
    print(f"FTPS login ok as {cfg['user']} on {cfg['host']}:{cfg['port']}")
    print(f"Remote folder: {pwd}")
    print(f"Preserved on server: {', '.join(preserved) if preserved else '(none found)'}")
    if check_only:
        ftp.quit()
        return

    if not OUT_DIR.is_dir():
        ftp.quit()
        raise SystemExit("out/ is missing. Run npm run build first.")

    uploaded = upload_tree(ftp, cfg)
    ftp.quit()
    print(f"Uploaded {uploaded} files to {cfg['site']}")
    print("Mail files and .htaccess were left unchanged on the server.")


if __name__ == "__main__":
    try:
        main()
    except ssl.SSLError as err:
        raise SystemExit(f"FTPS TLS failed: {err}") from err
