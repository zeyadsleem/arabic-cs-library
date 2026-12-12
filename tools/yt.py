#!/usr/bin/env python3
"""YouTube upload / publish helper. Stdlib only.

  yt.py token                       -> print a fresh access token
  yt.py upload FILE --title T [--description D] [--privacy private] [--lang ar]
  yt.py status VIDEO_ID
  yt.py publish VIDEO_ID [--privacy public]
  yt.py delete VIDEO_ID
"""
import json, os, sys, urllib.request, urllib.parse, urllib.error

CRED = os.environ.get("YT_CRED", os.path.expanduser("~/.config/arabic-cs-library/credentials.json"))
TOKEN_URL = "https://oauth2.googleapis.com/token"
API = "https://www.googleapis.com/youtube/v3"


def creds():
    with open(CRED) as f:
        return json.load(f)


def access_token():
    c = creds()
    data = urllib.parse.urlencode({
        "client_id": c["client_id"],
        "client_secret": c["client_secret"],
        "refresh_token": c["refresh_token"],
        "grant_type": "refresh_token",
    }).encode()
    req = urllib.request.Request(TOKEN_URL, data=data, method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)["access_token"]


def api(path, method="GET", body=None, params=None):
    url = API + path
    if params:
        url += "?" + urllib.parse.urlencode(params)
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Authorization", "Bearer " + access_token())
    if data:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.stderr.write("HTTP %s: %s\n" % (e.code, e.read().decode()[:2000]))
        raise


def upload(path, title, description, privacy, lang, category="27"):
    size = os.path.getsize(path)
    meta = {
        "snippet": {"title": title, "description": description,
                    "categoryId": category, "defaultLanguage": lang,
                    "defaultAudioLanguage": lang},
        "status": {"privacyStatus": privacy, "selfDeclaredMadeForKids": False},
    }
    body = json.dumps(meta).encode()
    init = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status"
    req = urllib.request.Request(init, data=body, method="POST")
    req.add_header("Authorization", "Bearer " + access_token())
    req.add_header("Content-Type", "application/json; charset=UTF-8")
    req.add_header("X-Upload-Content-Length", str(size))
    req.add_header("X-Upload-Content-Type", "video/mp4")
    with urllib.request.urlopen(req, timeout=120) as r:
        session = r.headers["Location"]
    with open(path, "rb") as f:
        data = f.read()
    put = urllib.request.Request(session, data=data, method="PUT")
    put.add_header("Content-Type", "video/mp4")
    put.add_header("Content-Length", str(size))
    with urllib.request.urlopen(put, timeout=1800) as r:
        return json.load(r)


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__); return 1
    cmd = a[0]
    if cmd == "token":
        print(access_token()); return 0
    if cmd == "upload":
        path = a[1]
        opts = dict(zip(a[2::2], a[3::2]))
        v = upload(path, opts.get("--title", os.path.basename(path)),
                   opts.get("--description", ""), opts.get("--privacy", "public"),
                   opts.get("--lang", "ar"))
        print(json.dumps({"id": v.get("id"), "privacy": v.get("status", {}).get("privacyStatus"),
                          "title": v.get("snippet", {}).get("title"),
                          "url": "https://youtu.be/" + str(v.get("id"))}, ensure_ascii=False))
        return 0
    if cmd == "status":
        v = api("/videos", params={"part": "status,snippet", "id": a[1]})
        print(json.dumps(v, ensure_ascii=False)[:2000]); return 0
    if cmd == "publish":
        opts = dict(zip(a[2::2], a[3::2]))
        cur = api("/videos", params={"part": "status", "id": a[1]})["items"][0]["status"]
        cur["privacyStatus"] = opts.get("--privacy", "public")
        v = api("/videos", method="PUT", params={"part": "status"},
                body={"id": a[1], "status": cur})
        print(json.dumps({"id": v.get("id"), "privacy": v.get("status", {}).get("privacyStatus")}))
        return 0
    if cmd == "delete":
        api("/videos", method="DELETE", params={"id": a[1]})
        print("deleted " + a[1]); return 0
    print("unknown command " + cmd); return 1


if __name__ == "__main__":
    sys.exit(main())
