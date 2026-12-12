import json, os, sys
sys.path.insert(0, '/tmp/acsl/video/pipeline')
import theme, scenes as scene_lib, render
spec_path, outdir = sys.argv[1], sys.argv[2]
spec = json.load(open(spec_path, encoding='utf-8'))
os.makedirs(outdir, exist_ok=True)
work = os.path.join(outdir, 'work'); os.makedirs(work, exist_ok=True)
hl = spec.get('head_left', theme.DEFAULT_HEAD_LEFT)
hr = spec.get('head_right', theme.DEFAULT_HEAD_RIGHT)
bad = []
for sc in spec['scenes']:
    body = scene_lib.build(dict(sc))
    for state in ('A', 'B'):
        png = os.path.join(outdir, f"{sc['id']}-{state}.png")
        probe = render.render(theme.page(body, state, sc.get('extra_css',''), hr, hl), png, work, f"{sc['id']}-{state}")
        if probe.get('overflow'):
            for o in probe['overflow']:
                bad.append(f"{sc['id']}-{state}: {o['tag']}.{o['cls']} {o['text'][:40]!r} right={o['right']} bottom={o['bottom']}")
        if probe.get('leaks'):
            bad.append(f"{sc['id']}-{state}: leak {probe['leaks']}")
print("CARDS OK" if not bad else "\n".join(bad))
