(() => {
  "use strict";
  const script = document.currentScript;
  if (!script || !document.body || document.body.dataset.cuabienShell === "ready") return;

  const root = new URL(".", script.src);
  const url = (path = "") => new URL(path, root).href;
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const title = document.title.replace(/\s*[|–-]\s*CuaBien247.*$/i, "").trim() || "Không gian tri thức và công nghệ";
  const path = location.pathname.toLowerCase();

  const style = document.createElement("style");
  style.textContent = `
    :root { color-scheme: light; --cb-green:#198754; --cb-green-dark:#146c43; --cb-green-soft:#eaf6ef; --cb-bg:#f4f7f5; --cb-card:#fff; --cb-text:#24332b; --cb-muted:#68776e; --cb-line:#dce7df; --cb-radius:12px; }
    * { box-sizing:border-box; }
    html { scroll-behavior:smooth; }
    body { margin:0!important; padding:0!important; background:var(--cb-bg)!important; color:var(--cb-text)!important; font:14px/1.6 Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif!important; }
    body > *:not(#cuabien-app) { display:none!important; }
    #cuabien-app { min-height:100vh; display:flex; flex-direction:column; }
    #cuabien-app a { color:var(--cb-green-dark); }
    .cb-topline { height:4px; background:linear-gradient(90deg,#146c43,#2e9d62,#9bcf9e); }
    .cb-header { background:#fff; border-bottom:1px solid var(--cb-line); }
    .cb-header-inner { max-width:1240px; margin:auto; padding:14px 22px; display:flex; align-items:center; justify-content:space-between; gap:20px; }
    .cb-brand { display:flex; align-items:center; gap:13px; min-width:0; text-decoration:none!important; color:var(--cb-text)!important; }
    .cb-brand-mark { width:44px; height:44px; display:grid; place-items:center; border-radius:12px; background:var(--cb-green); color:white; font-size:22px; font-weight:800; box-shadow:0 4px 10px #19875430; }
    .cb-brand-name { display:block; font-size:21px; line-height:1.1; font-weight:800; letter-spacing:-.5px; color:#175c39; }
    .cb-brand-tag { display:block; margin-top:4px; color:var(--cb-muted); font-size:11px; letter-spacing:.3px; }
    .cb-header-note { color:var(--cb-muted); font-size:12px; text-align:right; }
    .cb-nav { position:sticky; top:0; z-index:100; background:#176b43; box-shadow:0 3px 10px #153d2b18; }
    .cb-nav-inner { max-width:1240px; margin:auto; padding:0 22px; display:flex; align-items:center; gap:4px; }
    .cb-nav a { color:#f4fff7!important; text-decoration:none!important; display:flex; align-items:center; min-height:48px; padding:0 15px; border-radius:7px; font-weight:650; font-size:13px; transition:background .18s ease; }
    .cb-nav a:hover,.cb-nav a:focus-visible,.cb-nav a[aria-current="page"] { background:#ffffff20; outline:none; }
    .cb-nav-toggle { display:none; margin:8px 0; padding:9px 12px; border:1px solid #ffffff55; border-radius:8px; background:transparent; color:#fff; font:inherit; font-weight:700; }
    .cb-layout { width:min(1240px,100%); margin:22px auto 32px; padding:0 22px; display:grid; grid-template-columns:minmax(0,1fr) 270px; gap:20px; flex:1; align-items:start; }
    .cb-main { min-width:0; background:var(--cb-card); border:1px solid var(--cb-line); border-radius:var(--cb-radius); padding:22px; box-shadow:0 2px 8px #183b2610; }
    .cb-page-heading { margin:0 0 18px; padding:0 0 13px; border-bottom:1px solid var(--cb-line); color:#1e5739; font-size:20px; font-weight:750; line-height:1.35; }
    .cb-aside { display:grid; gap:14px; }
    .cb-widget { padding:16px; background:#fff; border:1px solid var(--cb-line); border-radius:var(--cb-radius); box-shadow:0 2px 8px #183b2608; }
    .cb-widget h2 { margin:0 0 12px; padding-bottom:9px; border-bottom:1px solid var(--cb-line); color:#205d3d; font-size:14px; }
    .cb-quicklinks { display:grid; gap:7px; }
    .cb-quicklinks a { display:flex; gap:9px; align-items:center; padding:8px 9px; border-radius:8px; background:#f6faf7; color:#315b42!important; text-decoration:none!important; font-size:12px; font-weight:600; }
    .cb-quicklinks a:hover { background:var(--cb-green-soft); color:var(--cb-green-dark)!important; }
    .cb-widget p { margin:0; color:var(--cb-muted); font-size:12px; }
    .cb-footer { margin-top:auto; padding:20px 22px; background:#164b32; color:#d6e8dc; text-align:center; font-size:12px; }
    .cb-footer p { margin:3px 0; }
    .cb-footer a { color:#fff!important; }
    #cb-page-content { min-width:0; }
    #cb-page-content h1,#cb-page-content h2,#cb-page-content h3 { line-height:1.4; }
    #cb-page-content img { max-width:100%; height:auto; }
    #cb-page-content table { max-width:100%; }
    #cb-page-content input,#cb-page-content select,#cb-page-content textarea { max-width:100%; }
    #cb-page-content :is(.page-title,.featured-title,.doc-title,.post-title,.update-title) { color:#205d3d!important; }
    #cb-page-content :is(.btn-more,.btn-download,.btn-submit,.home-more,.btn-primary) { background:var(--cb-green)!important; border-color:var(--cb-green)!important; color:#fff!important; }
    #cb-page-content :is(.btn-more,.btn-download,.btn-submit,.home-more,.btn-primary):hover { background:var(--cb-green-dark)!important; }
    #cb-page-content :is(.featured-card,.sub-card,.doc-card,.post-card,.home-post-card,.contact-container,.update-box) { border-color:var(--cb-line)!important; border-radius:10px!important; box-shadow:0 2px 8px #183b2608; }
    #cb-page-content :is(.btn-back,.btn-secondary) { color:var(--cb-green-dark)!important; border-color:#b9d9c5!important; background:var(--cb-green-soft)!important; }
    :root { --primary:#198754; --primary-hover:#146c43; --bg-page:#f4f7f5; --bg-card:#fff; --text-dark:#24332b; --text-muted:#68776e; --border:#dce7df; --radius:10px; }
    #cb-page-content :is(.doc-list,.post-list,.sub-grid,.home-post-list) { gap:12px!important; }
    #cb-page-content :is(.doc-card,.post-card,.featured-card,.sub-card,.home-post-card) { background:#fff!important; border:1px solid var(--cb-line)!important; border-radius:10px!important; padding:15px!important; }
    #cb-page-content :is(.doc-card,.post-card,.featured-card,.sub-card,.home-post-card):hover { border-color:#9bcfac!important; box-shadow:0 5px 14px #176b4312!important; }
    #cb-page-content :is(.doc-title,.post-title,.featured-title,.page-title,.update-title) { color:#205d3d!important; }
    #cb-page-content :is(.doc-meta,.post-desc,.featured-desc,.update-desc) { color:var(--cb-muted)!important; }
    #cb-page-content :is(.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary) { background:#198754!important; border:1px solid #198754!important; color:#fff!important; border-radius:8px!important; text-decoration:none!important; }
    #cb-page-content :is(.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary):hover { background:#146c43!important; border-color:#146c43!important; }
    #cb-page-content :is(.btn-back,.btn-secondary) { color:#146c43!important; background:#eaf6ef!important; border:1px solid #b9d9c5!important; border-radius:8px!important; }
    #cb-page-content :is(input,select,textarea) { border:1px solid #cbd9cf!important; border-radius:8px!important; padding:9px 11px!important; font:inherit!important; }
    #cb-page-content :is(input,select,textarea):focus { border-color:#198754!important; outline:0!important; box-shadow:0 0 0 3px #19875420!important; }
    #cb-page-content table { border-collapse:collapse; width:auto; max-width:100%; }
    #cb-page-content th { background:#eaf6ef!important; color:#205d3d!important; font-weight:700; }
    #cb-page-content :is(th,td) { border:1px solid #dce7df; padding:8px 10px; }
    #cb-page-content a:not(:is(.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary,.btn-back,.btn-secondary)) { color:#176b43; }
    #cb-page-content a:hover { color:#0f5132; }
    #cb-page-content hr { border:0; border-top:1px solid var(--cb-line); margin:18px 0; }
    #cb-page-content :is(.file-badge,.update-badge) { background:#eaf6ef!important; color:#176b43!important; border-color:#b9d9c5!important; }
    #cb-page-content :is(.page-header,.doc-header) { border-color:#dce7df!important; }
    #cb-page-content :is(.doc-thumb,.featured-thumb,.post-img) img { border-radius:8px; }
        #cb-page-content a:focus-visible,#cuabien-app button:focus-visible { outline:3px solid #80c69a; outline-offset:2px; }
    @media(max-width:900px) { .cb-layout { grid-template-columns:minmax(0,1fr); } .cb-aside { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media(max-width:680px) {
      .cb-header-inner { padding:12px 15px; } .cb-brand-name { font-size:18px; } .cb-header-note { display:none; }
      .cb-nav-inner { display:block; padding:0 14px; } .cb-nav-toggle { display:block; width:100%; text-align:left; }
      .cb-nav-links { display:none; padding:0 0 10px; } .cb-nav-links.is-open { display:grid; }
      .cb-nav a { min-height:42px; padding:0 12px; }
      .cb-layout { margin:14px auto 22px; padding:0 12px; gap:12px; }
      .cb-main { padding:14px; } .cb-page-heading { font-size:18px; }
      .cb-aside { grid-template-columns:minmax(0,1fr); }
    }
    @media(prefers-reduced-motion:reduce) { html{scroll-behavior:auto} *,*::before,*::after{transition:none!important} }
  `;
  document.head.append(style);

  const app = document.createElement("div");
  app.id = "cuabien-app";
  const navItems = [
    ["⌂","Trang chủ","index.html"],
    ["ϟ","Điện tử","Tai_Lieu/Dien_Tu/Dien_Tu_Vi_Mach.htm"],
    ["⌘","Vi điều khiển","Tai_Lieu/Dien_Tu/Vi_Dieu_Khien/VDK_Arduino.htm"],
    ["▣","Máy tính & IoT","Tai_Lieu/May_Tinh/TinHoc_Internet_IoT.htm"],
    ["⇩","Kho tải","Download_Phanmem.htm"],
    ["✉","Liên hệ","LienHe.htm"]
  ];
  const nav = navItems.map(([icon,label,target]) => {
    const href=url(target); const active=path.endsWith("/"+target.toLowerCase()) || (target==="index.html" && (path.endsWith("/")||path.endsWith("/index.html")));
    return '<a href="'+esc(href)+'"'+(active?' aria-current="page"':'')+'><span aria-hidden="true">'+icon+'</span>&nbsp;'+label+'</a>';
  }).join("");

  app.innerHTML = `
    <div class="cb-topline"></div>
    <header class="cb-header"><div class="cb-header-inner">
      <a class="cb-brand" href="${url("index.html")}" aria-label="CuaBien247 - Trang chủ">
        <span class="cb-brand-mark">247</span><span><span class="cb-brand-name">CuaBien247</span><span class="cb-brand-tag">HỆ SINH THÁI TRI THỨC • CÔNG NGHỆ • KẾT NỐI</span></span>
      </a>
      <div class="cb-header-note">Chia sẻ kiến thức · Kết nối cộng đồng · Phát triển kỹ năng</div>
    </div></header>
    <nav class="cb-nav" aria-label="Điều hướng chính"><div class="cb-nav-inner">
      <button class="cb-nav-toggle" type="button" aria-expanded="false">☰ &nbsp; Danh mục</button>
      <div class="cb-nav-links">${nav}</div>
    </div></nav>
    <div class="cb-layout"><main class="cb-main"><div id="cb-page-content"></div></main>
      <aside class="cb-aside">
        <section class="cb-widget"><h2>Truy cập nhanh</h2><div class="cb-quicklinks">
          <a href="${url("Marking%20smd.html")}">⌕ Tra cứu mã linh kiện SMD</a>
          <a href="https://www.alldatasheet.com/" target="_blank" rel="noopener noreferrer">▤ Tra cứu Datasheet</a>
          <a href="${url("Tai_Lieu/Dien_Tu/Schematic/Mainboard.htm")}">⌁ Sơ đồ mạch điện tử</a>
          <a href="${url("Tai_Lieu/Dien_Tu/Vi_Dieu_Khien/VDK_Arduino.htm")}">⌘ Vi điều khiển & Arduino</a>
        </div></section>
        <section class="cb-widget"><h2>Danh mục nội dung</h2><div class="cb-quicklinks">
          <a href="${url("Tai_Lieu/Dien_Tu/Dien_Tu_Vi_Mach.htm")}">Điện tử – Vi mạch số</a>
          <a href="${url("Tai_Lieu/May_Tinh/TinHoc_Internet_IoT.htm")}">Tin học – Internet – IoT</a>
          <a href="${url("Tai_Lieu/Lap_Trinh/Ngon_Ngu_Lap_Trinh.htm")}">Lập trình</a>
          <a href="${url("Tai_Lieu/Thiet_Ke_Web/Thiet_Ke_Web.htm")}">Thiết kế website</a>
        </div></section>
        <section class="cb-widget"><h2>Kho tải xuống</h2><div class="cb-quicklinks">
          <a href="${url("Download_Windows.htm")}">Hệ điều hành Windows</a>
          <a href="${url("Download_Drivers.htm")}">Driver phần cứng</a>
          <a href="${url("Download_Phanmem.htm")}">Phần mềm tiện ích</a>
          <a href="${url("Download_AntiVirus.htm")}">Phần mềm bảo mật</a>
        </div></section>
        <section class="cb-widget"><h2>Về CuaBien247</h2><p>Không gian chia sẻ tài liệu, kiến thức kỹ thuật và công cụ hữu ích dành cho cộng đồng yêu công nghệ.</p></section>
      </aside>
    </div>
    <footer class="cb-footer"><p><strong>CuaBien247</strong> · Chia sẻ kiến thức và kết nối cộng đồng</p><p>© 2005–2026 CuaBien247. Nội dung được sắp xếp và cập nhật liên tục.</p></footer>
  `;

  const page = app.querySelector("#cb-page-content");
  while (document.body.firstChild) page.appendChild(document.body.firstChild);
  document.body.appendChild(app);
  document.body.dataset.cuabienShell = "ready";

  const toggle = app.querySelector(".cb-nav-toggle");
  const links = app.querySelector(".cb-nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Internal HTML navigation stays in the same tab even on legacy pages using <base target="_blank">.
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest && event.target.closest("a[href]");
    if (!anchor || anchor.hasAttribute("download")) return;
    const explicitTarget = anchor.getAttribute("target");
    if (explicitTarget && explicitTarget.toLowerCase() !== "_self") return;
    const destination = new URL(anchor.href, document.baseURI);
    const rootPath = root.pathname.endsWith("/") ? root.pathname : root.pathname + "/";
    if (destination.origin !== root.origin || !destination.pathname.startsWith(rootPath)) return;
    if (!/\\.(?:htm|html)$/i.test(destination.pathname)) return;
    event.preventDefault();
    window.location.assign(destination.href);
  });

  const heading = page.querySelector("h1, .page-title, .featured-title");
  if (heading && !heading.closest(".home-hero")) {
    heading.classList.add("cb-page-heading");
  }
})();
