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

# 7. รหัสแอดมินเก็บใน Script Property ADMIN_PIN ไม่อยู่ในโค้ดสาธารณะ
#    Admin PIN lives in the Script Property ADMIN_PIN, not in the public code
patch('appscript/code.gs', r"const COUNT_ADMIN_PIN = '[^']*';",
      "const COUNT_ADMIN_PIN = String(PropertiesService.getScriptProperties().getProperty('ADMIN_PIN') || '4321').trim(); // local: Script Property ADMIN_PIN", required=False)
patch('appscript/code.gs', r"const API_ACTIONS = \{ (?![^\n]*\bverifyAdminPin: )", "const API_ACTIONS = { verifyAdminPin: verifyAdminPin, ", required=False)
_gs = os.path.join(ROOT, 'appscript/code.gs')
if os.path.exists(_gs) and 'function verifyAdminPin(' not in open(_gs, encoding='utf-8').read():
    open(_gs, 'a', encoding='utf-8', newline='').write(
        "\n// ===== local: ตรวจรหัสแอดมินที่เซิร์ฟเวอร์ (ผิด 5 ครั้งใน 10 นาที → ล็อก) / Server-side admin PIN check =====\n"
        "function verifyAdminPin(pin) {\n"
        "  const cache = CacheService.getScriptCache(), k = 'adm_pin_fail', n = Number(cache.get(k)) || 0;\n"
        "  if (n >= 5) throw new Error('ใส่รหัสผิดหลายครั้ง รอ 10 นาที / Too many wrong PINs, wait 10 min');\n"
        "  if (String(pin || '').trim() !== COUNT_ADMIN_PIN) { cache.put(k, String(n + 1), 600); Utilities.sleep(700); throw new Error('รหัสแอดมินไม่ถูกต้อง'); }\n"
        "  cache.remove(k);\n"
        "  return { ok: true };\n"
        "}\n")
    print('set appscript/code.gs verifyAdminPin')
patch('appscript/code.gs', r"const API_ACTIONS = \{ (?![^\n]*\bsetAdminPin: )", "const API_ACTIONS = { setAdminPin: setAdminPin, ", required=False)
if os.path.exists(_gs) and 'function setAdminPin(' not in open(_gs, encoding='utf-8').read():
    open(_gs, 'a', encoding='utf-8', newline='').write(
        "// local: เปลี่ยนรหัสแอดมินจากในแอป (ต้องใส่รหัสเดิม) / Change the admin PIN from the app (needs the current PIN)\n"
        "function setAdminPin(oldPin, newPin) {\n"
        "  verifyAdminPin(oldPin);\n"
        "  newPin = String(newPin || '').trim();\n"
        "  if (!/^\\d{4,12}$/.test(newPin)) throw new Error('รหัสใหม่ต้องเป็นตัวเลข 4–12 หลัก / New PIN must be 4–12 digits');\n"
        "  PropertiesService.getScriptProperties().setProperty('ADMIN_PIN', newPin);\n"
        "  return { ok: true };\n"
        "}\n")
    print('set appscript/code.gs setAdminPin')
patch('appscript/code.gs', r"const API_ACTIONS = \{ (?![^\n]*\badminPinStatus: )", "const API_ACTIONS = { adminPinStatus: adminPinStatus, ", required=False)
if os.path.exists(_gs) and 'function adminPinStatus(' not in open(_gs, encoding='utf-8').read():
    open(_gs, 'a', encoding='utf-8', newline='').write(
        "// local: บอกว่าตั้งรหัสของเราเองแล้วหรือยัง (ไม่ส่งรหัสออกไป) / Says whether a custom PIN is set (never returns the PIN)\n"
        "function adminPinStatus() {\n"
        "  const v = PropertiesService.getScriptProperties().getProperty('ADMIN_PIN');\n"
        "  return { custom: v != null && String(v).trim() !== '' && String(v).trim() !== '4321', set: v != null, len: v == null ? 0 : String(v).trim().length, rawLen: v == null ? 0 : String(v).length };\n"
        "}\n")
    print('set appscript/code.gs adminPinStatus')
# 7b. ปุ่มเปลี่ยนรหัสในแอป / In-app change-PIN button
patch('index.html', r'(<script src="js/local-layout\.js[^"]*"></script>)(?!\s*<script src="js/local-admin\.js)',
      r'\1\n  <script src="js/local-admin.js"></script>', required=False)
