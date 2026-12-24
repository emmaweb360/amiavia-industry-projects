import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
manifest = json.load(open(os.path.join(ROOT, "manifest.json")))
projects = manifest["projects"] + manifest.get("agentic_projects", [])
problems, notes = [], []

# Data depth via node
script = """
global.window = {};
for (const g of ['a','b','c','d','e']) { require(process.argv[1] + '/assets/data-' + g + '.js'); }
const out = {};
for (const [slug, d] of Object.entries(window.PROJECT_DATA)) {
  out[slug] = {items:(d.items||[]).length, articles:(d.articles||[]).length, faqs:(d.faqs||[]).length,
    process:(d.process||[]).length, team:(d.team||[]).length, policies:(d.policies||[]).length,
    records:((d.app||{}).records||[]).length, tasks:((d.app||{}).tasks||[]).length,
    kpis:((d.app||{}).kpis||[]).length, stats:(d.stats||[]).length,
    articleWords:(d.articles||[]).reduce((s,a)=>s+(a.body||[]).join(' ').split(/\\s+/).length,0),
    copy: JSON.stringify(d)};
}
console.log(JSON.stringify(out));
"""
try:
    data = json.loads(subprocess.check_output(["node", "-e", script, ROOT], text=True))
except Exception as e:
    print("DATA LOAD FAILED", e); sys.exit(1)

for p in projects:
    slug = p["slug"]
    d = data.get(slug)
    if not d:
        problems.append(f"{slug}: missing data"); continue
    for key, minimum in [("items",9),("articles",4),("faqs",5),("process",4),("team",3),("policies",4),("records",8),("tasks",5),("kpis",4),("stats",4)]:
        if d[key] < minimum:
            problems.append(f"{slug}: {key}={d[key]} below {minimum}")
    if d["articleWords"] < 600:
        notes.append(f"{slug}: article words {d['articleWords']}")
    copy = d["copy"]
    for bad in ["—", "·", "…", "“", "”", "‘", "’"]:
        if bad in copy:
            problems.append(f"{slug}: forbidden punctuation {bad!r} in data")
    for word in ["demo", "sample", "placeholder", "lorem"]:
        if re.search(r"\b" + word + r"\b", copy, re.I):
            problems.append(f"{slug}: forbidden word {word}")
    # semicolons inside copy strings: check raw data files separately below
    for n in (1,2,3):
        img = os.path.join(ROOT, "assets", "img", f"{slug}-{n}.jpg")
        if not os.path.exists(img):
            problems.append(f"{slug}: missing image {n}")
        else:
            with open(img,"rb") as f:
                magic = f.read(3)
            if magic[:2] != b"\xff\xd8":
                problems.append(f"{slug}: image {n} not JPEG magic")
            if os.path.getsize(img) < 8000:
                notes.append(f"{slug}: image {n} only {os.path.getsize(img)} bytes")

# Semicolons in visible copy: scan data files for ; inside quoted strings is hard, flag lines with ; not ending statement
for g in "abcde":
    path = os.path.join(ROOT, "assets", f"data-{g}.js")
    if not os.path.exists(path):
        problems.append(f"missing data-{g}.js"); continue
    text = open(path, encoding="utf-8").read()
    for i, line in enumerate(text.splitlines(), 1):
        for m in re.finditer(r"'[^']*:[^']*'", line):
            pass
        # crude: semicolon followed by space and lowercase inside quotes
        if re.search(r"['\"][^'\"]*;\s+[a-z][^'\"]*['\"]", line):
            problems.append(f"data-{g}.js line {i}: possible copy semicolon")

# Engine credit checks
engine = open(os.path.join(ROOT, "assets", "engine.js"), encoding="utf-8").read()
for needle in ["Created by", "https://amiavia.netlify.app/", "Built by Emmanuel Ariyo Oluwagbemiga",
               "emmanueloluwagbemiga360@gmail.com", "https://wa.me/573144606441"]:
    if engine.count(needle) < 2:
        problems.append(f"engine credit needle {needle!r} count {engine.count(needle)}")
if "Amiava" in engine.replace("Amiavia", ""):
    problems.append("engine contains misspelling Amiava")

