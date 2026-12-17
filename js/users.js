// ======================= ผู้ใช้: เข้าสู่ระบบ (ชื่อ + PIN) + Admin panel จัดการผู้ใช้ =======================
// แอดมินเปิด "บังคับล็อกอิน" → ทุกคนต้องเลือกชื่อจากทะเบียน + ใส่ PIN · ยังไม่เปิด → พิมพ์ชื่อเองได้เหมือนเดิม
(function () {
  var U = { list: storeJson('pda_users_list') || { required: false, users: [] } };
  window.USERS = U;
  var ROLE_TXT = { staff: 'พนักงาน', lead: 'หัวหน้า', admin: 'แอดมิน' };
  function roleBadge(r) { return '<span class="u-role u-' + (r || 'staff') + '">' + (ROLE_TXT[r] || ROLE_TXT.staff) + '</span>'; }
  function required() { return !!(U.list && U.list.required); }
  function token() { return store('pda_user_tok') || ''; }
  function tokOk() { var t = token().split('|'); return t.length === 3 && Number(t[1]) > Date.now(); }
  window.userRole = function () { return S.user && token() ? (store('pda_user_role') || 'staff') : ''; };

  function loadList() {
    return api('getUserList').then(function (d) {
      U.list = d || { required: false, users: [] }; storeJson('pda_users_list', U.list);
      check();
    }, function () { /* ออฟไลน์ → ใช้รายชื่อที่จำไว้ */ });
  }
  // บังคับล็อกอิน: ยังไม่ได้ล็อกอิน / token หมดอายุ / ถูกปิดใช้งาน → ต้องเข้าสู่ระบบใหม่
  function check() {
    if (!required()) return;
    var me = S.user && U.list.users.filter(function (u) { return u.name.toUpperCase() === String(S.user).toUpperCase(); })[0];
    if (S.user && (!tokOk() || !me)) {
      S.user = ''; store('pda_user', null); store('pda_user_tok', null); store('pda_user_role', null); render();
      if (!me && S.user !== undefined) toast('👤 กรุณาเข้าสู่ระบบด้วยชื่อในทะเบียน + PIN', 3500);
    }
    if (!S.user && !document.querySelector('#modal .u-login')) openUserModal();
  }

  var origOpen = window.openUserModal, origLogout = window.logout;
  window.logout = function () {
    store('pda_user_tok', null); store('pda_user_role', null);
    if (required()) try { sessionStorage.removeItem('pda_admin_until'); } catch (e) {} // คนถัดไปไม่ได้สิทธิ์แอดมินต่อ
    origLogout();
  };
  window.openUserModal = function () {
    if (!required()) return origOpen();
    var loggedIn = !!(S.user && tokOk()), sel = '', q = '';
    if (!openUserModal.loading) { openUserModal.loading = true; loadList().then(function () { openUserModal.loading = false; }); } // อัปเดตรายชื่อ/สถานะ PIN ล่าสุด
    function listHtml() {
      var k = q.trim().toUpperCase(), us = U.list.users.filter(function (u) { return !k || u.name.toUpperCase().indexOf(k) >= 0; });
      return us.slice(0, 60).map(function (u) {
        return '<button type="button" class="u-pick' + (u.name === sel ? ' on' : '') + '" data-un="' + esc(u.name) + '">' + esc(u.name) + (u.role !== 'staff' ? ' ' + roleBadge(u.role) : '') + '</button>';
      }).join('') + (us.length > 60 ? '<div class="small muted">… พิมพ์ค้นหาเพื่อดูเพิ่ม (' + us.length + ' คน)</div>' : '') + (!us.length ? '<div class="small muted">ไม่พบชื่อ — ติดต่อแอดมินให้เพิ่มชื่อ</div>' : '');
    }
    openModal('<div class="u-login"><h3>👤 ' + (loggedIn ? 'ผู้ใช้: ' + esc(S.user) + ' ' + roleBadge(userRole()) : 'เข้าสู่ระบบ') + '</h3>' +
      (loggedIn ? '<p class="small muted">เปลี่ยนผู้ใช้: เลือกชื่อแล้วใส่ PIN · เลิกงานแล้วกด "จบงาน" ให้คนถัดไปเข้าสู่ระบบเอง</p>' : '<p class="small muted">เลือกชื่อของตัวเอง แล้วใส่ PIN</p>') +
      '<input id="uQ" class="field" placeholder="🔍 ค้นหาชื่อ / รหัสพนักงาน" autocomplete="off">' +
      '<div id="uList" class="u-list">' + listHtml() + '</div>' +
      '<div id="uPwBox" style="display:none"><div id="uSel" class="u-sel"></div>' +
        '<label id="uPwLb">PIN</label><input id="uPw" class="field big" type="password" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="••••">' +
        '<div id="uNew" style="display:none"><label>ยืนยัน PIN ใหม่</label><input id="uPw2" class="field big" type="password" inputmode="numeric" autocomplete="off" maxlength="6"></div>' +
        '<div id="uErr" class="small err-text"></div></div>' +
      '<div class="actions">' + (loggedIn ? '<button class="btn" id="mCancel">ปิด</button>' : '') + '<button class="btn primary" id="uGo" disabled>เข้าสู่ระบบ</button></div>' +
      (loggedIn ? '<hr class="sep"><button class="btn danger logout-btn" id="uLogout">🚪 จบงาน (ออกจากระบบ)</button>' : '') + '</div>', !loggedIn);
    var newMode = false;
    function bind() {
      Array.prototype.forEach.call(document.querySelectorAll('#uList [data-un]'), function (b) {
        b.onclick = function () {
          sel = b.getAttribute('data-un'); newMode = false;
          var u = U.list.users.filter(function (x) { return x.name === sel; })[0];
          $('uList').innerHTML = listHtml(); bind();
          $('uPwBox').style.display = ''; $('uSel').innerHTML = 'ชื่อ: <b>' + esc(sel) + '</b>';
          $('uErr').textContent = ''; $('uPw').value = ''; $('uPw2').value = '';
          if (u && !u.has_pin) setNew(); else { $('uNew').style.display = 'none'; $('uPwLb').textContent = 'PIN'; }
          $('uGo').disabled = false; setTimeout(function () { $('uPw').focus(); }, 50);
        };
      });
    }
    function setNew() { newMode = true; $('uNew').style.display = ''; $('uPwLb').textContent = 'ตั้ง PIN ใหม่ (ตัวเลข 4–6 หลัก) — ใช้ครั้งแรก'; }
    bind();
    $('uQ').oninput = function () { q = this.value; $('uList').innerHTML = listHtml(); bind(); };
    if ($('mCancel')) $('mCancel').onclick = closeModal;
    if ($('uLogout')) $('uLogout').onclick = window.logout;
    $('uPw').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); if (newMode) $('uPw2').focus(); else $('uGo').click(); } });
    $('uPw2').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('uGo').click(); } });
    $('uGo').onclick = function () {
      if (!sel) return;
      var p = $('uPw').value.trim(), b = this;
      if (newMode) {
        if (!/^\d{4,6}$/.test(p)) { $('uErr').textContent = 'PIN ต้องเป็นตัวเลข 4–6 หลัก'; return; }
        if (p !== $('uPw2').value.trim()) { $('uErr').textContent = 'PIN ทั้งสองช่องไม่ตรงกัน'; return; }
      } else if (!p) { $('uErr').textContent = 'ใส่ PIN'; return; }
      b.disabled = true; b.textContent = 'กำลังตรวจ…'; $('uErr').textContent = '';
      api('userLogin', sel, newMode ? '' : p, S.device || '', newMode ? p : '').then(function (d) {
        b.disabled = false; b.textContent = 'เข้าสู่ระบบ';
        if (d && d.need_pin) { setNew(); $('uPw').value = ''; $('uPw').focus(); $('uErr').textContent = 'ยังไม่ได้ตั้ง PIN — ตั้ง PIN ของตัวเองก่อน'; return; }
        S.user = d.name; store('pda_user', d.name); store('pda_user_tok', d.token); store('pda_user_role', d.role);
        if (d.role === 'admin' && window.adminTouch) adminTouch();
        closeModal(); render(); toast('👋 สวัสดี ' + d.name, 2000); loadList();
      }, function (e) { b.disabled = false; b.textContent = 'เข้าสู่ระบบ'; $('uErr').textContent = e.message; $('uPw').value = ''; $('uPw').focus(); beep(false); });
    };
  };

  // เซิร์ฟเวอร์แจ้งว่าต้องเข้าสู่ระบบ → เปิดหน้าล็อกอิน
  var origApi = window.api;
  window.api = function () {
    return origApi.apply(null, arguments).then(null, function (e) {
      if (e && /^👤/.test(e.message || '')) { U.list.required = true; store('pda_user_tok', null); setTimeout(function () { if (document.querySelector('#modal .u-login')) return; S.user = ''; store('pda_user', null); render(); openUserModal(); }, 0); }
      throw e;
    });
  };

  // ===================== Admin panel =====================
  var AP = { tab: 'users', data: null, q: '', edit: null, st: null, from: '', to: '' };
  function pin() { return ADMIN_PIN; }
  window.openUserAdmin = function () {
    if (!adminOn()) { adminAsk(function () { openUserAdmin(); }); return; }
    adminTouch(); AP.edit = null; paintAdmin();
    api('adminListUsers', pin()).then(function (d) { AP.data = d; U.list.required = d.required; paintAdmin(); }, function (e) { toast(e.message, 4000); });
  };
  function tabs() {
    return '<div class="seg u-tabs">' + [['users', '👥 ผู้ใช้'], ['import', '📥 นำเข้าชื่อ'], ['stats', '📊 สถิติ']].map(function (t) {
      return '<button type="button" data-ut="' + t[0] + '" class="' + (AP.tab === t[0] ? 'active' : '') + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function usersHtml() {
    var d = AP.data;
    if (!d) return '<div class="small muted">กำลังโหลด…</div>';
    var k = AP.q.trim().toUpperCase(), us = d.users.filter(function (u) { return !k || u.name.toUpperCase().indexOf(k) >= 0; });
    var nAdm = d.users.filter(function (u) { return u.active && u.role === 'admin'; }).length;
    return '<div class="u-req ' + (d.required ? 'on' : '') + '"><div><b>' + (d.required ? '🔐 บังคับล็อกอิน: เปิดอยู่' : '🔓 บังคับล็อกอิน: ปิดอยู่') + '</b><div class="small muted">' +
        (d.required ? 'ทุกคนต้องเลือกชื่อ + ใส่ PIN ก่อนใช้แอป · เซิร์ฟเวอร์ไม่รับการบันทึกจากคนที่ไม่ได้ล็อกอิน' : 'ตอนนี้ยังพิมพ์ชื่อเองได้ · เพิ่ม/นำเข้าผู้ใช้ให้ครบ และมีแอดมินอย่างน้อย 1 คน แล้วค่อยเปิด') + '</div></div>' +
        '<button class="btn ' + (d.required ? '' : 'primary') + '" id="uReq">' + (d.required ? 'ปิด' : 'เปิดบังคับ') + '</button></div>' +
      '<div class="kdf-bar"><input id="uaQ" class="field" placeholder="🔍 ค้นหาชื่อ" value="' + esc(AP.q) + '"><button class="btn primary" id="uAdd">＋ เพิ่มผู้ใช้</button></div>' +
      '<div class="small muted">ทั้งหมด ' + d.users.length + ' คน · ใช้งาน ' + d.users.filter(function (u) { return u.active; }).length + ' · แอดมิน ' + nAdm + ' · ยังไม่ตั้ง PIN ' + d.users.filter(function (u) { return !u.has_pin; }).length + '</div>' +
      (AP.edit ? editHtml() : '') +
      '<div class="u-tbl">' + us.map(function (u) {
        return '<div class="u-row' + (u.active ? '' : ' off') + '"><div class="u-main"><b>' + esc(u.name) + '</b> ' + roleBadge(u.role) + (u.active ? '' : ' <span class="u-role u-off">ปิดใช้งาน</span>') + (u.has_pin ? '' : ' <span class="u-role u-nopin">ยังไม่ตั้ง PIN</span>') +
          '<div class="small muted">ใช้ล่าสุด: ' + (u.last_at ? esc(String(u.last_at).slice(0, 16)) + (u.last_device ? ' · เครื่อง ' + esc(u.last_device) : '') : '—') + (u.note ? ' · ' + esc(u.note) : '') + '</div></div>' +
          '<div class="u-act"><button class="btn small" data-ue="' + esc(u.name) + '">✏️ แก้</button></div></div>';
      }).join('') + (us.length ? '' : '<div class="small muted">ยังไม่มีผู้ใช้ — กด "＋ เพิ่มผู้ใช้" หรือแท็บ "📥 นำเข้าชื่อ"</div>') + '</div>';
  }
  function editHtml() {
    var e = AP.edit, isNew = !e.old_name;
    return '<div class="u-edit"><h4>' + (isNew ? '＋ เพิ่มผู้ใช้' : '✏️ แก้ผู้ใช้ ' + esc(e.old_name)) + '</h4>' +
      '<div class="form-grid"><label>ชื่อ / รหัสพนักงาน <input id="ueName" class="field" value="' + esc(e.name || '') + '" autocomplete="off"></label>' +
      '<label>สิทธิ์ <select id="ueRole" class="field">' + ['staff', 'lead', 'admin'].map(function (r) { return '<option value="' + r + '"' + ((e.role || 'staff') === r ? ' selected' : '') + '>' + ROLE_TXT[r] + '</option>'; }).join('') + '</select></label>' +
      '<label>' + (isNew ? 'PIN (เว้นว่าง = ให้ตั้งเองตอนเข้าครั้งแรก)' : 'PIN ใหม่ (เว้นว่าง = ไม่เปลี่ยน)') + ' <input id="ueNewPw" class="field" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password"></label>' +
      '<label>หมายเหตุ <input id="ueNote" class="field" value="' + esc(e.note || '') + '"></label></div>' +
      '<label class="chk"><input type="checkbox" id="ueAct"' + (e.active !== false ? ' checked' : '') + '> เปิดใช้งาน</label>' +
      (isNew ? '' : '<label class="chk"><input type="checkbox" id="ueReset"> รีเซ็ต PIN (ให้ผู้ใช้ตั้งใหม่ตอนเข้าสู่ระบบครั้งถัดไป)</label>') +
      '<div class="small muted">สิทธิ์: พนักงาน/หัวหน้า = ใช้งานปกติ · แอดมิน = เข้าโหมดแอดมินอัตโนมัติเมื่อล็อกอิน + จัดการผู้ใช้</div>' +
      '<div class="actions">' + (isNew ? '' : '<button class="btn danger" id="ueDel">🗑 ลบ</button>') + '<button class="btn" id="ueX">ยกเลิก</button><button class="btn primary" id="ueOk">บันทึก</button></div></div>';
  }
  function importHtml() {
    if (!AP.names) return '<div class="small muted">กำลังโหลดชื่อที่เคยใช้ในระบบ…</div>';
    var have = {}; (AP.data ? AP.data.users : []).forEach(function (u) { have[u.name.toUpperCase()] = 1; });
    var ns = AP.names.filter(function (n) { return !have[n.toUpperCase()] && n.length >= 2 && !/^[0\-._\s]+$/.test(n); });
    return '<p class="small muted">ชื่อที่เคยสแกน/นับในระบบแต่ยังไม่อยู่ในทะเบียน ' + ns.length + ' ชื่อ · นำเข้าเป็น "พนักงาน" ยังไม่มี PIN (ตั้งเองตอนเข้าสู่ระบบครั้งแรก) · ชื่อทดสอบ/ชื่อพิมพ์ผิดไม่ต้องติ๊ก</p>' +
      (ns.length ? '<label class="chk"><input type="checkbox" id="uiAll"> เลือกทั้งหมด</label><div class="u-imp">' + ns.map(function (n) { return '<label class="chk"><input type="checkbox" class="uiN" value="' + esc(n) + '"> ' + esc(n) + '</label>'; }).join('') + '</div>' +
        '<div class="actions"><button class="btn primary" id="uiGo">📥 นำเข้าที่เลือก</button></div>' : '<div class="small muted">ไม่มีชื่อใหม่ให้นำเข้า</div>');
  }
  function statsHtml() {
    var t = calToday();
    if (!AP.from) { AP.from = t; AP.to = t; }
    var rows = AP.st ? AP.st.stats.slice().sort(function (a, b) { return (b.scan + b.count + b.edit + b.del + b.out) - (a.scan + a.count + a.edit + a.del + a.out); }) : null;
    var sum = { scan: 0, count: 0, edit: 0, del: 0, out: 0 }; (rows || []).forEach(function (r) { Object.keys(sum).forEach(function (k) { sum[k] += r[k]; }); });
    return '<div class="form-grid"><label>จากวันที่ <input id="usF" class="field" type="date" value="' + esc(AP.from) + '"></label><label>ถึงวันที่ <input id="usT" class="field" type="date" value="' + esc(AP.to) + '"></label></div>' +
      '<div class="actions wrap"><button class="btn small" data-ur="0">วันนี้</button><button class="btn small" data-ur="6">7 วัน</button><button class="btn small" data-ur="29">30 วัน</button><button class="btn primary" id="usGo">ดูสถิติ</button></div>' +
      '<div class="small muted">นับตามวันที่ในปฏิทิน (00:00–23:59) · สแกนเข้า = รายการที่บันทึกเข้า Location · นับสต๊อก = รายการที่สแกนในรอบนับ</div>' +
      (rows === null ? (AP.stLoading ? '<div class="small muted">กำลังคำนวณ…</div>' : '') : '<div class="u-stat-wrap"><table class="u-stat"><thead><tr><th>ชื่อ</th><th>สแกนเข้า</th><th>นับสต๊อก</th><th>แก้ยอด</th><th>ลบ</th><th>เอาออก</th><th>ล่าสุด</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><td>' + esc(r.name) + '</td><td>' + r.scan + '</td><td>' + r.count + '</td><td>' + r.edit + '</td><td>' + r.del + '</td><td>' + r.out + '</td><td class="small">' + esc(String(r.last).slice(5, 16)) + '</td></tr>'; }).join('') +
        '</tbody><tfoot><tr><th>รวม ' + rows.length + ' คน</th><th>' + sum.scan + '</th><th>' + sum.count + '</th><th>' + sum.edit + '</th><th>' + sum.del + '</th><th>' + sum.out + '</th><th></th></tr></tfoot></table></div>');
  }
  function paintAdmin() {
    var body = AP.tab === 'users' ? usersHtml() : AP.tab === 'import' ? importHtml() : statsHtml();
    var m = $('modal'), open = m && !m.classList.contains('hidden') && m.querySelector('.u-admin');
    var html = '<div class="u-admin"><div class="u-head"><h3>👥 จัดการผู้ใช้</h3><button class="btn small" id="uaX">✕</button></div>' + tabs() + '<div id="uaBody">' + body + '</div></div>';
    if (open) m.querySelector('.sheet').innerHTML = html; else openModal(html);
    bindAdmin();
  }
  function busy(b, txt) { if (b) { b.disabled = true; b.textContent = txt || 'กำลังบันทึก…'; } }
  function bindAdmin() {
    $('uaX').onclick = closeModal;
    Array.prototype.forEach.call(document.querySelectorAll('[data-ut]'), function (b) {
      b.onclick = function () {
        AP.tab = b.getAttribute('data-ut'); paintAdmin();
        if (AP.tab === 'import' && !AP.names) api('adminUserStats', '', '', pin()).then(function (d) { AP.names = d.names || []; if (AP.tab === 'import') paintAdmin(); }, function (e) { toast(e.message, 4000); });
      };
    });
    if (AP.tab === 'users' && AP.data) {
      $('uaQ').oninput = function () { AP.q = this.value; var p = this.selectionStart; paintAdmin(); $('uaQ').focus(); try { $('uaQ').setSelectionRange(p, p); } catch (e) {} };
      $('uAdd').onclick = function () { AP.edit = { role: 'staff', active: true }; paintAdmin(); $('ueName').focus(); };
      $('uReq').onclick = function () {
        var on = !AP.data.required, b = this;
        var go = function () { busy(b); api('adminSetUsersRequired', on, pin()).then(function (d) { AP.data = d; U.list.required = d.required; storeJson('pda_users_list', U.list); paintAdmin(); toast(on ? '🔐 เปิดบังคับล็อกอินแล้ว' : 'ปิดบังคับล็อกอินแล้ว', 3000); loadList(); }, function (e) { toast(e.message, 4500); paintAdmin(); }); };
        if (on && !confirm('เปิดบังคับล็อกอิน?\nทุกเครื่องจะต้องเลือกชื่อ + ใส่ PIN ก่อนใช้แอป (รวมเครื่องนี้ — ล็อกอินด้วยชื่อแอดมินของคุณ)')) return;
        go();
      };
      Array.prototype.forEach.call(document.querySelectorAll('[data-ue]'), function (b) {
        b.onclick = function () { var n = b.getAttribute('data-ue'), u = AP.data.users.filter(function (x) { return x.name === n; })[0]; AP.edit = { old_name: u.name, name: u.name, role: u.role, active: u.active, note: u.note }; paintAdmin(); $('uaBody').scrollIntoView({ block: 'start' }); };
      });
      if (AP.edit) {
        $('ueX').onclick = function () { AP.edit = null; paintAdmin(); };
        $('ueOk').onclick = function () {
          var u = { old_name: AP.edit.old_name || '', name: $('ueName').value.trim(), role: $('ueRole').value, active: $('ueAct').checked, note: $('ueNote').value.trim(), pin: $('ueNewPw').value.trim(), reset_pin: $('ueReset') ? $('ueReset').checked : false };
          if (u.name.length < 2) { toast('ใส่ชื่ออย่างน้อย 2 ตัว', 2500); return; }
          if (u.pin && !/^\d{4,6}$/.test(u.pin)) { toast('PIN ต้องเป็นตัวเลข 4–6 หลัก', 2500); return; }
          if (u.old_name && u.old_name.toUpperCase() !== u.name.toUpperCase() && !u.pin && !confirm('เปลี่ยนชื่อแล้ว PIN เดิมจะใช้ไม่ได้ ผู้ใช้ต้องตั้ง PIN ใหม่ตอนเข้าสู่ระบบ — ตกลง?')) return;
          busy(this);
          api('adminSaveUser', u, S.user || '', pin()).then(function (d) { AP.data = d; AP.edit = null; paintAdmin(); toast('บันทึกผู้ใช้ ' + u.name + ' แล้ว', 2500); loadList(); }, function (e) { toast(e.message, 4000); paintAdmin(); });
        };
        if ($('ueDel')) $('ueDel').onclick = function () {
          var n = AP.edit.old_name;
          if (!confirm('ลบผู้ใช้ ' + n + '?\n(ประวัติงานที่เคยบันทึกไว้ไม่หาย · ถ้าแค่หยุดใช้ชั่วคราว ให้ปิดใช้งานแทน)')) return;
          busy(this, 'กำลังลบ…');
          api('adminDeleteUser', n, pin()).then(function (d) { AP.data = d; AP.edit = null; paintAdmin(); toast('ลบ ' + n + ' แล้ว', 2500); loadList(); }, function (e) { toast(e.message, 4000); paintAdmin(); });
        };
      }
    }
    if (AP.tab === 'import' && AP.names && $('uiGo')) {
      if ($('uiAll')) $('uiAll').onchange = function () { var v = this.checked; Array.prototype.forEach.call(document.querySelectorAll('.uiN'), function (c) { c.checked = v; }); };
      $('uiGo').onclick = function () {
        var ns = Array.prototype.filter.call(document.querySelectorAll('.uiN'), function (c) { return c.checked; }).map(function (c) { return c.value; });
        if (!ns.length) { toast('ยังไม่ได้เลือกชื่อ', 2000); return; }
        busy(this, 'กำลังนำเข้า…');
        api('adminImportUsers', ns, S.user || '', pin()).then(function (d) { AP.data = d; paintAdmin(); toast('นำเข้า ' + d.added + ' ชื่อแล้ว', 3000); loadList(); }, function (e) { toast(e.message, 4000); paintAdmin(); });
      };
    }
    if (AP.tab === 'stats') {
      Array.prototype.forEach.call(document.querySelectorAll('[data-ur]'), function (b) {
        b.onclick = function () { var n = Number(b.getAttribute('data-ur')), t = calToday(), d = new Date(t + 'T12:00:00'); d.setDate(d.getDate() - n); AP.to = t; AP.from = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); paintAdmin(); $('usGo').click(); };
      });
      $('usGo').onclick = function () {
        AP.from = $('usF').value; AP.to = $('usT').value; AP.st = null; AP.stLoading = true; paintAdmin();
        api('adminUserStats', AP.from, AP.to, pin()).then(function (d) { AP.st = d; AP.stLoading = false; AP.names = d.names; if (AP.tab === 'stats') paintAdmin(); }, function (e) { AP.stLoading = false; toast(e.message, 4000); paintAdmin(); });
      };
    }
  }

  loadList();
  setInterval(loadList, 10 * 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();
