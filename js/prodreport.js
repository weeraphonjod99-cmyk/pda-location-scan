// ======================= Report ผลผลิต (Production Report & Barcode Print) =======================
// เชื่อมต่อเครื่องแม่ (H9 Helper :49371) เพื่อดูยอด Scan จาก H9-barcode-record + แผนผลิต (ForecastPlans)
// + Standard packing + ยอด Report ใน Kingdee (ERP) และสั่ง Report / พิมพ์สติกเกอร์อัตโนมัติ

var PR_DEFAULT_HELPER = (location.hostname === '127.0.0.1' || location.hostname === 'localhost')
  ? 'http://127.0.0.1:49371'
  : 'http://10.10.30.92:49371';

var PR = {
  helperUrl: store('pda_pr_helper_url') || PR_DEFAULT_HELPER,
  state: null,
  loading: false,
  error: '',
  searchActive: '',
  searchHist: '',
  statusFilter: '',
  pollTimer: null
};

function prStopPoll() {
  if (PR.pollTimer) { clearInterval(PR.pollTimer); PR.pollTimer = null; }
}
window.prStopPoll = prStopPoll;

function prBaseUrl() {
  return String(PR.helperUrl || PR_DEFAULT_HELPER).trim().replace(/\/+$/, '');
}

async function prFetchState(forceRefresh) {
  var base = prBaseUrl();
  var statusEl = $('prHelperStatus');
  if (statusEl) statusEl.innerHTML = '<span class="pr-muted">⏳ กำลังโหลด...</span>';
  try {
    var resp = forceRefresh
      ? await fetch(base + '/production-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'refresh' })
        })
      : await fetch(base + '/production-report', { cache: 'no-store' });
    var data = await resp.json();
    if (!resp.ok || !data.ok) throw new Error(data.message || 'HTTP ' + resp.status);
    PR.state = data;
    PR.error = '';
    if (statusEl) {
      statusEl.innerHTML = '<span class="pr-ok">🟢 เชื่อมต่อเครื่องแม่แล้ว (' + esc(base) + ')</span>' +
        (data.lastPlanSyncAt ? ' <span class="pr-muted">· อัปเดต ' + esc(new Date(data.lastPlanSyncAt).toLocaleTimeString('th-TH')) + '</span>' : '');
    }
  } catch (err) {
    PR.error = err && err.message ? err.message : String(err);
    if (statusEl) {
      statusEl.innerHTML = '<span class="pr-err">⚠️ เชื่อมต่อเครื่องแม่ไม่ได้ (' + esc(PR.error) + ')</span>';
    }
  }
  prRenderBody();
}

async function prPostAction(payload, okMsg) {
  var base = prBaseUrl();
  var resp = await fetch(base + '/production-report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  var data = await resp.json();
  if (!resp.ok || !data.ok) throw new Error(data.message || 'ทำรายการไม่สำเร็จ');
  if (data.activeOrders) PR.state = data;
  else if (data.printerConfig && PR.state) PR.state.printerConfig = data.printerConfig;
  prRenderBody();
  if (okMsg) toast(okMsg);
  return data;
}

function prExportHistoryCsv() {
  var st = PR.state;
  if (!st || !Array.isArray(st.history)) { toast('ยังไม่มีข้อมูลให้ Export'); return; }
  var q = String(PR.searchHist || '').trim().toLowerCase();
  var hs = String(PR.statusFilter || '');
  var rows = st.history.filter(function (r) {
    return (!hs || r.status === hs) && (!q || (r.moNumber + ' ' + r.model + ' ' + r.docNumber + ' ' + r.line).toLowerCase().indexOf(q) >= 0);
  });
  if (!rows.length) { toast('ไม่พบรายการที่กรองไว้'); return; }
  var headers = ['เวลา Report', 'วันที่', 'กะ', 'Line', 'MO', 'รุ่น (Model)', 'Order', 'Packing', 'Scan', 'ประเภท', 'จำนวน Report', 'เลข GDHB', 'สถานะ', 'พิมพ์', 'IP ปริ้น', 'หมายเหตุ'];
  var lines = [headers.join(',')];
  rows.forEach(function (r) {
    var cols = [
      r.reportedAt || '', r.date || '', r.shift || '', r.line || '',
      r.moNumber || '', r.model || '', r.orderQty || 0, r.packing || 0,
      r.scanQty || 0, r.reportType || '', r.reportQty || 0, r.docNumber || '',
      r.status || '', r.printed ? 'Yes' : 'No', r.printerIp || '', r.message || ''
    ].map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; });
    lines.push(cols.join(','));
  });
  var blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'production-report-history-' + today() + '.csv';
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
}

