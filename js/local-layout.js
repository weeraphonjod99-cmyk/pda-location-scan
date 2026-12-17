// จัดแถวของแต่ละโซนให้อยู่ในเส้นเดียว (ไม่ถูกทับตอนดึงฟังก์ชันจากต้นฉบับ)
// Puts all racks of a zone in one continuous line; kept across upstream syncs.
(function () {
  'use strict';
  var scrollAt = {};   // ตำแหน่งเลื่อนของแต่ละเส้น (จำไว้ตอนหน้าอัปเดตอัตโนมัติ) / remembered scroll per line
  function keyOf(line) { var r = line.querySelector('.rack'); return r ? String(r.getAttribute('data-rack') || '').split('-')[0] : ''; }
  function wrap() {
    var parents = [];
    Array.prototype.forEach.call(document.querySelectorAll('.rack'), function (r) {
      var p = r.parentNode;
      if (p && !p.classList.contains('rack-line') && parents.indexOf(p) < 0) parents.push(p);
    });
    parents.forEach(function (p) {
      var kids = Array.prototype.slice.call(p.children), run = [];
      function flush() {
        if (!run.length) return;
        var line = document.createElement('div');
        line.className = 'rack-line';
        p.insertBefore(line, run[0]);
        run.forEach(function (r) { line.appendChild(r); });
        var k = keyOf(line);
        if (scrollAt[k]) line.scrollLeft = scrollAt[k];
        line.addEventListener('scroll', function () { scrollAt[k] = line.scrollLeft; }, { passive: true });
        run = [];
      }
      kids.forEach(function (el) { if (el.classList && el.classList.contains('rack')) run.push(el); else flush(); });
      flush();
    });
  }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; wrap(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
