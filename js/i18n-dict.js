// พจนานุกรมแปลภาษา: ข้อความไทย → [English, 中文] (ใช้ร่วมกันทั้ง PDA และ H9)
window.I18N_DICT = {
"เที่ยว = จ่ายออก (ออก/ย้ายออก) จากช่องเดียวกันในเวลาเดียวกัน นับเป็น 1 เที่ยว · เอาเข้าช่องเดียวกันในเวลาเดียวกัน นับเป็น 1 เที่ยว (เวลาเดียวกัน = รอบตรวจเดียวกัน ทุก 10 นาที) · นับจากยอด Kingdee ที่เปลี่ยน เฉพาะช่องในผัง (ไม่รวม Public area) · เวลา = เที่ยว × เวลาต่อเที่ยว": [
"Trip = issue (out/move out) from the same bin at the same time counts as 1 trip · putting into the same bin at the same time counts as 1 trip (same time = same 10-minute check cycle) · counted from Kingdee quantity changes, map bins only (excluding Public area) · time = trips × time per trip",
"趟次 = 同一时间从同一库位发出（出库/移出）算 1 趟 · 同一时间放入同一库位算 1 趟（同一时间 = 同一 10 分钟检查周期）· 按 Kingdee 数量变化统计，仅限布局图中的库位（不含 Public area）· 时间 = 趟次 × 每趟时间"
],
"แอปเทียบของที่สแกนอยู่ในช่องตอนนี้กับยอด Kingdee (รหัส + Lot) · จำนวน = ผลรวมกล่องที่สแกน ลบยอดที่ Kingdee มีในช่องนั้นอยู่แล้ว · ตัดจาก Public area ก่อน · ยังไม่มีปุ่มส่ง": [
"The app compares what is scanned in the bin now with the Kingdee quantity (code + Lot) · quantity = sum of scanned boxes minus what Kingdee already has in that bin · taken from Public area first · no submit button yet",
"应用将当前库位中扫描到的物品与 Kingdee 数量（编码 + Lot）比较 · 数量 = 扫描箱数合计减去 Kingdee 在该库位已有的数量 · 先从 Public area 扣除 · 暂无提交按钮"
],
"ระบบยังไม่ได้รับสิทธิ์ Google Drive สำหรับเก็บรูป — ผู้ดูแลต้องเปิด Google Sheet แล้วกดเมนู PDA Scan → ตั้งค่าเริ่มต้น → อนุญาต (รูปจะรอส่งในเครื่องจนกว่าจะอนุญาต": [
"The system does not yet have Google Drive permission to store photos — the admin must open the Google Sheet and press menu PDA Scan → Initial setup → Allow (photos wait on this device until allowed",
"系统尚未获得用于存储照片的 Google Drive 权限 — 管理员需打开 Google Sheet，点击菜单 PDA Scan → 初始设置 → 允许（照片将保存在本机等待，直到获得授权"
],
"ของที่ไม่มีช่องบนชั้นวาง: แปะป้ายเลข + QR ที่กอง/พาเลท แล้วสแกนป้าย (หรือพิมพ์เลข) → สแกน/ใส่จำนวนของในกองนั้น · ใช้กติการอบนับและคนละคนเหมือนช่องปกติ": [
"Items without a shelf bin: stick a number + QR label on the stack/pallet, then scan the label (or type the number) → scan/enter the quantity in that stack · same counting-round and different-counter rules as normal bins",
"没有货架库位的物品：在堆/托盘上贴编号 + QR 标签，然后扫描标签（或输入编号）→ 扫描/输入该堆的数量 · 与普通库位相同的盘点轮次和不同盘点人规则"
],
"เลือกพาเลทใน Stock ที่จะขายพร้อมกัน (พาเลทที่ยังไม่ชั่งต้องใส่น้ำหนักก่อน) → ได้ใบส่งของ (PDF) ใบเดียว · พาเลทที่ขายแล้วจะถูกล็อก": [
"Select pallets in Stock to sell together (unweighed pallets need a weight first) → one delivery note (PDF) · sold pallets are locked",
"在 Stock 中选择一起出售的托盘（未称重的托盘需先输入重量）→ 生成一张送货单（PDF）· 已售托盘将被锁定"
],
"ใช้ค่าเดียวกับแอป Barcode record (เปลี่ยนที่นี่ = เปลี่ยนที่นั่นด้วย ถ้าใช้เครื่องเดียวกัน) · ติดไปกับรายการที่เบิกจากเครื่องนี้": [
"Same setting as the Barcode record app (changing here = changing there too, if on the same device) · attached to items issued from this device",
"与 Barcode record 应用使用相同设置（在此修改 = 同时修改那边，如果是同一设备）· 附加到从本设备领用的记录"
],
"สแกน QR ป้ายงาน หรือพิมพ์เลขงาน แล้วสแกน/ใส่จำนวนของในงานนั้น — ระบบบันทึกเข้าเลขงานนั้นและจับคู่กับยอด Public ของ Kingdee ให้": [
"Scan the job label QR or type the job number, then scan/enter the quantity for that job — the system records it under that job number and matches it with Kingdee's Public quantity",
"扫描工单标签 QR 或输入工单号，然后扫描/输入该工单的数量 — 系统记录到该工单号并与 Kingdee 的 Public 数量匹配"
],
"ไฟล์ต้นทางยังส่งมาทุก 10 นาที แต่ตัวเลขเหมือนเดิมทุกรอบ — ตัวดึงข้อมูล Kingdee ของทีมอาจหยุดทำงาน ยอดที่เห็นอาจไม่ใช่ยอดล่าสุด": [
"The source file still arrives every 10 minutes but the numbers are the same every time — the team's Kingdee data fetcher may have stopped; quantities shown may not be the latest",
"源文件仍每 10 分钟发送一次，但数字每次都相同 — 团队的 Kingdee 数据抓取程序可能已停止，显示的数量可能不是最新的"
],
"พาเลทถัดไปของวันนี้จะได้เลขต่อจากเลขล่าสุดเสมอ (เช่น มี -1 ถึง -4 ลบ -2 → ใบถัดไปคือ -5) กันป้ายที่พิมพ์ไปแล้วซ้ำกับพาเลทใหม่": [
"Today's next pallet always gets the number after the latest one (e.g. -1 to -4, delete -2 → next is -5) so printed labels never duplicate a new pallet",
"今天的下一个托盘总是接在最新编号之后（例如有 -1 到 -4，删除 -2 → 下一个是 -5），避免已打印的标签与新托盘重复"
],
"วันทำงานตัดรอบ 08:00 – 07:59 ของอีกวัน · กะเช้า 08:00–19:59 · กะดึก 20:00–07:59 (สแกนตี 3 ของวันที่ 16 = วันที่ 15 กะดึก": [
"Work day runs 08:00 – 07:59 next day · day shift 08:00–19:59 · night shift 20:00–07:59 (a scan at 3 AM on the 16th = 15th night shift",
"工作日为 08:00 – 次日 07:59 · 白班 08:00–19:59 · 夜班 20:00–07:59（16 日凌晨 3 点的扫描 = 15 日夜班"
],
"ตัวเลขในช่อง: ⚪ = จำนวนรายการใน Kingdee · 🟡 = จำนวนรายการที่ไม่ตรง · 🟣 = จำนวนรายการที่เกิน · แตะช่องเพื่อดูตารางเทียบ": [
"Numbers in bins: ⚪ = items in Kingdee · 🟡 = mismatched items · 🟣 = extra items · tap a bin to see the comparison table",
"库位中的数字：⚪ = Kingdee 中的项目数 · 🟡 = 不一致项目数 · 🟣 = 多出项目数 · 点击库位查看对比表"
],
"ระบบยังไม่ได้รับอนุญาตจากเจ้าของ — ผู้ดูแลต้องเปิด Google Sheet แล้วกดเมนู PDA Scan → ตั้งค่าเริ่มต้น → อนุญาต": [
"The system is not yet authorized by the owner — the admin must open the Google Sheet and press menu PDA Scan → Initial setup → Allow",
"系统尚未获得所有者授权 — 管理员需打开 Google Sheet，点击菜单 PDA Scan → 初始设置 → 允许"
],
"ใส่ช่วงเวลาที่ทำงาน ช่วงที่อยู่นอกนี้ถือเป็นเวลาพัก/นอกเวลา จะไม่นับในการประมาณเวลาจบ (ตั้งค่าเฉพาะเครื่องนี้": [
"Enter working hours; time outside these is treated as breaks/off-hours and is not counted in the finish-time estimate (this device only",
"输入工作时间段，此范围外视为休息/非工作时间，不计入完成时间预估（仅本设备设置"
],
"และ 1 Part อยู่ได้ช่องเดียว — ใส่ Part ลงช่องที่มีของ ต้องเลือกว่า Part เดิมจะสลับไปไหน หรือไป \"รอจัดพื้นที่": [
"and 1 Part can be in only one bin — putting a Part into an occupied bin requires choosing where the old Part goes, or to \"Awaiting space",
"且 1 个 Part 只能在一个库位 — 将 Part 放入有货的库位时，需选择原 Part 换到哪里，或放到\"等待安排位置"
],
"เวลาจัด = ติ๊กครั้งแรก → ครั้งสุดท้ายของแต่ละใบเบิก · กะตามระบบ Barcode record (08:00–20:00 / 20:00–08:00": [
"Picking time = first tick → last tick of each issue slip · shifts follow the Barcode record system (08:00–20:00 / 20:00–08:00",
"备料时间 = 每张领料单第一次勾选 → 最后一次勾选 · 班次按 Barcode record 系统（08:00–20:00 / 20:00–08:00"
],
"ยังไม่ใช่ครั้งถัดไป) ถ้านับครบแล้ว ให้กดปุ่มสีน้ำเงินด้านบนเพื่อปิดครั้งนี้ก่อน จึงจะเริ่มครั้งต่อไปได้": [
"not the next count yet) If counting is complete, press the blue button above to close this count before starting the next",
"还不是下一次）如已盘完，请先按上方蓝色按钮结束本次，才能开始下一次"
],
"ชื่อและ Spec เดียวกันแต่รหัสต่างกัน — ตรวจป้ายว่าไม่ได้สแกนซ้ำ / ผิดรหัส ถ้าถูกต้องจริง กด \"บันทึกต่อ": [
"Same name and Spec but different codes — check the label wasn't scanned twice / wrong code; if it is truly correct, press \"Save anyway",
"名称和 Spec 相同但编码不同 — 检查标签是否重复扫描/编码错误，如确实正确，请按\"继续保存"
],
"ระบบออกเลขต่อจากเลขล่าสุดของรอบนี้ให้เอง และจดไว้ที่เซิร์ฟเวอร์ ทุกเครื่องเห็นตรงกัน · QR = TAG-": [
"The system issues numbers continuing from this round's latest and records them on the server; all devices see the same · QR = TAG-",
"系统自动接续本轮最新编号发放，并记录在服务器上，所有设备一致 · QR = TAG-"
],
"ระบบไม่ลบแถวออกจากชีต แต่ทำเครื่องหมายว่า \"ลบ\" พร้อมชื่อผู้ลบและเวลา (กู้คืนได้จากชีต CountScans": [
"The system doesn't delete rows from the sheet but marks them \"deleted\" with the deleter's name and time (restorable from the CountScans sheet",
"系统不会从表中删除行，而是标记为\"已删除\"并记录删除人和时间（可从 CountScans 表恢复"
],
"สแกน QR กล่องที่จะเอาออกจาก Location (เบิกไปผลิต / ย้ายไปคลังอื่น ฯลฯ) · ไม่ต้องเลือก Location": [
"Scan the QR of boxes to remove from a Location (issued to production / moved to another warehouse etc.) · no need to choose a Location",
"扫描要从 Location 移出的箱子 QR（领用到生产/移到其他仓库等）· 无需选择 Location"
],
"ช่องที่กด \"นับเสร็จ\" แล้วภายหลังลบรายการของครั้งนั้นออกจนหมด — ควรเปิดครั้งนั้นกลับให้นับใหม่": [
"Bins marked \"Count done\" whose items for that count were later all deleted — that count should be reopened for recounting",
"已按\"盘点完成\"但之后该次记录被全部删除的库位 — 应重新打开该次进行重盘"
],
"ประมาณจากความเร็วการนับตอนนี้ หักเวลาพัก/นอกเวลางานแล้ว — ถ้าเปลี่ยนจำนวนคน เวลาจะเปลี่ยนตาม": [
"Estimated from the current counting speed, excluding breaks/off-hours — if the number of people changes, the time changes accordingly",
"根据当前盘点速度估算，已扣除休息/非工作时间 — 人数变化时时间会相应变化"
],
"ใช้ตอนไม่มี Job order ให้เลือก · ทุกเครื่องจะเห็น Job นี้ (ไม่ส่งเข้าระบบ Job-order-tracking": [
"Use when there is no Job order to choose · all devices will see this Job (not sent to the Job-order-tracking system",
"在没有 Job order 可选时使用 · 所有设备都能看到此 Job（不发送到 Job-order-tracking 系统"
],
"ไปนับซ้ำ แก้ในแอปให้ตรงของจริง แล้วกด \"✔ นับซ้ำเสร็จ\" · ถ้ายังไม่ตรงต้องนับซ้ำอีกจนกว่าจะตรง": [
"go recount, correct the app to match the real stock, then press \"✔ Recount done\" · if still mismatched, recount again until it matches",
"去重盘，在应用中修正为与实物一致，然后按\"✔ 重盘完成\" · 如仍不一致，需继续重盘直到一致"
],
"ยอดรอบแรกเป็นตัวตั้ง · ทุกช่องต้องมีคนอื่นนับซ้ำ · นับซ้ำตรงกับรอบแรกถึงจะจบ (ไม่ดู Kingdee": [
"First-round quantity is the baseline · every bin must be recounted by someone else · ends when the recount matches the first round (Kingdee ignored",
"以第一轮数量为基准 · 每个库位都需由其他人重盘 · 重盘与第一轮一致才结束（不看 Kingdee"
],
"พาเลทจะกลับเข้า Stock และหลุดออกจากใบส่งของเดิม (ข้อมูลการขายจะถูกล้าง แต่ยังอยู่ในประวัติ": [
"The pallet returns to Stock and is removed from the old delivery note (sale data is cleared but kept in history",
"托盘将回到 Stock 并从原送货单移除（销售数据会清除，但保留在历史中"
],
"ระบบยังไม่ได้รับอนุญาต — ผู้ดูแลต้องเปิด Google Sheet → เมนู H9 Location → ตั้งค่าเริ่มต้น": [
"The system is not yet authorized — the admin must open the Google Sheet → menu H9 Location → Initial setup",
"系统尚未授权 — 管理员需打开 Google Sheet → 菜单 H9 Location → 初始设置"
],
"แตะช่อง (หรือสแกน QR ช่อง / สแกน-พิมพ์ชื่อพาร์ทในช่องค้นหา) แล้วสแกนของได้เลย (บันทึกลงชีท": [
"Tap a bin (or scan the bin QR / scan-type a part name in the search box) then scan items right away (saved to the sheet",
"点击库位（或扫描库位 QR / 在搜索框扫描或输入零件名称），然后直接扫描物品（保存到表格"
],
"ถ้าเป็นคนละกล่องที่ป้ายเหมือนกัน: ปิดกล้องแล้วสแกนแบบปกติ แล้วกด \"คนละกล่อง — บันทึกเพิ่ม": [
"If it's a different box with the same label: close the camera, scan normally, then press \"Different box — save extra",
"如果是标签相同的另一箱：关闭相机后正常扫描，然后按\"不同箱 — 追加保存"
],
"ไม่ตรง แต่ยังไม่กด \"นับรอบแรกเสร็จ\" — นับให้ครบแล้วกดนับเสร็จ ช่องจะไปอยู่ใน 🔁 ต้องนับซ้ำ": [
"mismatched but \"First count done\" not pressed yet — finish counting and press done; the bin moves to 🔁 Needs recount",
"不一致，但尚未按\"第一轮盘点完成\" — 盘完后按完成，库位将进入 🔁 需重盘"
],
"เพื่อเปิดรอบนับสต๊อก (นับหลายเครื่องพร้อมกันได้ และนับซ้ำครั้งที่ 2, 3, 4 เพื่อยืนยันได้": [
"to open a stock count round (multiple devices can count at once, with recounts #2, #3, #4 to confirm",
"以开启盘点轮次（可多台设备同时盘点，并可进行第 2、3、4 次重盘确认"
],
"⚠ Kingdee ไม่มี Lot นี้เลย — ไม่ทำใบโอน ต้องตรวจ (รับเข้าไม่ครบ / ป้ายผิด / Lot พิมพ์ผิด": [
"⚠ Kingdee has no such Lot at all — no transfer slip; needs checking (incomplete receipt / wrong label / Lot typo",
"⚠ Kingdee 中完全没有此 Lot — 不做调拨单，需检查（收货不完整/标签错误/Lot 输错"
],
"ยังไม่มีรายชื่อแผนก — เลือก \"＋ เพิ่มแผนกใหม่\" หรือให้ผู้ดูแลวางรายชื่อในชีต Departments": [
"No department list yet — choose \"＋ Add new department\" or ask the admin to paste names into the Departments sheet",
"尚无部门列表 — 选择\"＋ 添加新部门\"或请管理员在 Departments 表中填入名单"
],
"ตัวเลขในช่อง = นับไปแล้วกี่ครั้ง · เขียว = ตรง Kingdee (จบ) · แตะช่องเพื่อเริ่มสแกนนับ": [
"Number in bin = times counted · green = matches Kingdee (done) · tap a bin to start scan counting",
"库位中的数字 = 已盘次数 · 绿色 = 与 Kingdee 一致（完成）· 点击库位开始扫描盘点"
],
"เบราว์เซอร์นี้เปิดกล้องไม่ได้ (ต้องเปิดผ่าน https) — ใช้ปุ่ม \"ถ่ายรูปแนบ\" เลือกไฟล์แทน": [
"This browser can't open the camera (must be opened via https) — use the \"Attach photo\" button to pick a file instead",
"此浏览器无法打开相机（需通过 https 打开）— 请使用\"拍照附件\"按钮选择文件"
],
"การกด \"นับเสร็จ\" ก่อนเวลาเริ่มรอบจึงไม่ถูกนับ ให้แอดมินเริ่มรอบใหม่ด้วยเวลาที่ถูกต้อง": [
"so \"Count done\" presses before the round start time are not counted; ask an admin to start a new round with the correct time",
"因此在轮次开始时间之前按的\"盘点完成\"不计入，请管理员用正确时间重新开始轮次"
],
"ใส่รหัสพาร์ท แล้วถ่ายรูปให้เห็นชิ้นงานชัด ไม่ทับกัน ถ่ายตรงๆ จากด้านบนหรือด้านปลาย": [
"Enter the part code, then take a clear photo of the pieces, not overlapping, straight from the top or the end",
"输入零件编码，然后清晰拍摄工件，不要重叠，从正上方或端部直拍"
],
"กล่องนี้ยังไม่เคยสแกนเข้าแอป — ดูได้แค่ช่องที่ Kingdee บอกว่ามี Lot นี้ (ด้านล่าง": [
"This box has never been scanned into the app — only the bins where Kingdee says this Lot is are shown (below",
"此箱从未扫描进应用 — 只能查看 Kingdee 显示有此 Lot 的库位（见下方"
],
"ยังไม่ได้เปิดตัวดึงความเคลื่อนไหว — ต้องกดอนุญาตใน Apps Script ครั้งแรก (ฟังก์ชัน": [
"The movement fetcher is not enabled yet — authorize it in Apps Script the first time (function",
"尚未启用变动抓取程序 — 首次需在 Apps Script 中授权（函数"
],
"รายการนี้บันทึกก่อนเริ่มเก็บประวัติเต็ม — การแก้ไขระหว่างทางก่อนหน้านั้นอาจไม่ครบ": [
"This record was saved before full history was kept — earlier edits may be incomplete",
"此记录保存于完整历史记录启用之前 — 之前的修改可能不完整"
],
"กดแก้ → ยกเลิกการปิดตั้งแต่ครั้งที่ผิดขึ้นไป ช่องจะกลับเป็นครั้งนั้นและยังไม่ปิด": [
"Press edit → undo the closes from the wrong count upward; the bin returns to that count and stays open",
"按编辑 → 撤销从错误那次起的结束操作，库位将回到该次且未结束"
],
"ล่าสุดทั้งหมด\" ดึงมาแค่ 800 รายการล่าสุด — เลือก 7 วัน / เลือกวัน เพื่อข้อมูลครบ": [
"\"Latest all\" only fetches the latest 800 records — choose 7 days / a date for complete data",
"\"全部最新\"仅获取最近 800 条记录 — 选择 7 天/指定日期以获取完整数据"
],
"ไม่ได้รับอนุญาตให้ใช้กล้อง — กดอนุญาตกล้องที่แถบที่อยู่ของเบราว์เซอร์แล้วลองใหม่": [
"Camera permission denied — allow the camera in the browser's address bar and try again",
"未获得相机权限 — 请在浏览器地址栏允许相机后重试"
],
"กล่องนี้ยัง \"รอส่ง\" อยู่ในเครื่อง — รอให้ส่งขึ้นระบบก่อน แล้วสแกนเอาออกอีกครั้ง": [
"This box is still \"pending\" on this device — wait for it to upload, then scan it out again",
"此箱在本机仍为\"待发送\" — 等待上传后再扫描移出"
],
"ขายหลายพาเลทพร้อมกัน (ได้ใบส่งของรวม) ใช้ปุ่ม \"🚚 ขายหลายพาเลท\" ในหน้ารายการ": [
"To sell several pallets together (one combined delivery note) use the \"🚚 Sell multiple pallets\" button on the list page",
"多个托盘一起出售（合并送货单）请使用列表页的\"🚚 出售多个托盘\"按钮"
],
"จะนับเป็นของรอบนี้ ช่องอื่นแสดงเป็น \"ยังไม่นับ\" · ทุกเครื่องเห็นรอบเดียวกัน": [
"will count toward this round; other bins show \"Not counted\" · all devices see the same round",
"将计入本轮，其他库位显示为\"未盘点\" · 所有设备看到同一轮次"
],
"ถ้าใช่ จะปิดครั้งนี้เป็น \"ไม่พบของ\" — ถ้ายังไม่ได้สแกน ให้กดกลับไปสแกนก่อน": [
"If yes, this count closes as \"Nothing found\" — if you haven't scanned yet, go back and scan first",
"如果是，本次将以\"未找到物品\"结束 — 如尚未扫描，请先返回扫描"
],
"ไม่รวมพาเลทที่ลบแล้ว · ไฟล์สร้างในเครื่อง ใช้ได้ทั้ง PDA คอมฯ และโทรศัพท์": [
"Deleted pallets excluded · file is created on the device; works on PDA, PC and phone",
"不含已删除的托盘 · 文件在本机生成，PDA、电脑和手机都可使用"
],
"ไม่ได้บันทึก · ปิดกล้องแล้วสแกนแบบปกติเพื่อเลือก \"แบ่งกล่อง\" หรือ \"แทนที่": [
"Not saved · close the camera and scan normally to choose \"Split box\" or \"Replace",
"未保存 · 关闭相机后正常扫描，选择\"拆箱\"或\"替换"
],
"ข้อมูลจะถูกทำเครื่องหมาย \"ลบ\" ในชีต (ไม่หายจริง) เพื่อตรวจสอบย้อนหลังได้": [
"Data will be marked \"deleted\" in the sheet (not really removed) so it can be audited later",
"数据将在表中标记为\"已删除\"（不会真正删除），以便日后核查"
],
"ความคืบหน้าแยกตามรอบ (เทียบกับทุกช่องในโกดัง รวมช่องที่ Kingdee ไม่มีของ": [
"Progress by round (relative to all bins in the warehouse, including bins where Kingdee has no stock",
"按轮次的进度（相对于仓库所有库位，包括 Kingdee 无库存的库位"
],
"🔒 ขายแล้ว — แก้น้ำหนัก / ข้อมูล / ลบไม่ได้ (ถ้าจำเป็นให้กด \"ยกเลิกการขาย": [
"🔒 Sold — weight / data can't be edited or deleted (if necessary press \"Cancel sale",
"🔒 已售 — 不能修改重量/数据或删除（如有必要请按\"取消销售"
],
"❌ ไม่พบกล่องนี้ใน Location ใดเลย (ยังไม่ได้เก็บเข้า หรือเอาออก/ลบไปแล้ว": [
"❌ This box isn't in any Location (not stored yet, or removed/deleted",
"❌ 未在任何 Location 找到此箱（尚未入库，或已移出/删除"
],
"ตัวเลขในช่อง = จำนวนกล่อง (ถ้ามากกว่า 1) · แตะช่องเพื่อดูของในช่องนั้น": [
"Number in bin = number of boxes (if more than 1) · tap a bin to see its contents",
"库位中的数字 = 箱数（大于 1 时）· 点击库位查看其中物品"
],
"ยังไม่มีการจัดพาร์ทในช่วงนี้ — เริ่มนับเมื่อติ๊ก \"เบิกแล้ว\" ในหน้าเบิก": [
"No parts picked in this period — counting starts when \"Issued\" is ticked on the issue page",
"此期间没有备料 — 在领料页勾选\"已领\"后开始计算"
],
"ใช้แล้ว = มีของใน Kingdee หรือมีกล่องที่สแกนในแอป · ไม่นับ Public area": [
"Used = has stock in Kingdee or boxes scanned in the app · Public area not counted",
"已使用 = Kingdee 中有库存或应用中有扫描的箱子 · 不计 Public area"
],
"รายการ (รวมรอจัดพื้นที่) · สรุป — ข้อมูลปัจจุบันรวมการเปลี่ยนช่องแล้ว": [
"items (incl. awaiting space) · Summary — current data including bin changes",
"项（含等待安排位置）· 汇总 — 当前数据已包含库位变更"
],
"ไม่มีช่องว่าง เลือกช่องที่มีของได้ (Part เดิมจะสลับ / ไปรอจัดพื้นที่": [
"No empty bin; you may choose an occupied bin (the old Part will swap / go to awaiting space",
"没有空库位，可选择有货的库位（原 Part 将互换/进入等待安排位置"
],
"ยังไม่ได้อนุญาตกล้อง — เปิดสิทธิ์กล้องให้เบราว์เซอร์ในตั้งค่ามือถือ": [
"Camera not allowed yet — enable camera permission for the browser in phone settings",
"尚未允许相机 — 请在手机设置中为浏览器开启相机权限"
],
"ระบบเก็บ Location เดิม ผู้แก้ไข และเวลาไว้ในชีตเพื่อตรวจสอบย้อนหลัง": [
"The system keeps the old Location, editor and time in the sheet for auditing",
"系统在表中保留原 Location、修改人和时间以便核查"
],
"-เลข · ป้ายใช้ได้เฉพาะรอบนี้ (สแกนป้ายรอบเก่าในรอบใหม่ ระบบจะเตือน": [
"-number · labels are valid only for this round (scanning an old-round label in a new round will warn",
"-编号 · 标签仅限本轮使用（在新一轮扫描旧轮标签会提示"
],
"กรุณากรอกจำนวนเป็นตัวเลข (ถ้าไม่รู้ ให้เลือกหมายเหตุ \"ไม่รู้จำนวน": [
"Please enter the quantity as a number (if unknown, choose the note \"Quantity unknown",
"请输入数字数量（如不知道，请选择备注\"数量未知"
],
"เลือกรุ่นที่จะผลิต แล้วใส่จำนวน → แอปจะบอกว่าต้องไปหยิบ Part จาก": [
"Choose the model to produce and enter the quantity → the app tells you to pick Parts from",
"选择要生产的型号并输入数量 → 应用会告诉你从哪里取 Part"
],
"⚠ ตัดจากช่องที่สแกนเจอ Lot นี้น้อยกว่า Kingdee — อาจยังนับไม่ครบ": [
"⚠ Taken from bins where fewer of this Lot were scanned than Kingdee — counting may be incomplete",
"⚠ 从扫描到此 Lot 少于 Kingdee 的库位扣除 — 可能尚未盘完"
],
"⚠ ไม่อยู่ในรายการ Job ที่ยังไม่ปิด (บันทึกได้ แต่ตรวจเลขอีกครั้ง": [
"⚠ Not in the list of open Jobs (can be saved, but check the number again",
"⚠ 不在未关闭的 Job 列表中（可以保存，但请再次检查编号"
],
"🟠 ยังไม่ได้ต่อ Google Sheet — การเปลี่ยนเก็บในเครื่องนี้เท่านั้น": [
"🟠 Not connected to Google Sheet — changes are stored on this device only",
"🟠 尚未连接 Google Sheet — 更改仅保存在本设备"
],
"กรุณาใส่ชื่อหรือรหัสพนักงานของตัวเอง (อย่างน้อย 2 ตัว ห้ามใช้ 0": [
"Please enter your own name or employee ID (at least 2 characters, not 0",
"请输入你自己的姓名或工号（至少 2 个字符，不能用 0"
],
"ชื่อนี้จะถูกบันทึกเป็นผู้ไล่เช็ค และผู้เปลี่ยน Part ↔ Location": [
"This name is recorded as the checker and the person changing Part ↔ Location",
"此姓名将记录为巡检人及 Part ↔ Location 修改人"
],
"รายการที่บันทึกไม่ได้ (QR ซ้ำในรอบนับนี้) — ดูในรายการด้านล่าง": [
"Records that couldn't be saved (duplicate QR in this count round) — see the list below",
"无法保存的记录（本盘点轮次 QR 重复）— 见下方列表"
],
"📴 ออฟไลน์ — บันทึกได้ จะส่งขึ้น Google Sheet ให้เองเมื่อมีเน็ต": [
"📴 Offline — you can save; it will upload to Google Sheet automatically when online",
"📴 离线 — 可以保存，联网后会自动上传到 Google Sheet"
],
"ข้อมูลยังเก็บในชีต (สถานะ ลบแล้ว) ดูได้โดยติ๊ก \"แสดงที่ลบแล้ว": [
"Data remains in the sheet (status deleted); view it by ticking \"Show deleted",
"数据仍保留在表中（状态为已删除），勾选\"显示已删除\"可查看"
],
"ยอดที่นับเทียบกับยอด Kingdee · ตรงก็จบ · ไม่ตรงให้อีกคนนับซ้ำ": [
"Counted quantity vs Kingdee · match = done · mismatch = another person recounts",
"盘点数量与 Kingdee 对比 · 一致即完成 · 不一致由另一人重盘"
],
"ยังไม่ได้ตั้งรอบนับ — กด \"เริ่มรอบนับ\" ก่อน แล้วค่อยสร้างป้าย": [
"No count round set — press \"Start count round\" first, then create labels",
"尚未设置盘点轮次 — 请先按\"开始盘点轮次\"，再生成标签"
],
"แล้วลากกรอบรอบชิ้นงาน 1–3 ชิ้น (ชิ้นที่ชัดที่สุด) → แอปนับให้": [
"then drag a box around 1–3 pieces (the clearest ones) → the app counts for you",
"然后在 1–3 个工件（最清晰的）周围拖框 → 应用帮你计数"
],
"ในช่องนี้ — ไม่ได้บันทึก · ปิดกล้องแล้วสแกนแบบปกติเพื่อยืนยัน": [
"in this bin — not saved · close the camera and scan normally to confirm",
"在此库位 — 未保存 · 关闭相机后正常扫描以确认"
],
"ไม่มีเน็ต — ต้องเข้าเมนูตั้งค่าตอนมีเน็ตอย่างน้อย 1 ครั้งก่อน": [
"No internet — you must open settings while online at least once first",
"无网络 — 需先在联网时进入设置至少一次"
],
"บันทึกไว้เพื่อจัด Location ภายหลัง · ทุกเครื่องเห็นรายการนี้": [
"Saved for assigning a Location later · all devices see this record",
"已保存，稍后分配 Location · 所有设备都能看到此记录"
],
"รอบนี้จะหายจากรายการในแอป ประวัติการนับและรูปแนบจะยังเก็บไว้": [
"This round will disappear from the app list; count history and photos are kept",
"本轮将从应用列表中消失，盘点历史和照片仍会保留"
],
"ระบบเก็บยอดเดิม ผู้แก้ไข และเวลาไว้ในชีตเพื่อตรวจสอบย้อนหลัง": [
"The system keeps the old quantity, editor and time in the sheet for auditing",
"系统在表中保留原数量、修改人和时间以便核查"
],
"แตะชิ้นที่แอปพลาดเพื่อเพิ่ม · แตะจุดที่ผิดเพื่อลบ (ซูม 🔍 ได้": [
"Tap pieces the app missed to add · tap wrong dots to remove (🔍 zoom available",
"点击应用漏掉的工件以添加 · 点击错误的点以删除（可 🔍 缩放"
],
"แอปจำการสอนไว้ ครั้งหน้าพาร์ทเดียวกันนับได้เลยไม่ต้องลากกรอบ": [
"The app remembers this training; next time the same part counts without dragging a box",
"应用会记住此次训练，下次同一零件无需拖框即可计数"
],
"ไม่พบรหัสนี้ใน BOM / Kingdee / Material Master — กรอกชื่อเอง": [
"Code not found in BOM / Kingdee / Material Master — enter the name manually",
"在 BOM / Kingdee / Material Master 中找不到此编码 — 请手动输入名称"
],
"ยังไม่มี — สแกน Part ที่ไม่มีในระบบแล้วกด \"➕ แจ้ง Part ใหม่": [
"None yet — scan a Part not in the system and press \"➕ Report new Part",
"暂无 — 扫描系统中没有的 Part 后按\"➕ 报告新 Part"
],
"สร้าง QR ไม่ได้ (ต้องต่ออินเทอร์เน็ต) — ใช้ลิงก์ด้านล่างแทน": [
"Can't create QR (internet required) — use the link below instead",
"无法生成 QR（需联网）— 请改用下方链接"
],
"สแกน QR นี้ด้วยกล้องมือถือเพื่อเปิดแอปค้นหา Part ↔ Location": [
"Scan this QR with a phone camera to open the Part ↔ Location search app",
"用手机相机扫描此 QR 打开 Part ↔ Location 搜索应用"
],
"แทนชื่อเดิมด้วยชื่อใหม่ในผลนับสต๊อกและรูปทั้งหมด (ทุกรอบนับ": [
"Replace the old name with the new one in all stock count results and photos (all rounds",
"在所有盘点结果和照片中将旧名称替换为新名称（所有轮次"
],
"⚠ Package นี้ (รหัส + Lot + Package เดียวกัน) มีอยู่แล้วที่": [
"⚠ This Package (same code + Lot + Package) already exists at",
"⚠ 此 Package（相同编码 + Lot + Package）已存在于"
],
"ยังไม่ปิด — รายการที่สแกนไว้ยังอยู่ ต้องกด \"นับเสร็จ\" ใหม่": [
"Not closed — scanned items remain; press \"Count done\" again",
"未结束 — 已扫描的记录仍在，需重新按\"盘点完成\""
],
"ใช้บันทึกว่าใครเป็นคนสแกน / แก้ยอด / ลบ (จำไว้ในเครื่องนี้": [
"Used to record who scans / edits quantity / deletes (remembered on this device",
"用于记录谁扫描/修改数量/删除（保存在本设备"
],
"กติกา: นับครั้งที่ 1 → กดนับเสร็จ → ถ้าไม่ตรง Kingdee ให้": [
"Rule: count #1 → press Count done → if it doesn't match Kingdee,",
"规则：第 1 次盘点 → 按盘点完成 → 如与 Kingdee 不一致，"
],
"พิมพ์ Location แล้ว ② ช่องค้นหา / 📷 สแกน Part จะขึ้นทันที": [
"type the Location, then ② in the search box / 📷 scan a Part and it appears immediately",
"输入 Location，然后在 ② 搜索框 / 📷 扫描 Part 即刻显示"
],
"รายการที่บันทึกไม่ได้ (QR ซ้ำในระบบ) — ดูในรายการด้านล่าง": [
"Records that couldn't be saved (duplicate QR in the system) — see the list below",
"无法保存的记录（系统中 QR 重复）— 见下方列表"
],
"ใช้สองนิ้วถ่าง หรือแตะสองครั้งเพื่อซูม · ลากเพื่อเลื่อนดู": [
"Pinch with two fingers or double-tap to zoom · drag to pan",
"双指张开或双击缩放 · 拖动以移动查看"
],
"🔍 ค้นหาของ: Lot / รหัส / ชื่อ / Location (พิมพ์บางส่วนได้": [
"🔍 Find items: Lot / code / name / Location (partial input allowed",
"🔍 查找物品：Lot / 编码 / 名称 / Location（可输入部分"
],
"ชิ้นงานเล็กเกินไปในรูปนี้ — ถ่ายใกล้ขึ้นหรือถ่ายทีละส่วน": [
"Pieces are too small in this photo — move closer or photograph one section at a time",
"此照片中工件太小 — 请靠近拍摄或分段拍摄"
],
"ยังไม่มีรายการในกองนี้ — สแกนของหรือพิมพ์ชื่อพาร์ทได้เลย": [
"No items in this stack yet — scan items or type a part name",
"此堆尚无记录 — 扫描物品或输入零件名称"
],
"ยังไม่มีรายการในงานนี้ — สแกนของหรือพิมพ์ชื่อพาร์ทได้เลย": [
"No items in this job yet — scan items or type a part name",
"此工单尚无记录 — 扫描物品或输入零件名称"
],
"ลบแล้วผังจะเริ่มนับใหม่ว่างเปล่า ทุกเครื่องจะเห็นผลทันที": [
"After deleting, the map restarts empty; all devices see the result immediately",
"删除后布局图将从空开始重新计数，所有设备立即看到结果"
],
"ใน Location ใดเลย (ยังไม่ได้เก็บเข้า หรือเอาออก/ลบไปแล้ว": [
"in any Location (not stored yet, or removed/deleted",
"在任何 Location（尚未入库，或已移出/删除"
],
"📍 สแกนป้าย Part ที่อยู่ในช่องนี้ — ตรงแล้วไปช่องถัดไปเอง": [
"📍 Scan the label of the Part in this bin — when it matches, it moves to the next bin",
"📍 扫描此库位中 Part 的标签 — 一致后自动进入下一库位"
],
"📴 บันทึกในเครื่องแล้ว จะส่งขึ้น Google Sheet เมื่อมีเน็ต": [
"📴 Saved on this device; will upload to Google Sheet when online",
"📴 已保存在本机，联网后上传到 Google Sheet"
],
"พร้อมสแกน — สแกน QR สินค้า เลือก Location แล้วกด บันทึก": [
"Ready to scan — scan the product QR, choose a Location, then press Save",
"准备扫描 — 扫描产品 QR，选择 Location，然后按保存"
],
"แสดงลูกศร 10 Action ล่าสุด (บันทึก / ย้าย / แก้ยอด / ลบ": [
"Show arrows for the 10 latest Actions (save / move / edit qty / delete",
"显示最近 10 个操作的箭头（保存/移动/修改数量/删除"
],
"แอปจะบอกว่า Part ควรอยู่ช่องไหน → ดูช่องจริง แล้วยืนยัน": [
"The app tells you which bin the Part should be in → look at the real bin, then confirm",
"应用会提示 Part 应在哪个库位 → 查看实际库位后确认"
],
"ไม่มีเน็ต — ต้องต่อเน็ตเพื่อสร้าง Job ให้ทุกเครื่องเห็น": [
"No internet — you need internet to create a Job visible to all devices",
"无网络 — 需要联网才能创建所有设备可见的 Job"
],
"✅ สร้างพาเลทแล้ว — ถ่ายรูปแนบ / พิมพ์ป้ายติดพาเลทได้เลย": [
"✅ Pallet created — attach photos / print the pallet label now",
"✅ 托盘已创建 — 现在可拍照附件/打印托盘标签"
],
"✏ ลากกรอบรอบชิ้นงาน 1–3 ชิ้น (ให้พอดีชิ้น) แล้วกด ▶ นับ": [
"✏ Drag a box around 1–3 pieces (fitting the piece) then press ▶ Count",
"✏ 在 1–3 个工件周围拖框（贴合工件）然后按 ▶ 计数"
],
"Action ล่าสุด เรียงตามเวลา (1 = ล่าสุด, จาง = เก่ากว่า": [
"Latest Actions in time order (1 = latest, faded = older",
"最近操作按时间排序（1 = 最新，淡色 = 较早"
],
"Apps Script URL (/exec) — ว่าง = ใช้ค่าใน js/config.js": [
"Apps Script URL (/exec) — empty = use the value in js/config.js",
"Apps Script URL (/exec) — 留空 = 使用 js/config.js 中的值"
],
"เชื่อมต่อ Google Sheet ไม่สำเร็จ (เน็ตช้า/หลุดชั่วคราว": [
"Couldn't connect to Google Sheet (slow/temporarily lost connection",
"连接 Google Sheet 失败（网络慢/暂时断开"
],
"🟢 เชื่อม Google Sheet แล้ว — ทุกเครื่องเห็นการเปลี่ยน": [
"🟢 Connected to Google Sheet — all devices see changes",
"🟢 已连接 Google Sheet — 所有设备都能看到更改"
],
"Spec นี้มีหลายรหัส — ยืนยันเฉพาะช่องที่ตรงกับของจริง": [
"This Spec has several codes — confirm only bins that match the real item",
"此 Spec 有多个编码 — 只确认与实物一致的库位"
],
"ลิงก์เว็บ — ให้เครื่องอื่นสแกน QR นี้เพื่อเปิดใช้งาน": [
"Web link — let other devices scan this QR to start using it",
"网页链接 — 让其他设备扫描此 QR 即可使用"
],
"โหลดผังใหม่เองทุก 30 วินาที (เฉพาะตอนเปิดหน้าผังอยู่": [
"Reload the map automatically every 30 seconds (only while the map page is open",
"每 30 秒自动重新加载布局图（仅在布局图页面打开时"
],
"👁 โหมดผู้ดูแล (ใส่รหัสตั้งค่าแล้ว) — เห็นยอดของทุกคน": [
"👁 Admin mode (settings code entered) — see everyone's quantities",
"👁 管理员模式（已输入设置密码）— 可查看所有人的数量"
],
"ยังไม่มีรายการ Job order — ต่อเน็ตแล้วกด 🔄 โหลดใหม่": [
"No Job order list yet — connect to the internet and press 🔄 Reload",
"尚无 Job order 列表 — 联网后按 🔄 重新加载"
],
"ยังไม่ได้ตั้งรอบนับ — เทียบกับของทั้งหมดในแอปตอนนี้": [
"No count round set — comparing with everything in the app now",
"尚未设置盘点轮次 — 与应用中当前所有物品对比"
],
"อ่านค่าซ้ำ 2 รอบในครั้งเดียว ระบบตัดให้เหลือ 1 แล้ว": [
"Value read twice in one scan; the system trimmed it to 1",
"一次扫描读取了 2 次，系统已截为 1 次"
],
"ใช้ PDA / หัวสแกนได้: แตะช่องค้นหาแล้วยิงสแกนได้เลย": [
"PDA / scanners supported: tap the search box and scan right away",
"支持 PDA / 扫描枪：点击搜索框后直接扫描"
],
"❌ ยังไม่ได้ใส่ชื่อผู้สแกน — ปิดกล้องแล้วใส่ชื่อก่อน": [
"❌ Scanner name not entered — close the camera and enter a name first",
"❌ 尚未输入扫描人姓名 — 请关闭相机先输入姓名"
],
"🆕 ยังไม่เคยสอนพาร์ทนี้ — ถ่ายรูปแล้วลากกรอบตัวอย่าง": [
"🆕 This part hasn't been trained yet — take a photo and drag a sample box",
"🆕 此零件尚未训练 — 拍照后拖出样本框"
],
"#ตัวเลข = ครั้งที่นับในช่องนั้น · แตะช่องเพื่อเปิด": [
"#number = count number in that bin · tap a bin to open",
"#数字 = 该库位的盘点次数 · 点击库位打开"
],
"QR ผิดรูปแบบ อาจสแกนติดกัน 2 ครั้ง — กรุณาสแกนใหม่": [
"Invalid QR format; it may have been scanned twice together — please scan again",
"QR 格式错误，可能连续扫描了 2 次 — 请重新扫描"
],
"เบราว์เซอร์บล็อกหน้าต่างใหม่ — ใช้ปุ่มบันทึกรูปแทน": [
"The browser blocked the new window — use the save image button instead",
"浏览器阻止了新窗口 — 请改用保存图片按钮"
],
"📱 เก็บเฉพาะในเครื่องนี้ (ยังไม่ได้ต่อ Google Sheet": [
"📱 Stored on this device only (not connected to Google Sheet",
"📱 仅保存在本设备（尚未连接 Google Sheet"
],
"Job order ที่ยังไม่ปิด จากระบบ Job-order-tracking": [
"Open Job orders from the Job-order-tracking system",
"来自 Job-order-tracking 系统的未关闭 Job order"
],
"Kingdee มีรายการนี้ แต่วันนี้ยังไม่มีใครสแกนในแอป": [
"Kingdee has this item, but nobody has scanned it in the app today",
"Kingdee 有此项目，但今天还没有人在应用中扫描"
],
"placeholder=\"Location / รหัส / Spec / ชื่อ\" value": [
"placeholder=\"Location / code / Spec / name\" value",
"placeholder=\"Location / 编码 / Spec / 名称\" value"
],
"ช่องที่มีความเคลื่อนไหวในช่วงนี้มีกรอบส้มประบนผัง": [
"Bins with movement in this period have a dotted orange frame on the map",
"此期间有变动的库位在布局图上显示橙色虚线框"
],
"ยังไม่มี BOM ในเครื่อง — ต่อเน็ตแล้วกด 🔄 โหลดใหม่": [
"No BOM on this device — connect to the internet and press 🔄 Reload",
"本机没有 BOM — 联网后按 🔄 重新加载"
],
"สแกน / พิมพ์ รหัส · Lot · ชื่อพาร์ท · Spec · ช่อง": [
"Scan / type code · Lot · part name · Spec · bin",
"扫描/输入 编码 · Lot · 零件名称 · Spec · 库位"
],
"เบราว์เซอร์นี้เปิดกล้องไม่ได้ (ต้องเปิดผ่าน https": [
"This browser can't open the camera (must be opened via https",
"此浏览器无法打开相机（需通过 https 打开"
],
"เบราว์เซอร์บล็อกหน้าต่างใหม่ — อนุญาต Pop-up ก่อน": [
"The browser blocked the new window — allow pop-ups first",
"浏览器阻止了新窗口 — 请先允许弹出窗口"
],
"⚠ สแกนเจอมากกว่าที่ Kingdee มีให้โอน — ส่วนที่ขาด": [
"⚠ Scanned more than Kingdee has available to transfer — the shortfall",
"⚠ 扫描数量多于 Kingdee 可调拨数量 — 不足部分"
],
"⚠ ไม่พบรหัสนี้ใน BOM — ตรวจสอบอีกครั้ง (บันทึกได้": [
"⚠ Code not found in BOM — check again (can still be saved",
"⚠ BOM 中找不到此编码 — 请再次检查（仍可保存"
],
"📷 นับสต๊อกต้องถ่ายรูปแนบอย่างน้อย 1 รูปก่อนบันทึก": [
"📷 Stock count requires at least 1 attached photo before saving",
"📷 盘点需至少附 1 张照片才能保存"
],
"หาชิ้นงานในรูปไม่เจอ — ลองลากกรอบตัวอย่าง 1 ชิ้น": [
"Couldn't find pieces in the photo — try dragging a box around 1 sample piece",
"在照片中找不到工件 — 请尝试框选 1 个样本工件"
],
"ได้อย่างเดียว — คุณนับครั้งก่อนแล้ว บันทึกไม่ได้": [
"view only — you counted an earlier time; cannot save",
"只能查看 — 你已盘过前一次，无法保存"
],
"⚠ จำในเครื่องนี้แล้ว แต่ส่งขึ้นเซิร์ฟเวอร์ไม่ได้": [
"⚠ Remembered on this device but couldn't upload to the server",
"⚠ 已在本机记住，但无法上传到服务器"
],
"📱 แอปย้ายแล้ว แต่ Kingdee ยังไม่ทำรายการ (วันนี้": [
"📱 Moved in the app, but Kingdee hasn't recorded it yet (today",
"📱 应用中已移动，但 Kingdee 尚未处理（今天"
],
"กำลังดึงยอดนับ + ยอด Kingdee ล่าสุดก่อน Export…": [
"Fetching latest counts + Kingdee quantities before export…",
"导出前正在获取最新盘点数和 Kingdee 数量…"
],
"ค้นหา รหัส / ชื่อ / Spec / Lot (พิมพ์บางส่วนได้": [
"Search code / name / Spec / Lot (partial input allowed",
"搜索 编码 / 名称 / Spec / Lot（可输入部分"
],
"ถูกลบแล้ว รายการที่ยังไม่ส่งถูกเก็บไว้ในเครื่อง": [
"was deleted; unsent records are kept on this device",
"已被删除，未发送的记录保留在本机"
],
"ถ้าออกตอนนี้ช่องนี้จะยังไม่ถูกบันทึกว่านับเสร็จ": [
"If you leave now this bin won't be recorded as count done",
"如果现在离开，此库位将不会记录为盘点完成"
],
"พบ Part นี้อยู่ที่ช่องไหน? (ไม่ทราบ กด \"ไม่ระบุ": [
"Which bin is this Part in? (if unknown press \"Not specified",
"此 Part 在哪个库位？（不知道请按\"不指定"
],
"ล้างผลการเช็คทั้งหมดในเครื่องนี้ แล้วเริ่มใหม่?": [
"Clear all check results on this device and start over?",
"清除本机所有巡检结果并重新开始？"
],
"สแกน QR Location ก่อน แล้วสแกนกล่องต่อกันได้เลย": [
"Scan the Location QR first, then scan boxes one after another",
"先扫描 Location QR，然后连续扫描箱子"
],
"📍 หยิบจากชั้นวาง H9 — เรียงตามล็อก เดินทางเดียว": [
"📍 Pick from H9 shelves — sorted by lock, one walking route",
"📍 从 H9 货架取货 — 按锁位排序，一条路线"
],
"จากการนับรูปแล้ว — เลือก Location แล้วกดบันทึก": [
"from photo counting — choose a Location and press Save",
"来自照片计数 — 选择 Location 后按保存"
],
"นับรอบแรกแล้วไม่ตรง Kingdee — ให้อีกคนไปนับซ้ำ": [
"First count didn't match Kingdee — have another person recount",
"第一轮与 Kingdee 不一致 — 请另一人重盘"
],
"หรือพิมพ์รหัส Part ในช่องด้านบน (มีรายการแนะนำ": [
"or type the Part code in the box above (suggestions available",
"或在上方输入 Part 编码（有推荐列表"
],
"เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ต": [
"Can't connect to the server; check the internet",
"无法连接服务器，请检查网络"
],
"เซิร์ฟเวอร์กำลังยุ่ง (มีหลายคนส่งข้อมูลพร้อมกัน) — ระบบจะส่งให้อีกครั้งอัตโนมัติ": [
"Server is busy (many people sending at once) — it will be resent automatically",
"服务器繁忙（多人同时提交）— 系统会自动重新发送"
],
"เซิร์ฟเวอร์ตอบช้าเกินไป ลองใหม่อีกครั้ง": [
"The server is responding too slowly; try again",
"服务器响应过慢，请重试"
],
"แบ่งกล่อง หรือ สแกนกล่องเดิมซ้ำ? เลือกด้านล่าง": [
"Split box or scanned the same box twice? Choose below",
"拆箱还是重复扫描同一箱？请在下方选择"
],
"โหลด Job order ไม่ได้ — ใช้ข้อมูลเดิมในเครื่อง": [
"Can't load Job orders — using the data on this device",
"无法加载 Job order — 使用本机已有数据"
],
"โหลดตัวสร้าง Excel ไม่ได้ (ต้องต่ออินเทอร์เน็ต": [
"Can't load the Excel builder (internet required",
"无法加载 Excel 生成器（需联网"
],
"URL ต้องเป็น https://script.google.com/…/exec": [
"URL must be https://script.google.com/…/exec",
"URL 必须是 https://script.google.com/…/exec"
],
"ค้นหา ที่มา / หมายเหตุ / ผู้สร้าง / เลขเอกสาร": [
"Search source / note / creator / document no.",
"搜索 来源 / 备注 / 创建人 / 单据号"
],
"ช่องนี้จะว่าง และ Part จะไปอยู่ \"รอจัดพื้นที่": [
"This bin will be empty and the Part goes to \"Awaiting space",
"此库位将清空，Part 将进入\"等待安排位置"
],
"ต้องต่อเน็ตเพื่อลบรายการที่ส่งขึ้น Sheet แล้ว": [
"Internet required to delete records already sent to the Sheet",
"删除已上传到表格的记录需要联网"
],
"ลองสแกนใหม่ หรือพิมพ์บางส่วนของรหัสเพื่อค้นหา": [
"Try scanning again or type part of the code to search",
"请重新扫描，或输入部分编码搜索"
],
"เครื่องอื่นสแกนไว้) — ตรวจว่าแบ่งกล่องหรือซ้ำ": [
"scanned on another device) — check whether split box or duplicate",
"在其他设备扫描）— 检查是拆箱还是重复"
],
"⏳ กำลังโหลดฉบับล่าสุดจาก WHSYS (อาจถึง 1 นาที": [
"⏳ Loading the latest version from WHSYS (may take up to 1 minute",
"⏳ 正在从 WHSYS 加载最新版本（可能需 1 分钟"
],
"👆 แตะชิ้นที่ยังไม่มีจุด = เพิ่ม · แตะจุด = ลบ": [
"👆 Tap a piece without a dot = add · tap a dot = remove",
"👆 点击没有点的工件 = 添加 · 点击点 = 删除"
],
"คนละกล่อง/แบ่งกล่อง: Package เดียวกันอยู่ที่": [
"Different/split box: the same Package is at",
"不同箱/拆箱：同一 Package 位于"
],
"ต้องเชื่อมต่อ Google Sheet เพื่อจัดการรอบนี้": [
"Google Sheet connection required to manage this round",
"管理本轮需要连接 Google Sheet"
],
"ทันที และมีผลกับช่องที่นับไปแล้วในรอบนี้ด้วย": [
"immediately, and also affects bins already counted in this round",
"立即生效，并影响本轮已盘点的库位"
],
"นับเป็นจำนวนช่อง (รวมรายการในเครื่องที่รอส่ง": [
"Counted in bins (including pending records on devices",
"按库位数计算（含设备上待发送的记录"
],
"ยังไม่ได้ต่อ Google Sheet — สร้าง Job ไม่ได้": [
"Not connected to Google Sheet — can't create a Job",
"尚未连接 Google Sheet — 无法创建 Job"
],
"ย้ายของ: ช่องต้นทาง → ลูกศรแดงชี้ช่องปลายทาง": [
"Item move: source bin → red arrow points to destination bin",
"物品移动：源库位 → 红色箭头指向目标库位"
],
"รหัสตั้งค่า (การเปลี่ยน Location ต้องใช้รหัส": [
"Settings code (changing a Location requires the code",
"设置密码（修改 Location 需要密码"
],
"ส่งการเปลี่ยนที่รออยู่ขึ้น Google Sheet แล้ว": [
"Pending changes have been sent to Google Sheet",
"待发送的更改已上传到 Google Sheet"
],
"เติมข้อมูลจาก QR แล้ว — ตรวจสอบ/แก้ไข แล้วกด": [
"Filled from QR — check/edit, then press",
"已从 QR 填入 — 检查/修改后按"
],
"เอาออกทั้งกล่อง — กล่องจะหายจาก Location นี้": [
"Remove the whole box — the box will disappear from this Location",
"整箱移出 — 此箱将从该 Location 消失"
],
"โหลดตัวสร้าง PDF ไม่ได้ (ต้องต่ออินเทอร์เน็ต": [
"Can't load the PDF builder (internet required",
"无法加载 PDF 生成器（需联网"
],
"✅ เลือกแล้ว: ช่องว่าง (กดอีกครั้งเพื่อยกเลิก": [
"✅ Selected: empty bin (press again to cancel",
"✅ 已选择：空库位（再按一次取消"
],
"💡 เลือกชื่อคน เพื่อดูเส้นทางเดินและลำดับช่อง": [
"💡 Choose a person to see their walking route and bin order",
"💡 选择人员查看其行走路线和库位顺序"
],
"Kingdee ไม่มีในช่องนี้ — ใน Kingdee อยู่ที่": [
"Kingdee doesn't have it in this bin — in Kingdee it is at",
"Kingdee 中此库位没有 — Kingdee 中在"
],
"รหัส + Lot + Package เดียวกัน แต่ป้ายคนละใบ": [
"Same code + Lot + Package but a different label",
"相同编码 + Lot + Package，但标签不同"
],
"โหลดตัวสร้าง QR ไม่ได้ (ต้องต่ออินเทอร์เน็ต": [
"Can't load the QR builder (internet required",
"无法加载 QR 生成器（需联网"
],
"✅ ไม่มีรหัสซ้ำช่อง และไม่มีช่องที่มี 2 Part": [
"✅ No codes in duplicate bins and no bin with 2 Parts",
"✅ 没有重复库位的编码，也没有含 2 个 Part 的库位"
],
"➕ บันทึกเป็นอีกกล่อง — ใส่ยอด/ถ่ายรูปแล้วกด": [
"➕ Save as another box — enter qty/take photo then press",
"➕ 保存为另一箱 — 输入数量/拍照后按"
],
"📷 ต้องถ่ายรูปช่องว่างอย่างน้อย 1 รูปก่อนปิด": [
"📷 Take at least 1 photo of the empty bin before closing",
"📷 结束前至少拍 1 张空库位照片"
],
"Excel สำหรับตรวจ (ไม่ใช่ไฟล์นำเข้า Kingdee": [
"Excel for review (not a Kingdee import file",
"用于核查的 Excel（不是 Kingdee 导入文件"
],
"สแกน / พิมพ์ รหัส · Lot · ชื่อพาร์ท · Spec": [
"Scan / type code · Lot · part name · Spec",
"扫描/输入 编码 · Lot · 零件名称 · Spec"
],
"เลขพาเลทออกให้อัตโนมัติ (วันที่-ลำดับ เช่น": [
"Pallet numbers are issued automatically (date-sequence, e.g.",
"托盘编号自动生成（日期-序号，例如"
],
"เลขในช่อง = จำนวนวันของที่อยู่นานสุดในช่อง": [
"Number in bin = days the oldest item has been in the bin",
"库位中的数字 = 库位中最久物品的天数"
],
"โหลดตัวอ่าน QR ไม่ได้ (ต้องต่ออินเทอร์เน็ต": [
"Can't load the QR reader (internet required",
"无法加载 QR 读取器（需联网"
],
"ไฟล์ Excel (.xlsx) 3 ชีท: Location ทั้งหมด": [
"Excel file (.xlsx), 3 sheets: all Locations",
"Excel 文件（.xlsx）3 个工作表：全部 Location"
],
"ไม่พบพาร์ทในช่องนี้ (ช่องว่าง) ใช่หรือไม่?": [
"No parts found in this bin (empty bin), correct?",
"此库位没有零件（空库位），对吗？"
],
"📷 ยังตรวจรูปแนบไม่ได้ (รอเซิร์ฟเวอร์อัปเดต": [
"📷 Can't check attached photos yet (waiting for server update",
"📷 暂时无法检查附件照片（等待服务器更新"
],
"ของที่อยู่ก่อนนั้นแสดงเป็น \"≥\" (อย่างน้อย": [
"items there before then show as \"≥\" (at least",
"在此之前的物品显示为\"≥\"（至少"
],
"ถ้าเป็นกล่องเดิม ให้ลบรายการใดรายการหนึ่ง": [
"If it's the same box, delete one of the records",
"如果是同一箱，请删除其中一条记录"
],
"➕ คนละกล่อง (ป้ายเหมือนกัน) — บันทึกเพิ่ม": [
"➕ Different box (same label) — save extra",
"➕ 不同箱（标签相同）— 追加保存"
],
"📷 ต้องถ่ายรูปแนบอย่างน้อย 1 รูปก่อนบันทึก": [
"📷 Take at least 1 attached photo before saving",
"📷 保存前至少附 1 张照片"
],
"ช่องที่นับรอบแรกแล้วไม่ตรง Kingdee — ให้": [
"Bins whose first count didn't match Kingdee — have",
"第一轮与 Kingdee 不一致的库位 — 请"
],
"ด้วยยอดเดิม · ประวัติการเอาออกยังเก็บไว้": [
"with the original quantity · removal history is kept",
"使用原数量 · 移出历史仍保留"
],
"รอบนี้ยังไม่เคยสร้างป้าย — เริ่มที่เลข 1": [
"No labels created in this round yet — start at number 1",
"本轮尚未生成标签 — 从编号 1 开始"
],
"สแกน หรือกด ⌨ แล้วพิมพ์ รหัส / ชื่อพาร์ท": [
"Scan, or press ⌨ and type a code / part name",
"扫描，或按 ⌨ 输入编码/零件名称"
],
"เทียบยอด Kingdee ทุก 10 นาที · รอบล่าสุด": [
"Compare with Kingdee every 10 minutes · latest cycle",
"每 10 分钟与 Kingdee 对比 · 最近一次"
],
"โหลด BOM ไม่ได้ — ใช้ข้อมูลเดิมในเครื่อง": [
"Can't load BOM — using the data on this device",
"无法加载 BOM — 使用本机已有数据"
],
"ไม่พบรุ่นนี้ใน BOM — เลือกจากรายการแนะนำ": [
"Model not found in BOM — choose from the suggestions",
"BOM 中找不到此型号 — 请从推荐中选择"
],
"⚠ คลัง Defective / Scrap — ให้คนตรวจก่อน": [
"⚠ Defective / Scrap warehouse — have someone check first",
"⚠ Defective / Scrap 仓 — 请先人工检查"
],
"⚠ เซิร์ฟเวอร์ยังไม่บันทึก \"นับเสร็จ\" ของ": [
"⚠ The server hasn't recorded \"Count done\" for",
"⚠ 服务器尚未记录以下的\"盘点完成\""
],
"กลับแล้ว — นับต่อแล้วกด \"นับเสร็จ\" ใหม่": [
"reverted — keep counting and press \"Count done\" again",
"已退回 — 继续盘点后重新按\"盘点完成\""
],
"ครั้งยังไม่ตรง ต้องนับซ้ำอีกจนกว่าจะตรง": [
"counts still don't match; recount until they match",
"次仍不一致，需继续重盘直到一致"
],
"รูป · อัปโหลดเบื้องหลัง ใช้งานต่อได้เลย": [
"photos · uploading in the background; keep working",
"张照片 · 后台上传中，可继续使用"
],
"เช่น เพิ่มลงไฟล์ Excel แล้ว หรือแจ้งผิด": [
"e.g. added to the Excel file, or reported by mistake",
"例如已加入 Excel 文件，或误报"
],
"⚠️ ไม่พบรุ่นนี้ใน BOM — เลือกรุ่นเองได้": [
"⚠️ Model not found in BOM — you can choose the model yourself",
"⚠️ BOM 中找不到此型号 — 可自行选择型号"
],
"👇 แตะเลือกจากรายการ หรือพิมพ์รหัสให้ครบ": [
"👇 Tap to choose from the list or type the full code",
"👇 点击从列表选择或输入完整编码"
],
"📤 โหมดเอาออก — สแกน QR กล่องที่จะเอาออก": [
"📤 Remove mode — scan the QR of boxes to remove",
"📤 移出模式 — 扫描要移出的箱子 QR"
],
"กรุณากรอกชื่อจริง อย่างน้อย 2 ตัวอักษร": [
"Please enter your real name, at least 2 characters",
"请输入真实姓名，至少 2 个字符"
],
"กรุณาใส่รหัส Part อย่างน้อย 3 ตัวอักษร": [
"Please enter a Part code of at least 3 characters",
"请输入至少 3 个字符的 Part 编码"
],
"คนถัดไปต้องกรอกชื่อของตัวเองก่อนใช้งาน": [
"The next person must enter their own name before use",
"下一位使用前必须输入自己的姓名"
],
"ช่องที่มีการสแกน / ย้าย / กด \"นับเสร็จ": [
"Bins with scans / moves / \"Count done",
"有扫描/移动/\"盘点完成\"的库位"
],
"ทั้ง Kingdee และในแอปไม่มีของในช่องนี้": [
"Neither Kingdee nor the app has stock in this bin",
"Kingdee 和应用中此库位都没有物品"
],
"นับซ้ำ (ครั้งที่ 2, 3, 4…) จนกว่าจะตรง": [
"Recount (#2, #3, #4…) until it matches",
"重盘（第 2、3、4… 次）直到一致"
],
"ลูกศร 10 ความเคลื่อนไหว Kingdee ล่าสุด": [
"Arrows for the 10 latest Kingdee movements",
"最近 10 次 Kingdee 变动的箭头"
],
"ล้างที่ติ๊กเบิกไว้ทั้งหมดของใบเบิกนี้?": [
"Clear all issue ticks for this issue slip?",
"清除此领料单的所有领料勾选？"
],
"สแกนต่อได้เลย รูปจะส่งเองเมื่อมีสัญญาณ": [
"Keep scanning; photos upload when there is signal",
"继续扫描，有信号时照片会自动发送"
],
"ไม่ใส่รหัสก็นับได้ แต่แอปจะไม่จำการสอน": [
"You can count without a code, but the app won't remember the training",
"不输入编码也能计数，但应用不会记住训练"
],
"📴 บันทึกในเครื่องแล้ว จะส่งเมื่อมีเน็ต": [
"📴 Saved on this device; will upload when online",
"📴 已保存在本机，联网后发送"
],
"🔁 กล่องเดิม ป้ายใหม่ — แทนที่รายการที่": [
"🔁 Same box, new label — replace the record at",
"🔁 同一箱新标签 — 替换以下记录"
],
"กลับเป็นยังไม่ปิด (ต้องกดนับเสร็จใหม่": [
"back to not closed (press Count done again",
"退回未结束（需重新按盘点完成"
],
"พิมพ์หรือแตะเพื่อเลือก เลข Job / รุ่น": [
"Type or tap to choose Job no. / model",
"输入或点击选择 Job 号/型号"
],
"หากต้องการนับรอบที่ 2 กรอกยอดด้านล่าง": [
"To do count #2, enter the quantity below",
"如需进行第 2 次盘点，请在下方输入数量"
],
"⚠ มีกล่องที่ไม่มีจำนวน — ใส่จำนวนก่อน": [
"⚠ Some boxes have no quantity — enter quantities first",
"⚠ 有箱子没有数量 — 请先输入数量"
],
"✂ แบ่งกล่อง / คนละกล่อง — บันทึกเพิ่ม": [
"✂ Split box / different box — save extra",
"✂ 拆箱/不同箱 — 追加保存"
],
"Job ที่ยังไม่ปิด — แตะช่องเพื่อเลือก": [
"Open Jobs — tap to choose",
"未关闭的 Job — 点击选择"
],
"คนถัดไปต้องกรอกชื่อของตัวเองก่อนสแกน": [
"The next person must enter their own name before scanning",
"下一位扫描前必须输入自己的姓名"
],
"ค่าเริ่มต้น 08:00-12:00, 13:00-17:00": [
"Default 08:00-12:00, 13:00-17:00",
"默认 08:00-12:00, 13:00-17:00"
],
"พิมพ์ซ้ำได้เฉพาะเลขที่ออกไปแล้ว (ถึง": [
"Reprint only numbers already issued (up to",
"只能重印已发放的编号（到"
],
"พิมพ์รหัส / ชื่อ / Spec หรือสแกนป้าย": [
"Type code / name / Spec or scan a label",
"输入编码/名称/Spec 或扫描标签"
],
"เล็งป้าย QR / บาร์โค้ด ให้อยู่ในกรอบ": [
"Aim the QR / barcode label inside the frame",
"将 QR/条码标签对准框内"
],
"ไม่พบคอลัมน์ Job order / Order model": [
"Job order / Order model column not found",
"找不到 Job order / Order model 列"
],
"➕ สร้าง Job ใหม่ (ไม่มี Job ให้เลือก": [
"➕ Create a new Job (no Job to choose",
"➕ 新建 Job（没有可选的 Job"
],
"? (จะหายจากรายการ Job ของทุกเครื่อง": [
"? (it will disappear from every device's Job list",
"？（将从所有设备的 Job 列表中消失"
],
"Kingdee มี แต่นับเสร็จแล้วไม่เจอของ": [
"Kingdee has it, but nothing was found after counting",
"Kingdee 有，但盘点完成后未找到"
],
"การแก้จะเก็บน้ำหนักเดิมไว้ในประวัติ": [
"Editing keeps the old weight in history",
"修改会在历史中保留原重量"
],
"กำลังส่งข้อมูล รอสักครู่แล้วลองใหม่": [
"Sending data, please wait and try again",
"正在发送数据，请稍后重试"
],
"ดึงข้อมูลจาก Google Sheet ไม่สำเร็จ": [
"Couldn't fetch data from Google Sheet",
"从 Google Sheet 获取数据失败"
],
"ต้องลากกรอบตัวอย่างอย่างน้อย 1 ชิ้น": [
"Drag a sample box around at least 1 piece",
"至少框选 1 个样本工件"
],
"รายการนี้ส่งไปแล้ว กรุณาแก้อีกครั้ง": [
"This record has already been sent; please edit again",
"此记录已发送，请重新修改"
],
"แต่ Kingdee ไม่ได้บอกว่าอยู่ช่องนี้": [
"but Kingdee doesn't say it's in this bin",
"但 Kingdee 未显示在此库位"
],
"แล้ว (หายจากการค้นหาหลังเปิดแอปใหม่": [
"(disappears from search after reopening the app",
"（重新打开应用后从搜索中消失"
],
"ไม่มี Location นี้ในผัง (เช่น L3-05": [
"This Location isn't on the map (e.g. L3-05",
"布局图中没有此 Location（如 L3-05"
],
"ไม่ได้ใส่รหัสพาร์ท — ไม่ได้จำการสอน": [
"No part code entered — training not remembered",
"未输入零件编码 — 未记住训练"
],
"⏳ กำลังหาว่ากล่องนี้สแกนไว้ช่องไหน…": [
"⏳ Finding which bin this box was scanned in…",
"⏳ 正在查找此箱扫描在哪个库位…"
],
"⚠️ ช่องนี้มีคนนับรอบที่ 1 แล้ว (โดย": [
"⚠️ This bin already has count #1 (by",
"⚠️ 此库位已有第 1 次盘点（由"
],
"⬜ ช่องว่างในระบบ (ไม่มี Part ผูกไว้": [
"⬜ Empty bin in the system (no Part assigned",
"⬜ 系统中的空库位（未绑定 Part"
],
"📈 ความเคลื่อนไหว Kingdee ของช่องนี้": [
"📈 Kingdee movements for this bin",
"📈 此库位的 Kingdee 变动"
],
"กรุณาสร้างหรือเลือกรอบนับสต๊อกก่อน": [
"Please create or choose a stock count round first",
"请先创建或选择盘点轮次"
],
"กล่องนี้ไม่มียอด — เอาออกทั้งกล่อง": [
"This box has no quantity — remove the whole box",
"此箱没有数量 — 整箱移出"
],
"ช่องที่ไม่ตรงไปอยู่ใน 🔁 ต้องนับซ้ำ": [
"Mismatched bins go to 🔁 Needs recount",
"不一致的库位进入 🔁 需重盘"
],
"ดูอย่างเดียว ยังไม่ส่งเข้า Kingdee": [
"View only, not sent to Kingdee yet",
"仅查看，尚未发送到 Kingdee"
],
"บันทึก URL แล้ว — กรุณาใส่รหัสใหม่": [
"URL saved — please enter the code again",
"URL 已保存 — 请重新输入密码"
],
"บันทึกแค่ Part ใหม่ (ยังไม่ใส่ช่อง": [
"Save only the new Part (no bin yet",
"仅保存新 Part（尚未放入库位"
],
"ยอดยังไม่ตรงกัน — กรุณานับครั้งที่": [
"Quantities still don't match — please do count #",
"数量仍不一致 — 请进行第"
],
"ยังไม่มี — ทุกช่องตรงตามไฟล์ Excel": [
"None — all bins match the Excel file",
"暂无 — 所有库位与 Excel 文件一致"
],
"ยังไม่มีผลนับที่บันทึกไว้ในเครื่อง": [
"No count results saved on this device yet",
"本机尚无已保存的盘点结果"
],
"รายละเอียดอื่น เช่น ปลายทาง (ถ้ามี": [
"Other details, e.g. destination (if any",
"其他详情，如目的地（如有"
],
"สแกนช่อง / ป้าย Part เพื่อนับสต๊อก": [
"Scan a bin / Part label to count stock",
"扫描库位/Part 标签进行盘点"
],
"เปิดอัปเดตอัตโนมัติ (ทุก 30 วินาที": [
"Turn on auto update (every 30 seconds",
"开启自动更新（每 30 秒"
],
"เลือก \"บันทึกเป็น PDF\" ในหน้าพิมพ์": [
"Choose \"Save as PDF\" on the print page",
"在打印页面选择\"另存为 PDF\""
],
"เอาออกบางส่วน — กล่องยังอยู่ เหลือ": [
"Partial removal — the box stays, remaining",
"部分移出 — 箱子仍在，剩余"
],
"แอปมีการสแกนรายการนี้ในวันเดียวกัน": [
"The app scanned this item on the same day",
"应用在同一天扫描过此项目"
],
"ไม่ตรง Kingdee — ส่งให้อีกคนนับซ้ำ": [
"Doesn't match Kingdee — send to another person to recount",
"与 Kingdee 不一致 — 交给另一人重盘"
],
"กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร": [
"Please enter a name of at least 2 characters",
"请输入至少 2 个字符的姓名"
],
"กรุณาใส่เลขที่เอกสาร / ผู้รับซื้อ": [
"Please enter the document no. / buyer",
"请输入单据号/买方"
],
"ข้อความยาวผิดปกติ — กรุณาสแกนใหม่": [
"Unusually long text — please scan again",
"文本异常过长 — 请重新扫描"
],
"ช่อง (รวมช่องว่าง) · Part ทั้งหมด": [
"bins (incl. empty) · all Parts",
"库位（含空库位）· 全部 Part"
],
"ทันที — พิมพ์แปะที่ช่องชั้นวางได้": [
"immediately — print and stick on the shelf bin",
"立即 — 可打印贴在货架库位上"
],
"นับช่องนี้เสร็จ\" — ระบบจึงยังเป็น": [
"Bin count done\" — so the system still shows",
"本库位盘点完成\" — 因此系统仍为"
],
"นับเจอ แต่ Kingdee ไม่มีในช่องนี้": [
"Found by counting, but Kingdee doesn't have it in this bin",
"盘点发现，但 Kingdee 中此库位没有"
],
"พิมพ์ Location ที่จะเก็บ Part นี้": [
"Type the Location to store this Part",
"输入存放此 Part 的 Location"
],
"ยกเลิกแล้ว — สแกนรายการใหม่ได้เลย": [
"Cancelled — scan a new item",
"已取消 — 可扫描新项目"
],
"ยังไม่เช็ค — สแกนป้าย Part ในช่อง": [
"Not checked — scan the Part label in the bin",
"未检查 — 扫描库位中的 Part 标签"
],
"รหัส / Lot / จำนวน ตรงกับ Kingdee": [
"Code / Lot / quantity match Kingdee",
"编码/Lot/数量与 Kingdee 一致"
],
"รหัส Part, Spec หรือชื่อ — หรือกด": [
"Part code, Spec or name — or press",
"Part 编码、Spec 或名称 — 或按"
],
"ลูกศร = 10 รายการล่าสุดของช่วงนี้": [
"Arrows = 10 latest records in this period",
"箭头 = 此期间最近 10 条记录"
],
"หักเวลาพัก/นอกเวลา) · แตะเพื่อแก้": [
"excluding breaks/off-hours) · tap to edit",
"扣除休息/非工作时间）· 点击修改"
],
"อายุ Lot = อายุมากสุดที่เป็นไปได้": [
"Lot age = the oldest possible age",
"Lot 天数 = 可能的最长天数"
],
"เซิร์ฟเวอร์ตอบกลับผิดรูปแบบ (HTTP": [
"Server returned an invalid response (HTTP",
"服务器返回格式错误（HTTP"
],
"แต่ยังไม่มี Location ในชั้นวางนี้": [
"but this shelf has no Location yet",
"但此货架尚无 Location"
],
"ไม่พบพาเลท — กด \"＋ สร้างพาเลทใหม่": [
"No pallet found — press \"＋ Create new pallet",
"未找到托盘 — 按\"＋ 新建托盘"
],
"ℹ️ ชื่อเหมือนกัน แต่คนละรหัส/Spec": [
"ℹ️ Same name but different code/Spec",
"ℹ️ 名称相同但编码/Spec 不同"
],
"กด \"✔ สแกนครบ นับช่องนี้เสร็จ\" →": [
"Press \"✔ All scanned, bin count done\" →",
"按\"✔ 已扫完，本库位盘点完成\" →"
],
"กรอกชื่อผู้ใช้งานก่อนเริ่มใช้แอป": [
"Enter a user name before using the app",
"使用应用前请先输入用户名"
],
"ของชิ้นเดียวกันอาจแยกเก็บ 2 ช่อง": [
"The same item may be stored in 2 bins",
"同一物品可能分放在 2 个库位"
],
"จำนวนต้องเป็นตัวเลข หรือเว้นว่าง": [
"Quantity must be a number or left blank",
"数量必须是数字或留空"
],
"ยอด Kingdee ไม่เปลี่ยนเลยตั้งแต่": [
"Kingdee quantities haven't changed since",
"Kingdee 数量自以下时间起未变化"
],
"รายการนับสต๊อกล่าสุด (เครื่องนี้": [
"Latest stock count records (this device",
"最近的盘点记录（本设备"
],
"สแกน Part / พิมพ์ช่อง เช่น L3-05": [
"Scan a Part / type a bin, e.g. L3-05",
"扫描 Part / 输入库位，如 L3-05"
],
"สแกน QR ของ Location หรือกดเลือก": [
"Scan the Location QR or tap to choose",
"扫描 Location QR 或点击选择"
],
"เลขที่เอกสาร / ผู้รับซื้อ (ถ้ามี": [
"Document no. / buyer (if any",
"单据号/买方（如有"
],
"เว้นว่าง = ใช้ค่าใน js/config.js": [
"Blank = use the value in js/config.js",
"留空 = 使用 js/config.js 中的值"
],
"⬇️ Export ข้อมูล Location / Part": [
"⬇️ Export Location / Part data",
"⬇️ 导出 Location / Part 数据"
],
"⬜ ช่องว่าง — ไม่มีพาร์ทในช่องนี้": [
"⬜ Empty bin — no parts in this bin",
"⬜ 空库位 — 此库位没有零件"
],
"Kingdee ไม่ได้บอกว่าอยู่ช่องนี้": [
"Kingdee doesn't say it's in this bin",
"Kingdee 未显示在此库位"
],
"Part เดิมจะไปอยู่ \"รอจัดพื้นที่": [
"The old Part goes to \"Awaiting space",
"原 Part 将进入\"等待安排位置"
],
"ช่องที่ยอดนับ 1 และ 2 ไม่ตรงกัน": [
"Bins where counts 1 and 2 don't match",
"第 1 次和第 2 次盘点不一致的库位"
],
"ยังไม่มีข้อมูลการนับในรอบไหนเลย": [
"No count data in any round yet",
"所有轮次都还没有盘点数据"
],
"รูปแบบช่องไม่ถูกต้อง เช่น L3-07": [
"Invalid bin format, e.g. L3-07",
"库位格式错误，例如 L3-07"
],
"อยู่ในอนาคต — เซิร์ฟเวอร์ตอนนี้": [
"is in the future — the server now",
"在未来 — 服务器当前"
],
"อัปเดต BOM ล่าสุดจาก WHSYS แล้ว": [
"Updated the latest BOM from WHSYS",
"已从 WHSYS 更新最新 BOM"
],
"แล้ว — ครั้งถัดไปต้องเป็นคนละคน": [
"already — the next count must be a different person",
"— 下一次必须由不同的人盘点"
],
"ใส่ไว้ แอปจะจำการสอนของพาร์ทนี้": [
"entered, the app will remember the training for this part",
"已输入，应用将记住此零件的训练"
],
"⚠ Package เดียวกันมีอยู่แล้วที่": [
"⚠ The same Package already exists at",
"⚠ 同一 Package 已存在于"
],
"📊 ดูสรุปแยก Line / ชั้น / กลุ่ม": [
"📊 Summary by Line / shelf / group",
"📊 按 Line / 货架 / 分组汇总"
],
"📊 สรุปรายวัน · เวลาโฟล์คลิฟท์ ≈": [
"📊 Daily summary · forklift time ≈",
"📊 每日汇总 · 叉车时间 ≈"
],
"📍 Lot นี้ทั้งหมดใน Kingdee อยู่": [
"📍 All of this Lot in Kingdee is at",
"📍 Kingdee 中此 Lot 全部位于"
],
"Job order / รุ่น เช่น SCDD2025": [
"Job order / model, e.g. SCDD2025",
"Job order / 型号，如 SCDD2025"
],
"ของที่ Kingdee ยังไม่ได้ลงช่อง": [
"Items Kingdee hasn't put into a bin yet",
"Kingdee 尚未放入库位的物品"
],
"ช่อง (อาจแบ่งกล่อง หรือสแกนซ้ำ": [
"bins (maybe split box or duplicate scan",
"个库位（可能拆箱或重复扫描"
],
"ทั้งหมด (นับ 1 + นับ 2 + นับ 3": [
"Total (count 1 + count 2 + count 3",
"全部（第 1 次 + 第 2 次 + 第 3 次"
],
"บันทึกแล้วไปช่องถัดไปอัตโนมัติ": [
"After saving, go to the next bin automatically",
"保存后自动进入下一库位"
],
"ยังไม่ตรง — ต้องนับซ้ำอีกครั้ง": [
"Still mismatched — needs another recount",
"仍不一致 — 需再次重盘"
],
"ยังไม่ได้ตั้งค่า API URL (กด ⚙": [
"API URL not set (press ⚙",
"尚未设置 API URL（按 ⚙"
],
"ระบบมีของ ยังไม่ได้นับในรอบนี้": [
"In the system, not counted in this round yet",
"系统中有，本轮尚未盘点"
],
"รายการ · เรียง Lot เก่าสุดก่อน": [
"items · oldest Lot first",
"项 · 最早 Lot 优先"
],
"รายการนี้ยังไม่ได้บันทึกในระบบ": [
"This record hasn't been saved in the system",
"此记录尚未保存到系统"
],
"ออฟไลน์ — เช็คกล่องในแอปไม่ได้": [
"Offline — can't check boxes in the app",
"离线 — 无法在应用中检查箱子"
],
"เลขในช่อง = ลำดับที่ไปช่องนั้น": [
"Number in bin = visit order",
"库位中的数字 = 到达顺序"
],
"เล็งให้เห็นของชัด แล้วกด \"ถ่าย": [
"Aim so the item is clear, then press \"Shoot",
"对准使物品清晰，然后按\"拍摄"
],
"แตะรูปเพื่อเปิดใน Google Drive": [
"Tap the photo to open in Google Drive",
"点击照片在 Google Drive 中打开"
],
"ในช่องนี้ — ตรวจป้ายก่อนบันทึก": [
"in this bin — check the label before saving",
"在此库位 — 保存前请检查标签"
],
"↩️ ยกเลิกการขาย (คืนเข้า Stock": [
"↩️ Cancel sale (return to Stock",
"↩️ 取消销售（退回 Stock"
],
"⚠ ช่องที่ชื่อนี้นับซ้ำ 2 ครั้ง": [
"⚠ Bins counted twice by this name",
"⚠ 此姓名重复盘点 2 次的库位"
],
"✔ เชื่อมต่อได้ เวลาเซิร์ฟเวอร์": [
"✔ Connected, server time",
"✔ 连接成功，服务器时间"
],
"Kingdee เปลี่ยน (ช่วงที่เลือก": [
"Kingdee changed (selected period",
"Kingdee 变化（所选期间"
],
"Location / รหัส / Spec / ชื่อ": [
"Location / code / Spec / name",
"Location / 编码 / Spec / 名称"
],
"กรอง รหัส · Lot · ชื่อ · Spec": [
"Filter code · Lot · name · Spec",
"筛选 编码 · Lot · 名称 · Spec"
],
"กรอง รหัส · Lot · ชื่อ · ช่อง": [
"Filter code · Lot · name · bin",
"筛选 编码 · Lot · 名称 · 库位"
],
"ค้นช่อง / รหัส / ชื่อ / คนแก้": [
"Search bin / code / name / editor",
"搜索 库位 / 编码 / 名称 / 修改人"
],
"ค้นรหัส / ชื่อ / Spec / กลุ่ม": [
"Search code / name / Spec / group",
"搜索 编码 / 名称 / Spec / 分组"
],
"ช่องที่บันทึก/ย้ายของเข้าแล้ว": [
"Bins with items saved/moved in",
"已保存/移入物品的库位"
],
"ด้านหน้า: รายละเอียดที่ไม่ตรง": [
"Front: mismatch details",
"正面：不一致详情"
],
"ด้านหลัง: รายละเอียดที่ไม่ตรง": [
"Back: mismatch details",
"背面：不一致详情"
],
"พิมพ์หมายเหตุเพิ่มเติม (ถ้ามี": [
"Type additional notes (if any",
"输入附加备注（如有"
],
"มีของแต่จำนวนหรือรายการไม่ตรง": [
"Has items but quantity or items don't match",
"有物品但数量或项目不一致"
],
"ยังไม่ชั่ง เว้นว่างไว้ก่อนได้": [
"Not weighed — can be left blank for now",
"未称重 — 可先留空"
],
"ยังไม่ได้ตั้งค่า Google Sheet": [
"Google Sheet not configured",
"尚未设置 Google Sheet"
],
"รายงาน + รูปถ่ายของแต่ละพาเลท": [
"Report + photos of each pallet",
"报告 + 每个托盘的照片"
],
"ลากกรอบรอบชิ้นงานตัวอย่างก่อน": [
"Drag a box around a sample piece first",
"请先框选样本工件"
],
"อยู่แล้ว แต่รหัสสินค้าต่างกัน": [
"already, but the product code differs",
"已存在，但产品编码不同"
],
"แจ้งเป็น Part ใหม่ไว้แล้ว โดย": [
"Already reported as a new Part by",
"已报告为新 Part，报告人"
],
"แต่มีใน Public area (ด้านล่าง": [
"but in Public area (below",
"但在 Public area（见下方"
],
"แยกต่างหาก ไม่กระทบยอดเก่า) →": [
"separate, doesn't affect old quantities) →",
"分开处理，不影响原数量）→"
],
"แล้ว — ใส่ยอดที่นับได้ แล้วกด": [
"— enter the counted quantity then press",
"— 输入盘点数量后按"
],
"ใช่ (อยู่ก่อนเริ่มเก็บประวัติ": [
"yes (before history was kept",
"是（在开始记录历史之前"
],
"ไม่มีช่องนี้ในผัง (เช่น L3-07": [
"This bin isn't on the map (e.g. L3-07",
"布局图中没有此库位（如 L3-07"
],
"ไม่มีรายการ Public ใน Kingdee": [
"No Public items in Kingdee",
"Kingdee 中没有 Public 项目"
],
"ไม่มีรายการในเงื่อนไขที่เลือก": [
"No items match the selected filter",
"没有符合所选条件的项目"
],
"ไล่ตามช่อง — สแกน Part ในช่อง": [
"Check by bin — scan the Part in the bin",
"按库位巡检 — 扫描库位中的 Part"
],
"⏳ กำลังโหลด Job ที่ยังไม่ปิด…": [
"⏳ Loading open Jobs…",
"⏳ 正在加载未关闭的 Job…"
],
"➕ แจ้ง Part ใหม่ (ไม่มีในระบบ": [
"➕ Report new Part (not in the system",
"➕ 报告新 Part（系统中没有"
],
"🆕 แจ้ง Part ใหม่ (ไม่มีในระบบ": [
"🆕 Report new Part (not in the system",
"🆕 报告新 Part（系统中没有"
],
"📝 บันทึกจำนวนนี้ (หน้ากรอกเอง": [
"📝 Save this quantity (manual entry page",
"📝 保存此数量（手动输入页"
],
"🖼 เลือกจากเครื่อง (ได้หลายรูป": [
"🖼 Choose from device (multiple allowed",
"🖼 从设备选择（可多张"
],
"3 รายการก่อนหน้า (เข้ม → จาง": [
"3 previous records (dark → faded",
"前 3 条记录（深 → 浅"
],
"กรุณากรอกชื่อก่อนเริ่มใช้งาน": [
"Please enter a name before starting",
"开始使用前请输入姓名"
],
"กำลังอัปโหลดรูปนี้ รอสักครู่": [
"Uploading this photo, please wait",
"正在上传此照片，请稍候"
],
"ช่องนี้ลงทะเบียนเป็นช่องว่าง": [
"This bin is registered as empty",
"此库位登记为空库位"
],
"ป้ายคนละใบ (Package เดียวกัน": [
"Different label (same Package",
"标签不同（同一 Package"
],
"ยังไม่มีรายการที่สแกน/บันทึก": [
"No items scanned/saved yet",
"尚无扫描/保存的记录"
],
"สาเหตุที่ไม่ตรง (จำนวนรายการ": [
"Mismatch reasons (number of items",
"不一致原因（项目数"
],
"อยู่ที่ Location นี้อยู่แล้ว": [
"is already at this Location",
"已在此 Location"
],
"เช่น นับประจำเดือน / ตรวจซ้ำ": [
"e.g. monthly count / re-check",
"例如月度盘点/复查"
],
"เวลาสิ้นสุดต้องหลังเวลาเริ่ม": [
"End time must be after start time",
"结束时间必须晚于开始时间"
],
"ไม่มีความเคลื่อนไหวในช่วงนี้": [
"No movement in this period",
"此期间没有变动"
],
"⏳ มีใน H9 แต่ยังรอจัดพื้นที่": [
"⏳ In H9 but awaiting space",
"⏳ 在 H9 中但等待安排位置"
],
"▶ เล่นย้อนหลัง / เส้นทางเดิน": [
"▶ Replay / walking route",
"▶ 回放/行走路线"
],
"⚠️ Spec เดียวกัน แต่คนละรหัส": [
"⚠️ Same Spec but different code",
"⚠️ Spec 相同但编码不同"
],
"⚠️ ยืนยันใส่ Part ใหม่ลงช่อง": [
"⚠️ Confirm putting the new Part in the bin",
"⚠️ 确认将新 Part 放入库位"
],
"✏️ เปลี่ยน Part ของ Location": [
"✏️ Change the Part of a Location",
"✏️ 修改 Location 的 Part"
],
"✏️ แก้ข้อมูล: ให้ช่องนี้เป็น": [
"✏️ Edit data: make this bin",
"✏️ 修改数据：将此库位设为"
],
"❌ ไม่อยู่ในรายการเบิกรุ่นนี้": [
"❌ Not in this model's issue list",
"❌ 不在此型号的领料清单中"
],
"⬇️ Export รายการรอจัดพื้นที่": [
"⬇️ Export awaiting-space list",
"⬇️ 导出等待安排位置列表"
],
"📍 Kingdee บอกว่า Lot นี้อยู่": [
"📍 Kingdee says this Lot is at",
"📍 Kingdee 显示此 Lot 位于"
],
"📍 ตั้งเป็น Location ปัจจุบัน": [
"📍 Set as current Location",
"📍 设为当前 Location"
],
"🔒 รอบนับสต๊อกนี้ปิดแล้ว — กด": [
"🔒 This stock count round is closed — press",
"🔒 此盘点轮次已关闭 — 按"
],
"🔓 นับซ้ำเพิ่มเติม (กรณีพิเศษ": [
"🔓 Extra recount (special case",
"🔓 额外重盘（特殊情况"
],
"PDA Scan · Scrap · พิมพ์โดย": [
"PDA Scan · Scrap · printed by",
"PDA Scan · Scrap · 打印人"
],
"Part นี้อยู่ช่องนี้อยู่แล้ว": [
"This Part is already in this bin",
"此 Part 已在此库位"
],
"Part ใหม่ ใส่ช่องแทนของเก่า": [
"New Part replacing the old one in the bin",
"新 Part 替换库位中的旧物品"
],
"กำลังโหลดเลขที่สร้างไปแล้ว…": [
"Loading issued numbers…",
"正在加载已发放的编号…"
],
"ตรงแล้วไปช่องถัดไปอัตโนมัติ": [
"Matched — go to the next bin automatically",
"一致后自动进入下一库位"
],
"ตรวจกับระบบแล้ว ไม่ซ้ำ — กด": [
"Checked with the system, no duplicate — press",
"已与系统核对，无重复 — 按"
],
"ติ๊กได้ จะส่งให้เมื่อมีเน็ต": [
"can tick; will send when online",
"可以勾选，联网后发送"
],
"ทุกครั้งที่นับมีรูปแนบครบ ✅": [
"Every count has attached photos ✅",
"每次盘点都有照片附件 ✅"
],
"ทุกเครื่องจะเห็นว่าล้างแล้ว": [
"All devices will see it has been cleared",
"所有设备都会看到已清除"
],
"ยังไม่มีช่องเก็บ แตะเพื่อดู": [
"No storage bin yet, tap to view",
"尚无存放库位，点击查看"
],
"เลื่อนลง (แถบเบราว์เซอร์บัง": [
"Scroll down (browser bar covering",
"向下滚动（浏览器栏遮挡"
],
"แนะนำให้ Export เก็บไว้ก่อน": [
"Recommended to Export a backup first",
"建议先导出备份"
],
"ใส่รหัสเพื่อเข้าเมนูตั้งค่า": [
"Enter the code to open settings",
"输入密码进入设置菜单"
],
"ไม่พบ Job order ที่ตรงกับ “": [
"No Job order matching “",
"找不到匹配的 Job order “"
],
"ไม่พบในช่อง (เจอที่ช่องอื่น": [
"Not in the bin (found in another bin",
"不在库位中（在其他库位找到"
],
"ไม่มี — ทุก Part มีช่องแล้ว": [
"None — every Part has a bin",
"暂无 — 所有 Part 都有库位"
],
"ไม่มีการเคลื่อนไหวในช่วงนี้": [
"No movement in this period",
"此期间没有变动"
],
"ไม่มีรายการ (ปิดโดยไม่พบของ": [
"No items (closed with nothing found",
"没有记录（以未找到物品结束"
],
"✏️ เปลี่ยนชื่อคนนับ (แอดมิน": [
"✏️ Rename counter (admin",
"✏️ 修改盘点人姓名（管理员"
],
"⬇️ Export Excel (ตามตัวกรอง": [
"⬇️ Export Excel (by filter",
"⬇️ 导出 Excel（按筛选"
],
"📍 เลือก Location ก่อนบันทึก": [
"📍 Choose a Location before saving",
"📍 保存前请选择 Location"
],
"📤 กำลังอัปโหลดรูปเบื้องหลัง": [
"📤 Uploading photos in the background",
"📤 正在后台上传照片"
],
"📤 เอาออกบางส่วนแล้ว · เหลือ": [
"📤 Partially removed · remaining",
"📤 已部分移出 · 剩余"
],
"🔎 ตรวจ Lot + Package ในช่อง": [
"🔎 Check Lot + Package in bin",
"🔎 检查库位中的 Lot + Package"
],
"🧮 คำนวณยอดจากกล่อง (กล่อง ×": [
"🧮 Calculate from boxes (boxes ×",
"🧮 按箱计算（箱数 ×"
],
"Kingdee ไม่มีรหัสนี้ในคลัง": [
"Kingdee doesn't have this code in stock",
"Kingdee 库存中没有此编码"
],
"Kingdee: ไม่มีของในช่องนี้": [
"Kingdee: no stock in this bin",
"Kingdee：此库位没有库存"
],
"ข้อมูลยังไม่พอประมาณเวลาจบ": [
"Not enough data to estimate the finish time",
"数据不足，无法估算完成时间"
],
"ช่องนี้ไม่มี Part ในรายการ": [
"This bin has no Part in the list",
"此库位在列表中没有 Part"
],
"ตัวเลข = นับไปแล้วกี่ครั้ง": [
"Number = times counted",
"数字 = 已盘次数"
],
"พิมพ์รุ่น เช่น QO3-100EZ18": [
"Type a model, e.g. QO3-100EZ18",
"输入型号，如 QO3-100EZ18"
],
"พิมพ์รุ่น เช่น QO3-250EZ30": [
"Type a model, e.g. QO3-250EZ30",
"输入型号，如 QO3-250EZ30"
],
"ยังรอจัดพื้นที่ (ไม่มีช่อง": [
"Still awaiting space (no bin",
"仍在等待安排位置（无库位"
],
"ยังไม่มี Location ในรายการ": [
"No Location in the list yet",
"列表中尚无 Location"
],
"รวมรายการในเครื่องที่รอส่ง": [
"Including pending records on devices",
"含设备上待发送的记录"
],
"ล้างแล้ว (คงรายการรอส่งไว้": [
"Cleared (pending records kept",
"已清除（保留待发送记录"
],
"ส่งข้อมูลนับสต๊อกไม่สำเร็จ": [
"Failed to send stock count data",
"盘点数据发送失败"
],
"อาจเป็นคนละรุ่น ตรวจด้วยตา": [
"May be a different model; check visually",
"可能是不同型号，请目视检查"
],
"เกิน (Kingdee Public ไม่มี": [
"Extra (not in Kingdee Public",
"多出（Kingdee Public 中没有"
],
"เชื่อมต่อไม่สำเร็จ ลองใหม่": [
"Connection failed, try again",
"连接失败，请重试"
],
"ใน BOM — พิมพ์เลือกรุ่นเอง": [
"in BOM — type to choose the model yourself",
"在 BOM 中 — 自行输入选择型号"
],
"ใส่รหัสแอดมินเพื่อเริ่มรอบ": [
"Enter the admin code to start a round",
"输入管理员密码以开始轮次"
],
"ไม่มีเน็ต — ปิด Job ไม่ได้": [
"No internet — can't close the Job",
"无网络 — 无法关闭 Job"
],
"⏳ ยังไม่ส่งขึ้นเซิร์ฟเวอร์": [
"⏳ Not yet sent to the server",
"⏳ 尚未发送到服务器"
],
"② Part ใหม่ที่จะใส่ช่องนี้": [
"② New Part to put in this bin",
"② 要放入此库位的新 Part"
],
"✔ ใช่ ไม่พบพาร์ท ปิดได้เลย": [
"✔ Yes, no parts found, close it",
"✔ 是的，未找到零件，直接结束"
],
"❗ รหัสเดียวกันอยู่หลายช่อง": [
"❗ Same code in several bins",
"❗ 同一编码在多个库位"
],
"⬇️ Export รายการที่เปลี่ยน": [
"⬇️ Export changed items",
"⬇️ 导出已变更项目"
],
"🆕 Part ใหม่ (ไม่มีใน Excel": [
"🆕 New Part (not in Excel",
"🆕 新 Part（Excel 中没有"
],
"📍 เลือก Location เพื่อย้าย": [
"📍 Choose a Location to move to",
"📍 选择要移至的 Location"
],
"📦 เก็บรูป + จุดไว้เทรนแล้ว": [
"📦 Photos + points saved for training",
"📦 已保存照片 + 点用于训练"
],
"🖨️ พิมพ์ซ้ำ (ไม่ออกเลขใหม่": [
"🖨️ Reprint (no new number",
"🖨️ 重印（不发新编号"
],
"Package เดียวกัน คนละป้าย": [
"Same Package, different label",
"同一 Package，不同标签"
],
"กำลังค้นใน BOM / Kingdee…": [
"Searching BOM / Kingdee…",
"正在搜索 BOM / Kingdee…"
],
"ขาว = ว่าง · สี = มี Part": [
"White = empty · colour = has Part",
"白色 = 空 · 彩色 = 有 Part"
],
"คุณไม่ใช่คนที่ปิดครั้งนี้": [
"You are not the person who closed this count",
"你不是结束本次的人"
],
"ชื่อเครื่อง (เช่น TN28-01": [
"Device name (e.g. TN28-01",
"设备名称（如 TN28-01"
],
"ซิงค์ Google Sheet ล่าสุด": [
"Latest Google Sheet sync",
"最近一次 Google Sheet 同步"
],
"ตัดจากช่องที่อาจนับไม่ครบ": [
"Taken from bins that may be incompletely counted",
"从可能未盘完的库位扣除"
],
"ต้นแบบ · สอนเองที่หน้างาน": [
"Prototype · train on site yourself",
"原型 · 现场自行训练"
],
"ต้องต่อ Google Sheet ก่อน": [
"Connect to Google Sheet first",
"请先连接 Google Sheet"
],
"ประวัติ Kingdee เริ่มเก็บ": [
"Kingdee history started on",
"Kingdee 历史记录开始于"
],
"ป้ายใหม่แทน (กล่องเดิม) →": [
"New label replacing (same box) →",
"新标签替换（同一箱）→"
],
"ผังช่องที่เปลี่ยน (สีม่วง": [
"Map of changed bins (purple",
"已变更库位布局图（紫色"
],
"ยอดไม่ตรงกัน — ต้องนับซ้ำ": [
"Quantities don't match — recount needed",
"数量不一致 — 需重盘"
],
"ยังไม่มีชื่อคนนับในรอบนี้": [
"No counter names in this round yet",
"本轮尚无盘点人"
],
"ยังไม่มีรายการนับในรอบนี้": [
"No count records in this round yet",
"本轮尚无盘点记录"
],
"ยังไม่ได้ต่อ Google Sheet": [
"Not connected to Google Sheet",
"尚未连接 Google Sheet"
],
"ย้ายของ: ต้นทาง → ปลายทาง": [
"Move: source → destination",
"移动：来源 → 目的地"
],
"ลบรายการนี้ออกจากเครื่อง?": [
"Delete this record from the device?",
"从本设备删除此记录？"
],
"สแกน QR ของ Location ก่อน": [
"Scan the Location QR first",
"请先扫描 Location QR"
],
"หรือยิงหัวสแกน PDA ได้เลย": [
"or use the PDA scanner directly",
"或直接使用 PDA 扫描头"
],
"เปลี่ยนได้ที่ชื่อมุมขวาบน": [
"Change it via the name at the top right",
"可在右上角姓名处更改"
],
"เพื่อสแกนป้าย QR/บาร์โค้ด": [
"to scan QR/barcode labels",
"以扫描 QR/条码标签"
],
"เลขที่เอกสาร / ผู้รับซื้อ": [
"Document no. / buyer",
"单据号/买方"
],
"เลือกจาก Job ที่ยังไม่ปิด": [
"Choose from open Jobs",
"从未关闭的 Job 中选择"
],
"เลือกหมายเหตุ (ได้หลายข้อ": [
"Choose notes (multiple allowed",
"选择备注（可多选"
],
"แตะแถวในผังเพื่อเลือกชั้น": [
"Tap a row on the map to choose a rack",
"点击布局图中的行以选择货架"
],
"โหลดตัวสร้าง Excel ไม่ได้": [
"Can't load the Excel builder",
"无法加载 Excel 生成器"
],
"⏳ Part นี้ยังรอจัดพื้นที่": [
"⏳ This Part is awaiting space",
"⏳ 此 Part 正在等待安排位置"
],
"⚠ ยังไม่มีการบันทึกยอดเลย": [
"⚠ No quantity recorded yet",
"⚠ 尚未记录任何数量"
],
"✔ สแกนครบ นับช่องนี้เสร็จ": [
"✔ All scanned, bin count done",
"✔ 已扫完，本库位盘点完成"
],
"❌ ยังไม่ได้เลือก Location": [
"❌ No Location selected",
"❌ 尚未选择 Location"
],
"⬇️ Export PDF (ตามตัวกรอง": [
"⬇️ Export PDF (by filter",
"⬇️ 导出 PDF（按筛选"
],
"📋 ช่องที่เปลี่ยนจาก Excel": [
"📋 Bins changed from Excel",
"📋 与 Excel 相比已变更的库位"
],
"📍 เลือก Location ที่จะนับ": [
"📍 Choose the Location to count",
"📍 选择要盘点的 Location"
],
"📷 ถ่ายรูปช่องว่าง (บังคับ": [
"📷 Photo of empty bin (required",
"📷 拍摄空库位照片（必须"
],
"📸 สแกนด้วยกล้อง (โทรศัพท์": [
"📸 Scan with camera (phone",
"📸 用相机扫描（手机"
],
"1 Location ใส่ได้ 1 Part": [
"1 Location holds 1 Part",
"1 个 Location 放 1 个 Part"
],
"กำลังดาวน์โหลดไฟล์ Excel": [
"Downloading Excel file",
"正在下载 Excel 文件"
],
"กำลังส่งข้อมูล รอสักครู่": [
"Sending data, please wait",
"正在发送数据，请稍候"
],
"ช่อง · 🟢 นับซ้ำจนตรงแล้ว": [
"bins · 🟢 recounted until matched",
"个库位 · 🟢 已重盘至一致"
],
"ช่องนี้ควรมี Part ข้างบน": [
"This bin should hold the Part above",
"此库位应放上方的 Part"
],
"ด้านบนหากต้องการนับเพิ่ม": [
"above if you want to count more",
"上方，如需继续盘点"
],
"ถ่ายรูปไม่สำเร็จ ลองใหม่": [
"Photo failed, try again",
"拍照失败，请重试"
],
"นับซ้ำแล้วตรงกับ Kingdee": [
"Recounted and matches Kingdee",
"重盘后与 Kingdee 一致"
],
"ผลต่าง (ล่าสุด − Kingdee": [
"Difference (latest − Kingdee",
"差异（最新 − Kingdee"
],
"พิมพ์ค้นหา เช่น CR-01-05": [
"Search, e.g. CR-01-05",
"搜索，如 CR-01-05"
],
"ยังไม่มีข้อมูลอายุในช่อง": [
"No bin age data yet",
"尚无库位天数数据"
],
"รายการล่าสุด (เครื่องนี้": [
"Latest records (this device",
"最近记录（本设备"
],
"รูปเก็บในชีท (ไม่มีลิงก์": [
"Photo stored in the sheet (no link",
"照片存于表中（无链接"
],
"เบิกรายการนี้ไปแล้วเมื่อ": [
"This item was already issued at",
"此项目已于以下时间领取"
],
"ไม่มียอดคงคลังใน Kingdee": [
"No stock in Kingdee",
"Kingdee 中无库存"
],
"ไม่มีรายการในวันที่เลือก": [
"No records on the selected date",
"所选日期没有记录"
],
"⏳ รอส่งขึ้น Google Sheet": [
"⏳ Waiting to send to Google Sheet",
"⏳ 等待发送到 Google Sheet"
],
"⚖ ตัวเปรียบเทียบนับสต๊อก": [
"⚖ Stock count comparison basis",
"⚖ 盘点比较基准"
],
"⚠ หน่วยไม่ตรงกับ Kingdee": [
"⚠ Unit doesn't match Kingdee",
"⚠ 单位与 Kingdee 不一致"
],
"✅ เป็นเวอร์ชันล่าสุดแล้ว": [
"✅ Already the latest version",
"✅ 已是最新版本"
],
"✏️ เปลี่ยนจาก Excel แล้ว": [
"✏️ Changed from Excel",
"✏️ 与 Excel 相比已更改"
],
"❓ ไม่พบ Part นี้ในรายการ": [
"❓ Part not found in the list",
"❓ 列表中找不到此 Part"
],
"📈 Dashboard เวลาจัดพาร์ท": [
"📈 Part picking time dashboard",
"📈 备料时间仪表板"
],
"📈 ความเคลื่อนไหว Kingdee": [
"📈 Kingdee movements",
"📈 Kingdee 变动"
],
"📥 จับคู่ Public: Kingdee": [
"📥 Public matching: Kingdee",
"📥 Public 匹配：Kingdee"
],
"🖨️ ป้ายเลขกอง + QR · รอบ": [
"🖨️ Stack number labels + QR · round",
"🖨️ 堆编号标签 + QR · 轮次"
],
"🗑 เอา Part ออกจากช่องนี้": [
"🗑 Remove the Part from this bin",
"🗑 从此库位移除 Part"
],
"🛠 แก้ทั้งหมด (รหัสแอดมิน": [
"🛠 Edit all (admin code",
"🛠 全部修改（管理员密码"
],
"1 Part ควรอยู่ช่องเดียว": [
"1 Part should be in one bin",
"1 个 Part 应只在一个库位"
],
"1 Part อยู่ได้ช่องเดียว": [
"1 Part can be in only one bin",
"1 个 Part 只能在一个库位"
],
"Kingdee ยังไม่ได้ลงช่อง": [
"Kingdee hasn't assigned a bin",
"Kingdee 尚未分配库位"
],
"Packing std (ชิ้น/กล่อง": [
"Packing std (pcs/box",
"Packing std（件/箱"
],
"กดปุ่มสแกนที่ตัวเครื่อง": [
"Press the scan button on the device",
"按设备上的扫描键"
],
"กรุณาใส่ชื่อผู้สแกนก่อน": [
"Please enter the scanner's name first",
"请先输入扫描人姓名"
],
"กรุณาใส่ชื่อรอบนับสต๊อก": [
"Please enter a name for the count round",
"请输入盘点轮次名称"
],
"ของเข้าก่อน ควรหยิบก่อน": [
"First in, should be picked first",
"先进先出，应优先取货"
],
"ชั้นวางจริงไม่มีช่องนี้": [
"The real shelf doesn't have this bin",
"实际货架没有此库位"
],
"ช่องที่เปลี่ยนจาก Excel": [
"Bins changed from Excel",
"与 Excel 相比已变更的库位"
],
"ตอนนี้ → ช่องนั้นจะว่าง": [
"now → that bin will be empty",
"现在 → 该库位将为空"
],
"ถอยออกเล็กน้อยให้ภาพชัด": [
"Step back a little for a clear image",
"稍微后退使图像清晰"
],
"ถือห่างประมาณ 20–30 ซม.": [
"Hold about 20–30 cm away",
"保持约 20–30 厘米距离"
],
"นับซ้ำ: 🔁 ยังต้องนับซ้ำ": [
"Recount: 🔁 still needs recount",
"重盘：🔁 仍需重盘"
],
"นับตามป้ายเลข · นับแล้ว": [
"Count by label number · counted",
"按标签编号盘点 · 已盘"
],
"นับแต่ละครั้งไม่เท่ากัน": [
"Counts differ each time",
"每次盘点数量不同"
],
"ยกเลิกนับซ้ำครั้งล่าสุด": [
"Undo the latest recount",
"撤销最近一次重盘"
],
"ยังไม่ได้เลือก Location": [
"No Location selected",
"尚未选择 Location"
],
"รหัสนี้มีในระบบอยู่แล้ว": [
"This code already exists in the system",
"系统中已有此编码"
],
"รอบนับสต๊อกนี้ถูกลบแล้ว": [
"This stock count round has been deleted",
"此盘点轮次已被删除"
],
"รายการรอส่งในเครื่องนี้": [
"Pending records on this device",
"本设备待发送的记录"
],
"รายงานสรุป + ตารางพาเลท": [
"Summary report + pallet table",
"汇总报告 + 托盘表"
],
"สแกนแล้ว · ยังไม่บันทึก": [
"Scanned · not saved yet",
"已扫描 · 尚未保存"
],
"สแกนแล้วเปิดหน้าเว็บที่": [
"Scan to open the web page at",
"扫描后打开网页"
],
"ส่งรายการที่รอไม่สำเร็จ": [
"Failed to send pending records",
"待发送记录发送失败"
],
"ส่วนต่าง (นับ − Kingdee": [
"Difference (count − Kingdee",
"差异（盘点 − Kingdee"
],
"หยุดระหว่างเล่นย้อนหลัง": [
"Pause during replay",
"回放时暂停"
],
"ออกจากรายการ Part ใหม่?": [
"from the new Part list?",
"从新 Part 列表中移除？"
],
"เช็คไม่ได้ (ต่อเน็ตก่อน": [
"Can't check (connect to the internet first",
"无法检查（请先联网"
],
"เช่น INV-0001 / ร้าน ก.": [
"e.g. INV-0001 / Shop A",
"例如 INV-0001 / 甲商店"
],
"เพิ่ม/เอาของออกจากพาเลท": [
"Add/remove items on the pallet",
"在托盘上添加/移除物品"
],
"เรียงตามทางเดิน L1 → L8": [
"Sorted by aisle L1 → L8",
"按通道排序 L1 → L8"
],
"ไม่มีกล่องที่ใช้งานอยู่": [
"No active boxes",
"没有在用的箱子"
],
"ไม่มียอด — แก้ทีหลังได้": [
"No quantity — can edit later",
"无数量 — 稍后可修改"
],
"ไล่เช็ค — สแกนป้าย Part": [
"Check run — scan the Part label",
"巡检 — 扫描 Part 标签"
],
"⚠ Package นี้ถูกสแกนไว้": [
"⚠ This Package was already scanned",
"⚠ 此 Package 已被扫描"
],
"📝 บันทึกการนับ ครั้งที่": [
"📝 Record count #",
"📝 记录第几次盘点"
],
"📦 ดูทุกกล่องของพาร์ทนี้": [
"📦 View all boxes of this part",
"📦 查看此零件的所有箱子"
],
"🔄 ทุกเครื่องเห็นร่วมกัน": [
"🔄 Shared across all devices",
"🔄 所有设备共享"
],
"🔸 รหัสเดียวกัน คนละ Lot": [
"🔸 Same code, different Lot",
"🔸 同一编码，不同 Lot"
],
"Dashboard เวลาจัดพาร์ท": [
"Part picking time dashboard",
"备料时间仪表板"
],
"กรุณาเลือกประเภท Scrap": [
"Please choose a Scrap type",
"请选择 Scrap 类型"
],
"กรุณาใส่จำนวนที่นับได้": [
"Please enter the counted quantity",
"请输入盘点数量"
],
"ขายแล้ว แก้ไข/ลบไม่ได้": [
"Sold — can't edit/delete",
"已售 — 不能修改/删除"
],
"จำนวนครั้งที่นับสูงสุด": [
"Maximum number of counts",
"最多盘点次数"
],
"ช่องที่ของถูกย้ายออกไป": [
"Bins items were moved out of",
"物品已移出的库位"
],
"ตั้งตัวเปรียบเทียบเป็น": [
"Set comparison basis to",
"将比较基准设为"
],
"ทุกรายการมีรูปแนบครบ ✅": [
"Every record has attached photos ✅",
"每条记录都有照片附件 ✅"
],
"นับ 2 ไม่ตรง → รอนับ 3": [
"Count 2 mismatched → awaiting count 3",
"第 2 次不一致 → 等待第 3 次"
],
"นับตามเลขงาน · Kingdee": [
"Count by job number · Kingdee",
"按工单号盘点 · Kingdee"
],
"ประเภท · By Type · 按类型": [
"Type · By Type · 按类型",
"Type · By Type · 按类型"
],
"ผู้รับซื้อ / ผู้รับของ": [
"Buyer / receiver",
"买方/收货人"
],
"พิมพ์ซ้ำ (ป้ายหาย/เสีย": [
"Reprint (label lost/damaged",
"重印（标签丢失/损坏"
],
"ยังไม่มีใครนับในรอบนี้": [
"Nobody has counted in this round yet",
"本轮还没有人盘点"
],
"รหัสแอดมิน (ตั้งรอบนับ": [
"Admin code (set count round",
"管理员密码（设置盘点轮次"
],
"รายการ) — ไม่ได้ส่งออก": [
"items) — not exported",
"项）— 未导出"
],
"ลิงก์รูป (Google Drive": [
"Photo link (Google Drive",
"照片链接（Google Drive"
],
"ส่งรายการเบิกไม่สำเร็จ": [
"Failed to send issue records",
"领料记录发送失败"
],
"อัปเดตเองทุก 45 วินาที": [
"Auto update every 45 seconds",
"每 45 秒自动更新"
],
"เฉลี่ย/ออร์เดอร์ (นาที": [
"Average/order (min",
"平均/订单（分钟"
],
"แตะกล่องเพื่อดูประวัติ": [
"Tap a box to see its history",
"点击箱子查看历史"
],
"แสดง 150 รายการแรก จาก": [
"Showing the first 150 of",
"显示前 150 项，共"
],
"แสดงที่ลบ / เอาออกแล้ว": [
"Show deleted / removed",
"显示已删除/已移出"
],
"โหลดตัวสร้าง QR ไม่ได้": [
"Can't load the QR builder",
"无法加载 QR 生成器"
],
"ไม่พบกล้องในเครื่องนี้": [
"No camera found on this device",
"本设备未找到相机"
],
"ไม่พบรายการที่ตรงกับ “": [
"No records matching “",
"没有匹配的记录 “"
],
"↩️ ยืนยัน กลับเข้าช่อง": [
"↩️ Confirm, return to bin",
"↩️ 确认，退回库位"
],
"⏱ ความเคลื่อนไหวล่าสุด": [
"⏱ Latest movements",
"⏱ 最近变动"
],
"⏳ กำลังดึงยอด Kingdee…": [
"⏳ Fetching Kingdee quantities…",
"⏳ 正在获取 Kingdee 数量…"
],
"⏳ กำลังดูว่าเคยสอนไหม…": [
"⏳ Checking if already trained…",
"⏳ 正在检查是否已训练…"
],
"⏳ กำลังเก็บรูปไว้เทรน…": [
"⏳ Saving photos for training…",
"⏳ 正在保存训练照片…"
],
"⏳ กำลังโหลด Job order…": [
"⏳ Loading Job orders…",
"⏳ 正在加载 Job order…"
],
"⏳ กำลังโหลดอายุในช่อง…": [
"⏳ Loading bin ages…",
"⏳ 正在加载库位天数…"
],
"⚠ ยอดไม่เปลี่ยนตั้งแต่": [
"⚠ Quantities unchanged since",
"⚠ 数量自以下时间起未变化"
],
"⚠ เก็บรูปไว้เทรนไม่ได้": [
"⚠ Couldn't save photos for training",
"⚠ 无法保存训练照片"
],
"✏️ เปลี่ยน Part ในช่อง": [
"✏️ Change the Part in the bin",
"✏️ 修改库位中的 Part"
],
"❗ ช่องเดียวมีหลาย Part": [
"❗ One bin has several Parts",
"❗ 一个库位有多个 Part"
],
"➕ สร้างรอบนับสต๊อกใหม่": [
"➕ Create a new stock count round",
"➕ 新建盘点轮次"
],
"🎉 เบิกครบทุกรายการแล้ว": [
"🎉 All items issued",
"🎉 所有项目已领完"
],
"📷 บันทึกโดยไม่มีรูปแนบ": [
"📷 Saved without attached photos",
"📷 未附照片保存的记录"
],
"Location ที่กำหนดแล้ว": [
"Assigned Location",
"已分配的 Location"
],
"Package นี้มีอยู่แล้ว": [
"This Package already exists",
"此 Package 已存在"
],
"กดเสร็จครั้งล่าสุดโดย": [
"Last marked done by",
"最后标记完成的人"
],
"กรุณาใส่ยอดเป็นตัวเลข": [
"Please enter the quantity as a number",
"请输入数字数量"
],
"ชื่อ หรือ รหัสพนักงาน": [
"Name or employee ID",
"姓名或工号"
],
"ช่อง (กระพริบแดงบนผัง": [
"bins (flashing red on the map",
"个库位（在布局图上红色闪烁"
],
"ช่อง หยิบช่องไหนก็ได้": [
"bins, pick from any bin",
"个库位，可从任一库位取"
],
"ช่องทั้งหมดที่ต้องนับ": [
"All bins to count",
"需盘点的全部库位"
],
"ช่องที่ Kingdee มีของ": [
"Bins with stock in Kingdee",
"Kingdee 有库存的库位"
],
"ดึงยอด Kingdee ไม่ได้": [
"Couldn't fetch Kingdee quantities",
"无法获取 Kingdee 数量"
],
"ต่อจากรายการก่อนทันที": [
"right after the previous record",
"紧接上一条记录"
],
"ต้องใส่น้ำหนักก่อนขาย": [
"Weight required before selling",
"出售前需输入重量"
],
"ทำเครื่องหมายเบิกแล้ว": [
"Mark as issued",
"标记为已领"
],
"นับซ้ำแล้วตรง Kingdee": [
"Recounted and matches Kingdee",
"重盘后与 Kingdee 一致"
],
"บันทึกต่อ (คนละสินค้า": [
"Save anyway (different product",
"继续保存（不同产品"
],
"ผลต่าง (นับ − Kingdee": [
"Difference (count − Kingdee",
"差异（盘点 − Kingdee"
],
"พิมพ์รหัสแล้วกด Enter": [
"Type the code and press Enter",
"输入编码后按 Enter"
],
"ยังไม่ขาย · ทุกวันที่": [
"Not sold · all dates",
"未售 · 全部日期"
],
"ยืนยัน Lot+Pkg ซ้ำกับ": [
"Confirm duplicate Lot+Pkg with",
"确认 Lot+Pkg 与以下重复"
],
"รหัสตั้งค่าไม่ถูกต้อง": [
"Incorrect settings code",
"设置密码错误"
],
"รอบนับสต๊อกนี้ปิดแล้ว": [
"This stock count round is closed",
"此盘点轮次已关闭"
],
"ลบรายการที่บันทึกแล้ว": [
"Delete saved records",
"删除已保存的记录"
],
"สแกน Part / พิมพ์ช่อง": [
"Scan Part / type bin",
"扫描 Part / 输入库位"
],
"สแกน Part / พิมพ์รหัส": [
"Scan Part / type code",
"扫描 Part / 输入编码"
],
"สแกน Part ถัดไปได้เลย": [
"Scan the next Part",
"继续扫描下一个 Part"
],
"ออกจากเมนูตั้งค่าแล้ว": [
"Exited settings",
"已退出设置"
],
"เคลื่อนไหวล่าสุดในแอป": [
"Latest movements in the app",
"应用中的最近变动"
],
"เดิมในไฟล์ Excel อยู่": [
"originally in the Excel file",
"原在 Excel 文件中"
],
"เบิก/แบ่งออกไปบางส่วน": [
"Partially issued/split",
"已部分领用/拆分"
],
"เลือก Location แล้วกด": [
"Choose a Location and press",
"选择 Location 后按"
],
"เลือกช่องให้ Part นี้": [
"Choose a bin for this Part",
"为此 Part 选择库位"
],
"เล็ง QR ให้อยู่ในกรอบ": [
"Aim the QR inside the frame",
"将 QR 对准框内"
],
"โหลดทะเบียนป้ายไม่ได้": [
"Couldn't load the label registry",
"无法加载标签登记"
],
"โหลดรายการ Job ไม่ได้": [
"Couldn't load the Job list",
"无法加载 Job 列表"
],
"ไม่ตรงกับที่ลงทะเบียน": [
"Doesn't match the registered one",
"与登记的不一致"
],
"ไม่มีข้อมูลตามตัวกรอง": [
"No data for this filter",
"没有符合筛选的数据"
],
"↩️ คืนเข้า Stock แล้ว": [
"↩️ Returned to Stock",
"↩️ 已退回 Stock"
],
"③ Part เดิมของช่องนี้": [
"③ Old Part of this bin",
"③ 此库位原有的 Part"
],
"⚠ QR นี้บันทึกแล้วที่": [
"⚠ This QR was already saved at",
"⚠ 此 QR 已保存于"
],
"✅ ดึงชื่อและ Spec จาก": [
"✅ Fetched name and Spec from",
"✅ 已获取名称和 Spec，来自"
],
"✅ ยืนยันเบิก Part นี้": [
"✅ Confirm issuing this Part",
"✅ 确认领取此 Part"
],
"✅ ไม่พบช่องที่ต้องแก้": [
"✅ No bins need fixing",
"✅ 没有需要修正的库位"
],
"👥 ใครนับไปแล้วกี่ช่อง": [
"👥 Who counted how many bins",
"👥 谁盘了多少个库位"
],
"📊 เมนู Kingdee จากแอป": [
"📊 Kingdee menu from the app",
"📊 应用中的 Kingdee 菜单"
],
"📥 ไปเก็บเข้า Location": [
"📥 Store into Location",
"📥 存入 Location"
],
"🔢 ยอดที่นับแต่ละครั้ง": [
"🔢 Quantity counted each time",
"🔢 每次盘点的数量"
],
"Kingdee อยู่ช่องอื่น": [
"Kingdee has it in another bin",
"Kingdee 中在其他库位"
],
"Kingdee ไม่มีรหัสนี้": [
"Kingdee doesn't have this code",
"Kingdee 中没有此编码"
],
"Location (เช่น CO-01": [
"Location (e.g. CO-01",
"Location（如 CO-01"
],
"Part ใหม่ (แจ้งในแอป": [
"New Part (reported in app",
"新 Part（在应用中报告"
],
"กลับไปตามไฟล์ Excel?": [
"revert to the Excel file?",
"恢复为 Excel 文件中的内容？"
],
"กำลังตรวจซ้ำกับระบบ…": [
"Checking for duplicates in the system…",
"正在与系统核对重复…"
],
"คลัง Defective/Scrap": [
"Defective/Scrap warehouse",
"Defective/Scrap 仓"
],
"จำนวนไม่ตรง: Kingdee": [
"Quantity mismatch: Kingdee",
"数量不一致：Kingdee"
],
"ชื่อใหม่ (ที่ถูกต้อง": [
"New name (correct",
"新名称（正确的"
],
"ช่องว่าง (ไม่มีพาร์ท": [
"Empty bin (no parts",
"空库位（无零件"
],
"ดาวน์โหลด Excel แล้ว": [
"Excel downloaded",
"Excel 已下载"
],
"ถ่ายรูปแล้วนับได้เลย": [
"Take a photo and count right away",
"拍照即可计数"
],
"นับอย่างน้อย 1 ครั้ง": [
"Counted at least once",
"至少盘点 1 次"
],
"นับเสร็จแล้วหรือยัง?": [
"Is counting done?",
"盘点完成了吗？"
],
"ป้ายนี้เป็นของรอบนับ": [
"This label belongs to count round",
"此标签属于盘点轮次"
],
"พบอยู่ที่ช่อง (ถ้ามี": [
"Found in bin (if any",
"发现于库位（如有"
],
"พาเลท · Pallets · 托盘": [
"Pallets · Pallets · 托盘",
"Pallets · Pallets · 托盘"
],
"พิมพ์ Location (เช่น": [
"Type a Location (e.g.",
"输入 Location（如"
],
"มีความเคลื่อนไหวใหม่": [
"New movements",
"有新变动"
],
"ยังไม่มีของในช่องนี้": [
"No items in this bin yet",
"此库位尚无物品"
],
"รหัสแอดมินไม่ถูกต้อง": [
"Incorrect admin code",
"管理员密码错误"
],
"รอส่งจากเครื่องนี้ →": [
"Pending from this device →",
"本设备待发送 →"
],
"รายการ (เรียงตามเวลา": [
"items (by time",
"项（按时间"
],
"ล้างรายการที่ส่งแล้ว": [
"Clear sent records",
"清除已发送的记录"
],
"สแกนแล้วไม่ระบุจำนวน": [
"Scanned without quantity",
"已扫描但未注明数量"
],
"หน่วยไม่ตรง: Kingdee": [
"Unit mismatch: Kingdee",
"单位不一致：Kingdee"
],
"เช่น นับใหญ่ ธ.ค. 69": [
"e.g. Big count Dec 2026",
"例如 2026 年 12 月大盘点"
],
"เปลี่ยนในเมนูตั้งค่า": [
"Change in settings",
"在设置中更改"
],
"เป็นคนนับ — ครั้งที่": [
"is the counter — count #",
"是盘点人 — 第几次"
],
"เลือกรอบนับสต๊อกก่อน": [
"Choose a stock count round first",
"请先选择盘点轮次"
],
"เวลาโฟล์คลิฟท์ (นาที": [
"Forklift time (min",
"叉车时间（分钟"
],
"แทนที่รายการก่อนหน้า": [
"Replace the previous record",
"替换上一条记录"
],
"แผนก · By Dept · 按部门": [
"Department · By Dept · 按部门",
"Department · By Dept · 按部门"
],
"ใช้ข้อมูลล่าสุดที่มี": [
"Using the latest available data",
"使用现有最新数据"
],
"ไม่พบในช่อง (Kingdee": [
"Not found in bin (Kingdee",
"库位中未找到（Kingdee"
],
"ไม่มีข้อมูลในช่วงนี้": [
"No data in this period",
"此期间没有数据"
],
"ไม่มีรายการที่ใช้งาน": [
"No active items",
"没有在用的项目"
],
"→ Part นี้ควรอยู่ที่": [
"→ This Part should be at",
"→ 此 Part 应在"
],
"↩ ยกเลิก \"เบิกแล้ว\"?": [
"↩ Cancel \"Issued\"?",
"↩ 取消\"已领\"？"
],
"🆕 แจ้ง Part ใหม่แล้ว": [
"🆕 New Part reported",
"🆕 已报告新 Part"
],
"📍 ตั้ง Location เป็น": [
"📍 Set Location to",
"📍 将 Location 设为"
],
"📦 Kingdee: ช่องนี้มี": [
"📦 Kingdee: this bin has",
"📦 Kingdee：此库位有"
],
"📦 สแกน Part → ดูช่อง": [
"📦 Scan Part → see bin",
"📦 扫描 Part → 查看库位"
],
"📷 ถ่ายรูป / เลือกรูป": [
"📷 Take / choose photo",
"📷 拍照/选择照片"
],
"🔀 Part ไม่ตรงทะเบียน": [
"🔀 Part doesn't match registry",
"🔀 Part 与登记不符"
],
"🖨️ พิมพ์ป้ายเลข + QR": [
"🖨️ Print number labels + QR",
"🖨️ 打印编号标签 + QR"
],
"Lot ไม่ตรง: Kingdee": [
"Lot mismatch: Kingdee",
"Lot 不一致：Kingdee"
],
"Packing (ชิ้น/กล่อง": [
"Packing (pcs/box",
"Packing（件/箱"
],
"Part ที่มี Location": [
"Parts with a Location",
"有 Location 的 Part"
],
"QR นี้บันทึกแล้วที่": [
"This QR was already saved at",
"此 QR 已保存于"
],
"Stock / ขายแล้ว (kg": [
"Stock / sold (kg",
"Stock / 已售（kg"
],
"กรุณากรอกรหัสสินค้า": [
"Please enter the product code",
"请输入产品编码"
],
"กรุณาเลือก Location": [
"Please choose a Location",
"请选择 Location"
],
"กรุณาใส่น้ำหนัก (kg": [
"Please enter the weight (kg",
"请输入重量（kg"
],
"จะไม่ถูกนำกลับมาใช้": [
"will not be reused",
"不会再次使用"
],
"จำนวนที่จะผลิต (ตัว": [
"Quantity to produce (units",
"生产数量（台"
],
"ชื่อเดิม (ที่ใส่ผิด": [
"Old name (entered wrongly",
"旧名称（输错的"
],
"ช่อง · กรอบส้มบนผัง": [
"bins · orange frame on the map",
"个库位 · 布局图上橙色框"
],
"ช่องนี้ยังไม่ได้ปิด": [
"This bin isn't closed yet",
"此库位尚未结束"
],
"ซ้ำ — บันทึกแล้วที่": [
"Duplicate — already saved at",
"重复 — 已保存于"
],
"ดาวน์โหลดผลนับสต๊อก": [
"Download stock count results",
"下载盘点结果"
],
"ต้องต่ออินเทอร์เน็ต": [
"Internet connection required",
"需要联网"
],
"นับ 3 แล้วยังไม่ตรง": [
"Count 3 done but still mismatched",
"第 3 次盘点后仍不一致"
],
"ป้าย Warehouse: Lot": [
"Warehouse label: Lot",
"仓库标签：Lot"
],
"ผู้ชั่ง / ผู้บันทึก": [
"Weigher / recorder",
"称重人/记录人"
],
"ยังไม่มีช่องจัดเก็บ": [
"No storage bin yet",
"尚无存放库位"
],
"ยังไม่มียอด Kingdee": [
"No Kingdee quantities yet",
"尚无 Kingdee 数量"
],
"ยังไม่มีรอบนับสต๊อก": [
"No stock count round yet",
"尚无盘点轮次"
],
"รอบที่ 1 ครบทุกช่อง": [
"Round 1 complete for all bins",
"第 1 轮全部库位完成"
],
"รายการ (หยิบที่อื่น": [
"items (pick elsewhere",
"项（到其他地方取"
],
"รายการในชั่วโมงนั้น": [
"records in that hour",
"该小时的记录"
],
"รายวัน · Daily · 每日": [
"Daily · Daily · 每日",
"Daily · Daily · 每日"
],
"วันทำงานเริ่ม 08:00": [
"Work day starts at 08:00",
"工作日从 08:00 开始"
],
"สร้าง PDF ไม่สำเร็จ": [
"Failed to create PDF",
"生成 PDF 失败"
],
"สแกน / พิมพ์ เลขกอง": [
"Scan / type stack number",
"扫描/输入堆编号"
],
"สแกน / พิมพ์ เลขงาน": [
"Scan / type job number",
"扫描/输入工单号"
],
"หมายเหตุ (ไม่บังคับ": [
"Note (optional",
"备注（可选"
],
"อยู่หลายช่อง — เปิด": [
"in several bins — open",
"在多个库位 — 打开"
],
"อัปโหลดรูปไม่สำเร็จ": [
"Photo upload failed",
"照片上传失败"
],
"เกิน (Kingdee ไม่มี": [
"Extra (not in Kingdee",
"多出（Kingdee 中没有"
],
"เช่น Label 30A ใหม่": [
"e.g. new Label 30A",
"例如新 Label 30A"
],
"เบิกรายการนี้ไปแล้ว": [
"This item was already issued",
"此项目已领取"
],
"เวลาโฟล์คลิฟท์ (ชม.": [
"Forklift time (hrs",
"叉车时间（小时"
],
"เอา Part ออกจากช่อง": [
"Remove Part from bin",
"从库位移除 Part"
],
"โหลด Job order แล้ว": [
"Job orders loaded",
"Job order 已加载"
],
"ใช้ป้ายของรอบนี้แทน": [
"Use this round's label instead",
"请改用本轮的标签"
],
"ใส่อย่างน้อย 1 ช่วง": [
"Enter at least 1 period",
"至少输入 1 个时间段"
],
"ให้ QR อยู่กลางกรอบ": [
"Keep the QR in the middle of the frame",
"使 QR 位于框的中央"
],
"⏳ Part รอจัดพื้นที่": [
"⏳ Parts awaiting space",
"⏳ 等待安排位置的 Part"
],
"✏️ เปลี่ยนจาก Excel": [
"✏️ Changed from Excel",
"✏️ 与 Excel 相比已更改"
],
"✏️ เปลี่ยนชื่อคนนับ": [
"✏️ Rename counter",
"✏️ 修改盘点人姓名"
],
"✓ แอปสแกนไว้ช่องนี้": [
"✓ App scanned it in this bin",
"✓ 应用在此库位扫描到"
],
"⬇️ Export รายการซ้ำ": [
"⬇️ Export duplicates",
"⬇️ 导出重复项"
],
"📥 เก็บเข้า Location": [
"📥 Store into Location",
"📥 存入 Location"
],
"📦 ไม่มีในชั้นวาง H9": [
"📦 Not on H9 shelves",
"📦 不在 H9 货架上"
],
"📷 สแกนยืนยันที่หยิบ": [
"📷 Scan to confirm the pick",
"📷 扫描确认取货"
],
"🔄 มีเวอร์ชันใหม่ (v": [
"🔄 New version available (v",
"🔄 有新版本（v"
],
"🕘 ประวัติการเปลี่ยน": [
"🕘 Change history",
"🕘 变更历史"
],
"🚪 จบงาน (ออกจากระบบ": [
"🚪 Finish work (log out",
"🚪 结束工作（退出"
],
"🚪 ออก (เปลี่ยนคนใช้": [
"🚪 Log out (change user",
"🚪 退出（更换使用者"
],
"60 นาทีทำงานล่าสุด": [
"last 60 working minutes",
"最近 60 分钟工作时间"
],
"Kingdee (ยอดคงคลัง": [
"Kingdee (on-hand stock",
"Kingdee（库存量"
],
"Lot ไม่ตรง: นับได้": [
"Lot mismatch: counted",
"Lot 不一致：盘点到"
],
"WHSYS ตอบช้าเกินไป": [
"WHSYS responded too slowly",
"WHSYS 响应太慢"
],
"กรุณาใส่รหัสแอดมิน": [
"Please enter the admin code",
"请输入管理员密码"
],
"กลับ (ยกเลิกการปิด": [
"Back (cancel close",
"返回（取消结束"
],
"กล่อง · FIFO ลำดับ": [
"boxes · FIFO order",
"箱 · FIFO 顺序"
],
"กอง/พาเลท · รอบนับ": [
"Stack/pallet · count round",
"堆/托盘 · 盘点轮次"
],
"ครั้งที่ 1 (รอบแรก": [
"Count #1 (first round",
"第 1 次（第一轮"
],
"คืบหน้าการนับสต๊อก": [
"Stock count progress",
"盘点进度"
],
"จะไป \"รอจัดพื้นที่": [
"will go to \"Awaiting space",
"将进入\"等待安排位置"
],
"จากป้ายกล่อง → รวม": [
"from box labels → total",
"来自箱标签 → 合计"
],
"จำนวนป้าย 1–500 ใบ": [
"Number of labels 1–500",
"标签数量 1–500 张"
],
"ชื่อ/Spec เดียวกัน": [
"Same name/Spec",
"名称/Spec 相同"
],
"ชื่อรอบ (ไม่บังคับ": [
"Round name (optional",
"轮次名称（可选"
],
"ช่อง · ว่างทั้งหมด": [
"bins · all empty",
"个库位 · 全部为空"
],
"ช่อง · แอปสแกนแล้ว": [
"bins · scanned by the app",
"个库位 · 应用已扫描"
],
"ช่องนี้ไว้แล้ว แต่": [
"this bin already, but",
"此库位已有，但"
],
"ตรวจป้ายก่อนบันทึก": [
"Check the label before saving",
"保存前请检查标签"
],
"ตั้ง Location เป็น": [
"Set Location to",
"将 Location 设为"
],
"ปิดอัปเดตอัตโนมัติ": [
"Turn off auto update",
"关闭自动更新"
],
"ยอด Kingdee (H9) ณ": [
"Kingdee quantities (H9) as of",
"Kingdee 数量（H9）截至"
],
"ยังไม่มีรายการสแกน": [
"No scans yet",
"尚无扫描记录"
],
"ยืนยันแล้ว (ตรงกัน": [
"Confirmed (matched",
"已确认（一致"
],
"ย้าย Location แล้ว": [
"Location moved",
"Location 已移动"
],
"รหัส / Spec / ชื่อ": [
"Code / Spec / name",
"编码 / Spec / 名称"
],
"รอโอนKingdee_ตรวจ_": [
"PendingKingdeeTransfer_check_",
"待转Kingdee_核查_"
],
"รายการที่กำลังเล่น": [
"Item being replayed",
"正在回放的项目"
],
"รายการแรกของรอบนี้": [
"First record of this round",
"本轮第一条记录"
],
"ลบรายการเดิมไม่ได้": [
"Couldn't delete the old record",
"无法删除原记录"
],
"สแกน QR / บาร์โค้ด": [
"Scan QR / barcode",
"扫描 QR / 条码"
],
"สแกนป้าย Part ใหม่": [
"Scan the new Part label",
"扫描新 Part 标签"
],
"ส่งข้อมูลไม่สำเร็จ": [
"Failed to send data",
"数据发送失败"
],
"เคลื่อนไหวใน 1 ชม.": [
"Movements in 1 hour",
"1 小时内的变动"
],
"เฉลี่ย / ออร์เดอร์": [
"Average / order",
"平均 / 订单"
],
"เฉลี่ยตั้งแต่เริ่ม": [
"average since start",
"开始以来的平均值"
],
"เชื่อมต่อไม่สำเร็จ": [
"Connection failed",
"连接失败"
],
"เป็น Location เดิม": [
"is the old Location",
"是原 Location"
],
"เรียงตามกลุ่ม Part": [
"Sorted by Part group",
"按 Part 分组排序"
],
"แจ้ง Part ใหม่แล้ว": [
"New Part reported",
"已报告新 Part"
],
"แจ้งใหม่ PART ใหม่": [
"Report new PART",
"报告新 PART"
],
"แล้ว สแกนต่อได้เลย": [
"— keep scanning",
"— 继续扫描"
],
"แล้วบันทึกป้ายใหม่": [
"and save the new label",
"并保存新标签"
],
"ไปต่อ (ยังไม่เสร็จ": [
"Continue (not done yet",
"继续（尚未完成"
],
"ไม่พบ Location นี้": [
"Location not found",
"找不到此 Location"
],
"ไม่พบพาเลทในชุดนี้": [
"No pallets in this set",
"此组中没有托盘"
],
"ไม่พบรหัสนี้ในระบบ": [
"Code not found in the system",
"系统中找不到此编码"
],
"ไม่พบรุ่นนี้ใน BOM": [
"Model not found in BOM",
"BOM 中找不到此型号"
],
"ไม่มีพาเลทใน Stock": [
"No pallets in Stock",
"Stock 中没有托盘"
],
"ไม่รวมโซน CO CP CQ": [
"Excluding zones CO CP CQ",
"不含 CO CP CQ 区"
],
"ไม่ได้กด \"นับเสร็จ": [
"\"Count done\" not pressed",
"未按\"盘点完成\""
],
"→ เบิกส่วนที่เหลือ": [
"→ issue the rest",
"→ 领取剩余部分"
],
"↩️ ยกเลิกการเอาออก": [
"↩️ Undo removal",
"↩️ 撤销移出"
],
"⏳ กำลังโหลดรายการ…": [
"⏳ Loading list…",
"⏳ 正在加载列表…"
],
"⛔ คุณเป็นคนนับช่อง": [
"⛔ You counted bin",
"⛔ 你已盘点过库位"
],
"✔ ยืนยัน บันทึกยอด": [
"✔ Confirm, save quantity",
"✔ 确认，保存数量"
],
"⬜ บันทึก: ช่องว่าง": [
"⬜ Save: empty bin",
"⬜ 保存：空库位"
],
"＋ สร้างพาเลท Scrap": [
"＋ Create Scrap pallet",
"＋ 新建 Scrap 托盘"
],
"🆕 Part ใหม่ที่แจ้ง": [
"🆕 Reported new Parts",
"🆕 已报告的新 Part"
],
"🎉 เบิกครบทุกรายการ": [
"🎉 All items issued",
"🎉 所有项目已领完"
],
"👤 ผู้บันทึก: ทุกคน": [
"👤 Recorded by: everyone",
"👤 记录人：所有人"
],
"👥 ใครนับไปกี่ครั้ง": [
"👥 Who counted how many times",
"👥 谁盘了多少次"
],
"📦 พื้นที่ Location": [
"📦 Location space",
"📦 Location 空间"
],
"📷 ถ่ายรูปรายการนี้": [
"📷 Photo of this item",
"📷 拍摄此项目"
],
"🔄 เช็คเวอร์ชันใหม่": [
"🔄 Check for new version",
"🔄 检查新版本"
],
"Location ปัจจุบัน": [
"Current Location",
"当前 Location"
],
"Public area · งาน": [
"Public area · job",
"Public area · 工单"
],
"½ เช็คแล้ว 1 ด้าน": [
"½ 1 side checked",
"½ 已检查 1 面"
],
"คนละกล่อง ป้ายซ้ำ": [
"Different box, duplicate label",
"不同箱，标签重复"
],
"ครั้งที่ 1 ไม่ตรง": [
"Count #1 mismatched",
"第 1 次不一致"
],
"ครั้งที่ 2 ไม่ตรง": [
"Count #2 mismatched",
"第 2 次不一致"
],
"ครั้งที่ 3 ไม่ตรง": [
"Count #3 mismatched",
"第 3 次不一致"
],
"ชั่วโมงที่ยุ่งสุด": [
"Busiest hour",
"最忙的时段"
],
"ชิ้นงานวางหลายทิศ": [
"Pieces placed in several directions",
"工件朝向不一"
],
"ชื่อ / รายละเอียด": [
"Name / details",
"名称 / 详情"
],
"ช่วงเลขไม่ถูกต้อง": [
"Invalid number range",
"编号范围错误"
],
"ช่องที่นับ 1 แล้ว": [
"Bins with count 1 done",
"已完成第 1 次盘点的库位"
],
"ตัดที่ 20,000 แถว": [
"Truncated at 20,000 rows",
"截断至 20,000 行"
],
"ตามวันที่ที่เลือก": [
"By selected date",
"按所选日期"
],
"นับจริงไม่ตรงป้าย": [
"Actual count differs from label",
"实际盘点与标签不符"
],
"นับได้ (รวมทุกงาน": [
"Counted (all jobs",
"已盘（所有工单"
],
"น้ำหนักไม่ถูกต้อง": [
"Invalid weight",
"重量错误"
],
"บันทึกเวลางานแล้ว": [
"Working hours saved",
"工作时间已保存"
],
"ป้ายกองไม่ถูกต้อง": [
"Invalid stack label",
"堆标签错误"
],
"ผู้ตรวจสอบ / รปภ.": [
"Inspector / security",
"检查人/保安"
],
"พาเลท (ตามตัวกรอง": [
"Pallets (by filter",
"托盘（按筛选"
],
"ยกเลิก \"นับรอบแรก": [
"Cancel \"First count",
"取消\"第一轮盘点"
],
"ยังไม่กดนับรอบแรก": [
"First count not pressed yet",
"尚未按第一轮盘点"
],
"ยังไม่มีงานที่นับ": [
"No jobs counted yet",
"尚无已盘点的工单"
],
"ยังไม่ได้เบิกจริง": [
"Not actually issued yet",
"尚未实际领取"
],
"รอบนี้สร้างไปแล้ว": [
"This round has already created",
"本轮已生成"
],
"รอส่ง (เครื่องนี้": [
"Pending (this device",
"待发送（本设备"
],
"รอโอนเข้า Kingdee": [
"Pending transfer into Kingdee",
"待转入 Kingdee"
],
"รายการสแกนทั้งหมด": [
"All scanned records",
"全部扫描记录"
],
"รายละเอียด (ถ้ามี": [
"Details (if any",
"详情（如有"
],
"ลบรายการรอส่งแล้ว": [
"Pending record deleted",
"已删除待发送记录"
],
"สร้างป้ายใหม่ (ใบ": [
"Create new labels (count",
"生成新标签（张"
],
"สแกน Part ที่หยิบ": [
"Scan the picked Part",
"扫描已取的 Part"
],
"ห่างจากรายการก่อน": [
"since the previous record",
"距上一条记录"
],
"ออกบางส่วนที่ช่อง": [
"partially out at bin",
"在库位部分移出"
],
"อ่านไฟล์รูปไม่ได้": [
"Can't read the image file",
"无法读取图片文件"
],
"เปลี่ยนชื่อผู้ใช้": [
"Change user name",
"更改用户名"
],
"เปิดกล้องสแกนป้าย": [
"Open camera to scan label",
"打开相机扫描标签"
],
"เป็นคนนับครั้งที่": [
"is the counter of count #",
"是第几次的盘点人"
],
"เลือกช่องที่จะนับ": [
"Choose a bin to count",
"选择要盘点的库位"
],
"เอกสาร/ผู้รับซื้อ": [
"Document/buyer",
"单据/买方"
],
"แตะช่องที่ต้องการ": [
"Tap the bin you want",
"点击所需的库位"
],
"แทนที่รายการเดิม?": [
"Replace the old record?",
"替换原记录？"
],
"ใช้เวลานับทั้งหมด": [
"Total counting time",
"盘点总用时"
],
"ใส่จำนวนที่จะผลิต": [
"Enter the quantity to produce",
"输入生产数量"
],
"ใส่จำนวนที่เอาออก": [
"Enter the quantity to remove",
"输入移出数量"
],
"ไปต่อ 1 รายการ (→": [
"Forward 1 record (→",
"前进 1 条（→"
],
"ไม่มี Part ในระบบ": [
"No Part in the system",
"系统中没有 Part"
],
"ไม่รวมข้อมูลทดสอบ": [
"Test data excluded",
"不含测试数据"
],
"ไม่ใช่รอบปัจจุบัน": [
"Not the current round",
"不是当前轮次"
],
"ไม่ได้ตั้งชื่อรอบ": [
"No round name",
"未命名轮次"
],
"↩ ย้อนกลับแถวเดิม": [
"↩ Back to the same row",
"↩ 返回原行"
],
"⚠ สินค้าซ้ำในช่อง": [
"⚠ Duplicate product in bin",
"⚠ 库位中产品重复"
],
"⚠ เวลาเริ่มรอบนับ": [
"⚠ Count round start time",
"⚠ 盘点轮次开始时间"
],
"✏️ แก้ข้อมูลพาเลท": [
"✏️ Edit pallet data",
"✏️ 修改托盘数据"
],
"✔ Part ของช่องนี้": [
"✔ Part of this bin",
"✔ 此库位的 Part"
],
"✔ นับช่องนี้เสร็จ": [
"✔ Bin count done",
"✔ 本库位盘点完成"
],
"❌ ไม่ตรง Location": [
"❌ Location mismatch",
"❌ Location 不一致"
],
"❌ ไม่ใช่ Part นี้": [
"❌ Not this Part",
"❌ 不是此 Part"
],
"📍 กล่องนี้อยู่ที่": [
"📍 This box is at",
"📍 此箱位于"
],
"📥 จาก Public area": [
"📥 From Public area",
"📥 来自 Public area"
],
"📷 กำลังบันทึกรูป…": [
"📷 Saving photo…",
"📷 正在保存照片…"
],
"🗂 รอบนับที่ผ่านมา": [
"🗂 Past count rounds",
"🗂 历史盘点轮次"
],
"🗑 ยืนยันลบทั้งรอบ": [
"🗑 Confirm deleting the whole round",
"🗑 确认删除整个轮次"
],
"Export ไม่สำเร็จ": [
"Export failed",
"导出失败"
],
"Kingdee เป็นหลัก": [
"Kingdee as baseline",
"以 Kingdee 为基准"
],
"Kingdee-เข้าออก-": [
"Kingdee-in-out-",
"Kingdee-进出-"
],
"Location ทั้งหมด": [
"All Locations",
"全部 Location"
],
"กดเสร็จรอบแรกโดย": [
"First round marked done by",
"第一轮标记完成的人"
],
"กรุณาใส่ชื่อใหม่": [
"Please enter a new name",
"请输入新名称"
],
"กลาง (3 ใบต่อแถว": [
"Medium (3 per row",
"中（每行 3 张"
],
"กำลังเตรียมไฟล์…": [
"Preparing file…",
"正在准备文件…"
],
"กำลังโหลด Stock…": [
"Loading Stock…",
"正在加载 Stock…"
],
"กำลังโหลดข้อมูล…": [
"Loading data…",
"正在加载数据…"
],
"ของกลับมาที่เดิม": [
"Item returned to its original place",
"物品已回到原位"
],
"จำนวนครั้งที่นับ": [
"Number of counts",
"盘点次数"
],
"ช่อง (รหัสแอดมิน": [
"bins (admin code",
"个库位（管理员密码"
],
"ช่องที่กำลังเช็ค": [
"Bin being checked",
"正在检查的库位"
],
"ช่องไหน เท่าไหร่": [
"which bin, how many",
"哪个库位、多少"
],
"ตั้งค่า (ใส่รหัส": [
"Settings (enter code",
"设置（输入密码"
],
"ทีมของเครื่องนี้": [
"This device's team",
"本设备的团队"
],
"ที่มา / ไลน์ผลิต": [
"Source / production line",
"来源/生产线"
],
"นับ 1 ครบทุกช่อง": [
"Count 1 complete for all bins",
"全部库位完成第 1 次盘点"
],
"บันทึก แล้วไปขาย": [
"Save, then go sell",
"保存后去出售"
],
"พาเลท น้ำหนักรวม": [
"Pallets, total weight",
"托盘，总重量"
],
"พิมพ์ / สแกนป้าย": [
"Type / scan label",
"输入/扫描标签"
],
"มีแต่ข้อมูลทดสอบ": [
"Only test data",
"只有测试数据"
],
"ย้อน 1 รายการ (←": [
"Back 1 record (←",
"后退 1 条（←"
],
"ย้ายของไปที่ใหม่": [
"Move items to a new place",
"将物品移到新位置"
],
"รวม / Total / 合计": [
"Total / Total / 合计",
"Total / Total / 合计"
],
"รวมนับซ้ำที่ค้าง": [
"Total pending recounts",
"待重盘合计"
],
"รอส่งเมื่อมีเน็ต": [
"Will send when online",
"联网后发送"
],
"รายการ Part ใหม่": [
"New Part list",
"新 Part 列表"
],
"รายการ · สแกนเจอ": [
"items · scanned",
"项 · 扫描到"
],
"รายการพาเลท (ต่อ": [
"Pallet list (cont.",
"托盘列表（续"
],
"ว่าง (ไม่มี Part": [
"Empty (no Part",
"空（无 Part"
],
"สแกน/ค้นหาล่าสุด": [
"Latest scans/searches",
"最近扫描/搜索"
],
"สแกนผิด Location": [
"Scanned the wrong Location",
"扫描了错误的 Location"
],
"อายุในช่องเฉลี่ย": [
"Average age in bin",
"库位平均天数"
],
"เคลื่อนไหวล่าสุด": [
"Latest movements",
"最近变动"
],
"เปลี่ยน Location": [
"Change Location",
"更改 Location"
],
"เพิ่งนับ (5 นาที": [
"Just counted (5 min",
"刚盘点（5 分钟"
],
"เลขกองไม่ถูกต้อง": [
"Invalid stack number",
"堆编号错误"
],
"เลขงานไม่ถูกต้อง": [
"Invalid job number",
"工单号错误"
],
"เลือกรอบนับสต๊อก": [
"Choose stock count round",
"选择盘点轮次"
],
"เล็ก (4 ใบต่อแถว": [
"Small (4 per row",
"小（每行 4 张"
],
"แก้ไขล่าสุดเมื่อ": [
"Last edited at",
"最后修改于"
],
"แยกตาม Line ผลิต": [
"By production Line",
"按生产 Line"
],
"แยกตามกลุ่ม Part": [
"By Part group",
"按 Part 分组"
],
"โหลดรายการไม่ได้": [
"Couldn't load the list",
"无法加载列表"
],
"ใช้เวลานับไปแล้ว": [
"Counting time so far",
"已用盘点时间"
],
"ใหญ่ (2 ใบต่อแถว": [
"Large (2 per row",
"大（每行 2 张"
],
"ไป Location ใหม่": [
"to the new Location",
"到新 Location"
],
"↩ ยกเลิกเบิกแล้ว": [
"↩ Cancel issued",
"↩ 取消已领"
],
"⏳ กำลังจำการสอน…": [
"⏳ Remembering training…",
"⏳ 正在记住训练…"
],
"⏳ กำลังโหลด BOM…": [
"⏳ Loading BOM…",
"⏳ 正在加载 BOM…"
],
"✅ ยืนยันเบิกแล้ว": [
"✅ Issue confirmed",
"✅ 已确认领取"
],
"✅ สแกนตรง — เบิก": [
"✅ Scan matched — issue",
"✅ 扫描一致 — 领取"
],
"✓ ตรงกับ Kingdee": [
"✓ Matches Kingdee",
"✓ 与 Kingdee 一致"
],
"✔ นับซ้ำครั้งที่": [
"✔ Recount #",
"✔ 重盘第几次"
],
"✔ นับรอบแรกเสร็จ": [
"✔ First count done",
"✔ 第一轮盘点完成"
],
"❗ เจอที่ผิดกติกา": [
"❗ Rule violations found",
"❗ 发现违反规则"
],
"➕ สร้าง Job ใหม่": [
"➕ Create new Job",
"➕ 新建 Job"
],
"➜ ความเคลื่อนไหว": [
"➜ Movements",
"➜ 变动"
],
"⬇ Excel นับสต๊อก": [
"⬇ Stock count Excel",
"⬇ 盘点 Excel"
],
"＋ สร้างพาเลทใหม่": [
"＋ Create new pallet",
"＋ 新建托盘"
],
"＋ เพิ่มแผนกใหม่…": [
"＋ Add new department…",
"＋ 添加新部门…"
],
"🆕 Job สร้างในแอป": [
"🆕 Job created in app",
"🆕 应用中创建的 Job"
],
"🆕 แจ้ง Part ใหม่": [
"🆕 Report new Part",
"🆕 报告新 Part"
],
"🏷 ป้ายพาเลท (PDF": [
"🏷 Pallet label (PDF",
"🏷 托盘标签（PDF"
],
"💾 บันทึกครั้งที่": [
"💾 Save count #",
"💾 保存第几次"
],
"📍 เลือก Location": [
"📍 Choose Location",
"📍 选择 Location"
],
"📦 Stock ในโรงงาน": [
"📦 Factory stock",
"📦 工厂库存"
],
"📷 สแกน QR ยืนยัน": [
"📷 Scan QR to confirm",
"📷 扫描 QR 确认"
],
"📸 สแกนเติมข้อมูล": [
"📸 Scan to fill in data",
"📸 扫描填入数据"
],
"🔒 ซ่อนยอด (Blind": [
"🔒 Hide quantities (Blind",
"🔒 隐藏数量（盲盘"
],
"1️⃣ นับ 1 ครั้ง": [
"1️⃣ Counted once",
"1️⃣ 盘点 1 次"
],
"Part นี้อยู่ที่": [
"This Part is at",
"此 Part 位于"
],
"QR ลิงก์เข้าแอป": [
"QR link to the app",
"进入应用的 QR 链接"
],
"กด ▶ เพื่อเริ่ม": [
"Press ▶ to start",
"按 ▶ 开始"
],
"กรุณาระบุเหตุผล": [
"Please give a reason",
"请说明原因"
],
"กล่องจะกลับเข้า": [
"The box will return to",
"箱子将回到"
],
"กำลังสร้าง PDF…": [
"Creating PDF…",
"正在生成 PDF…"
],
"กำลังสร้างป้าย…": [
"Creating labels…",
"正在生成标签…"
],
"กำลังเปิดกล้อง…": [
"Opening camera…",
"正在打开相机…"
],
"กำลังโหลดผลนับ…": [
"Loading count results…",
"正在加载盘点结果…"
],
"ของเสีย / Scrap": [
"Waste / Scrap",
"废品 / Scrap"
],
"คัดลอกลิงก์แล้ว": [
"Link copied",
"链接已复制"
],
"จบ (ติ๊กสุดท้าย": [
"End (last tick",
"结束（最后勾选"
],
"จาก Public area": [
"from Public area",
"来自 Public area"
],
"จำนวนไม่ถูกต้อง": [
"Invalid quantity",
"数量错误"
],
"ชิ้นงานเสีย (NG": [
"Defective pieces (NG",
"不良品（NG"
],
"ชื่อ เช่น สมชาย": [
"Name, e.g. John",
"姓名，如 张三"
],
"ชื่อรอบนับสต๊อก": [
"Stock count round name",
"盘点轮次名称"
],
"ช่องที่ลบรายการ": [
"Bins with deleted records",
"有删除记录的库位"
],
"ช่องนี้ว่างอยู่": [
"This bin is empty",
"此库位为空"
],
"ช้ากว่า ใช้เน็ต": [
"Slower, uses internet",
"较慢，需联网"
],
"ดูประวัติล่าสุด": [
"View latest history",
"查看最近历史"
],
"ดูได้อย่างเดียว": [
"View only",
"仅查看"
],
"ทั้งคลัง: มีของ": [
"Whole warehouse: has stock",
"整个仓库：有库存"
],
"ทั้งหมด (รายการ": [
"All (records",
"全部（记录"
],
"นับซ้ำจนตรงแล้ว": [
"Recounted until matched",
"已重盘至一致"
],
"นับซ้ำล่าสุดโดย": [
"Last recount by",
"最近重盘人"
],
"น้ำหนักเดิม (kg": [
"Old weight (kg",
"原重量（kg"
],
"บันทึกกล่องใหม่": [
"Save new box",
"保存新箱"
],
"บันทึกอัตโนมัติ": [
"Auto save",
"自动保存"
],
"ป้ายพิมพ์ยอดผิด": [
"Label printed with wrong quantity",
"标签打印数量错误"
],
"ผู้สร้าง / เวลา": [
"Creator / time",
"创建人/时间"
],
"ยกเลิกการเอาออก": [
"Undo removal",
"撤销移出"
],
"ยกเลิกนับรอบแรก": [
"Cancel first count",
"取消第一轮盘点"
],
"ยังไม่มีประวัติ": [
"No history yet",
"尚无历史"
],
"ยืนยันการเอาออก": [
"Confirm removal",
"确认移出"
],
"รวมกับพาเลทอื่น": [
"Combine with other pallets",
"与其他托盘合并"
],
"รายการ · นับได้": [
"items · counted",
"项 · 已盘"
],
"รายการที่ตรงกัน": [
"Matching items",
"一致的项目"
],
"สาเหตุที่ไม่ตรง": [
"Mismatch reason",
"不一致原因"
],
"ส่งคืน Supplier": [
"Return to supplier",
"退回供应商"
],
"หมายเลขกำกับงาน": [
"Job reference number",
"工单编号"
],
"หมายเหตุ (ถ้ามี": [
"Note (if any",
"备注（如有"
],
"อยู่ในช่อง (วัน": [
"In bin (days",
"在库位（天"
],
"อัปเดตผังไม่ได้": [
"Couldn't update the map",
"无法更新布局图"
],
"อัปเดตอัตโนมัติ": [
"Auto update",
"自动更新"
],
"เฉลี่ย / รายการ": [
"Average / item",
"平均 / 项"
],
"เบิกไปแล้วเมื่อ": [
"Issued at",
"领取于"
],
"เปลี่ยนชื่อเป็น": [
"Rename to",
"改名为"
],
"เปิดกล้องไม่ได้": [
"Can't open the camera",
"无法打开相机"
],
"เปิดไฟฉายไม่ได้": [
"Can't turn on the flashlight",
"无法打开手电筒"
],
"เริ่มนับตั้งแต่": [
"Counting starts from",
"开始计算自"
],
"เริ่มรอบนับแล้ว": [
"Count round started",
"盘点轮次已开始"
],
"เริ่มรอบนับใหม่": [
"Start a new count round",
"开始新盘点轮次"
],
"เลือกกลุ่ม Part": [
"Choose Part group",
"选择 Part 分组"
],
"เวลาเซิร์ฟเวอร์": [
"Server time",
"服务器时间"
],
"แตะเพื่อเปลี่ยน": [
"Tap to change",
"点击更改"
],
"แล้ว — ครั้งที่": [
"— count #",
"— 第几次"
],
"ไม่ต้องกดบันทึก": [
"No need to press save",
"无需按保存"
],
"ไม่รวม CO CP CQ": [
"Excluding CO CP CQ",
"不含 CO CP CQ"
],
"ไม่ได้บันทึกซ้ำ": [
"Not saved twice",
"未重复保存"
],
"ℹ️ ซ่อนคำอธิบาย": [
"ℹ️ Hide help",
"ℹ️ 隐藏说明"
],
"ℹ️ แสดงคำอธิบาย": [
"ℹ️ Show help",
"ℹ️ 显示说明"
],
"↩️ ยกเลิกเอาออก": [
"↩️ Undo removal",
"↩️ 撤销移出"
],
"⏳ กำลังโหลดรูป…": [
"⏳ Loading photos…",
"⏳ 正在加载照片…"
],
"✅ บันทึกขายแล้ว": [
"✅ Sale recorded",
"✅ 已记录销售"
],
"✅ ยอดตรงกันแล้ว": [
"✅ Quantities match",
"✅ 数量已一致"
],
"❌ ไม่ตรง / ว่าง": [
"❌ Mismatch / empty",
"❌ 不一致/空"
],
"❌ ไม่พบในรายการ": [
"❌ Not found in the list",
"❌ 列表中找不到"
],
"👥 ใครนับช่องไหน": [
"👥 Who counted which bin",
"👥 谁盘了哪个库位"
],
"📋 จาก Job order": [
"📋 From Job order",
"📋 来自 Job order"
],
"📍 สแกน Location": [
"📍 Scan Location",
"📍 扫描 Location"
],
"📤 เอาออกบางส่วน": [
"📤 Partial removal",
"📤 部分移出"
],
"📦 สแกนป้าย Part": [
"📦 Scan Part label",
"📦 扫描 Part 标签"
],
"📱 แอปสแกนไว้ที่": [
"📱 App scanned it at",
"📱 应用扫描于"
],
"📷 ยิง QR ยืนยัน": [
"📷 Scan QR to confirm",
"📷 扫描 QR 确认"
],
"📸 เปิดกล้องถ่าย": [
"📸 Open camera",
"📸 打开相机拍摄"
],
"🔁 สแกนต่อเนื่อง": [
"🔁 Continuous scan",
"🔁 连续扫描"
],
"🔍 เช็ค Part ซ้ำ": [
"🔍 Check duplicate Parts",
"🔍 检查重复 Part"
],
"🖨️ พิมพ์ป้ายกอง": [
"🖨️ Print stack labels",
"🖨️ 打印堆标签"
],
"🗑 เริ่มเช็คใหม่": [
"🗑 Restart check",
"🗑 重新开始巡检"
],
"🚚 บันทึกขายแล้ว": [
"🚚 Sale recorded",
"🚚 已记录销售"
],
"🟢 เข้า (Kingdee": [
"🟢 In (Kingdee",
"🟢 入（Kingdee"
],
"🧾 เปิดใบเบิกนี้": [
"🧾 Open this issue slip",
"🧾 打开此领料单"
],
"🧾 ใบส่งของ (PDF": [
"🧾 Delivery note (PDF",
"🧾 送货单（PDF"
],
"กรุณาเลือกแผนก": [
"Please choose a department",
"请选择部门"
],
"กลุ่ม — ควรแก้": [
"groups — should be fixed",
"个分组 — 应修正"
],
"กำลังสร้าง QR…": [
"Creating QR…",
"正在生成 QR…"
],
"กำลังโหลดใหม่…": [
"Reloading…",
"正在重新加载…"
],
"ขายแล้ว (พาเลท": [
"Sold (pallets",
"已售（托盘"
],
"ข้อความที่สแกน": [
"Scanned text",
"扫描到的文本"
],
"ข้อมูลย้อนหลัง": [
"Historical data",
"历史数据"
],
"จะบันทึกที่นี่": [
"will be saved here",
"将保存在这里"
],
"จำนวน Location": [
"Number of Locations",
"Location 数量"
],
"จำนวนที่เอาออก": [
"Quantity removed",
"移出数量"
],
"ชื่อที่ถูกต้อง": [
"Correct name",
"正确名称"
],
"ช่องจะกลับเป็น": [
"The bin will return to",
"库位将回到"
],
"ช่องที่มี Part": [
"Bins with a Part",
"有 Part 的库位"
],
"ช่องนี้มีกล่อง": [
"This bin has boxes",
"此库位有箱子"
],
"ดูรายละเอียด ›": [
"View details ›",
"查看详情 ›"
],
"ดูรูป ครั้งที่": [
"View photos of count #",
"查看第几次的照片"
],
"ดูเพิ่ม (เหลือ": [
"Show more (remaining",
"显示更多（剩余"
],
"ตั้งแต่เวลานี้": [
"from this time",
"从此时起"
],
"ทดสอบเชื่อมต่อ": [
"Test connection",
"测试连接"
],
"ทุกครั้งที่นับ": [
"Every count",
"每次盘点"
],
"น้ำหนักรวม (kg": [
"Total weight (kg",
"总重量（kg"
],
"บันทึกจากกล้อง": [
"Saved from camera",
"从相机保存"
],
"พิมพ์เลขเองได้": [
"You can type the number",
"可手动输入编号"
],
"มุมมองนับสต๊อก": [
"Stock count view",
"盘点视图"
],
"ยกเลิกเบิกแล้ว": [
"Cancel issued",
"取消已领"
],
"ยอดนับ (ล่าสุด": [
"Counted qty (latest",
"盘点数量（最新"
],
"ยังไม่มีข้อมูล": [
"No data yet",
"尚无数据"
],
"ยังไม่มีรายการ": [
"No items yet",
"尚无项目"
],
"ยังไม่ได้กดปิด": [
"Not closed yet",
"尚未结束"
],
"ย้ายจาก (Excel": [
"Moved from (Excel",
"移自（Excel"
],
"ย้ายไปคลังอื่น": [
"Move to another warehouse",
"移到其他仓库"
],
"ย้ายไปช่องอื่น": [
"Move to another bin",
"移到其他库位"
],
"รหัส / ชื่อนี้": [
"This code / name",
"此编码/名称"
],
"รหัสอย่างเดียว": [
"Code only",
"仅编码"
],
"รหัสไม่ถูกต้อง": [
"Invalid code",
"编码/密码错误"
],
"รอจัดพื้นที่ ›": [
"Awaiting space ›",
"等待安排位置 ›"
],
"รอบแรกเป็นหลัก": [
"First round as baseline",
"以第一轮为基准"
],
"รอยอด Kingdee…": [
"Waiting for Kingdee quantities…",
"等待 Kingdee 数量…"
],
"สถานะเครือข่าย": [
"Network status",
"网络状态"
],
"สรุปน้ำหนักรวม": [
"Total weight summary",
"总重量汇总"
],
"สแกน Job order": [
"Scan Job order",
"扫描 Job order"
],
"สแกน QR ยืนยัน": [
"Scan QR to confirm",
"扫描 QR 确认"
],
"อยู่ช่องนี้ต่อ": [
"Stay in this bin",
"留在此库位"
],
"เกิดข้อผิดพลาด": [
"An error occurred",
"发生错误"
],
"เกินยอดในกล่อง": [
"Exceeds the box quantity",
"超过箱内数量"
],
"เที่ยว (ประมาณ": [
"Trips (approx.",
"趟次（约"
],
"เริ่ม (ติ๊กแรก": [
"Start (first tick",
"开始（第一次勾选"
],
"เลขพาเลท Scrap": [
"Scrap pallet number",
"Scrap 托盘编号"
],
"เลือก Location": [
"Choose Location",
"选择 Location"
],
"เลือกแถว (Rack": [
"Choose row (Rack",
"选择行（货架"
],
"เส้นทางเดินของ": [
"Walking route of",
"行走路线："
],
"เหลือเวลางาน ~": [
"Remaining work time ~",
"剩余工作时间 ~"
],
"เอาออกผิดกล่อง": [
"Removed the wrong box",
"移出了错误的箱子"
],
"แก้ไขล่าสุดโดย": [
"Last edited by",
"最后修改人"
],
"แตะเพื่ออัปเดต": [
"Tap to update",
"点击更新"
],
"แถวหน้า (L1–L4": [
"Front rows (L1–L4",
"前排（L1–L4"
],
"แถวหลัง (L5–L8": [
"Back rows (L5–L8",
"后排（L5–L8"
],
"แทนป้ายเดิมที่": [
"replacing the old label at",
"替换原标签于"
],
"แล้ว (ครั้งที่": [
"already (count #",
"已（第几次"
],
"แล้วถือให้นิ่ง": [
"and hold steady",
"并保持稳定"
],
"ใบส่งของ Scrap": [
"Scrap delivery note",
"Scrap 送货单"
],
"ให้คนอื่นมานับ": [
"Have someone else count",
"让其他人来盘点"
],
"ไปต่อ 1 รายการ": [
"Forward 1 record",
"前进 1 条"
],
"ไม่ได้ตั้งชื่อ": [
"Unnamed",
"未命名"
],
"→ รอจัดพื้นที่": [
"→ Awaiting space",
"→ 等待安排位置"
],
"↺ เริ่มนับใหม่": [
"↺ Restart count",
"↺ 重新盘点"
],
"⇄ เริ่มจากช่อง": [
"⇄ Start from bin",
"⇄ 从库位开始"
],
"⏳ รอจัดพื้นที่": [
"⏳ Awaiting space",
"⏳ 等待安排位置"
],
"▶ เล่นย้อนหลัง": [
"▶ Replay",
"▶ 回放"
],
"⚖ น้ำหนักพาเลท": [
"⚖ Pallet weight",
"⚖ 托盘重量"
],
"⛔ ไม่บันทึกซ้ำ": [
"⛔ Not saved twice",
"⛔ 不重复保存"
],
"✅ ตรง Location": [
"✅ Location matches",
"✅ Location 一致"
],
"✔ นับรอบแรกโดย": [
"✔ First count by",
"✔ 第一轮盘点人"
],
"⬇ Excel ผลต่าง": [
"⬇ Difference Excel",
"⬇ 差异 Excel"
],
"🏷️ กอง / พาเลท": [
"🏷️ Stack / pallet",
"🏷️ 堆 / 托盘"
],
"📄 ใบพาเลท (PDF": [
"📄 Pallet sheet (PDF",
"📄 托盘单（PDF"
],
"📊 รายงานการนับ": [
"📊 Count report",
"📊 盘点报告"
],
"📍 เลือกช่องให้": [
"📍 Choose a bin for",
"📍 选择库位给"
],
"📍 ไปนับช่องนี้": [
"📍 Go count this bin",
"📍 去盘点此库位"
],
"📤 ยืนยันเอาออก": [
"📤 Confirm removal",
"📤 确认移出"
],
"🔎 กำลังหากล่อง": [
"🔎 Finding box",
"🔎 正在查找箱子"
],
"🔓 เปิดครั้งที่": [
"🔓 Reopen count #",
"🔓 重新打开第几次"
],
"🔴 ออก (Kingdee": [
"🔴 Out (Kingdee",
"🔴 出（Kingdee"
],
"🕘 ประวัติพาเลท": [
"🕘 Pallet history",
"🕘 托盘历史"
],
"🖼 รูปรออัปโหลด": [
"🖼 Photos waiting to upload",
"🖼 等待上传的照片"
],
"🗂 รอบที่ผ่านมา": [
"🗂 Past rounds",
"🗂 历史轮次"
],
"🚚 ขาย / ส่งออก": [
"🚚 Sell / dispatch",
"🚚 出售/发货"
],
"🚚 ขายหลายพาเลท": [
"🚚 Sell multiple pallets",
"🚚 出售多个托盘"
],
"Action ล่าสุด": [
"Latest Actions",
"最近操作"
],
"BOM จาก WHSYS": [
"BOM from WHSYS",
"来自 WHSYS 的 BOM"
],
"Kingdee จำนวน": [
"Kingdee qty",
"Kingdee 数量"
],
"Kingdee มีของ": [
"Kingdee has stock",
"Kingdee 有库存"
],
"Kingdee หน่วย": [
"Kingdee unit",
"Kingdee 单位"
],
"Kingdee ไม่มี": [
"Not in Kingdee",
"Kingdee 中没有"
],
"Location เดิม": [
"Old Location",
"原 Location"
],
"Public ตามงาน": [
"Public by job",
"Public 按工单"
],
"กรอกข้อมูลเอง": [
"Enter manually",
"手动填写"
],
"กองที่นับแล้ว": [
"Counted stacks",
"已盘点的堆"
],
"กำลังจะบันทึก": [
"About to save",
"即将保存"
],
"กำลังโหลดผัง…": [
"Loading map…",
"正在加载布局图…"
],
"คลัง (Kingdee": [
"Warehouse (Kingdee",
"仓库（Kingdee"
],
"คืนเข้า Stock": [
"Return to Stock",
"退回 Stock"
],
"ค่าที่อ่านได้": [
"Value read",
"读取到的值"
],
"งานที่นับแล้ว": [
"Counted jobs",
"已盘点的工单"
],
"จะอยู่ 2 ช่อง": [
"will be in 2 bins",
"将在 2 个库位"
],
"ตรงหลังนับซ้ำ": [
"Matched after recount",
"重盘后一致"
],
"ตรวจสอบแล้วกด": [
"Check, then press",
"检查后按"
],
"ตอนนี้อยู่ที่": [
"Currently at",
"当前位于"
],
"ตัวนับผิดพลาด": [
"Counter error",
"计数器错误"
],
"ที่มืดให้เปิด": [
"In the dark, turn on",
"光线暗时请打开"
],
"นับซ้ำ (ครั้ง": [
"Recount (count",
"重盘（第"
],
"นับสต๊อก_รอบ_": [
"StockCount_round_",
"盘点_轮次_"
],
"นาทีต่อเที่ยว": [
"Minutes per trip",
"每趟分钟数"
],
"บันทึกน้ำหนัก": [
"Save weight",
"保存重量"
],
"บันทึกรูปแล้ว": [
"Photo saved",
"照片已保存"
],
"ประวัติรายการ": [
"Item history",
"项目历史"
],
"มีอยู่แล้วที่": [
"already exists at",
"已存在于"
],
"ยอด Kingdee ณ": [
"Kingdee quantities as of",
"Kingdee 数量截至"
],
"ยังต้องนับซ้ำ": [
"Still needs recount",
"仍需重盘"
],
"ยังอ่านไม่ได้": [
"Can't read yet",
"暂时无法读取"
],
"ยังไม่กดเสร็จ": [
"Done not pressed yet",
"尚未按完成"
],
"ยังไม่ได้ตั้ง": [
"Not set",
"未设置"
],
"ยังไม่ได้โหลด": [
"Not loaded",
"未加载"
],
"ยืนยันยอดแล้ว": [
"Quantity confirmed",
"数量已确认"
],
"ย้อน 1 รายการ": [
"Back 1 record",
"后退 1 条"
],
"ย้าย Location": [
"Move Location",
"移动 Location"
],
"รอข้อมูลสแกน…": [
"Waiting for scan data…",
"等待扫描数据…"
],
"รายการ แต่ยัง": [
"items, but still",
"项，但仍"
],
"รายการที่สแกน": [
"Scanned items",
"扫描到的项目"
],
"รายการที่เบิก": [
"Issued items",
"已领项目"
],
"รุ่น (จาก BOM": [
"Model (from BOM",
"型号（来自 BOM"
],
"รุ่น · อัปเดต": [
"models · updated",
"个型号 · 更新于"
],
"รูปใหญ่เกินไป": [
"Image too large",
"图片太大"
],
"ลบยอดครั้งที่": [
"Delete quantity of count #",
"删除第几次的数量"
],
"ลบรอบนับสต๊อก": [
"Delete stock count round",
"删除盘点轮次"
],
"ลบแล้ว · เปิด": [
"Deleted · open",
"已删除 · 打开"
],
"ล่าสุดทั้งหมด": [
"Latest all",
"全部最新"
],
"สรุปตามประเภท": [
"Summary by type",
"按类型汇总"
],
"สร้างป้ายใหม่": [
"Create new labels",
"生成新标签"
],
"สแกนของได้เลย": [
"Scan items right away",
"直接扫描物品"
],
"สแกนด้วยกล้อง": [
"Scan with camera",
"用相机扫描"
],
"สแกนผิดสินค้า": [
"Scanned the wrong product",
"扫描了错误的产品"
],
"หรือยอดเป็น 0": [
"or quantity is 0",
"或数量为 0"
],
"อัปเดตผังแล้ว": [
"Map updated",
"布局图已更新"
],
"อายุ Lot (วัน": [
"Lot age (days",
"Lot 天数（天"
],
"เดิมตาม Excel": [
"Originally per Excel",
"原按 Excel"
],
"เทียบ Kingdee": [
"Compare with Kingdee",
"与 Kingdee 比较"
],
"เทียบKingdee_": [
"CompareKingdee_",
"对比Kingdee_"
],
"เปิดรูปไม่ได้": [
"Can't open the image",
"无法打开图片"
],
"เรียงตาม FIFO": [
"Sorted by FIFO",
"按 FIFO 排序"
],
"เวลาจัด (นาที": [
"Picking time (min",
"备料时间（分钟"
],
"เวลาต่อเที่ยว": [
"Time per trip",
"每趟时间"
],
"เวลานับล่าสุด": [
"Latest count time",
"最近盘点时间"
],
"เวลารวม (นาที": [
"Total time (min",
"总时间（分钟"
],
"เสร็จ (บันทึก": [
"Done (save",
"完成（保存"
],
"เอาออกบางส่วน": [
"Partial removal",
"部分移出"
],
"แถวหน้า L1–L4": [
"Front rows L1–L4",
"前排 L1–L4"
],
"แถวหลัง L5–L8": [
"Back rows L5–L8",
"后排 L5–L8"
],
"แสดงที่ลบแล้ว": [
"Show deleted",
"显示已删除"
],
"โหมดต่อเนื่อง": [
"Continuous mode",
"连续模式"
],
"โหลด BOM แล้ว": [
"BOM loaded",
"BOM 已加载"
],
"โหลดรูปไม่ได้": [
"Can't load photo",
"无法加载照片"
],
"ใบพาเลท Scrap": [
"Scrap pallet sheet",
"Scrap 托盘单"
],
"ใส่รหัสแอดมิน": [
"Enter admin code",
"输入管理员密码"
],
"ไม่ทราบสาเหตุ": [
"Unknown cause",
"原因不明"
],
"ไม่มี QR code": [
"No QR code",
"没有 QR 码"
],
"▶ เริ่มรอบนับ": [
"▶ Start count round",
"▶ 开始盘点轮次"
],
"⚪ แอปยังไม่มี": [
"⚪ Not in app yet",
"⚪ 应用中尚无"
],
"✔ นับซ้ำเสร็จ": [
"✔ Recount done",
"✔ 重盘完成"
],
"📊 ยอด Kingdee": [
"📊 Kingdee quantities",
"📊 Kingdee 数量"
],
"📋 คัดลอกลิงก์": [
"📋 Copy link",
"📋 复制链接"
],
"📋 นับสต๊อก H9": [
"📋 H9 stock count",
"📋 H9 盘点"
],
"📷 ไม่มีรูปแนบ": [
"📷 No attached photo",
"📷 无照片附件"
],
"🔁 จากช่องอื่น": [
"🔁 From another bin",
"🔁 来自其他库位"
],
"🕒 อยู่ช่องนี้": [
"🕒 In this bin",
"🕒 在此库位"
],
"🧠 จำการสอนของ": [
"🧠 Remember training of",
"🧠 记住训练："
],
"Export เมื่อ": [
"Exported at",
"导出于"
],
"Job · อัปเดต": [
"Job · updated",
"Job · 更新于"
],
"Part ทั้งหมด": [
"All Parts",
"全部 Part"
],
"Stock (พาเลท": [
"Stock (pallets",
"Stock（托盘"
],
"กลับเข้าช่อง": [
"Return to bin",
"退回库位"
],
"กลุ่ม Part ▾": [
"Part group ▾",
"Part 分组 ▾"
],
"กำลังบันทึก…": [
"Saving…",
"正在保存…"
],
"กำลังย่อรูป…": [
"Resizing image…",
"正在压缩图片…"
],
"กำลังออกเลข…": [
"Issuing numbers…",
"正在发放编号…"
],
"กำลังเตรียม…": [
"Preparing…",
"正在准备…"
],
"คัดลอกไม่ได้": [
"Couldn't copy",
"无法复制"
],
"คืนค่า Excel": [
"Restore Excel value",
"恢复 Excel 值"
],
"จบงานช่องนี้": [
"Bin finished",
"此库位完成"
],
"จำนวนเท่ากัน": [
"Same quantity",
"数量相同"
],
"ชื่อแผนกใหม่": [
"New department name",
"新部门名称"
],
"ดูเพิ่ม (อีก": [
"Show more (another",
"显示更多（还有"
],
"ตัวที่ไม่ใช่": [
"Pieces that aren't",
"不是的工件"
],
"ตาม Location": [
"By Location",
"按 Location"
],
"ตามลำดับเวลา": [
"In time order",
"按时间顺序"
],
"ทุกช่องในรอบ": [
"All bins in the round",
"本轮全部库位"
],
"นับซ้ำล่าสุด": [
"Latest recount",
"最近重盘"
],
"นับซ้ำไปแล้ว": [
"Already recounted",
"已重盘"
],
"นับรวมทุกงาน": [
"Total across all jobs",
"所有工单合计"
],
"นับรอบแรกโดย": [
"First count by",
"第一轮盘点人"
],
"นับเสร็จแล้ว": [
"Count done",
"盘点完成"
],
"นับได้ จำนวน": [
"Counted qty",
"盘点数量"
],
"นับได้ หน่วย": [
"Counted unit",
"盘点单位"
],
"นี้ นับเสร็จ": [
"— count done",
"— 盘点完成"
],
"บรรทัดใน BOM": [
"BOM lines",
"BOM 行"
],
"บันทึกไม่ได้": [
"Couldn't save",
"无法保存"
],
"ประวัติ / ลบ": [
"History / delete",
"历史/删除"
],
"ประเภท Scrap": [
"Scrap type",
"Scrap 类型"
],
"พิมพ์รหัสเอง": [
"Type the code manually",
"手动输入编码"
],
"มีในระบบแล้ว": [
"Already in the system",
"系统中已有"
],
"ยกเลิกการขาย": [
"Cancel sale",
"取消销售"
],
"ยกเลิกการปิด": [
"Cancel close",
"取消结束"
],
"ยกเลิกนับซ้ำ": [
"Cancel recount",
"取消重盘"
],
"ยอดนับล่าสุด": [
"Latest counted qty",
"最新盘点数量"
],
"ยอดไม่ตรงกัน": [
"Quantities don't match",
"数量不一致"
],
"ยังไม่มีชื่อ": [
"No name yet",
"尚无姓名"
],
"ยังไม่ยืนยัน": [
"Not confirmed",
"未确认"
],
"ยืนยันด้วยตา": [
"Confirm visually",
"目视确认"
],
"ย้าย (รายการ": [
"Moves (records",
"移动（记录"
],
"รวม CO CP CQ": [
"Including CO CP CQ",
"含 CO CP CQ"
],
"รอจัดพื้นที่": [
"Awaiting space",
"等待安排位置"
],
"รายการล่าสุด": [
"Latest records",
"最近记录"
],
"รายงาน Scrap": [
"Scrap report",
"Scrap 报告"
],
"รายออร์เดอร์": [
"Per order",
"按订单"
],
"รูปถ่าย (ต่อ": [
"Photos (cont.",
"照片（续"
],
"รูปถ่ายพาเลท": [
"Pallet photos",
"托盘照片"
],
"ลบ Part ใหม่": [
"Delete new Part",
"删除新 Part"
],
"ล้างการค้นหา": [
"Clear search",
"清除搜索"
],
"วันนี้บันทึก": [
"Saved today",
"今天保存"
],
"สต็อก (พาเลท": [
"Stock (pallets",
"库存（托盘"
],
"สรุปตามพาร์ท": [
"Summary by part",
"按零件汇总"
],
"สูตรที่พิมพ์": [
"Typed formula",
"输入的公式"
],
"หน่วยต่างกัน": [
"Different units",
"单位不同"
],
"หรือแตะในผัง": [
"or tap on the map",
"或在布局图上点击"
],
"ออกเลขไม่ได้": [
"Couldn't issue numbers",
"无法发放编号"
],
"อัปเดตไม่ได้": [
"Couldn't update",
"无法更新"
],
"เข้า (รายการ": [
"In (records",
"入（记录"
],
"เบิก (รายการ": [
"Issue (records",
"领料（记录"
],
"เปลี่ยนไปแถว": [
"Switch to row",
"切换到行"
],
"เมื่อสักครู่": [
"just now",
"刚刚"
],
"เริ่มรอบใหม่": [
"Start new round",
"开始新轮次"
],
"เลขงานที่นับ": [
"Counted job numbers",
"已盘点的工单号"
],
"เลือกทั้งหมด": [
"Select all",
"全选"
],
"เหตุผลเอาออก": [
"Removal reason",
"移出原因"
],
"แนบรูปไม่ได้": [
"Couldn't attach photo",
"无法附加照片"
],
"แผนก / ที่มา": [
"Department / source",
"部门/来源"
],
"โหมดนับสต๊อก": [
"Stock count mode",
"盘点模式"
],
"ในช่องไหนเลย": [
"in any bin",
"在任何库位"
],
"ไม่บันทึกซ้ำ": [
"Not saved twice",
"不重复保存"
],
"ไม่มีประวัติ": [
"No history",
"无历史"
],
"ไม่ระบุจำนวน": [
"Quantity not specified",
"未注明数量"
],
"→ ควรอยู่ที่": [
"→ should be at",
"→ 应在"
],
"↗ เปิดเต็มจอ": [
"↗ Open full screen",
"↗ 全屏打开"
],
"⏱ คาดว่าจะจบ": [
"⏱ Estimated finish",
"⏱ 预计完成"
],
"⏳ กำลังตรวจ…": [
"⏳ Checking…",
"⏳ 正在检查…"
],
"⏳ กำลังโหลด…": [
"⏳ Loading…",
"⏳ 正在加载…"
],
"⏳ ยังไม่เบิก": [
"⏳ Not issued yet",
"⏳ 尚未领取"
],
"☐ ยังไม่เบิก": [
"☐ Not issued yet",
"☐ 尚未领取"
],
"⚖ ยังไม่ชั่ง": [
"⚖ Not weighed",
"⚖ 未称重"
],
"⚠️ ยอดไม่ตรง": [
"⚠️ Quantity mismatch",
"⚠️ 数量不一致"
],
"✅ ยืนยันแล้ว": [
"✅ Confirmed",
"✅ 已确认"
],
"✏️ แก้ข้อมูล": [
"✏️ Edit data",
"✏️ 修改数据"
],
"⬇ Excel ตรวจ": [
"⬇ Review Excel",
"⬇ 核查 Excel"
],
"🆕 สร้างในแอป": [
"🆕 Created in app",
"🆕 应用中创建"
],
"📍 ไล่ตามช่อง": [
"📍 Check by bin",
"📍 按库位巡检"
],
"📤 เอาออกแล้ว": [
"📤 Removed",
"📤 已移出"
],
"📤 โหมดเอาออก": [
"📤 Remove mode",
"📤 移出模式"
],
"📷 ถ่ายรูปแนบ": [
"📷 Attach photo",
"📷 拍照附件"
],
"🔁 ต้องนับซ้ำ": [
"🔁 Needs recount",
"🔁 需重盘"
],
"🔎 ค้นจากรุ่น": [
"🔎 Search by model",
"🔎 按型号搜索"
],
"🔒 รหัสแอดมิน": [
"🔒 Admin code",
"🔒 管理员密码"
],
"🕒 อายุในช่อง": [
"🕒 Age in bin",
"🕒 库位天数"
],
"🗑 เอาออกแล้ว": [
"🗑 Removed",
"🗑 已移出"
],
"🛠 แก้ทั้งหมด": [
"🛠 Edit all",
"🛠 全部修改"
],
"🟢 สร้างพาเลท": [
"🟢 Create pallet",
"🟢 新建托盘"
],
"Public สรุป": [
"Public summary",
"Public 汇总"
],
"Stock (เปิด": [
"Stock (open",
"Stock（打开"
],
"กล่อง + เศษ": [
"Boxes + remainder",
"箱 + 零头"
],
"กอง / พาเลท": [
"Stack / pallet",
"堆 / 托盘"
],
"กำลังทดสอบ…": [
"Testing…",
"正在测试…"
],
"กำลังสร้าง…": [
"Creating…",
"正在创建…"
],
"ขายแล้ว (kg": [
"Sold (kg",
"已售（kg"
],
"คนนับล่าสุด": [
"Latest counter",
"最近盘点人"
],
"ครั้งที่นับ": [
"Count #",
"盘点次数"
],
"ครั้งที่ผิด": [
"Wrong count",
"错误的次数"
],
"ความคืบหน้า": [
"Progress",
"进度"
],
"คัดลอกลิงก์": [
"Copy link",
"复制链接"
],
"ค้นหาไม่ได้": [
"Search failed",
"搜索失败"
],
"งานตัวอย่าง": [
"Sample job",
"示例工单"
],
"จาก Kingdee": [
"from Kingdee",
"来自 Kingdee"
],
"จากช่องอื่น": [
"from another bin",
"来自其他库位"
],
"จำนวนไม่ตรง": [
"Quantity mismatch",
"数量不一致"
],
"ชม. ที่แล้ว": [
"hrs ago",
"小时前"
],
"ชื่อผู้สแกน": [
"Scanner name",
"扫描人姓名"
],
"ชุดใบส่งของ": [
"Delivery note set",
"送货单组"
],
"ช่อง\" value": [
"bin\" value",
"库位\" value"
],
"ช่องทั้งหมด": [
"All bins",
"全部库位"
],
"ซิงค์ล่าสุด": [
"Last sync",
"最近同步"
],
"ทุกกล่องของ": [
"All boxes of",
"全部箱子："
],
"นับ 1 ครั้ง": [
"Counted once",
"盘点 1 次"
],
"นับครั้งที่": [
"Count #",
"第几次盘点"
],
"นับแล้วเป็น": [
"Counted as",
"盘点结果为"
],
"นับในงานนี้": [
"Counted in this job",
"此工单已盘"
],
"นับได้ Part": [
"Counted Part",
"盘点到的 Part"
],
"นับได้ในแอป": [
"Counted in app",
"应用中盘点"
],
"นาทีที่แล้ว": [
"min ago",
"分钟前"
],
"น้ำหนัก (kg": [
"Weight (kg",
"重量（kg"
],
"ป้ายกอง รอบ": [
"Stack label, round",
"堆标签，轮次"
],
"พาเลท · รวม": [
"pallets · total",
"个托盘 · 合计"
],
"พาเลทขายได้": [
"Pallets sellable",
"可售托盘"
],
"พาเลทล่าสุด": [
"Latest pallets",
"最近托盘"
],
"มี Location": [
"Has Location",
"有 Location"
],
"ยอด Kingdee": [
"Kingdee qty",
"Kingdee 数量"
],
"ยอดปัจจุบัน": [
"Current qty",
"当前数量"
],
"ยังไม่กำหนด": [
"Not assigned",
"未分配"
],
"ยังไม่มีรูป": [
"No photo yet",
"尚无照片"
],
"ยังไม่เลือก": [
"Not selected",
"未选择"
],
"ยืนยันลบรอบ": [
"Confirm deleting round",
"确认删除轮次"
],
"รวมทั้งสิ้น": [
"Grand total",
"总计"
],
"รวมเวลาจริง": [
"Total clock time",
"实际总时间"
],
"รหัสผู้ดูแล": [
"Admin code",
"管理员密码"
],
"รอบปัจจุบัน": [
"Current round",
"当前轮次"
],
"รอโอน (ตรวจ": [
"Pending transfer (check",
"待转（核查"
],
"รายการพาเลท": [
"Pallet list",
"托盘列表"
],
"รูปครั้งที่": [
"Photos of count #",
"第几次的照片"
],
"ลบพาเลทแล้ว": [
"Pallet deleted",
"托盘已删除"
],
"วันที่พาเลท": [
"Pallet date",
"托盘日期"
],
"วันเวลาสแกน": [
"Scan date/time",
"扫描日期时间"
],
"หน่วยไม่ตรง": [
"Unit mismatch",
"单位不一致"
],
"อยู่ช่องนี้": [
"in this bin",
"在此库位"
],
"ออก (รายการ": [
"Out (records",
"出（记录"
],
"อายุในช่อง_": [
"BinAge_",
"库位天数_"
],
"เช็ค 1 ด้าน": [
"1 side checked",
"已检查 1 面"
],
"เดิม (Excel": [
"Original (Excel",
"原（Excel"
],
"เบราว์เซอร์": [
"Browser",
"浏览器"
],
"เปลี่ยน Job": [
"Change Job",
"更换 Job"
],
"เปลี่ยนชื่อ": [
"Rename",
"改名"
],
"เปลี่ยนเป็น": [
"Change to",
"改为"
],
"เพื่อยืนยัน": [
"to confirm",
"以确认"
],
"เริ่มรอบนับ": [
"Start count round",
"开始盘点轮次"
],
"เริ่มใช้งาน": [
"Get started",
"开始使用"
],
"เว้นว่างได้": [
"Can be left blank",
"可留空"
],
"เหตุผลแก้ไข": [
"Edit reason",
"修改原因"
],
"เอาออกเมื่อ": [
"Removed at",
"移出于"
],
"แตะเพื่อพับ": [
"Tap to collapse",
"点击收起"
],
"ใช่หรือไม่?": [
"correct?",
"对吗？"
],
"ใบ · รอบนับ": [
"labels · count round",
"张 · 盘点轮次"
],
"ไม่ทราบเวลา": [
"Unknown time",
"时间未知"
],
"ไม่พบรายการ": [
"No records found",
"找不到记录"
],
"ไม่พบในช่อง": [
"Not found in bin",
"库位中未找到"
],
"ไม่มีข้อมูล": [
"No data",
"无数据"
],
"ไม่มีบนป้าย": [
"Not on label",
"标签上没有"
],
"ไม่มีผลต่าง": [
"No differences",
"没有差异"
],
"ไม่มีรายการ": [
"No items",
"没有项目"
],
"ไม่มีรูปแนบ": [
"No attached photo",
"无照片附件"
],
"ไม่มีในระบบ": [
"Not in the system",
"系统中没有"
],
"ไม่ระบุชื่อ": [
"No name given",
"未注明姓名"
],
"ไม่รู้จำนวน": [
"Quantity unknown",
"数量未知"
],
"← กลับไปแก้": [
"← Go back and edit",
"← 返回修改"
],
"⏳ กำลังนับ…": [
"⏳ Counting…",
"⏳ 正在计数…"
],
"⏳ ยังไม่ครบ": [
"⏳ Incomplete",
"⏳ 未完成"
],
"⚠ ยืนยันยอด": [
"⚠ Confirm quantity",
"⚠ 确认数量"
],
"⚠️ รอบที่ 1": [
"⚠️ Round 1",
"⚠️ 第 1 轮"
],
"⚪ ยังไม่นับ": [
"⚪ Not counted",
"⚪ 未盘点"
],
"➕ สร้าง Job": [
"➕ Create Job",
"➕ 新建 Job"
],
"⬜ ยังไม่นับ": [
"⬜ Not counted",
"⬜ 未盘点"
],
"🆕 Part ใหม่": [
"🆕 New Part",
"🆕 新 Part"
],
"👤 ผู้ใช้งาน": [
"👤 User",
"👤 使用者"
],
"💾 บันทึกรูป": [
"💾 Save image",
"💾 保存图片"
],
"📍 ย้ายมาที่": [
"📍 Moved to",
"📍 移至"
],
"📍 เลือกช่อง": [
"📍 Choose bin",
"📍 选择库位"
],
"📤 เอาออกจาก": [
"📤 Removed from",
"📤 移出自"
],
"📤 เอาออกโดย": [
"📤 Removed by",
"📤 移出人"
],
"📷 นับจากรูป": [
"📷 Count from photo",
"📷 照片计数"
],
"🛠 ลบหลังปิด": [
"🛠 Delete after close",
"🛠 结束后删除"
],
"Export โดย": [
"Exported by",
"导出人"
],
"Lot ไม่ตรง": [
"Lot mismatch",
"Lot 不一致"
],
"Stock (ปิด": [
"Stock (closed",
"Stock（关闭"
],
"kg ขายแล้ว": [
"kg sold",
"kg 已售"
],
"กระดาษ/ลัง": [
"Paper/carton",
"纸/纸箱"
],
"กลับไปสแกน": [
"Back to scanning",
"返回扫描"
],
"กลุ่ม Part": [
"Part group",
"Part 分组"
],
"กำลังเช็ค…": [
"Checking…",
"正在检查…"
],
"กำลังเปิด…": [
"Opening…",
"正在打开…"
],
"กำลังโหลด…": [
"Loading…",
"正在加载…"
],
"ครบ 2 ด้าน": [
"Both sides done",
"两面完成"
],
"ครั้งที่ 1": [
"Count #1",
"第 1 次"
],
"ครั้งที่ 2": [
"Count #2",
"第 2 次"
],
"ครั้งที่ 3": [
"Count #3",
"第 3 次"
],
"ครั้งที่ 4": [
"Count #4",
"第 4 次"
],
"ควรอยู่ที่": [
"Should be at",
"应在"
],
"คืนค่าช่อง": [
"Restore bin",
"恢复库位"
],
"จากชั้นวาง": [
"from shelf",
"来自货架"
],
"จำนวนกล่อง": [
"Number of boxes",
"箱数"
],
"จำนวนพาเลท": [
"Number of pallets",
"托盘数"
],
"ชม.ยุ่งสุด": [
"Busiest hr",
"最忙时段"
],
"ช่องนี้นับ": [
"This bin counted",
"此库位已盘"
],
"ตรง 2 ด้าน": [
"Both sides match",
"两面一致"
],
"ตรงกัน (จบ": [
"Matched (done",
"一致（完成"
],
"ตรวจไม่ได้": [
"Can't check",
"无法检查"
],
"ตอนนี้อยู่": [
"Currently at",
"当前位于"
],
"ตามชั่วโมง": [
"By hour",
"按小时"
],
"ต้องนับซ้ำ": [
"Needs recount",
"需重盘"
],
"ถือให้นิ่ง": [
"Hold steady",
"保持稳定"
],
"ที่มืดเปิด": [
"In the dark, turn on",
"光线暗时打开"
],
"ทุกเครื่อง": [
"All devices",
"所有设备"
],
"นาที/กล่อง": [
"min/box",
"分钟/箱"
],
"น้ำหนักรวม": [
"Total weight",
"总重量"
],
"บันทึก URL": [
"Save URL",
"保存 URL"
],
"บันทึกแล้ว": [
"Saved",
"已保存"
],
"ผลนับสต๊อก": [
"Stock count results",
"盘点结果"
],
"ผู้ตรวจสอบ": [
"Inspector",
"检查人"
],
"ผู้อนุมัติ": [
"Approver",
"审批人"
],
"ยกเลิกแล้ว": [
"Cancelled",
"已取消"
],
"ยังไม่ชั่ง": [
"Not weighed",
"未称重"
],
"ยังไม่เช็ค": [
"Not checked",
"未检查"
],
"ยืนยันย้าย": [
"Confirm move",
"确认移动"
],
"รหัส + Lot": [
"Code + Lot",
"编码 + Lot"
],
"รหัส · Lot": [
"Code · Lot",
"编码 · Lot"
],
"รหัสสินค้า": [
"Product code",
"产品编码"
],
"รหัสแอดมิน": [
"Admin code",
"管理员密码"
],
"ระบุเหตุผล": [
"Give a reason",
"说明原因"
],
"รายการ · ✅": [
"items · ✅",
"项 · ✅"
],
"รายละเอียด": [
"Details",
"详情"
],
"รุ่นใน Job": [
"Models in Job",
"Job 中的型号"
],
"ลิงก์รูป 1": [
"Photo link 1",
"照片链接 1"
],
"ลิงก์รูป 2": [
"Photo link 2",
"照片链接 2"
],
"ลิงก์รูป 3": [
"Photo link 3",
"照片链接 3"
],
"วิ.ที่แล้ว": [
"sec ago",
"秒前"
],
"สรุปรายวัน": [
"Daily summary",
"每日汇总"
],
"สร้างพาเลท": [
"Create pallet",
"新建托盘"
],
"สร้างเมื่อ": [
"Created at",
"创建于"
],
"สแกนวันนี้": [
"Scanned today",
"今天扫描"
],
"อยู่นานสุด": [
"Oldest",
"最久"
],
"อลูมิเนียม": [
"Aluminium",
"铝"
],
"ออกจากชื่อ": [
"from the name",
"从姓名"
],
"ออกจากช่อง": [
"Out of bin",
"移出库位"
],
"ออกเลขป้าย": [
"Issue label numbers",
"发放标签编号"
],
"อายุในช่อง": [
"Age in bin",
"库位天数"
],
"เช็คล่าสุด": [
"Latest check",
"最近检查"
],
"เช่น L3-05": [
"e.g. L3-05",
"如 L3-05"
],
"เช่น L3-07": [
"e.g. L3-07",
"如 L3-07"
],
"เทียบระดับ": [
"Compare level",
"比较层级"
],
"เบิกไปผลิต": [
"Issued to production",
"领用到生产"
],
"เบิกไปแล้ว": [
"Already issued",
"已领取"
],
"เลื่อนขึ้น": [
"Scroll up",
"向上滚动"
],
"เวลาจัดรวม": [
"Total picking time",
"备料总时间"
],
"เวลาล่าสุด": [
"Latest time",
"最近时间"
],
"เวอร์ชัน v": [
"Version v",
"版本 v"
],
"เอาออกแล้ว": [
"Removed",
"已移出"
],
"แก้น้ำหนัก": [
"Edit weight",
"修改重量"
],
"แก้ยอดเป็น": [
"Change quantity to",
"数量改为"
],
"แก้ยอดแล้ว": [
"Quantity edited",
"数量已修改"
],
"แตะเพื่อดู": [
"Tap to view",
"点击查看"
],
"แยกตามชั้น": [
"By shelf",
"按货架"
],
"โหลดไม่ได้": [
"Couldn't load",
"无法加载"
],
"ใส่น้ำหนัก": [
"Enter weight",
"输入重量"
],
"ไม่พบ Part": [
"Part not found",
"找不到 Part"
],
"ไม่มี Part": [
"No Part",
"无 Part"
],
"ไม่มีใน H9": [
"Not in H9",
"H9 中没有"
],
"ไม่ได้ตั้ง": [
"Not set",
"未设置"
],
"ไม่ได้สแกน": [
"Not scanned",
"未扫描"
],
"ไม่ได้โหลด": [
"Not loaded",
"未加载"
],
"⏳ กำลังส่ง": [
"⏳ Sending",
"⏳ 正在发送"
],
"◀ ก่อนหน้า": [
"◀ Previous",
"◀ 上一个"
],
"⚖ เทียบกับ": [
"⚖ Compare with",
"⚖ 比较基准"
],
"⚠ ต้องตรวจ": [
"⚠ Needs checking",
"⚠ 需检查"
],
"✅ สร้างรอบ": [
"✅ Create round",
"✅ 创建轮次"
],
"✅ เบิกแล้ว": [
"✅ Issued",
"✅ 已领"
],
"✓ สแกนแล้ว": [
"✓ Scanned",
"✓ 已扫描"
],
"✔ นับเสร็จ": [
"✔ Count done",
"✔ 盘点完成"
],
"⬜ ช่องว่าง": [
"⬜ Empty bin",
"⬜ 空库位"
],
"💾 บันทึก →": [
"💾 Save →",
"💾 保存 →"
],
"📅 เลือกวัน": [
"📅 Choose date",
"📅 选择日期"
],
"📦 นับสต๊อก": [
"📦 Stock count",
"📦 盘点"
],
"📸 สแกนเช็ค": [
"📸 Scan check",
"📸 扫描巡检"
],
"📺 โหมดทีวี": [
"📺 TV mode",
"📺 电视模式"
],
"🔁 ไปนับซ้ำ": [
"🔁 Go recount",
"🔁 去重盘"
],
"🔄 โหลดใหม่": [
"🔄 Reload",
"🔄 重新加载"
],
"🔓 เปิดกลับ": [
"🔓 Reopen",
"🔓 重新打开"
],
"🔗 QR ลิงก์": [
"🔗 QR link",
"🔗 QR 链接"
],
"🗑 ลบรอบนับ": [
"🗑 Delete count round",
"🗑 删除盘点轮次"
],
"1–3 เดือน": [
"1–3 months",
"1–3 个月"
],
"Line ผลิต": [
"Production Line",
"生产 Line"
],
"Part เดิม": [
"Old Part",
"原 Part"
],
"Part ใหม่": [
"New Part",
"新 Part"
],
"กอง-พาเลท": [
"Stack-pallet",
"堆-托盘"
],
"กำลังสแกน": [
"Scanning",
"正在扫描"
],
"กำลังเปิด": [
"Opening",
"正在打开"
],
"กำลังแก้…": [
"Editing…",
"正在修改…"
],
"จบงานแล้ว": [
"Work finished",
"工作已完成"
],
"จากวันที่": [
"From date",
"起始日期"
],
"จำนวนผลิต": [
"Production qty",
"生产数量"
],
"จำนวนหลัก": [
"Main qty",
"主要数量"
],
"ชำรุด/เศษ": [
"Damaged/scrap",
"损坏/碎料"
],
"ชื่อ Part": [
"Part name",
"Part 名称"
],
"ซิงค์แล้ว": [
"Synced",
"已同步"
],
"ดาวน์โหลด": [
"Download",
"下载"
],
"ดูทั้งหมด": [
"View all",
"查看全部"
],
"ตาม Excel": [
"Per Excel",
"按 Excel"
],
"ต่อ 1 ตัว": [
"per unit",
"每台"
],
"ถึงตอนนี้": [
"until now",
"到现在"
],
"ถึงวันที่": [
"To date",
"截止日期"
],
"ถ่ายเพิ่ม": [
"Take more",
"再拍"
],
"ทำให้ช่อง": [
"Make bin",
"将库位设为"
],
"ทำให้ว่าง": [
"Make empty",
"设为空"
],
"ทุกประเภท": [
"All types",
"全部类型"
],
"ทุกวันที่": [
"All dates",
"全部日期"
],
"นับกองนี้": [
"Count this stack",
"盘点此堆"
],
"นับงานนี้": [
"Count this job",
"盘点此工单"
],
"นับซ้ำรอบ": [
"Recount round",
"重盘轮次"
],
"นับวันนี้": [
"Counted today",
"今天盘点"
],
"นับสต๊อก_": [
"StockCount_",
"盘点_"
],
"บันทึกยอด": [
"Save quantity",
"保存数量"
],
"ปิดทับอีก": [
"Overwrite",
"再次覆盖"
],
"ผลทั้งหมด": [
"All results",
"全部结果"
],
"ผู้บันทึก": [
"Recorder",
"记录人"
],
"ผู้ส่งของ": [
"Shipper",
"发货人"
],
"ผู้ใช้งาน": [
"User",
"使用者"
],
"พบอยู่ที่": [
"Found at",
"发现于"
],
"พิมพ์ช่อง": [
"Type bin",
"输入库位"
],
"ยังไม่ครบ": [
"Incomplete",
"未完成"
],
"ยังไม่นับ": [
"Not counted",
"未盘点"
],
"ยังไม่ปิด": [
"Not closed",
"未结束"
],
"ยืนยันขาย": [
"Confirm sale",
"确认销售"
],
"ย้ายมาที่": [
"Moved to",
"移至"
],
"รวมรายการ": [
"Total items",
"合计项目"
],
"รหัส Part": [
"Part code",
"Part 编码"
],
"รหัสพาร์ท": [
"Part code",
"零件编码"
],
"รหัสวัสดุ": [
"Material code",
"物料编码"
],
"รายการนับ": [
"Count records",
"盘点记录"
],
"รายการแรก": [
"First record",
"第一条记录"
],
"ลบทั้งรอบ": [
"Delete whole round",
"删除整个轮次"
],
"ลบรอบแล้ว": [
"Round deleted",
"轮次已删除"
],
"ลบรูปนี้?": [
"Delete this photo?",
"删除此照片？"
],
"ลบรูปแล้ว": [
"Photo deleted",
"照片已删除"
],
"ลบออกแล้ว": [
"Deleted",
"已删除"
],
"วันที่ขาย": [
"Sale date",
"销售日期"
],
"วิธีคำนวณ": [
"Calculation",
"计算方式"
],
"สต็อก (kg": [
"Stock (kg",
"库存（kg"
],
"สถานะช่อง": [
"Bin status",
"库位状态"
],
"สร้าง Job": [
"Create Job",
"新建 Job"
],
"สร้าง PDF": [
"Create PDF",
"生成 PDF"
],
"ส่งตอนนี้": [
"Send now",
"立即发送"
],
"ส่งออกโดย": [
"Exported by",
"导出人"
],
"อย่างน้อย": [
"At least",
"至少"
],
"ออร์เดอร์": [
"Orders",
"订单"
],
"อัตโนมัติ": [
"Automatic",
"自动"
],
"เบิกพาร์ท": [
"Issue parts",
"领取零件"
],
"เพิ่มช่วง": [
"Add period",
"添加时间段"
],
"เพิ่มแผนก": [
"Add department",
"添加部门"
],
"เริ่มใหม่": [
"Start over",
"重新开始"
],
"เลือกแผนก": [
"Choose department",
"选择部门"
],
"เสร็จแล้ว": [
"Done",
"已完成"
],
"เอาออกโดย": [
"Removed by",
"移出人"
],
"แยกตามโซน": [
"By zone",
"按区域"
],
"แล้ว — กด": [
"— press",
"— 按"
],
"แอปนับได้": [
"App counted",
"应用计数"
],
"ใช้ล่าสุด": [
"Latest used",
"最近使用"
],
"ในกล่องมี": [
"Box contains",
"箱内有"
],
"ใส่ลงช่อง": [
"Put into bin",
"放入库位"
],
"ไปท้ายสุด": [
"Go to end",
"到最后"
],
"ไม่พบรุ่น": [
"Model not found",
"找不到型号"
],
"ไม่มี Lot": [
"No Lot",
"无 Lot"
],
"ไม่มีเน็ต": [
"No internet",
"无网络"
],
"ไม่เจอของ": [
"Item not found",
"未找到物品"
],
"ไม้/พาเลท": [
"Wood/pallet",
"木材/托盘"
],
"← กลับผัง": [
"← Back to map",
"← 返回布局图"
],
"☀️ กะเช้า": [
"☀️ Day shift",
"☀️ 白班"
],
"⚖ น้ำหนัก": [
"⚖ Weight",
"⚖ 重量"
],
"⚙ ตั้งค่า": [
"⚙ Settings",
"⚙ 设置"
],
"⚠️ ไม่ตรง": [
"⚠️ Mismatch",
"⚠️ 不一致"
],
"✅ แนบแล้ว": [
"✅ Attached",
"✅ 已附加"
],
"✏ ลากกรอบ": [
"✏ Drag box",
"✏ 拖框"
],
"✔ ปิด Job": [
"✔ Close Job",
"✔ 关闭 Job"
],
"✔ สแกนครบ": [
"✔ All scanned",
"✔ 已扫完"
],
"➕ รอบใหม่": [
"➕ New round",
"➕ 新轮次"
],
"🎉 ครบแล้ว": [
"🎉 Complete",
"🎉 已完成"
],
"👤 ใส่ชื่อ": [
"👤 Enter name",
"👤 输入姓名"
],
"📴 ออฟไลน์": [
"📴 Offline",
"📴 离线"
],
"📷 ถ่ายรูป": [
"📷 Take photo",
"📷 拍照"
],
"📷 สแกนต่อ": [
"📷 Keep scanning",
"📷 继续扫描"
],
"📸 ถ่ายรูป": [
"📸 Take photo",
"📸 拍照"
],
"🔄 ลองใหม่": [
"🔄 Try again",
"🔄 重试"
],
"🔎 กำลังหา": [
"🔎 Searching",
"🔎 正在查找"
],
"🔓 เปิดรอบ": [
"🔓 Reopen round",
"🔓 重新打开轮次"
],
"🕘 ประวัติ": [
"🕘 History",
"🕘 历史"
],
"🕘 เวลางาน": [
"🕘 Working hours",
"🕘 工作时间"
],
"🗂 ดูในผัง": [
"🗂 View on map",
"🗂 在布局图中查看"
],
"🚚 ขายแล้ว": [
"🚚 Sold",
"🚚 已售"
],
"🟠 ย้ายออก": [
"🟠 Moved out",
"🟠 已移出"
],
"8–30 วัน": [
"8–30 days",
"8–30 天"
],
"กลับเข้า": [
"Returned to",
"回到"
],
"กล่อง ใน": [
"boxes in",
"箱，在"
],
"กำลังนับ": [
"Counting",
"正在盘点"
],
"กำลังลบ…": [
"Deleting…",
"正在删除…"
],
"ขนาดป้าย": [
"Label size",
"标签尺寸"
],
"ขายเมื่อ": [
"Sold at",
"售出于"
],
"ครั้งที่": [
"Count #",
"第几次"
],
"คลังอื่น": [
"Other warehouse",
"其他仓库"
],
"ความเร็ว": [
"Speed",
"速度"
],
"คาดว่าจบ": [
"Estimated finish",
"预计完成"
],
"คำอธิบาย": [
"Help",
"说明"
],
"จะบันทึก": [
"Will save",
"将保存"
],
"จำนวนรูป": [
"Number of photos",
"照片数"
],
"จำนวนโอน": [
"Transfer qty",
"调拨数量"
],
"ชั่งใหม่": [
"Reweigh",
"重新称重"
],
"ชื่อเดิม": [
"Old name",
"原名称"
],
"ช่องว่าง": [
"Empty bin",
"空库位"
],
"ด้านหน้า": [
"Front",
"正面"
],
"ด้านหลัง": [
"Back",
"背面"
],
"ตัวอย่าง": [
"Example",
"示例"
],
"ต้องตรวจ": [
"Needs checking",
"需检查"
],
"ต้องหยิบ": [
"Must pick",
"需取"
],
"ต้องเป็น": [
"Must be",
"必须是"
],
"ถัดไปคือ": [
"Next is",
"下一个是"
],
"ทุก Line": [
"All Lines",
"全部 Line"
],
"ทุกสถานะ": [
"All statuses",
"全部状态"
],
"นับสต๊อก": [
"Stock count",
"盘点"
],
"นับเสร็จ": [
"Count done",
"盘点完成"
],
"ปัจจุบัน": [
"Current",
"当前"
],
"ปิดเมื่อ": [
"Closed at",
"结束于"
],
"ป้ายเก่า": [
"Old label",
"旧标签"
],
"ผลิตแล้ว": [
"Produced",
"已生产"
],
"ผู้จัดทำ": [
"Prepared by",
"制表人"
],
"ผู้สร้าง": [
"Creator",
"创建人"
],
"ผู้แก้ไข": [
"Editor",
"修改人"
],
"ยังไม่มี": [
"None yet",
"暂无"
],
"ยืนยันลบ": [
"Confirm delete",
"确认删除"
],
"รายการ ›": [
"items ›",
"项 ›"
],
"ลบรายการ": [
"Delete record",
"删除记录"
],
"ล้างกรอบ": [
"Clear boxes",
"清除框"
],
"วันทำงาน": [
"Work day",
"工作日"
],
"สถานะรอบ": [
"Round status",
"轮次状态"
],
"สถานะส่ง": [
"Send status",
"发送状态"
],
"สร้างซ้ำ": [
"Duplicate created",
"重复创建"
],
"สร้างผิด": [
"Created by mistake",
"误建"
],
"สแกน/แก้": [
"Scan/edit",
"扫描/修改"
],
"สแกนป้าย": [
"Scan label",
"扫描标签"
],
"สแกนแล้ว": [
"Scanned",
"已扫描"
],
"หมายเหตุ": [
"Note",
"备注"
],
"หยิบแล้ว": [
"Picked",
"已取"
],
"หาไม่เจอ": [
"Not found",
"找不到"
],
"เจอ Part": [
"Part found",
"发现 Part"
],
"เช็คแล้ว": [
"Checked",
"已检查"
],
"เช่น 100": [
"e.g. 100",
"如 100"
],
"เดือนนี้": [
"This month",
"本月"
],
"เทียบยอด": [
"Compare quantities",
"对比数量"
],
"เบิกแล้ว": [
"Issued",
"已领"
],
"เปิดอยู่": [
"Open",
"打开中"
],
"เพิ่มเอง": [
"Add manually",
"手动添加"
],
"เมื่อวาน": [
"Yesterday",
"昨天"
],
"เริ่มรอบ": [
"Start round",
"开始轮次"
],
"เลขพาเลท": [
"Pallet number",
"托盘编号"
],
"เวลาสแกน": [
"Scan time",
"扫描时间"
],
"เวลาแจ้ง": [
"Reported at",
"报告时间"
],
"เหตุผลลบ": [
"Delete reason",
"删除原因"
],
"แจ้งใหม่": [
"Report new",
"报告新的"
],
"ใบส่งของ": [
"Delivery note",
"送货单"
],
"ใส่จำนวน": [
"Enter quantity",
"输入数量"
],
"ให้ไปที่": [
"Go to",
"前往"
],
"ไม่พบรูป": [
"Photo not found",
"找不到照片"
],
"ไม่มีของ": [
"No items",
"没有物品"
],
"ไม่มียอด": [
"No quantity",
"无数量"
],
"ไม่เลือก": [
"Not selected",
"不选择"
],
"→ ไปช่อง": [
"→ Go to bin",
"→ 前往库位"
],
"↩ คืนค่า": [
"↩ Restore",
"↩ 恢复"
],
"✅ ยืนยัน": [
"✅ Confirm",
"✅ 确认"
],
"✔ บันทึก": [
"✔ Save",
"✔ 保存"
],
"✔ ยืนยัน": [
"✔ Confirm",
"✔ 确认"
],
"❌ ไม่ตรง": [
"❌ Mismatch",
"❌ 不一致"
],
"👁 ดูช่อง": [
"👁 View bin",
"👁 查看库位"
],
"👆 แก้จุด": [
"👆 Edit dots",
"👆 修改点"
],
"💾 บันทึก": [
"💾 Save",
"💾 保存"
],
"📋 รอบนับ": [
"📋 Count round",
"📋 盘点轮次"
],
"📤 เอาออก": [
"📤 Remove",
"📤 移出"
],
"🔁 สลับไป": [
"🔁 Swap to",
"🔁 换到"
],
"🔒 ปิดรอบ": [
"🔒 Close round",
"🔒 关闭轮次"
],
"🔵 แก้ยอด": [
"🔵 Edit quantity",
"🔵 修改数量"
],
"🖨️ พิมพ์": [
"🖨️ Print",
"🖨️ 打印"
],
"🖼 แนบรูป": [
"🖼 Attach photo",
"🖼 附加照片"
],
"🟡 ไม่ตรง": [
"🟡 Mismatch",
"🟡 不一致"
],
"🟢 บันทึก": [
"🟢 Save",
"🟢 保存"
],
"3 เดือน": [
"3 months",
"3 个月"
],
"Lot นี้": [
"This Lot",
"此 Lot"
],
"กดเสร็จ": [
"Press done",
"按完成"
],
"กรอกผิด": [
"Entered wrongly",
"输入错误"
],
"กรอกเอง": [
"Manual entry",
"手动输入"
],
"ของช่อง": [
"of bin",
"的库位"
],
"ขั้นตอน": [
"Steps",
"步骤"
],
"ขั้นสูง": [
"Advanced",
"高级"
],
"ขายแล้ว": [
"Sold",
"已售"
],
"ครบแล้ว": [
"Complete",
"已完成"
],
"ควรอยู่": [
"Should be",
"应在"
],
"จากช่อง": [
"from bin",
"来自库位"
],
"ชั่วโมง": [
"Hour",
"小时"
],
"ช่องที่": [
"Bin",
"库位"
],
"ซูมเข้า": [
"Zoom in",
"放大"
],
"ดูเพิ่ม": [
"Show more",
"显示更多"
],
"ตรง (จบ": [
"Matched (done",
"一致（完成"
],
"ตั้งค่า": [
"Settings",
"设置"
],
"ตั้งแต่": [
"Since",
"自"
],
"ตั้งโดย": [
"Set by",
"设置人"
],
"ถัดไป ▶": [
"Next ▶",
"下一个 ▶"
],
"ถ่ายรูป": [
"Take photo",
"拍照"
],
"ทะเบียน": [
"Registry",
"登记"
],
"ทั้งหมด": [
"All",
"全部"
],
"ทางเดิน": [
"Aisle",
"通道"
],
"ที่ช่อง": [
"at bin",
"在库位"
],
"ที่เก็บ": [
"Storage",
"存放处"
],
"ทุกแผนก": [
"All departments",
"全部部门"
],
"นับช่อง": [
"Count bin",
"盘点库位"
],
"นับแล้ว": [
"Counted",
"已盘"
],
"น้ำหนัก": [
"Weight",
"重量"
],
"ปิด Job": [
"Close Job",
"关闭 Job"
],
"ปิดแล้ว": [
"Closed",
"已关闭"
],
"ป้ายนี้": [
"This label",
"此标签"
],
"ผลเทียบ": [
"Comparison",
"对比结果"
],
"ผิดพลาด": [
"Error",
"错误"
],
"ผู้สแกน": [
"Scanner",
"扫描人"
],
"ผู้เช็ค": [
"Checker",
"巡检人"
],
"ผู้แจ้ง": [
"Reporter",
"报告人"
],
"พลาสติก": [
"Plastic",
"塑料"
],
"พื้นที่": [
"Area",
"区域"
],
"มี Part": [
"Has Part",
"有 Part"
],
"มีผลกับ": [
"Affects",
"影响"
],
"ยอดเดิม": [
"Old qty",
"原数量"
],
"ยอดแสกน": [
"Scanned qty",
"扫描数量"
],
"ยอดใหม่": [
"New qty",
"新数量"
],
"รอนับ 2": [
"Awaiting count 2",
"等待第 2 次"
],
"รอบป้าย": [
"Label round",
"标签轮次"
],
"รายช่อง": [
"By bin",
"按库位"
],
"รูปถ่าย": [
"Photos",
"照片"
],
"ลบพาเลท": [
"Delete pallet",
"删除托盘"
],
"ลบเมื่อ": [
"Deleted at",
"删除于"
],
"วันผลิต": [
"Production date",
"生产日期"
],
"วิธีใช้": [
"How to use",
"使用方法"
],
"สอนแล้ว": [
"Trained",
"已训练"
],
"สัดส่วน": [
"Ratio",
"比例"
],
"สแกนซ้ำ": [
"Duplicate scan",
"重复扫描"
],
"สแกนโดย": [
"Scanned by",
"扫描人"
],
"สแกนได้": [
"Scannable",
"可扫描"
],
"สแตนเลส": [
"Stainless steel",
"不锈钢"
],
"หน้า $1": [
"Page $1",
"第 $1 页"
],
"อยู่ที่": [
"at",
"位于"
],
"ออฟไลน์": [
"Offline",
"离线"
],
"เครื่อง": [
"Device",
"设备"
],
"เจอจริง": [
"Actually found",
"实际发现"
],
"เปลี่ยน": [
"Change",
"更改"
],
"เปิดรอบ": [
"Open round",
"打开轮次"
],
"เวลางาน": [
"Working hours",
"工作时间"
],
"เวลาจัด": [
"Picking time",
"备料时间"
],
"เวลานับ": [
"Count time",
"盘点时间"
],
"เวลารวม": [
"Total time",
"总时间"
],
"เวลาแก้": [
"Edit time",
"修改时间"
],
"แก้แล้ว": [
"Edited",
"已修改"
],
"แจ้งโดย": [
"Reported by",
"报告人"
],
"แสงน้อย": [
"Low light",
"光线不足"
],
"โหลดรูป": [
"Load photos",
"加载照片"
],
"ใช้แล้ว": [
"Used",
"已使用"
],
"ใส่ช่อง": [
"Put in bin",
"放入库位"
],
"ไม่ระบุ": [
"Not specified",
"不指定"
],
"ไล่เช็ค": [
"Check run",
"巡检"
],
"≤ 7 วัน": [
"≤ 7 days",
"≤ 7 天"
],
"⏳ รอส่ง": [
"⏳ Pending",
"⏳ 待发送"
],
"⏸ รอส่ง": [
"⏸ Pending",
"⏸ 待发送"
],
"☀️ เช้า": [
"☀️ Day",
"☀️ 白班"
],
"❌ ไม่พบ": [
"❌ Not found",
"❌ 找不到"
],
"🌙 กะดึก": [
"🌙 Night shift",
"🌙 夜班"
],
"👤 ทุกคน": [
"👤 Everyone",
"👤 所有人"
],
"📍 กำหนด": [
"📍 Assign",
"📍 指定"
],
"🔄 ซิงค์": [
"🔄 Sync",
"🔄 同步"
],
"🔦 ไฟฉาย": [
"🔦 Flashlight",
"🔦 手电筒"
],
"🔵 สถานะ": [
"🔵 Status",
"🔵 状态"
],
"🖨 พิมพ์": [
"🖨 Print",
"🖨 打印"
],
"🗑 ลบรูป": [
"🗑 Delete photo",
"🗑 删除照片"
],
"0 (หมด": [
"0 (none left",
"0（已无"
],
"30 วัน": [
"30 days",
"30 天"
],
"kg รวม": [
"kg total",
"kg 合计"
],
"กะเช้า": [
"Day shift",
"白班"
],
"กู้ QR": [
"Recover QR",
"恢复 QR"
],
"ขายโดย": [
"Sold by",
"销售人"
],
"คนละคน": [
"Different person",
"不同的人"
],
"คัดลอก": [
"Copy",
"复制"
],
"คืนค่า": [
"Restore",
"恢复"
],
"จากเลข": [
"From no.",
"起始编号"
],
"ชั้น L": [
"Shelf L",
"货架 L"
],
"ซูมออก": [
"Zoom out",
"缩小"
],
"ซ้ำกับ": [
"Duplicate of",
"重复于"
],
"ตอนนี้": [
"Now",
"现在"
],
"ถึงเลข": [
"To no.",
"截止编号"
],
"ทองแดง": [
"Copper",
"铜"
],
"ทำแล้ว": [
"Done",
"已完成"
],
"ทุกวัน": [
"Every day",
"每天"
],
"ทุกโซน": [
"All zones",
"全部区域"
],
"นับรูป": [
"Photo count",
"照片计数"
],
"นับได้": [
"Counted",
"盘点到"
],
"นี่คือ": [
"This is",
"这是"
],
"บันทึก": [
"Save",
"保存"
],
"ประเภท": [
"Type",
"类型"
],
"ปิดรอบ": [
"Close round",
"关闭轮次"
],
"ปิดโดย": [
"Closed by",
"结束人"
],
"ผลต่าง": [
"Difference",
"差异"
],
"ผลสรุป": [
"Summary",
"汇总"
],
"พอดีจอ": [
"Fit screen",
"适合屏幕"
],
"ยกเลิก": [
"Cancel",
"取消"
],
"ยอดนับ": [
"Counted qty",
"盘点数量"
],
"ยอดรวม": [
"Total qty",
"合计数量"
],
"รอบที่": [
"Round",
"第几轮"
],
"รอบนับ": [
"Count round",
"盘点轮次"
],
"รอบแรก": [
"First round",
"第一轮"
],
"รายการ": [
"items",
"项"
],
"ลงช่อง": [
"into bin",
"放入库位"
],
"ลบแล้ว": [
"Deleted",
"已删除"
],
"ล่าสุด": [
"Latest",
"最新"
],
"วันที่": [
"Date",
"日期"
],
"วันนี้": [
"Today",
"今天"
],
"สีช่อง": [
"Bin colour",
"库位颜色"
],
"หัวข้อ": [
"Topic",
"标题"
],
"ออกจาก": [
"out of",
"移出自"
],
"อัปเดต": [
"Update",
"更新"
],
"เจอที่": [
"found at",
"发现于"
],
"เฉลี่ย": [
"Average",
"平均"
],
"เที่ยว": [
"Trips",
"趟次"
],
"เลขกอง": [
"Stack no.",
"堆编号"
],
"เลขงาน": [
"Job no.",
"工单号"
],
"เหตุผล": [
"Reason",
"原因"
],
"เอาออก": [
"Remove",
"移出"
],
"แก้ยอด": [
"Edit qty",
"修改数量"
],
"แก้โดย": [
"Edited by",
"修改人"
],
"แทนที่": [
"Replace",
"替换"
],
"แนบรูป": [
"Attach photo",
"附加照片"
],
"แอดมิน": [
"Admin",
"管理员"
],
"ใช้งาน": [
"Use",
"使用"
],
"ในคลัง": [
"in warehouse",
"在仓库"
],
"ในช่อง": [
"in bin",
"在库位"
],
"ใส่ยอด": [
"Enter qty",
"输入数量"
],
"ไปช่อง": [
"Go to bin",
"前往库位"
],
"ไปแล้ว": [
"already",
"已经"
],
"ไม่ตรง": [
"Mismatch",
"不一致"
],
"ไม่เจอ": [
"Not found",
"未找到"
],
"ไม่ใช่": [
"No",
"不是"
],
"← กลับ": [
"← Back",
"← 返回"
],
"↶ ย้อน": [
"↶ Undo",
"↶ 撤销"
],
"☰ เมนู": [
"☰ Menu",
"☰ 菜单"
],
"✅ สแกน": [
"✅ Scan",
"✅ 扫描"
],
"✔ ย้าย": [
"✔ Move",
"✔ 移动"
],
"✕ ล้าง": [
"✕ Clear",
"✕ 清除"
],
"⬜ ช่อง": [
"⬜ Bin",
"⬜ 库位"
],
"⬜ ว่าง": [
"⬜ Empty",
"⬜ 空"
],
"🆕 รหัส": [
"🆕 Code",
"🆕 编码"
],
"📤 แชร์": [
"📤 Share",
"📤 分享"
],
"📦 ล็อก": [
"📦 Lock",
"📦 锁位"
],
"📷 สแกน": [
"📷 Scan",
"📷 扫描"
],
"📸 ถ่าย": [
"📸 Shoot",
"📸 拍摄"
],
"📸 สแกน": [
"📸 Scan",
"📸 扫描"
],
"🔓 เปิด": [
"🔓 Open",
"🔓 打开"
],
"🟠 ย้าย": [
"🟠 Move",
"🟠 移动"
],
"🟢 เข้า": [
"🟢 In",
"🟢 入"
],
"🟣 เกิน": [
"🟣 Extra",
"🟣 多出"
],
"1 ชม.": [
"1 hr",
"1 小时"
],
"7 วัน": [
"7 days",
"7 天"
],
"กติกา": [
"Rules",
"规则"
],
"กลับ?": [
"Back?",
"返回？"
],
"กลุ่ม": [
"Group",
"分组"
],
"กล่อง": [
"Box",
"箱"
],
"กะดึก": [
"Night shift",
"夜班"
],
"คนจัด": [
"Picker",
"备料人"
],
"คนนับ": [
"Counter",
"盘点人"
],
"ครั้ง": [
"times",
"次"
],
"ควรมี": [
"Should have",
"应有"
],
"คำนวณ": [
"Calculate",
"计算"
],
"ค้นหา": [
"Search",
"搜索"
],
"จำนวน": [
"Quantity",
"数量"
],
"ซิงค์": [
"Sync",
"同步"
],
"ดูรูป": [
"View photo",
"查看照片"
],
"ถัดไป": [
"Next",
"下一个"
],
"ถ้ามี": [
"If any",
"如有"
],
"ที่มา": [
"Source",
"来源"
],
"ทุกกะ": [
"All shifts",
"全部班次"
],
"นับ 1": [
"Count 1",
"第 1 次"
],
"นับ 2": [
"Count 2",
"第 2 次"
],
"นับ 3": [
"Count 3",
"第 3 次"
],
"ผลรวม": [
"Sum",
"合计"
],
"พบที่": [
"Found at",
"发现于"
],
"พาเลท": [
"Pallet",
"托盘"
],
"พิมพ์": [
"Print",
"打印"
],
"มิ.ย.": [
"Jun",
"6月"
],
"มี.ค.": [
"Mar",
"3月"
],
"มีของ": [
"Has stock",
"有库存"
],
"มีรูป": [
"Has photo",
"有照片"
],
"ยอด ณ": [
"Qty as of",
"数量截至"
],
"รอจัด": [
"Awaiting",
"等待安排"
],
"รอนับ": [
"Awaiting count",
"等待盘点"
],
"รอส่ง": [
"Pending",
"待发送"
],
"ระดับ": [
"Level",
"层级"
],
"รายกะ": [
"By shift",
"按班次"
],
"รายคน": [
"By person",
"按人员"
],
"ลบรอบ": [
"Delete round",
"删除轮次"
],
"ลบรูป": [
"Delete photo",
"删除照片"
],
"ลบออก": [
"Remove",
"删除"
],
"ลบโดย": [
"Deleted by",
"删除人"
],
"ลำดับ": [
"Order",
"顺序"
],
"ลูกศร": [
"Arrows",
"箭头"
],
"สถานะ": [
"Status",
"状态"
],
"สร้าง": [
"Create",
"创建"
],
"หน่วย": [
"Unit",
"单位"
],
"อีกคน": [
"another person",
"另一人"
],
"อื่นๆ": [
"Others",
"其他"
],
"เกณฑ์": [
"Criteria",
"标准"
],
"เม.ย.": [
"Apr",
"4月"
],
"เริ่ม": [
"Start",
"开始"
],
"เลือก": [
"Choose",
"选择"
],
"เสร็จ": [
"Done",
"完成"
],
"เหลือ": [
"Remaining",
"剩余"
],
"เหล็ก": [
"Steel",
"钢"
],
"ในแอป": [
"in app",
"在应用中"
],
"ไม่พบ": [
"Not found",
"找不到"
],
"ไม่มี": [
"None",
"无"
],
"… อีก": [
"… more",
"… 还有"
],
"▶ นับ": [
"▶ Count",
"▶ 计数"
],
"⛔ คุณ": [
"⛔ You",
"⛔ 你"
],
"✅ ครบ": [
"✅ Complete",
"✅ 完成"
],
"✅ ตรง": [
"✅ Match",
"✅ 一致"
],
"✔ ปิด": [
"✔ Close",
"✔ 结束"
],
"✔ รอบ": [
"✔ Round",
"✔ 轮次"
],
"✕ ปิด": [
"✕ Close",
"✕ 关闭"
],
"✕ ออก": [
"✕ Exit",
"✕ 退出"
],
"🌙 ดึก": [
"🌙 Night",
"🌙 夜班"
],
"📷 รูป": [
"📷 Photo",
"📷 照片"
],
"🔒 ออก": [
"🔒 Exit",
"🔒 退出"
],
"🔴 ออก": [
"🔴 Out",
"🔴 出"
],
"🖼 รูป": [
"🖼 Photo",
"🖼 照片"
],
"🟢 ตรง": [
"🟢 Match",
"🟢 一致"
],
"ก.ค.": [
"Jul",
"7月"
],
"ก.พ.": [
"Feb",
"2月"
],
"ก.ย.": [
"Sep",
"9月"
],
"กรัม": [
"g",
"克"
],
"กลับ": [
"Back",
"返回"
],
"ก่อน": [
"before",
"之前"
],
"ขยาย": [
"Expand",
"展开"
],
"คลัง": [
"Warehouse",
"仓库"
],
"ชั้น": [
"Shelf",
"货架"
],
"ชิ้น": [
"pcs",
"件"
],
"ชื่อ": [
"Name",
"名称"
],
"ช่อง": [
"bins",
"库位"
],
"ด้าน": [
"side",
"面"
],
"ต.ค.": [
"Oct",
"10月"
],
"ต่าง": [
"Diff",
"差异"
],
"ธ.ค.": [
"Dec",
"12月"
],
"นาที": [
"min",
"分钟"
],
"ป้าย": [
"Label",
"标签"
],
"พ.ค.": [
"May",
"5月"
],
"พ.ย.": [
"Nov",
"11月"
],
"ม.ค.": [
"Jan",
"1月"
],
"มีคน": [
"Someone",
"有人"
],
"มีใน": [
"In",
"在"
],
"ม้วน": [
"Roll",
"卷"
],
"ย้าย": [
"Move",
"移动"
],
"รหัส": [
"Code",
"编码"
],
"รุ่น": [
"Model",
"型号"
],
"ลิตร": [
"Litre",
"升"
],
"ล็อก": [
"Lock",
"锁位"
],
"ล็อต": [
"Lot",
"批次"
],
"ล้าง": [
"Clear",
"清除"
],
"ว่าง": [
"Empty",
"空"
],
"ส.ค.": [
"Aug",
"8月"
],
"สรุป": [
"Summary",
"汇总"
],
"สแกน": [
"Scan",
"扫描"
],
"หน้า": [
"Page",
"页"
],
"หรือ": [
"or",
"或"
],
"หลวม": [
"Loose",
"散装"
],
"เกิน": [
"Extra",
"多出"
],
"เข้ม": [
"Dark",
"深"
],
"เข้า": [
"In",
"入"
],
"เช้า": [
"Morning",
"早"
],
"เดิม": [
"Original",
"原"
],
"เบิก": [
"Issue",
"领料"
],
"เปิด": [
"Open",
"打开"
],
"เป็น": [
"as",
"为"
],
"เฟรม": [
"Frame",
"框"
],
"เมตร": [
"Metre",
"米"
],
"เมนู": [
"Menu",
"菜单"
],
"เวลา": [
"Time",
"时间"
],
"แผนก": [
"Department",
"部门"
],
"แผ่น": [
"Sheet",
"张"
],
"แล้ว": [
"done",
"已"
],
"แสดง": [
"Show",
"显示"
],
"โครง": [
"Frame",
"框架"
],
"ใหม่": [
"New",
"新"
],
"→ พบ": [
"→ found",
"→ 发现"
],
"⚠ มี": [
"⚠ Has",
"⚠ 有"
],
"🔴 ลบ": [
"🔴 Delete",
"🔴 删除"
],
"🗑 ลบ": [
"🗑 Delete",
"🗑 删除"
],
"_กะ": [
"_shift",
"_班次"
],
"กก.": [
"kg",
"公斤"
],
"กอง": [
"Stack",
"堆"
],
"ของ": [
"Item",
"物品"
],
"ขาด": [
"Short",
"短缺"
],
"ขาย": [
"Sell",
"出售"
],
"คุณ": [
"You",
"你"
],
"คู่": [
"Pair",
"对"
],
"ค่า": [
"Value",
"值"
],
"งาน": [
"Job",
"工单"
],
"จาก": [
"from",
"来自"
],
"ชม.": [
"hr",
"小时"
],
"ชุด": [
"Set",
"套"
],
"ซูม": [
"Zoom",
"缩放"
],
"ซ้ำ": [
"Duplicate",
"重复"
],
"ดึก": [
"Night",
"夜"
],
"ตรง": [
"Match",
"一致"
],
"ตัว": [
"pcs",
"个"
],
"ต่อ": [
"per",
"每"
],
"ถึง": [
"to",
"到"
],
"ทีม": [
"Team",
"团队"
],
"ที่": [
"at",
"在"
],
"นับ": [
"Count",
"盘点"
],
"ปิด": [
"Close",
"关闭"
],
"ผัง": [
"Map",
"布局图"
],
"มม.": [
"mm",
"毫米"
],
"ยอด": [
"Qty",
"数量"
],
"ย่อ": [
"Shrink",
"缩小"
],
"รวม": [
"Total",
"合计"
],
"รอบ": [
"Round",
"轮次"
],
"รูป": [
"Photo",
"照片"
],
"วัน": [
"days",
"天"
],
"ออก": [
"Out",
"出"
],
"เจอ": [
"Found",
"发现"
],
"เลข": [
"No.",
"编号"
],
"เศษ": [
"Remainder",
"零头"
],
"เอา": [
"Take",
"取"
],
"แถว": [
"Row",
"行"
],
"แทน": [
"Replace",
"替换"
],
"และ": [
"and",
"和"
],
"แอป": [
"App",
"应用"
],
"โซน": [
"Zone",
"区域"
],
"โดย": [
"by",
"由"
],
"ใช้": [
"Use",
"使用"
],
"ใส่": [
"Put",
"放入"
],
"กด": [
"Press",
"按"
],
"กะ": [
"Shift",
"班次"
],
"คน": [
"persons",
"人"
],
"จบ": [
"Done",
"完成"
],
"น.": [
"h",
"时"
],
"ผล": [
"Result",
"结果"
],
"พบ": [
"Found",
"发现"
],
"มี": [
"Has",
"有"
],
"ลบ": [
"Delete",
"删除"
],
"วิ": [
"sec",
"秒"
],
"ใบ": [
"pcs",
"张"
],
"ณ": [
"as of",
"截至"
]
};