function prRenderBody() {
  var st = PR.state;
  if (!st) return;
  var sum = st.summary || {};
  var cfg = st.printerConfig || {};

  if ($('prSumToday')) $('prSumToday').textContent = String(sum.todayOrderCount || 0);
  if ($('prSumQty')) $('prSumQty').textContent = Number(sum.todayReportedQty || 0).toLocaleString();
  if ($('prSumWait')) $('prSumWait').textContent = String(sum.waiting5hCount || 0);
  if ($('prSumFail')) $('prSumFail').textContent = String(sum.failedCount || 0);
  if ($('prPrinterIp') && document.activeElement !== $('prPrinterIp')) $('prPrinterIp').value = cfg.printerIp || '10.10.70.18';
  if ($('prToggleAutoBtn')) {
    $('prToggleAutoBtn').textContent = cfg.autoReportEnabled ? '🤖 Auto Report: เปิดอยู่' : '🤖 Auto Report: ปิดอยู่';
    $('prToggleAutoBtn').className = 'btn ' + (cfg.autoReportEnabled ? 'primary' : '');
  }

  var activeMo = String(st.activeMoNumber || '').trim().toUpperCase();
  var q = String(PR.searchActive || '').trim().toLowerCase();
  var rows = (st.activeOrders || []).filter(function (o) {
    return !q || (o.moNumber + ' ' + o.model + ' ' + o.line).toLowerCase().indexOf(q) >= 0;
  });

  var tbody = $('prActiveTableBody');
  if (tbody) {
    tbody.innerHTML = rows.length ? rows.map(function (o) {
      var isActive = Boolean(activeMo && o.moNumber === activeMo);
      var erpRep = Number(o.erpReportedQty != null ? o.erpReportedQty : (o.reportedQty || 0));
      var ordQty = Number(o.orderQty || 0);
      var webRep = Number(o.reportedQty || 0);
      var badge = '<span class="pr-badge gray">กำลังผลิต</span>';
      if (isActive) badge = '<span class="pr-badge blue">⚡ กำลัง Report ใน Kingdee...</span>';
      else if (o.uiStatus === 'completed') badge = '<span class="pr-badge green">✅ ครบใน ERP (' + erpRep.toLocaleString() + '/' + ordQty.toLocaleString() + ')</span>';
      else if (o.uiStatus === 'ready_pallet') badge = '<span class="pr-badge blue">📦 พร้อม Report (' + o.palletsReady + ' เลท)</span>';
      else if (o.uiStatus === 'waiting_5h') badge = '<span class="pr-badge amber">⏳ เศษ ' + o.unreportedQty + ' (รออีก ' + o.waitRemMinutes + ' นาที)</span>';
      else if (o.uiStatus === 'ready_remainder') badge = '<span class="pr-badge amber">⏰ ครบ 5 ชม. พร้อม Report เศษ (' + o.unreportedQty + ')</span>';
      else if (o.uiStatus === 'failed') badge = '<span class="pr-badge red" title="' + esc(o.lastError || '') + '">⚠️ ไม่สำเร็จ: ' + esc((o.lastError || '').slice(0, 48)) + '</span>';

      return '<tr class="' + (isActive ? 'pr-active-row' : '') + '">' +
        '<td><div>' + esc(o.date) + (o.isToday ? ' <span class="pr-badge green">วันนี้</span>' : '') + '</div><div class="pr-sub">' + esc(o.shift) + ' · Line ' + esc(o.line || '-') + '</div></td>' +
        '<td><strong>' + esc(o.moNumber) + '</strong><div class="pr-sub pr-teal">' + esc(o.model) + '</div></td>' +
        '<td class="pr-num">' + ordQty.toLocaleString() + '</td>' +
        '<td class="pr-num"><b>' + Number(o.actualScan || 0).toLocaleString() + '</b></td>' +
        '<td class="pr-num">' + (o.packing ? o.packing.toLocaleString() : '<span class="pr-err">ไม่มี</span>') + '</td>' +
        '<td class="pr-num"><div class="pr-ok"><b>' + erpRep.toLocaleString() + '</b> <span class="pr-muted">/ ' + ordQty.toLocaleString() + '</span></div><div class="pr-sub">เว็บ: ' + webRep.toLocaleString() + ' (' + (o.palletsReported || 0) + ' เลท)</div></td>' +
        '<td class="pr-num"><b>' + Number(o.unreportedQty || 0).toLocaleString() + '</b></td>' +
        '<td class="pr-act"><div class="pr-st">' + badge + '</div>' +
          (o.unreportedQty > 0
            ? '<div class="pr-btns">' +
                '<button type="button" class="btn primary small pr-report-now" data-mo="' + esc(o.moNumber) + '">🚀 Report ทันที</button>' +
                '<button type="button" class="btn small pr-manual-btn" data-mo="' + esc(o.moNumber) + '" data-qty="' + o.unreportedQty + '">✅ Report เองแล้ว</button>' +
              '</div>'
            : '') +
        '</td>' +
      '</tr>';
    }).join('') : '<tr><td colspan="8" class="pr-empty">ยังไม่มีข้อมูลกำลังผลิต</td></tr>';
  }

  var hq = String(PR.searchHist || '').trim().toLowerCase();
  var hs = String(PR.statusFilter || '');
  var hRows = (st.history || []).filter(function (r) {
    return (!hs || r.status === hs) && (!hq || (r.moNumber + ' ' + r.model + ' ' + r.docNumber + ' ' + r.line).toLowerCase().indexOf(hq) >= 0);
  });
  var hBody = $('prHistoryTableBody');
  if (hBody) {
    hBody.innerHTML = hRows.length ? hRows.map(function (r) {
      var stBadge = r.status === 'reported'
        ? '<span class="pr-badge green">✅ สำเร็จ</span>'
        : (r.status === 'manual' ? '<span class="pr-badge blue">✅ Manual</span>' : '<span class="pr-badge red">⚠️ ไม่สำเร็จ</span>');
      return '<tr>' +
        '<td>' + esc(r.reportedAt || r.date) + '</td>' +
        '<td><strong>' + esc(r.moNumber) + '</strong> · ' + esc(r.model) + ' <span class="pr-muted">(Line ' + esc(r.line || '-') + ')</span></td>' +
        '<td>' + esc(r.reportType) + '</td>' +
        '<td class="pr-num"><b>' + Number(r.reportQty || 0).toLocaleString() + '</b></td>' +
        '<td>' + esc(r.docNumber || '-') + '</td>' +
        '<td>' + stBadge + ' <span class="pr-sub">' + esc(r.message || '') + '</span></td>' +
      '</tr>';
    }).join('') : '<tr><td colspan="6" class="pr-empty">ยังไม่มีประวัติ Report</td></tr>';
  }
}