# Routes exist
routes = ["/"] + [p["website_route"] for p in projects] + [p["app_route"] for p in projects]
for r in routes:
    path = os.path.join(ROOT, r.strip("/"), "index.html") if r != "/" else os.path.join(ROOT, "index.html")
    if not os.path.exists(path):
        problems.append(f"missing route file {r}")


# Visual repair checks: contrast, responsive CSS, footer spacing, live links
def hex_rgb(h):
    h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def lum(h):
    vals=[]
    for v in hex_rgb(h):
        v=v/255; vals.append(v/12.92 if v<=0.03928 else ((v+0.055)/1.055)**2.4)
    return 0.2126*vals[0]+0.7152*vals[1]+0.0722*vals[2]
def contrast(a,b):
    la,lb=lum(a),lum(b); hi,lo=max(la,lb),min(la,lb); return (hi+0.05)/(lo+0.05)
def mix(h,other,weight):
    a,b=hex_rgb(h),hex_rgb(other)
    return '#%02x%02x%02x' % tuple(round(a[i]*weight+b[i]*(1-weight)) for i in range(3))
theme_script = """
global.window = {};
for (const g of ['a','b','c','d','e']) { require(process.argv[1] + '/assets/data-' + g + '.js'); }
const out={}; for (const [slug,d] of Object.entries(window.PROJECT_DATA)) out[slug]=d.theme||{};
console.log(JSON.stringify(out));
"""
themes=json.loads(subprocess.check_output(["node","-e",theme_script,ROOT],text=True))
min_contrast={}
for slug,t in themes.items():
    bg=t.get('bg','#faf7f2'); ink=t.get('ink','#17202b'); accent=t.get('accent','#0f766e'); accent2=t.get('accent2','#e9c46a')
    dark_bg=lum(bg)<0.35; dark_ink=lum(ink)<0.35
    eff_ink='#f7f9fc' if dark_bg and dark_ink else ink
    muted='#c7d2e0' if dark_bg else '#526071'
    eyebrow=mix(accent,'#ffffff',0.42) if dark_bg else mix(accent,'#000000',0.70)
    checks={
        'hero heading':contrast(eff_ink,bg),
        'hero body':contrast(muted,bg),
        'hero eyebrow':contrast(eyebrow,bg),
        'card text':contrast('#17202b','#ffffff'),
        'card muted':contrast('#526071','#ffffff'),
        'button text':contrast('#ffffff',mix(accent,'#000000',0.68)),
    }
    if t.get('layout')=='bold':
        dark=ink if dark_ink else '#17202b'
        on_dark='#f2c94c' if lum(accent2)<0.22 else accent2
        checks['bold hero heading']=contrast('#ffffff',dark)
        checks['bold hero eyebrow']=contrast(on_dark,dark)
    for name,ratio in checks.items():
        min_contrast[name]=min(min_contrast.get(name,99),ratio)
        if ratio<4.5:
            problems.append(f"{slug}: {name} contrast {ratio:.2f} below 4.5")
print("contrast minimums " + ", ".join(f"{k}={v:.2f}" for k,v in sorted(min_contrast.items())))

css=open(os.path.join(ROOT,"assets","style.css"),encoding="utf-8").read()
for needle in ["overflow-x:hidden","minmax(0,1fr)",".tableWrap{overflow-x:auto",
               "grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))",
               "@media(max-width:760px)","footer.site{padding-bottom:6.5rem}",
               ".wa{bottom:5.4rem","padding-bottom:7.5rem","body.darkTheme .eyebrow"]:
    if needle not in css:
        problems.append(f"style.css missing responsive or contrast rule {needle!r}")
if "way.</b><br>Built" in engine or "way.Built" in engine:
    problems.append("engine footer credit spacing broken")
exact_credit="friends who show the way.</b> Built by Emmanuel Ariyo Oluwagbemiga"
if engine.count(exact_credit)<3:
    problems.append(f"engine exact footer credit count {engine.count(exact_credit)} below 3")