if 'js/local-admin.js' not in open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read(): failed.append('index.html: js/local-admin.js')
# 8. หน้าเว็บไม่มีรหัสแอดมิน: ส่งรหัสที่พิมพ์ไปให้เซิร์ฟเวอร์ตรวจ
#    The page holds no PIN: the typed PIN is checked by the server
patch('js/app.js', r"var ADMIN_PIN = '[^']*';[^\n]*",
      "var ADMIN_PIN = (function () { try { return sessionStorage.getItem('pda_admin_pin') || ''; } catch (e) { return ''; } })(); // local: รหัสที่ผ่านการตรวจจากเซิร์ฟเวอร์\n"
      "function adminPinOk(v) { if (ADMIN_PIN && String(v || '').trim() === ADMIN_PIN) return true; if (!adminOn()) setTimeout(function () { toast('กด 🔒 เข้าโหมดแอดมินก่อน / Enter admin mode (🔒) first', 3500); }, 2600); return false; }", required=False)
patch('js/app.js', r"if \(\$\('admInPin'\)\.value\.trim\(\) !== ADMIN_PIN\) \{ beep\(false\); toast\('รหัสแอดมินไม่ถูกต้อง', 2500\); \$\('admInPin'\)\.value = ''; \$\('admInPin'\)\.focus\(\); return; \}\n(\s*)closeModal\(\); adminSet\(true\); if \(then\) then\(\);",
      r"""var p = $('admInPin').value.trim(), ok = $('admInOk'); if (!p || ok.disabled) return; ok.disabled = true;
\1api('verifyAdminPin', p).then(function () { ADMIN_PIN = p; try { sessionStorage.setItem('pda_admin_pin', p); } catch (e) {} closeModal(); adminSet(true); if (then) then(); },
\1  function (err) { ok.disabled = false; beep(false); toast(err.message || 'รหัสแอดมินไม่ถูกต้อง', 2500); $('admInPin').value = ''; $('admInPin').focus(); });""", required=False)
patch('js/app.js', r"if \(\$\('kdrPin'\)\.value\.trim\(\) !== ADMIN_PIN\) \{ beep\(false\); toast\('รหัสแอดมินไม่ถูกต้อง', 2500\); \$\('kdrPin'\)\.value = ''; \$\('kdrPin'\)\.focus\(\); return; \}\n(\s*)var st = \$\('kdrStart'\)\.value\.replace\('T', ' '\);\n\s*this\.disabled = true;\n\s*api\('setCountRound', ",
      r"""var p = $('kdrPin').value.trim(), btn = this; if (!p) return;
\1var st = $('kdrStart').value.replace('T', ' ');
\1btn.disabled = true;
\1api('verifyAdminPin', p).then(function () { return api('setCountRound', """, required=False)
patch('js/app.js', r"(api\('verifyAdminPin', p\)\.then\(function \(\) \{ return api\('setCountRound', \{ start: st, name: \$\('kdrName'\)\.value \}, S\.user\))\.then\(",
      r"\1; }).then(", required=False)
# ช่องรหัสอื่น ๆ ผ่านเมื่ออยู่ในโหมดแอดมิน (ระบบใส่รหัสให้) / Other PIN boxes pass in admin mode (auto-filled, required=False)
patch('js/app.js', r"(\$\('\w+'\)\.value\.trim\(\)|\b\w+\b) !== ADMIN_PIN\b", r"!adminPinOk(\1)", required=False)
patch('js/app.js', r"(if \(!on\) \{ HT\.mode = false; HT\.sel = \{\}; HT\.pin = '';)(?! ADMIN_PIN = '';)",
      r"\1 ADMIN_PIN = ''; try { sessionStorage.removeItem('pda_admin_pin'); } catch (e) {}", required=False)
_js = open(os.path.join(ROOT, 'js/app.js'), encoding='utf-8').read()
if re.search(r"ADMIN_PIN = '\d+'", _js) or "!== ADMIN_PIN" in _js: failed.append('js/app.js: ยังมีรหัสแอดมินในหน้าเว็บ / PIN still in page')
for rel, need in (('appscript/code.gs', ("getProperty('ADMIN_PIN')", 'setAdminPin: setAdminPin', 'function setAdminPin(', 'adminPinStatus: adminPinStatus', 'function adminPinStatus(', 'verifyAdminPin: verifyAdminPin', 'function verifyAdminPin(')),
                  ('js/app.js', ('function adminPinOk(', "sessionStorage.setItem('pda_admin_pin'", "return api('setCountRound'", "sessionStorage.removeItem('pda_admin_pin')"))):
    _t = open(os.path.join(ROOT, rel), encoding='utf-8').read()
    for x in need:
        if x not in _t: failed.append(rel + ': ' + x)

if failed:
    print('ตั้งค่าไม่สำเร็จ / Could not apply:', *failed, sep='\n  '); sys.exit(1)