function renderProdReport() {
  prStopPoll();
  $('main').innerHTML =
    '<section class="pr-wrap">' +
      '<div class="pr-card">' +
        '<div class="pr-head">' +
          '<div>' +
            '<h2 class="pr-title">🏭 Report ผลผลิต (Production Report) &amp; พิมพ์บาร์โค้ดพาเลท</h2>' +
            '<div class="pr-sub">ดึงยอด Scan จาก H9-barcode-record + แผนผลิต (ForecastPlans) + Standard packing + ยอด ERP Kingdee</div>' +
          '</div>' +
          '<div class="pr-btns">' +
            '<button type="button" class="btn small" id="prRefreshBtn">🔄 รีเฟรชยอด Scan</button>' +
            '<button type="button" class="btn small" id="prToggleAutoBtn">🤖 Auto Report: ...</button>' +
          '</div>' +
        '</div>' +
        '<div class="pr-kpis">' +
          '<div class="pr-kpi"><div class="pr-kpi-lbl">กำลังผลิตวันนี้ (Orders)</div><div class="pr-kpi-val" id="prSumToday">0</div></div>' +
          '<div class="pr-kpi green"><div class="pr-kpi-lbl">Report แล้ววันนี้ (ชิ้น)</div><div class="pr-kpi-val" id="prSumQty">0</div></div>' +
          '<div class="pr-kpi amber"><div class="pr-kpi-lbl">รอเศษ 5 ชม.</div><div class="pr-kpi-val" id="prSumWait">0</div></div>' +
          '<div class="pr-kpi red"><div class="pr-kpi-lbl">Report ไม่สำเร็จ</div><div class="pr-kpi-val" id="prSumFail">0</div></div>' +
        '</div>' +
        '<div class="pr-toolbar">' +
          '<label class="pr-lbl">🖨️ IP เครื่องปริ้น: <input id="prPrinterIp" class="field pr-ip" value="10.10.70.18"></label>' +
          '<button type="button" class="btn small" id="prSavePrinterBtn">💾 บันทึก IP</button>' +
          '<button type="button" class="btn small" id="prTestTcpBtn">🔌 เทสเชื่อมต่อ IP</button>' +
          '<button type="button" class="btn primary small" id="prTestPrintBtn">🏷️ เทสพิมพ์สติกเกอร์</button>' +
          '<span id="prHelperStatus" class="pr-sub"></span>' +
        '</div>' +
        '<div class="pr-toolbar pr-helper-row">' +
          '<label class="pr-lbl">🖥️ เครื่องแม่ (Helper URL): <input id="prHelperUrlInput" class="field pr-url" value="' + esc(PR.helperUrl) + '"></label>' +
          '<button type="button" class="btn small" id="prSaveHelperBtn">บันทึก URL</button>' +
        '</div>' +
      '</div>' +

      '<div class="pr-card">' +
        '<div class="pr-head">' +
          '<h3 class="pr-h3">📦 Order ที่กำลังผลิต &amp; สถานะ Report ราย Order</h3>' +
          '<input id="prActiveSearchInput" class="field pr-search" placeholder="ค้นหา MO / รุ่น / Line..." value="' + esc(PR.searchActive) + '">' +
        '</div>' +
        '<div class="pr-tbl-wrap">' +
          '<table class="pr-tbl">' +
            '<thead><tr>' +
              '<th>วันที่ / กะ / Line</th><th>MO / รุ่น (Model)</th><th class="pr-num">Order</th><th class="pr-num">ยอด Scan</th>' +
              '<th class="pr-num">Packing</th><th class="pr-num">ERP Report แล้ว</th><th class="pr-num">ค้างรอ</th><th class="pr-act">สถานะ / จัดการ</th>' +
            '</tr></thead>' +
            '<tbody id="prActiveTableBody"><tr><td colspan="8" class="pr-empty">กำลังโหลด...</td></tr></tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +

      '<div class="pr-card">' +
        '<div class="pr-head">' +
          '<h3 class="pr-h3">📜 ประวัติการ Report ย้อนหลัง (บันทึกลง Google Sheet แท็บ Report)</h3>' +
          '<div class="pr-btns">' +
            '<input id="prHistSearchInput" class="field pr-search" placeholder="ค้นหา MO / รุ่น / GDHB..." value="' + esc(PR.searchHist) + '">' +
            '<select id="prHistStatusFilter" class="field pr-sel">' +
              '<option value="">ทุกสถานะ</option><option value="reported">สำเร็จ</option><option value="manual">Manual</option><option value="failed">ไม่สำเร็จ</option>' +
            '</select>' +
            '<button type="button" class="btn small" id="prExportBtn">📥 Export Excel</button>' +
          '</div>' +
        '</div>' +
        '<div class="pr-tbl-wrap">' +
          '<table class="pr-tbl">' +
            '<thead><tr>' +
              '<th>เวลา Report</th><th>MO / รุ่น / Line</th><th>ประเภท</th><th class="pr-num">จำนวน</th><th>เลข GDHB</th><th>สถานะ &amp; การพิมพ์</th>' +
            '</tr></thead>' +
            '<tbody id="prHistoryTableBody"><tr><td colspan="6" class="pr-empty">กำลังโหลด...</td></tr></tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +
    '</section>';

  if ($('prHistStatusFilter')) $('prHistStatusFilter').value = PR.statusFilter;

  $('prRefreshBtn').onclick = function () { prFetchState(true); };
  $('prActiveSearchInput').oninput = function (e) { PR.searchActive = e.target.value; prRenderBody(); };
  $('prHistSearchInput').oninput = function (e) { PR.searchHist = e.target.value; prRenderBody(); };
  $('prHistStatusFilter').onchange = function (e) { PR.statusFilter = e.target.value; prRenderBody(); };
  $('prExportBtn').onclick = prExportHistoryCsv;

  $('prSaveHelperBtn').onclick = function () {
    var u = String($('prHelperUrlInput').value || '').trim().replace(/\/+$/, '');
    if (!u) return;
    PR.helperUrl = u;
    store('pda_pr_helper_url', u);
    toast('บันทึก Helper URL แล้ว');
    prFetchState(false);
  };

  $('prSavePrinterBtn').onclick = async function () {
    var ip = String($('prPrinterIp').value || '').trim();
    if (!ip) return;
    try { await prPostAction({ action: 'save_printer', printerIp: ip }, 'บันทึก IP ' + ip + ' แล้ว'); }
    catch (e) { toast(e.message, true); }
  };

  $('prToggleAutoBtn').onclick = async function () {
    var next = !(PR.state && PR.state.printerConfig && PR.state.printerConfig.autoReportEnabled);
    try { await prPostAction({ action: 'save_printer', autoReportEnabled: next }, next ? 'เปิด Auto Report แล้ว' : 'ปิด Auto Report แล้ว'); }
    catch (e) { toast(e.message, true); }
  };

  $('prTestTcpBtn').onclick = async function () {
    var ip = String($('prPrinterIp').value || '').trim();
    try {
      var res = await prPostAction({ action: 'test_printer', printerIp: ip, sendLabel: false });
      toast(res.message || 'เชื่อมต่อสำเร็จ');
    } catch (e) { toast(e.message, true); }
  };

  $('prTestPrintBtn').onclick = async function () {
    var ip = String($('prPrinterIp').value || '').trim();
    try {
      var res = await prPostAction({ action: 'test_printer', printerIp: ip, sendLabel: true });
      toast(res.message || 'ส่งพิมพ์ทดสอบแล้ว');
    } catch (e) { toast(e.message, true); }
  };

  $('prActiveTableBody').onclick = async function (e) {
    var repBtn = e.target.closest('.pr-report-now');
    if (repBtn) {
      var mo = repBtn.getAttribute('data-mo');
      var o = PR.state && (PR.state.activeOrders || []).filter(function (x) { return x.moNumber === mo; })[0];
      if (!o) return;
      var qty = o.packing > 0 && o.unreportedQty >= o.packing ? o.packing : o.unreportedQty;
      if (!confirm('ยืนยันสั่ง Report ' + mo + ' (' + o.model + ') จำนวน ' + qty + ' ชิ้น ใน Kingdee และพิมพ์สติกเกอร์?')) return;
      repBtn.disabled = true;
      repBtn.textContent = '⏳ กำลัง Report...';
      try {
        await prPostAction({ action: 'report_now', moNumber: mo, reportQty: qty, printBarcode: true }, 'สั่ง Report ' + mo + ' เรียบร้อย');
      } catch (err) {
        toast('ไม่สำเร็จ: ' + err.message, true);
      } finally {
        prFetchState(false);
      }
      return;
    }
    var manBtn = e.target.closest('.pr-manual-btn');
    if (manBtn) {
      var mo2 = manBtn.getAttribute('data-mo');
      var qty2 = Number(manBtn.getAttribute('data-qty')) || 0;
      var o2 = PR.state && (PR.state.activeOrders || []).filter(function (x) { return x.moNumber === mo2; })[0];
      var gdhb = prompt('กรอกเลขที่เอกสาร GDHB ที่ Report เองใน Kingdee (ถ้ามี):', 'Manual') || 'Manual';
      try {
        await prPostAction({
          action: 'manual',
          moNumber: mo2,
          model: o2 ? o2.model : '',
          line: o2 ? o2.line : '',
          orderQty: o2 ? o2.orderQty : 0,
          packing: o2 ? o2.packing : 24,
          scanQty: o2 ? o2.actualScan : qty2,
          reportQty: qty2,
          docNumber: gdhb,
          note: 'Report เองแล้ว (Manual)'
        }, 'บันทึก Manual เรียบร้อย');
      } catch (err2) {
        toast(err2.message, true);
      }
    }
  };

  prFetchState(false);
  PR.pollTimer = setInterval(function () {
    if (S.view === 'prodreport') prFetchState(false);
  }, 12000);
}
