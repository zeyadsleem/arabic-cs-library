import re, sys
for path in sys.argv[1:]:
    t = open(path, encoding='utf-8').read()
    t = re.sub(r'\\\[.*?\\\]', '[صيغة]', t, flags=re.S)
    t = re.sub(r'\n{3,}', '\n\n', t)
    print('#'*20, path.split('/')[-1])
    print(t.strip()[:5200])
