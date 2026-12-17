// ของเราเอง: เมนูโหมดแอดมิน + เปลี่ยนรหัสแอดมินจากในแอป / Our own: admin menu + change the admin PIN in the app
(function () {
  function changePin() {
    openModal('<h3>🔑 เปลี่ยนรหัสแอดมิน / Change admin PIN</h3>' +
      '<label>รหัสเดิม / Current PIN</label><input id="cpOld" class="field" type="password" inputmode="numeric" autocomplete="off">' +
      '<label>รหัสใหม่ (ตัวเลข 4–12 หลัก) / New PIN (4–12 digits)</label><input id="cpNew" class="field" type="password" inputmode="numeric" autocomplete="off">' +
      '<label>ใส่รหัสใหม่อีกครั้ง / Repeat new PIN</label><input id="cpNew2" class="field" type="password" inputmode="numeric" autocomplete="off">' +
      '<div class="actions"><button class="btn primary" id="cpOk">บันทึก / Save</button><button class="btn" id="mCancel">ยกเลิก / Cancel</button></div>');
    $('mCancel').onclick = closeModal;
    $('cpOk').onclick = function () {
      var o = $('cpOld').value.trim(), n = $('cpNew').value.trim(), btn = this;
      if (!/^\d{4,12}$/.test(n)) { beep(false); toast('รหัสใหม่ต้องเป็นตัวเลข 4–12 หลัก / New PIN must be 4–12 digits', 3000); return; }
      if (n !== $('cpNew2').value.trim()) { beep(false); toast('รหัสใหม่ 2 ช่องไม่ตรงกัน / The new PINs do not match', 3000); return; }
      btn.disabled = true;
      api('setAdminPin', o, n).then(function () {
        ADMIN_PIN = n; try { sessionStorage.setItem('pda_admin_pin', n); } catch (e) {}
        closeModal(); toast('✅ เปลี่ยนรหัสแอดมินแล้ว ใช้รหัสใหม่ทุกเครื่อง / Admin PIN changed for all devices', 4000);
      }, function (err) { btn.disabled = false; beep(false); toast(err.message, 3500); });
    };
  }
  function menu() {
    if (!adminOn()) { adminAsk(function () { toast('🔓 เข้าโหมดแอดมินแล้ว / Admin mode on', 2500); }); return; }
    openModal('<h3>🔓 โหมดแอดมิน / Admin mode</h3>' +
      '<div class="actions"><button class="btn" id="amChg">🔑 เปลี่ยนรหัสแอดมิน / Change PIN</button>' +
      '<button class="btn danger" id="amExit">ออกจากโหมดแอดมิน / Exit admin</button><button class="btn" id="mCancel">ปิด / Close</button></div>');
    $('mCancel').onclick = closeModal;
    $('amChg').onclick = changePin;
    $('amExit').onclick = function () { closeModal(); adminSet(false); toast('ออกจากโหมดแอดมินแล้ว / Admin mode off'); };
  }
  window.adminToggle = menu;
  function wire() { var b = document.getElementById('btnAdmin'); if (b) b.onclick = menu; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire); else wire();
  window.addEventListener('load', wire);
})();
