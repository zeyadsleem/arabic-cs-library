#!/usr/bin/env python3
import subprocess, re, os, sys, json, unicodedata

BASE = 'eaf20982^'
HEAD = re.compile(r'^(#{1,6})[ \t]+(.+?)[ \t]*$')
AR = re.compile(r'[\u0600-\u06FF]')

def ar_letters(text):
    return ''.join(ch for ch in text if AR.match(ch))

def headings(text):
    out=[]
    fence=None
    for i,line in enumerate(text.split('\n'),1):
        m=re.match(r'^[ \t]*(`{3,}|~{3,})',line)
        if m:
            fence = None if fence else m.group(1)[0]
            continue
        if fence: continue
        mm=HEAD.match(line)
        if mm: out.append((mm.group(1), mm.group(2), line, i))
    return out

def base_text(path):
    r=subprocess.run(['git','show',f'{BASE}:{path}'],capture_output=True,text=True)
    return r.stdout if r.returncode==0 else None

CHROME = re.compile(r'^(?:الشريحة|المحاضرة|الدرس|الفصل|القسم|الوحدة|الجزء|السؤال|التمرين|الملاحظة|الشكل|المثال|الجدول|الخطوة|المرحلة)\s*\d*\s*[:：]')

files=sorted(f for f in os.listdir('content/mit-6100l') if f.endswith('.md'))
rows=[]
for f in files:
    p=f'content/mit-6100l/{f}'
    now=open(p,encoding='utf-8').read()
    b=base_text(p)
    if b is None: continue
    nh, bh = headings(now), headings(b)
    if len(nh)!=len(bh): 
        rows.append({'file':p,'kind':'count-mismatch','n':len(nh),'b':len(bh)})
        continue
    for (lv,txt,line,no),(blv,btxt,bline,bno) in zip(nh,bh):
        before=ar_letters(btxt); after=ar_letters(txt)
        if not before or before in after: continue
        m=CHROME.match(btxt.strip())
        rest = ar_letters(btxt.strip()[m.end():]) if m else ''
        kind='chrome' if (m and rest and rest in after) else 'content'
        rows.append({'file':p,'line':no,'kind':kind,'level':lv,'text':txt,'before':btxt})
json.dump(rows, open('/tmp/mit-audit/rows.json','w',encoding='utf-8'), ensure_ascii=False, indent=1)
from collections import Counter
c=Counter(r['kind'] for r in rows)
print(c)
for r in rows:
    if r['kind']!='chrome':
        print(f"{r['kind']}\t{r['file']}:{r.get('line')}\tNEW {r.get('text')}\tOLD {r.get('before')}\t({r.get('n')}/{r.get('b')})")