for bad in ["—","·","…","“","”","‘","’"]:
    if bad in engine:
        problems.append(f"engine forbidden punctuation {bad!r}")
for js in ["engine.js"]+[f"data-{g}.js" for g in "abcde"]:
    r=subprocess.run(["node","--check",os.path.join(ROOT,"assets",js)],capture_output=True,text=True)
    if r.returncode:
        problems.append(f"JS syntax failed {js}: {r.stderr.strip()[:200]}")

LIVE_BASE="https://amiavia-industry-projects.netlify.app"
for doc in ["README.md","LINKEDIN-SHORTLIST.md","manifest.json"]:
    text=open(os.path.join(ROOT,doc),encoding="utf-8").read()
    for token in ["ADD_NETLIFY_"+"URL_HERE","LIVE_WEBSITE_"+"URL","LIVE_APP_"+"URL"]:
        if token in text:
            problems.append(f"{doc} still contains {token}")
    if LIVE_BASE not in text:
        problems.append(f"{doc} missing live base URL")
for p in projects:
    if p.get("live_website_url") != LIVE_BASE+p["website_route"]:
        problems.append(f"{p['slug']}: manifest live website URL wrong")
    if p.get("live_app_url") != LIVE_BASE+p["app_route"]:
        problems.append(f"{p['slug']}: manifest live app URL wrong")
    if p.get("repo_name") != "amiavia-"+p["slug"]:
        problems.append(f"{p['slug']}: manifest repo name wrong")

exports_manifest_path=os.path.join(ROOT,"exports","manifest.json")
if os.path.exists(exports_manifest_path):
    em=json.load(open(exports_manifest_path,encoding="utf-8"))
    if em.get("hub_live_url") != LIVE_BASE+"/":
        problems.append("exports manifest hub live URL wrong")
    if len(em.get("project_repos",[])) != 40:
        problems.append("exports manifest project repo count is not 40")
    for m in em.get("project_repos",[]):
        readme_path=os.path.join(ROOT,m["source_folder"],"README.md")
        if not os.path.exists(readme_path):
            problems.append(f"{m['repo_name']}: export README missing"); continue
        text=open(readme_path,encoding="utf-8").read()
        for needle in [m["live_website_url"],m["live_app_url"],
                       "Created by Amiavia, friends who show the way. Built by Emmanuel Ariyo Oluwagbemiga."]:
            if needle not in text:
                problems.append(f"{m['repo_name']}: export README missing {needle}")
        for token in ["ADD_NETLIFY_"+"URL_HERE","LIVE_WEBSITE_"+"URL","LIVE_APP_"+"URL"]:
            if token in text:
                problems.append(f"{m['repo_name']}: export README still contains {token}")
        for asset in ["style.css","engine.js"]:
            a=open(os.path.join(ROOT,"assets",asset),"rb").read()
            b_path=os.path.join(ROOT,m["source_folder"],"assets",asset)
            if not os.path.exists(b_path) or open(b_path,"rb").read()!=a:
                problems.append(f"{m['repo_name']}: export {asset} differs from repaired root asset")

zip_path=os.path.join(ROOT,"amiavia-industry-projects-netlify.zip")
if os.path.exists(zip_path):
    import zipfile
    with zipfile.ZipFile(zip_path) as z:
        names=z.namelist()
    if any(n.startswith("exports/") for n in names):
        problems.append("netlify zip contains exports folder")
    html_count=len([n for n in names if n.endswith("index.html")])
    img_count=len([n for n in names if n.startswith("assets/img/") and n.endswith(".jpg")])
    print(f"zip entries={len(names)} html={html_count} images={img_count} bytes={os.path.getsize(zip_path)}")
    if html_count!=81 or img_count!=120:
        problems.append(f"netlify zip html or image count wrong html={html_count} images={img_count}")

print(f"projects={len(projects)} data={len(data)} routes={len(routes)}")
print(f"images={len([f for f in os.listdir(os.path.join(ROOT,'assets','img')) if f.endswith('.jpg')])}")
for n in notes: print("NOTE", n)
for p in problems: print("PROBLEM", p)
print("QA", "PASS" if not problems else f"FAIL {len(problems)}")
