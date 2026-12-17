// ======================= เชื่อมต่อ Apps Script API =======================
// ส่ง POST แบบ text/plain (ไม่เกิด CORS preflight) → Apps Script ตอบ JSON { ok, data | error }

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value);
  } catch (e) { return null; }
}

function storeJson(key, value) {
  if (value === undefined) {
    try { return JSON.parse(store(key) || 'null'); } catch (e) { return null; }
  }
  store(key, value === null ? null : JSON.stringify(value));
}

function apiUrl() {
  return store('pda_api_url') || (window.PDA_CONFIG && window.PDA_CONFIG.API_URL) || '';
}

function withNonce(url) {
  return url + (url.indexOf('?') >= 0 ? '&' : '?') + '_r=' + Date.now() + Math.random().toString(36).slice(2, 8);
}

// Apps Script ตอบข้อความตามภาษาบัญชี Google ของเจ้าของ (อาจเป็นภาษาจีน) — แปลงเรื่องสิทธิ์ให้อ่านง่าย
function friendlyError(msg) {
  if (/googleapis\.com\/auth\/drive/i.test(msg)) {
    return 'ระบบยังไม่ได้รับสิทธิ์ Google Drive สำหรับเก็บรูป — ผู้ดูแลต้องเปิด Google Sheet แล้วกดเมนู PDA Scan → ตั้งค่าเริ่มต้น → อนุญาต (รูปจะรอส่งในเครื่องจนกว่าจะอนุญาต)';
  }
  if (/googleapis\.com\/auth\/|authorization is required|权限|permission/i.test(msg)) {
    return 'ระบบยังไม่ได้รับอนุญาตจากเจ้าของ — ผู้ดูแลต้องเปิด Google Sheet แล้วกดเมนู PDA Scan → ตั้งค่าเริ่มต้น → อนุญาต';
  }
  return msg;
}

function api(action) {
  var args = Array.prototype.slice.call(arguments, 1);
  var url = apiUrl();
  if (!url) return Promise.reject(new Error('ยังไม่ได้ตั้งค่า API URL (กด ⚙)'));
  // action ที่แค่อ่านข้อมูล (get*/list*) ลองใหม่อัตโนมัติ 1 ครั้งเมื่อเน็ตหลุด/ช้า — มือถือสลับ 5G/Wi-Fi มักหลุดชั่วคราว
  var retryable = /^(get|list|load|check|ping)/i.test(action);
  function once() {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timedOut = false;
    var timer = ctrl && setTimeout(function () { timedOut = true; ctrl.abort(); }, 45000);
    return fetch(withNonce(url), {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: action, args: args, geo: (typeof geoForApi === 'function' ? geoForApi() : null), auth: store('pda_user_tok') || '' }),
      redirect: 'follow',
      cache: 'no-store',
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.text().then(function (text) {
        try { return JSON.parse(text); } catch (e) { throw new Error('เซิร์ฟเวอร์ตอบกลับผิดรูปแบบ (HTTP ' + res.status + ')'); }
      });
    }, function () {
      var err = new Error(timedOut ? 'เซิร์ฟเวอร์ตอบช้าเกินไป ลองใหม่อีกครั้ง' : 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ต');
      err.network = true;
      throw err;
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      return res;
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  // คนส่งพร้อมกันเยอะ → Apps Script ตอบ "หมดเวลาการล็อก" (คำสั่งยังไม่ได้ทำงานเลย) → รอแล้วลองใหม่เองได้อย่างปลอดภัย
  function busy(res) { return res && !res.ok && /lock|ล็อก|锁/i.test(String(res.error || '')); }
  function run(tries) {
    return once().then(null, function (err) {
      if (!(err && err.network && retryable)) throw err;
      return wait(1500).then(once);
    }).then(function (res) {
      if (busy(res) && tries > 0) return wait(2500 + Math.random() * 2500).then(function () { return run(tries - 1); });
      return res;
    });
  }
  return run(2).then(function (res) {
    if (!res.ok) {
      if (busy(res)) { var be = new Error('เซิร์ฟเวอร์กำลังยุ่ง (มีหลายคนส่งข้อมูลพร้อมกัน) — ระบบจะส่งให้อีกครั้งอัตโนมัติ'); be.busy = true; throw be; }
      throw new Error(friendlyError(res.error || 'เกิดข้อผิดพลาด'));
    }
    return res.data;
  });
}
