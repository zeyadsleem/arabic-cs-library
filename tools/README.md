# Uploading section videos to YouTube

Channel: المكتبة العربية لعلوم الحاسوب - https://www.youtube.com/channel/UC8z3wGmMX7xkV1X0FxEaEjw
Google Cloud project: `arabic-cs-library` (YouTube Data API v3, OAuth desktop client, app in production).

No credential belongs in this repo. The refresh token and the client secret live in the vault as two login items:

- `YouTube uploader (Arabic CS Library) - refresh token` (username = client id, password = refresh token)
- `YouTube uploader (Arabic CS Library) - client secret`

## 1. Get credentials into a file

```bash
tools/get-credentials.sh            # writes ~/.config/arabic-cs-library/credentials.json, mode 600
```

The script uses `tools vault write-file`, which hands a secret to a private file without printing it. The first run for each item may return `sandbox_not_allowed` with an `approval_url`: give that link to the user once, then run the script again.

`tools/yt.py` also reads `YT_CRED` if you keep the file elsewhere.

## 2. Upload

```bash
python3 tools/yt.py upload path/to/section.mp4 \
  --title "1.1 - اسم الدرس" \
  --description "..." \
  --lang ar
```

Privacy defaults to **public**. Pass `--privacy private` to stage a video first.
Uploads are capped at 100 per day by the API's own bucket for `videos.insert`.

## 3. Everything else

```bash
python3 tools/yt.py status VIDEO_ID                      # privacy, uploadStatus, embeddable
python3 tools/yt.py publish VIDEO_ID --privacy public    # flip privacy, same video id, no re-upload
python3 tools/yt.py publish VIDEO_ID --privacy private
python3 tools/yt.py delete VIDEO_ID
python3 tools/yt.py token                                # raw access token, for debugging
```

## Limits worth knowing

- 100 uploads per day (API bucket). Production is the bottleneck long before this.
- The channel is not phone-verified, so YouTube applies a lower daily upload count and refuses videos longer than 15 minutes. Sections are around 5 minutes, so this does not bite yet.
- The OAuth app is published but unverified: a warning screen appears once per consent, and the app has a lifetime cap of 100 users. Only the channel owner ever consents.
