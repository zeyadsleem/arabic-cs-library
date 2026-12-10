import json
import os
import sys
import urllib.request

REPO = 'zeyadsleem/arabic-cs-library'
tok = open(os.environ['GH_PAT_FILE']).read().strip()


def api(path, data=None, method=None):
    req = urllib.request.Request(
        'https://api.github.com/repos/' + REPO + path,
        data=json.dumps(data).encode() if data else None,
        headers={'Authorization': 'token ' + tok,
                 'Accept': 'application/vnd.github+json',
                 'Content-Type': 'application/json'},
        method=method or ('POST' if data else 'GET'))
    return json.load(urllib.request.urlopen(req))


if __name__ == '__main__':
    head = sys.argv[1]
    title = sys.argv[2]
    body = open(sys.argv[3], encoding='utf-8').read()
    base = sys.argv[4] if len(sys.argv) > 4 else 'main'
    pr = api('/pulls', {'title': title, 'head': head, 'base': base, 'body': body})
    print(pr['number'], pr['html_url'], pr['state'], pr.get('mergeable'), pr.get('mergeable_state'))
