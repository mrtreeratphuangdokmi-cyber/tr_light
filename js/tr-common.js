/* TR · สคริปต์กลางของ header / footer (ไม่กระทบสคริปต์เฉพาะหน้าเดิม) */
(function () {
  "use strict";

  /* ===== ดัชนีหน้าสำหรับช่องค้นหา ===== */
  var PAGES = [
    { t: "หน้าหลัก (เมนู)", u: "menu.html", s: "หมวดสินค้าทั้งหมด", k: "menu home หน้าหลัก เมนู หมวด" },
    { t: "COMPUTER", u: "computer.html", s: "ส่วนประกอบคอมพิวเตอร์", k: "computer คอมพิวเตอร์ pc ส่วนประกอบ ประกอบคอม" },
    { t: "RAM", u: "ram.html", s: "หน่วยความจำ", k: "ram แรม หน่วยความจำ ddr ddr4 ddr5" },
    { t: "CPU", u: "cpu.html", s: "สมองของคอมพิวเตอร์", k: "cpu ซีพียู โปรเซสเซอร์ intel amd ryzen core" },
    { t: "STORAGE (HDD / SSD / M.2)", u: "pc-storage.html", s: "ที่เก็บข้อมูลในเครื่องคอม", k: "storage hdd ssd nvme m.2 ฮาร์ดดิสก์ เก็บข้อมูล" },
    { t: "POWER SUPPLY (PSU)", u: "psu.html", s: "แหล่งจ่ายไฟ", k: "psu power supply พาวเวอร์ซัพพลาย แหล่งจ่ายไฟ 80 plus วัตต์" },
    { t: "MAINBOARD", u: "mainboard.html", s: "เมนบอร์ด", k: "mainboard motherboard เมนบอร์ด แผงวงจรหลัก chipset socket" },
    { t: "GPU (การ์ดจอ)", u: "gpu.html", s: "การ์ดแสดงผล", k: "gpu การ์ดจอ การ์ดแสดงผล nvidia rtx radeon vram" },
    { t: "อุปกรณ์เคลื่อนที่", u: "mobile.html", s: "Mobile Devices", k: "mobile อุปกรณ์เคลื่อนที่ พกพา" },
    { t: "สมาร์ทโฟน", u: "smartphone.html", s: "iPhone, Samsung Galaxy", k: "smartphone สมาร์ทโฟน มือถือ iphone samsung galaxy android ios" },
    { t: "แท็บเล็ต", u: "tablet.html", s: "iPad, Galaxy Tab", k: "tablet แท็บเล็ต ipad galaxy tab" },
    { t: "แล็ปท็อป", u: "laptop.html", s: "MacBook, Dell, ASUS", k: "laptop notebook แล็ปท็อป โน้ตบุ๊ก macbook dell asus" },
    { t: "อุปกรณ์สวมใส่", u: "wearables.html", s: "Apple Watch, Galaxy Watch, Mi Band", k: "wearable อุปกรณ์สวมใส่ นาฬิกา smartwatch apple watch mi band" },
    { t: "STORAGE พกพา", u: "storage.html", s: "Flash Drive, SD Card", k: "storage พกพา เก็บข้อมูล" },
    { t: "Flash Drive", u: "flashdrive.html", s: "แฟลชไดรฟ์ USB", k: "flash drive flashdrive แฟลชไดรฟ์ usb handy drive" },
    { t: "SD Card", u: "sdcard.html", s: "การ์ดหน่วยความจำ", k: "sd card sdcard microsd เอสดีการ์ด การ์ดหน่วยความจำ กล้อง" }
  ];

  function norm(s) { return String(s || "").toLowerCase().replace(/\s+/g, " ").trim(); }

  /* ===== ช่องค้นหา + รายการแนะนำ ===== */
  var form = document.getElementById("hdSearch");
  if (form) {
    var input = form.querySelector("input");
    var list = form.querySelector(".sugg");
    var act = -1, shown = [];

    function render(q) {
      q = norm(q);
      shown = q ? PAGES.filter(function (p) { return norm(p.t + " " + p.s + " " + p.k).indexOf(q) !== -1; }) : PAGES.slice(1, 9);
      list.innerHTML = "";
      act = -1;
      if (!shown.length) {
        var li = document.createElement("li"); li.className = "none"; li.textContent = "ไม่พบหน้าที่ตรงกับ “" + input.value.trim() + "”";
        list.appendChild(li);
      } else {
        shown.slice(0, 8).forEach(function (p) {
          var li = document.createElement("li");
          var a = document.createElement("a"); a.href = p.u;
          var t = document.createElement("span"); t.textContent = p.t;
          var s = document.createElement("small"); s.textContent = p.s;
          a.appendChild(t); a.appendChild(s); li.appendChild(a); list.appendChild(li);
        });
      }
      list.classList.add("show");
    }
    function close() { list.classList.remove("show"); act = -1; }
    function mark(items) {
      items.forEach(function (a, i) { a.classList.toggle("act", i === act); });
    }

    input.addEventListener("focus", function () { render(input.value); });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      var items = [].slice.call(list.querySelectorAll("a"));
      if (e.key === "ArrowDown") { e.preventDefault(); act = Math.min(items.length - 1, act + 1); mark(items); }
      else if (e.key === "ArrowUp") { e.preventDefault(); act = Math.max(0, act - 1); mark(items); }
      else if (e.key === "Escape") { close(); input.blur(); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var items = [].slice.call(list.querySelectorAll("a"));
      var pick = items[act >= 0 ? act : 0];
      if (!pick && input.value.trim()) { render(input.value); pick = list.querySelector("a"); }
      if (pick) window.location.href = pick.getAttribute("href");
    });
    document.addEventListener("click", function (e) { if (!form.contains(e.target)) close(); });
  }

  /* ===== เมนูมือถือ + dropdown แบบแตะ ===== */
  var burger = document.getElementById("hdBurger");
  var nav = document.getElementById("hdNav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    [].forEach.call(nav.querySelectorAll("li.has-dd > a.top"), function (a) {
      a.addEventListener("click", function (e) {
        if (window.matchMedia("(max-width: 860px)").matches) {
          e.preventDefault();
          a.parentNode.classList.toggle("open");
        }
      });
    });
  }
  /* แป้น Esc ปิดเมนูที่เปิดอยู่ */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    [].forEach.call(document.querySelectorAll(".hd-nav li.open"), function (li) { li.classList.remove("open"); });
    if (document.activeElement && document.activeElement.closest(".hd-nav")) document.activeElement.blur();
  });

  /* ===== เงาใต้ header เมื่อเลื่อนหน้า ===== */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 4); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ===== ชื่อผู้ใช้จากหน้าแรก ===== */
  try {
    var name = localStorage.getItem("username") || sessionStorage.getItem("username");
    var slot = document.getElementById("hdUser");
    if (name && slot) { slot.textContent = ""; var b = document.createElement("b"); b.textContent = name; slot.appendChild(document.createTextNode("สวัสดี, ")); slot.appendChild(b); }
  } catch (err) {}

  /* ===== ปุ่มกลับขึ้นบน ===== */
  var top = document.getElementById("toTop");
  if (top) top.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
})();
