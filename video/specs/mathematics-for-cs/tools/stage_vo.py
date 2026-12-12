import json, os, sys
spec_path = sys.argv[1]
root = sys.argv[2] if len(sys.argv) > 2 else "/downloads/mcs-vo"
spec = json.load(open(spec_path, encoding="utf-8"))
name = spec["id"].split("/")[-1]
d = os.path.join(root, name)
os.makedirs(os.path.join(d, "txt"), exist_ok=True)
for sc in spec["scenes"]:
    open(os.path.join(d, "txt", sc["id"] + ".txt"), "w", encoding="utf-8").write(sc["narration"].strip() + "\n")
ids = [sc["id"] for sc in spec["scenes"]]
print(d, len(ids), " ".join(ids))
