# -*- coding: utf-8 -*-
import json, os, sys
SPECS = '/tmp/acsl/video/specs/mathematics-for-cs'
BOOK = 'mathematics-for-cs'
HEAD_L = "Mathematics for Computer Science (رياضيات لعلوم الحاسوب)"
CHAPTERS = {
 1: "Chapter 1 · What Is a Proof (الفصل الأول: ما هو البرهان)",
}

def write(slug, title, head_right, page, scenes, poster_at=1.6):
    out = []
    for i, sc in enumerate(scenes, start=1):
        sc = dict(sc)
        sc.setdefault('id', f"mcs-{slug}-p{i:02d}")
        sc.setdefault('template', 'section')
        sc.setdefault('reveal_at', 'auto')
        sc.setdefault('title_px', 96)
        sc.setdefault('item_px', 34)
        sc.setdefault('item_pad', 18)
        if sc['template'] == 'takeaway':
            sc.setdefault('item_px', 38); sc.setdefault('item_pad', 20)
        out.append(sc)
    spec = {
        'id': f"{BOOK}/{slug}", 'book': BOOK, 'title': title,
        'head_left': HEAD_L, 'head_right': head_right,
        'voice': {'name': 'Achird', 'register': 'فصحى تعليمية هادئة'},
        'fps': 30, 'size': [1920, 1080],
        'poster': {'scene': 0, 'at': poster_at},
        'scenes': out,
        'provenance': {'page': page,
                       'narration_source': 'Written for this lesson from that page\'s own content; voiced by Achird through the main agent'},
        'version': 1,
    }
    path = os.path.join(SPECS, slug + '.json')
    json.dump(spec, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('wrote', path, len(out), 'scenes')
    return path
