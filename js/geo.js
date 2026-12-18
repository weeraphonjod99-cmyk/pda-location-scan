// ======================= พื้นที่ใช้งาน (GPS geofence) =======================
// แอดมินตั้งพิกัดคลัง + รัศมี (⚙ → 📍 พื้นที่ใช้งาน) → เครื่องที่อยู่นอกรัศมีจะถูกล็อกหน้าจอ ใช้แอปไม่ได้
// เซิร์ฟเวอร์ตรวจซ้ำทุกคำสั่งที่บันทึก (ส่งตำแหน่งล่าสุดที่อยู่ในพื้นที่ไปด้วย) · แอดมินปลดล็อกเครื่องชั่วคราวได้ถึงจบกะ
(function () {
  var GEO = { cfg: storeJson('pda_geo_cfg') || { on: false }, fix: null, state: 'idle', err: '', watch: null, el: null };
  var GRACE_MS = 10 * 60000;   // เคยอยู่ในพื้นที่ภายใน 10 นาที → ยังไม่ล็อกระหว่างรอ GPS (ในอาคาร GPS หลุดบ่อย)
  window.GEO = GEO;

  function dist(lat1, lng1, lat2, lng2) {
    var R = 6371000, rad = Math.PI / 180, dLat = (lat2 - lat1) * rad, dLng = (lng2 - lng1) * rad;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }
  GEO.dist = dist;
  // PDA (เครื่องสแกนของบริษัท) ไม่ต้องตรวจ GPS: ตรวจรุ่นเครื่องอัตโนมัติ (Zebra/Honeywell/Urovo ฯลฯ) หรือแอดมินตั้งให้เครื่องนี้เอง
  var PDA_RE = /\b(TN2\d|TC\d\d|MC\d\d|EC\d\d|ET\d\d|WT\d\d|Zebra|Honeywell|CT\d\d|EDA\d\d|Urovo|DT50|RT40|i6310|M3SM|Newland|MT90|Chainway|C6[0-9]|PM\d\d|Point ?Mobile|Datalogic|Memor|Unitech|EA\d\d)\b/i;
  GEO.pdaModel = PDA_RE.test(navigator.userAgent || '') ? (String(navigator.userAgent).match(PDA_RE) || [''])[0] : (store('pda_geo_pda') || '');
  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) { // Chrome ใหม่ซ่อนรุ่นเครื่องใน userAgent → ถามรุ่นจริง
    navigator.userAgentData.getHighEntropyValues(['model']).then(function (v) {
      var m = v && v.model || '';
      if (m && PDA_RE.test(m)) { GEO.pdaModel = m; store('pda_geo_pda', m); } else if (m) { store('pda_geo_pda', null); if (!PDA_RE.test(navigator.userAgent || '')) GEO.pdaModel = ''; }
      start();
    }, function () {});
  }
  function exempt() { return store('pda_geo_exempt') === '1' || !!GEO.pdaModel; }
  GEO.exempt = exempt;
  function lastOk() { var o = storeJson('pda_geo_ok'); return o && o.t ? o : null; }
  function bypass() { var b = storeJson('pda_geo_bypass'); return b && b.until > Date.now() ? b : null; }
  function shiftEnd() { // จบกะถัดไป 08:00 / 20:00
    var d = new Date(), e = new Date(d); e.setSeconds(0, 0); e.setMinutes(0);
    if (d.getHours() < 8) e.setHours(8); else if (d.getHours() < 20) e.setHours(20); else { e.setDate(e.getDate() + 1); e.setHours(8); }
    return e.getTime();
  }
  function inside(f) { var c = GEO.cfg; return dist(f.lat, f.lng, c.lat, c.lng) - Math.min(f.acc || 0, 300) <= c.r; }

  // แนบไปกับทุกคำสั่งที่ส่งเซิร์ฟเวอร์ (api.js)
  window.geoForApi = function () {
    if (!GEO.cfg.on) return null;
    if (exempt()) return { pin: ADMIN_PIN, pda: GEO.pdaModel || 'manual' };
    var b = bypass(); if (b) return { pin: b.pin };
    return lastOk();
  };

  function locked() {
    if (!GEO.cfg.on || exempt() || bypass()) return false;
    if (GEO.state === 'outside') return true;
    var o = lastOk();
    if (o && Date.now() - o.t < GRACE_MS) return false;
    return GEO.state !== 'inside';
  }

  function onFix(p) {
    var f = { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy || 0), t: Date.now() };
    GEO.fix = f; GEO.err = '';
    if (!GEO.cfg.on) { GEO.state = 'idle'; return paint(); }
    if (inside(f)) { GEO.state = 'inside'; storeJson('pda_geo_ok', f); }
    else GEO.state = 'outside';
    paint();
  }
  function onErr(e) {
    GEO.err = e && e.code === 1 ? 'denied' : e && e.code === 3 ? 'timeout' : 'unavailable';
    if (GEO.state !== 'inside' && GEO.state !== 'outside') GEO.state = 'error';
    paint();
  }
  function start() {
    stop();
    if (!GEO.cfg.on || exempt()) { GEO.state = 'idle'; paint(); return; }
    if (!navigator.geolocation) { GEO.state = 'error'; GEO.err = 'nogps'; paint(); return; }
    if (GEO.state !== 'inside' && GEO.state !== 'outside') GEO.state = 'checking';
    paint();
    GEO.watch = navigator.geolocation.watchPosition(onFix, onErr, { enableHighAccuracy: true, maximumAge: 30000, timeout: 25000 });
  }
  function stop() { if (GEO.watch != null && navigator.geolocation) navigator.geolocation.clearWatch(GEO.watch); GEO.watch = null; }
  GEO.start = start;
  GEO.getOnce = function () {
    return new Promise(function (res, rej) {
      if (!navigator.geolocation) { rej(new Error('เครื่องนี้ไม่รองรับ GPS')); return; }
      navigator.geolocation.getCurrentPosition(function (p) { res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy || 0) }); },
        function (e) { rej(new Error(e && e.code === 1 ? 'ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง' : 'หาตำแหน่งไม่ได้ ลองใหม่')); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 25000 });
    });
  };

  function setCfg(c) {
    var was = JSON.stringify(GEO.cfg);
    GEO.cfg = c && c.on ? { on: true, lat: Number(c.lat), lng: Number(c.lng), r: Number(c.r) || 300 } : { on: false };
    GEO.saved = c && (Number(c.lat) || Number(c.lng)) ? { on: !!c.on, lat: Number(c.lat), lng: Number(c.lng), r: Number(c.r) || 300, by: c.by || '', at: c.at || '' } : null; // ไว้แสดงในหน้าตั้งค่า (แม้ปิดอยู่)
    if (GEO.saved) storeJson('pda_geo_saved', GEO.saved);
    storeJson('pda_geo_cfg', GEO.cfg);
    if (JSON.stringify(GEO.cfg) !== was || (GEO.cfg.on && GEO.watch == null)) start(); else paint();
  }
  GEO.setCfg = setCfg;
  function loadCfg() { api('getGeofence').then(setCfg, function () { /* ออฟไลน์/เซิร์ฟเวอร์รุ่นเก่า → ใช้ค่าที่จำไว้ */ }); }

  function errText() {
    if (GEO.err === 'denied') return 'ยังไม่ได้อนุญาตให้แอปใช้ตำแหน่ง<br><span class="small">iPhone: ตั้งค่า → ความเป็นส่วนตัวและความปลอดภัย → บริการหาตำแหน่ง → เปิด และ Safari → "ขณะใช้แอป" แล้วกด "ตรวจใหม่" · Android/Chrome: แตะไอคอนหน้า URL → สิทธิ์ → ตำแหน่ง → อนุญาต</span>';
    if (GEO.err === 'nogps') return 'เครื่องนี้ไม่รองรับการหาตำแหน่ง — ให้แอดมินปลดล็อก';
    if (GEO.err === 'timeout') return 'หาตำแหน่งไม่ได้ (สัญญาณ GPS อ่อน) — ลองออกไปใกล้ประตู/หน้าต่าง แล้วกด "ตรวจใหม่"';
    return 'หาตำแหน่งไม่ได้ — เปิด GPS / บริการหาตำแหน่ง แล้วกด "ตรวจใหม่"';
  }
  function paint() {
    var lk = locked();
    document.documentElement.classList.toggle('geo-locked', lk);
    if (!lk) { if (GEO.el) { GEO.el.remove(); GEO.el = null; } return; }
    if (!GEO.el) { GEO.el = document.createElement('div'); GEO.el.id = 'geoLock'; GEO.el.className = 'geo-lock'; document.body.appendChild(GEO.el); }
    var f = GEO.fix, msg;
    if (GEO.state === 'outside' && f) {
      var d = dist(f.lat, f.lng, GEO.cfg.lat, GEO.cfg.lng);
      msg = '<div class="geo-ico">🚫</div><h2>อยู่นอกพื้นที่ปฏิบัติงาน</h2><p>ใช้แอปได้เฉพาะในบริเวณคลัง (รัศมี ' + GEO.cfg.r + ' ม.)</p>' +
        '<p class="small">ตอนนี้ห่างจากคลังประมาณ <b>' + (d >= 1000 ? (d / 1000).toFixed(1) + ' กม.' : Math.round(d) + ' ม.') + '</b> · ความแม่นยำ GPS ±' + f.acc + ' ม.</p>';
    } else if (GEO.state === 'error') msg = '<div class="geo-ico">📍</div><h2>ตรวจตำแหน่งไม่ได้</h2><p>' + errText() + '</p>';
    else msg = '<div class="geo-ico">📍</div><h2>กำลังตรวจตำแหน่ง…</h2><p class="small">แอปนี้ใช้ได้เฉพาะในพื้นที่ปฏิบัติงาน — ถ้าเครื่องถาม ให้กด "อนุญาต" ใช้ตำแหน่ง</p>';
    GEO.el.innerHTML = '<div class="geo-card">' + msg +
      '<div class="actions"><button class="btn primary" id="geoRetry">🔄 ตรวจใหม่</button><button class="btn" id="geoAdm">🔓 แอดมินปลดล็อก</button></div></div>';
    document.getElementById('geoRetry').onclick = function () { GEO.state = 'checking'; GEO.err = ''; start(); };
    document.getElementById('geoAdm').onclick = function () {
      var pin = prompt('รหัสแอดมิน — ปลดล็อกเครื่องนี้ถึงจบกะ');
      if (pin == null) return;
      if (String(pin).trim() !== ADMIN_PIN) { toast('รหัสแอดมินไม่ถูกต้อง', 2500); return; }
      storeJson('pda_geo_bypass', { until: shiftEnd(), pin: String(pin).trim() });
      toast('🔓 ปลดล็อกเครื่องนี้ถึงจบกะแล้ว', 3000); paint();
    };
  }
  // ล็อกอยู่ → กันปุ่มกด/สแกนเนอร์ (DataWedge พิมพ์เข้าช่องที่โฟกัสอยู่)
  ['keydown', 'keypress', 'input', 'paste'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      if (!document.documentElement.classList.contains('geo-locked')) return;
      if (e.target && e.target.closest && e.target.closest('#geoLock')) return;
      e.stopPropagation(); e.preventDefault();
    }, true);
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { paint(); if (GEO.cfg.on && GEO.watch == null) start(); } });
  setInterval(function () { paint(); }, 60000);
  setInterval(loadCfg, 10 * 60000);

  // ⚙ ตั้งค่าพื้นที่ใช้งาน (แอดมิน)
  function savedHtml(sv) {
    if (!sv) return '<div class="geo-saved muted small">ยังไม่ได้บันทึกตำแหน่งคลัง</div>';
    var ll = sv.lat.toFixed(6) + ',' + sv.lng.toFixed(6), f = GEO.fix;
    return '<div class="geo-saved"><div><b>📌 ตำแหน่งที่บันทึกไว้</b> · ' + (sv.on ? '<b style="color:#15803d">🟢 เปิดล็อกอยู่</b>' : '<span class="muted">⚪ ปิดอยู่</span>') + '</div>' +
      '<div class="small">' + ll + ' · รัศมี <b>' + sv.r + ' ม.</b>' + (sv.by || sv.at ? ' · บันทึกโดย ' + esc(sv.by || '-') + ' ' + esc(String(sv.at || '').slice(0, 16)) : '') + '</div>' +
      (f ? '<div class="small">เครื่องนี้ห่างจากจุดนี้ ' + Math.round(dist(f.lat, f.lng, sv.lat, sv.lng)) + ' ม. (±' + f.acc + ' ม.)</div>' : '') +
      '<div class="geo-map" id="gfMap"></div>' +
      '<div class="small muted geo-leg"><span class="geo-lg geo-lg-r"></span> พื้นที่ใช้งาน (รัศมี ' + sv.r + ' ม.) · <span class="geo-lg geo-lg-p"></span> ค่าที่กำลังแก้ (ยังไม่บันทึก) · <span class="geo-lg geo-lg-me"></span> เครื่องนี้</div>' +
      '<a class="small" href="https://www.google.com/maps/search/?api=1&query=' + ll + '" target="_blank" rel="noopener">เปิดใน Google Maps ↗</a></div>';
  }
  // แผนที่ + วงรัศมี (Leaflet + OpenStreetMap / ภาพดาวเทียม) · โหลดไม่ได้ → ใช้ Google Maps แบบฝัง (ไม่มีวง)
  var LF = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.';
  function loadLeaflet() {
    if (window.L && L.map) return Promise.resolve();
    if (!document.querySelector('link[data-lf]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = LF + 'css'; l.setAttribute('data-lf', '1'); document.head.appendChild(l); }
    return loadScriptOnce(LF + 'js');
  }
  function drawMap(sv) {
    var el = $('gfMap'); if (!el || !sv) return;
    if (GEO.map) { try { GEO.map.remove(); } catch (e) {} GEO.map = null; }
    loadLeaflet().then(function () {
      if (!$('gfMap') || $('gfMap') !== el) return;
      var c = [sv.lat, sv.lng], m = L.map(el, { zoomControl: true, attributionControl: true }).setView(c, 16);
      var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' });
      var sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: '© Esri' });
      sat.addTo(m); L.control.layers({ 'ดาวเทียม': sat, 'แผนที่': osm }, null, { position: 'topright' }).addTo(m);
      var circ = L.circle(c, { radius: sv.r, color: '#2563eb', weight: 2, fillColor: '#3b82f6', fillOpacity: 0.15 }).addTo(m);
      L.marker(c).addTo(m).bindTooltip('จุดที่บันทึก');
      if (GEO.fix) L.circleMarker([GEO.fix.lat, GEO.fix.lng], { radius: 7, color: '#fff', weight: 2, fillColor: '#16a34a', fillOpacity: 1 }).addTo(m).bindTooltip('เครื่องนี้ (±' + GEO.fix.acc + ' ม.)');
      m.fitBounds(circ.getBounds(), { padding: [12, 12] });
      GEO.map = m; GEO.preview = null; previewMap();
      setTimeout(function () { try { m.invalidateSize(); } catch (e) {} }, 300);
    }, function () {
      if ($('gfMap') === el) el.outerHTML = '<iframe class="geo-map" loading="lazy" referrerpolicy="no-referrer" src="https://maps.google.com/maps?q=' + sv.lat + ',' + sv.lng + '&z=17&output=embed"></iframe>';
    });
  }
  // แก้พิกัด/รัศมีในช่อง → แสดงวงประ (ยังไม่บันทึก) ให้เห็นก่อนกดบันทึก
  function previewMap() {
    var m = GEO.map, sv = GEO.saved; if (!m || !$('gfLat')) return;
    var lat = Number($('gfLat').value), lng = Number($('gfLng').value), r = Number($('gfR').value);
    if (GEO.preview) { m.removeLayer(GEO.preview); GEO.preview = null; }
    if (!(isFinite(lat) && isFinite(lng) && (lat || lng) && r >= 30)) return;
    if (sv && Math.abs(lat - sv.lat) < 1e-7 && Math.abs(lng - sv.lng) < 1e-7 && r === sv.r) return;
    GEO.preview = L.circle([lat, lng], { radius: r, color: '#f97316', weight: 2, dashArray: '6 6', fillOpacity: 0.05 }).addTo(m);
    try { m.fitBounds(GEO.preview.getBounds().extend([sv.lat, sv.lng]), { padding: [12, 12] }); } catch (e) {}
  }
  window.openGeoSettings = function () {
    if (!adminOn()) { adminAsk(function () { openGeoSettings(); }); return; } // เฉพาะแอดมิน
    adminTouch();
    var sv = GEO.saved || storeJson('pda_geo_saved');
    var c = sv || storeJson('pda_geo_last') || { lat: '', lng: '', r: 300 };
    openModal('<h3>📍 พื้นที่ใช้งาน (GPS)</h3>' +
      '<div id="gfSaved">' + savedHtml(sv) + '</div>' +
      '<p class="small muted">เปิดแล้ว เครื่องที่อยู่นอกรัศมีจะใช้แอปไม่ได้ (ล็อกหน้าจอ + เซิร์ฟเวอร์ไม่รับการบันทึก) · แนะนำให้ยืนในคลังแล้วกด "ใช้ตำแหน่งปัจจุบัน" · ในอาคาร GPS อาจคลาด 50–200 ม. ควรตั้งรัศมีเผื่อ</p>' +
      '<label class="chk"><input type="checkbox" id="gfOn"' + (GEO.cfg.on ? ' checked' : '') + '> เปิดใช้การล็อกพื้นที่</label>' +
      '<div class="form-grid"><label>ละติจูด <input id="gfLat" class="field" inputmode="decimal" value="' + esc(c.lat === '' ? '' : String(c.lat)) + '"></label>' +
      '<label>ลองจิจูด <input id="gfLng" class="field" inputmode="decimal" value="' + esc(c.lng === '' ? '' : String(c.lng)) + '"></label>' +
      '<label>รัศมี (เมตร) <input id="gfR" class="field" type="number" min="30" max="20000" value="' + esc(String(c.r || 300)) + '"></label></div>' +
      '<div class="actions wrap"><button class="btn" id="gfHere">📍 ใช้ตำแหน่งปัจจุบัน</button></div>' +
      '<label class="chk"><input type="checkbox" id="gfPda"' + (exempt() ? ' checked' : '') + (GEO.pdaModel ? ' disabled' : '') + '> เครื่องนี้เป็น PDA — ไม่ต้องตรวจ GPS' +
        (GEO.pdaModel ? ' <span class="small muted">(ตรวจพบรุ่น ' + esc(GEO.pdaModel) + ' อัตโนมัติ)</span>' : '') + '</label>' +
      '<div id="gfOut" class="small muted"></div>' +
      '<label>🔒 รหัสแอดมิน</label><input id="gfPin" class="field" type="password" inputmode="numeric" autocomplete="off">' +
      '<div class="actions"><button class="btn primary" id="gfSave">บันทึก</button><button class="btn" id="mCancel">ปิด</button></div>');
    $('mCancel').onclick = closeModal;
    drawMap(sv);
    ['gfLat', 'gfLng', 'gfR'].forEach(function (id) { $(id).addEventListener('input', previewMap); });
    api('getGeofence').then(function (d) {
      var was = JSON.stringify(GEO.saved); setCfg(d);
      if ($('gfSaved') && JSON.stringify(GEO.saved) !== was) { $('gfSaved').innerHTML = savedHtml(GEO.saved); drawMap(GEO.saved); }
    }, function () {});
    var f = GEO.fix;
    if (f && GEO.cfg.on) $('gfOut').innerHTML = 'เครื่องนี้ห่างจากจุดที่ตั้งไว้ ' + Math.round(dist(f.lat, f.lng, GEO.cfg.lat, GEO.cfg.lng)) + ' ม. (±' + f.acc + ' ม.) — ' + (inside(f) ? '✅ อยู่ในพื้นที่' : '🚫 นอกพื้นที่');
    $('gfHere').onclick = function () {
      var b = this; b.disabled = true; $('gfOut').textContent = 'กำลังหาตำแหน่ง…';
      GEO.getOnce().then(function (p) {
        b.disabled = false; $('gfLat').value = p.lat.toFixed(6); $('gfLng').value = p.lng.toFixed(6); previewMap();
        $('gfOut').innerHTML = '✅ ได้ตำแหน่งแล้ว (ความแม่นยำ ±' + p.acc + ' ม.)' + (p.acc > 100 ? ' — <b>ยังไม่แม่น</b> รอสักครู่แล้วกดอีกครั้ง' : '');
      }, function (e) { b.disabled = false; $('gfOut').textContent = '✖ ' + e.message; });
    };
    $('gfSave').onclick = function () {
      var on = $('gfOn').checked, cfg = { on: on, lat: Number($('gfLat').value), lng: Number($('gfLng').value), r: Number($('gfR').value) };
      if (on && (!isFinite(cfg.lat) || !isFinite(cfg.lng) || !$('gfLat').value.trim() || !$('gfLng').value.trim())) { toast('ใส่พิกัดก่อน (หรือกด "ใช้ตำแหน่งปัจจุบัน")', 3000); return; }
      if (on && !(cfg.r >= 30 && cfg.r <= 20000)) { toast('รัศมีต้อง 30–20000 เมตร', 3000); return; }
      var b = this; b.disabled = true;
      if (!GEO.pdaModel && $('gfPin').value.trim() === ADMIN_PIN) store('pda_geo_exempt', $('gfPda').checked ? '1' : null);
      api('setGeofence', cfg, S.user || '', $('gfPin').value.trim()).then(function (d) {
        if (d.on) storeJson('pda_geo_last', { lat: d.lat, lng: d.lng, r: d.r });
        setCfg(d); start(); b.disabled = false; $('gfPin').value = '';
        $('gfSaved').innerHTML = savedHtml(GEO.saved); drawMap(GEO.saved); $('gfSaved').scrollIntoView({ block: 'start', behavior: 'smooth' });
        toast(d.on ? '📍 เปิดล็อกพื้นที่แล้ว (รัศมี ' + d.r + ' ม.)' : 'ปิดล็อกพื้นที่แล้ว', 3000);
      }, function (e) { b.disabled = false; toast(e.message, 4000); });
    };
  };

  start(); loadCfg();
})();
