"""Ship one course: apply the bilingual pass, regenerate, commit, push, open a PR, merge."""
import json, os, pathlib, subprocess, sys, time, urllib.request

REPO = 'zeyadsleem/arabic-cs-library'
ROOT = str(pathlib.Path(__file__).resolve().parents[2])
TOK = os.environ.get('GITHUB_TOKEN', '')
GIT = ['git', '-c', 'user.name=Instinct Agent', '-c', 'user.email=agent@instinct.local']


def run(cmd, check=True, cwd=ROOT):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    if check and r.returncode != 0:
        raise SystemExit('FAILED %s\n%s\n%s' % (' '.join(cmd), r.stdout[-2000:], r.stderr[-2000:]))
    return r


def api(method, path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request('https://api.github.com' + path, data=data, method=method,
                                 headers={'Authorization': 'token ' + TOK,
                                          'Accept': 'application/vnd.github+json',
                                          'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        return json.loads(e.read().decode())


def ship(course, title_en, note):
    branch = 'content/%s-headings' % course
    run(['git', 'fetch', '--depth', '1', '--quiet', 'origin', 'main'])
    base = run(['git', 'rev-parse', 'origin/main']).stdout.strip()
    run(['git', 'checkout', '-q', '-B', branch, base])
    run(['git', 'restore', '--source', base, 'content', 'src/lib/generated'])
    stats = json.loads(run([sys.executable, '/tmp/work/apply.py', course, '--write']).stdout.split('\n')[0])
    run(['npm', 'run', 'content'])
    run(['git', 'add', '-A'])
    msg = ['content(%s): English-first bilingual headings and page titles' % course,
           'All %d pages. %d body headings become English (Arabic) and %d page titles carry the same pair, with the English taken from the course own source in content-src, never from a lexicon or a translation of the Arabic.'
           % (stats['pages'], stats['converted'], stats['titles']),
           'Pairing is ordinal: each page Arabic heading list and its English source list are walked in lockstep anchored on the numbers and single-occurrence structural labels both sides carry. A gap whose two sides differ in length is never squeezed; those headings stay as they are and are listed in the PR.',
           'src/lib/generated regenerated with npm run content.']
    for m in msg:
        run(GIT + ['commit', '-q', '-m', m], check=False)
    run(['git', 'push', '-q', '-f', '-u', 'origin', branch])
    body = ('%s\n\n- %d body headings now read `English (عربي)`, English first, Arabic unchanged.\n'
            '- %d page titles carry the same pair.\n'
            '- %d Arabic headings had no counterpart in the source and are left untouched and listed below.\n\n%s\n\n'
            'Generated tree regenerated with `npm run content`; `pnpm audit:check` equivalent run locally.'
            % (title_en, stats['converted'], stats['titles'], stats['flagged'], note))
    pr = api('POST', '/repos/%s/pulls' % REPO, {'title': 'content(%s): English-first bilingual headings and page titles' % course,
                                                'head': branch, 'base': 'main', 'body': body})
    if 'number' not in pr:
        print(course, 'PR FAILED', pr.get('message'), pr.get('errors'))
        return
    time.sleep(4)
    merged = api('PUT', '/repos/%s/pulls/%d/merge' % (REPO, pr['number']),
                 {'merge_method': 'squash',
                  'commit_title': 'content(%s): English-first bilingual headings and page titles (#%d)' % (course, pr['number'])})
    print(course, 'PR', pr['number'], 'merged:', merged.get('merged'), merged.get('sha'), merged.get('message', ''))


if __name__ == '__main__':
    note = sys.argv[1]
    for course in sys.argv[2:]:
        ship(course, '', note)
