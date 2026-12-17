# ตั้งค่าของเราเอง หลังดึงฟังก์ชันใหม่จากต้นฉบับ / Re-apply our own settings after syncing features from upstream.
# รันซ้ำได้ ไม่เปลี่ยนอะไรถ้าตั้งไว้แล้ว / Safe to run again.
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API_URL = 'https://script.google.com/macros/s/AKfycbxX2DS_T6nl6eeX-Gp0kaJ_zvWdn9pVqVz6KtFZDH-lyqmYyjQutOtygoGHX3CzUZ8O9g/exec'
SHEET_ID = '1qX3o9ud71hZhstYI5TxdfawryQyNYOdohMffw1TVMdY'
failed = []

def patch(rel, pattern, repl, required=True, flags=0):
    p = os.path.join(ROOT, rel)
    if not os.path.exists(p):
        (failed if required else []).append(rel + ' (ไม่มีไฟล์ / missing)'); return
    s = open(p, encoding='utf-8').read()
    n, k = re.subn(pattern, repl, s, flags=flags)
    if k == 0:
        if required: failed.append(rel + ': ' + pattern)
        else: print('skip', rel, pattern)
        return
    if n != s:
        open(p, 'w', encoding='utf-8', newline='').write(n); print('set', rel)

# 1. เว็บส่งข้อมูลไปที่ Apps Script ของเรา / The site talks to our Apps Script
patch('js/config.js', r"API_URL:\s*'[^']*'", "API_URL: '" + API_URL + "'")
# 2. Apps Script เก็บลง Google Sheet ของเรา / The backend writes to our Sheet
patch('appscript/code.gs',
      r"(const id = PropertiesService\.getScriptProperties\(\)\.getProperty\('SPREADSHEET_ID'\))(?: \|\| '[^']*')?;",
      r"\1 || '" + SHEET_ID + "';")
# 3. ไม่มีช่องที่ถูกล็อกของโรงงานเดิม / No locked racks from the original factory
patch('js/parser.js', r"var LOCKED_LOC_PREFIXES = \[[^\]]*\];", "var LOCKED_LOC_PREFIXES = [];", required=False)
# 4. เรียงแถวในหน้าเลือก Location 01 → 12 / Sort racks in the location picker
patch('js/app.js', r"var racks = Object\.keys\(LOC_TREE\[st\.zone\] \|\| \{\}\)(?!\.sort\(\));",
      "var racks = Object.keys(LOC_TREE[st.zone] || {}).sort();", required=False)
# 5. ตัวอย่างในช่องค้นหาใช้โซนของเรา / Search example uses our zones
for rel in ('js/app.js', 'js/i18n-dict.js'):
    patch(rel, r"CO-01-05", "CR-01-05", required=False)

# 6. ไฟล์ปรับหน้าตาของเรา / Our layout add-on files
patch('index.html', r'(<link rel="stylesheet" href="css/style\.css[^"]*">)(?!\s*<link rel="stylesheet" href="css/local\.css)',
      r'\1\n  <link rel="stylesheet" href="css/local.css">', required=False)
patch('index.html', r'(<script src="js/app\.js[^"]*"></script>)(?!\s*<script src="js/local-layout\.js)',
      r'\1\n  <script src="js/local-layout.js"></script>', required=False)
_idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
for ref in ('css/local.css', 'js/local-layout.js'):
    if ref not in _idx: failed.append('index.html: ' + ref)

if failed:
    print('ตั้งค่าไม่สำเร็จ / Could not apply:', *failed, sep='\n  '); sys.exit(1)
