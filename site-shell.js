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

  style.textContent += `
    body > *:not(#cuabien-app) { display:none!important; }
    #cuabien-app { display:block; min-height:100vh; }
    .cb-topline,.cb-header,.cb-nav { display:none!important; }
    .cb-sidebar { position:fixed; inset:0 auto 0 0; z-index:300; width:258px; display:flex; flex-direction:column; overflow-y:auto; background:#fff; border-right:1px solid var(--cb-line); box-shadow:3px 0 18px #173b2810; }
    .cb-side-brand { display:flex; align-items:center; gap:12px; padding:22px 18px 20px; text-decoration:none!important; border-bottom:1px solid var(--cb-line); }
    .cb-side-brand .cb-brand-mark { flex:0 0 44px; }
    .cb-side-brand .cb-brand-name { font-size:20px; }
    .cb-side-brand .cb-brand-tag { font-size:9px; line-height:1.4; }
    .cb-side-caption { padding:19px 18px 7px; color:#829087; font-size:10px; font-weight:800; letter-spacing:1px; text-transform:uppercase; }
    .cb-side-nav { display:grid; gap:3px; padding:0 10px; }
    .cb-side-nav a { display:flex; align-items:center; gap:11px; min-height:42px; padding:8px 11px; border-radius:8px; color:#42584a!important; text-decoration:none!important; font-size:13px; font-weight:600; transition:background .15s,color .15s; }
    .cb-side-nav a span:first-child { width:20px; text-align:center; font-size:16px; color:#64816e; }
    .cb-side-nav a:hover,.cb-side-nav a[aria-current="page"] { color:#146c43!important; background:#eaf6ef; }
    .cb-side-nav a[aria-current="page"] { font-weight:750; box-shadow:inset 3px 0 #198754; }
    .cb-side-bottom { margin-top:auto; padding:14px 16px 18px; border-top:1px solid var(--cb-line); color:#87948b; font-size:11px; line-height:1.6; }
    .cb-workspace { min-height:100vh; margin-left:258px; display:flex; flex-direction:column; }
    .cb-work-topbar { min-height:62px; display:flex; align-items:center; justify-content:space-between; gap:14px; padding:10px 28px; background:#fff; border-bottom:1px solid var(--cb-line); }
    .cb-work-topbar strong { color:#285b3e; font-size:14px; }
    .cb-work-topbar span { color:var(--cb-muted); font-size:12px; }
    .cb-layout { width:min(1440px,100%); margin:22px auto 30px; padding:0 26px; display:grid; grid-template-columns:minmax(0,1fr) 250px; gap:18px; flex:1; align-items:start; }
    .cb-main { padding:22px; }
    .cb-footer { margin-left:0; }
    .cb-mobile-toggle { display:none; border:1px solid var(--cb-line); background:#f5faf6; color:#176b43; border-radius:8px; padding:8px 11px; font:inherit; font-weight:700; cursor:pointer; }
    .cb-sidebar-overlay { display:none; }
    @media(max-width:1050px) {
      .cb-layout { grid-template-columns:minmax(0,1fr); }
      .cb-aside { grid-template-columns:repeat(2,minmax(0,1fr)); }
    }
    @media(max-width:760px) {
      .cb-sidebar { transform:translateX(-105%); transition:transform .22s ease; width:min(285px,86vw); }
      #cuabien-app.cb-menu-open .cb-sidebar { transform:translateX(0); }
      .cb-sidebar-overlay { display:block; position:fixed; inset:0; z-index:250; background:#10291d80; opacity:0; pointer-events:none; transition:opacity .2s ease; }
      #cuabien-app.cb-menu-open .cb-sidebar-overlay { opacity:1; pointer-events:auto; }
      .cb-workspace { margin-left:0; }
      .cb-work-topbar { min-height:58px; padding:9px 14px; }
      .cb-mobile-toggle { display:inline-flex; align-items:center; gap:7px; }
      .cb-work-topbar span { display:none; }
      .cb-layout { margin:13px auto 20px; padding:0 11px; gap:12px; }
      .cb-main { padding:14px; }
      .cb-aside { grid-template-columns:minmax(0,1fr); }
      .cb-footer { padding:16px 12px; }
    }
    @media(prefers-reduced-motion:reduce) { .cb-sidebar,.cb-sidebar-overlay { transition:none!important; } }
    /* BAOTRI Mini green navigation and full-width reading area */
    .cb-sidebar { background:#198754; border-right:1px solid #146c43; box-shadow:3px 0 18px #123d2825; }
    .cb-side-brand { border-bottom:1px solid #ffffff30; }
    .cb-side-brand .cb-brand-mark { background:#fff; color:#198754; box-shadow:none; }
    .cb-side-brand .cb-brand-name { color:#fff; }
    .cb-side-brand .cb-brand-tag { color:#d7f0df; }
    .cb-side-caption { color:#c5e6d0; }
    .cb-side-nav a { color:#f4fff7!important; }
    .cb-side-nav a span:first-child { color:#d4efdd; }
    .cb-side-nav a:hover,.cb-side-nav a[aria-current="page"] { color:#145c38!important; background:#fff; }
    .cb-side-nav a:hover span:first-child,.cb-side-nav a[aria-current="page"] span:first-child { color:#198754; }
    .cb-side-nav a[aria-current="page"] { box-shadow:inset 3px 0 #b5e3c4; }
    .cb-side-bottom { border-top:1px solid #ffffff30; color:#d7f0df; }
    .cb-layout { width:100%; max-width:none; grid-template-columns:minmax(0,1fr); padding:0 30px; margin:24px auto 30px; }
    .cb-main { width:100%; min-width:0; padding:26px 30px; }
    .cb-aside { display:none!important; }
    @media(max-width:760px) {
      .cb-layout { width:100%; padding:0 10px; margin:12px auto 20px; }
      .cb-main { padding:15px; }
    }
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
    <aside class="cb-sidebar" id="cb-sidebar" aria-label="Danh mục website">
      <a class="cb-side-brand" href="${url("index.html")}" aria-label="CuaBien247 - Trang chủ">
        <span class="cb-brand-mark">247</span><span><span class="cb-brand-name">CuaBien247</span><span class="cb-brand-tag">TRI THỨC • CÔNG NGHỆ • KẾT NỐI</span></span>
      </a>
      <div class="cb-side-caption">Điều hướng</div>
      <nav class="cb-side-nav" aria-label="Điều hướng chính">${nav}</nav>
      <div class="cb-side-caption">Tra cứu nhanh</div>
      <nav class="cb-side-nav" aria-label="Công cụ tra cứu">
        <a href="${url("Marking%20smd.html")}"><span>⌕</span>Tra cứu mã linh kiện SMD</a>
        <a href="https://www.alldatasheet.com/" target="_blank" rel="noopener noreferrer"><span>▤</span>Tra cứu Datasheet</a>
        <a href="${url("Tai_Lieu/Dien_Tu/Schematic/Mainboard.htm")}"><span>⌁</span>Sơ đồ mạch điện tử</a>
      </nav>
      <div class="cb-side-caption">Thư viện</div>
      <nav class="cb-side-nav" aria-label="Thư viện tài liệu">
        <a href="${url("Download_Windows.htm")}"><span>▣</span>Windows</a>
        <a href="${url("Download_Drivers.htm")}"><span>⚙</span>Driver phần cứng</a>
        <a href="${url("Download_Phanmem.htm")}"><span>⇩</span>Phần mềm tiện ích</a>
        <a href="${url("Download_AntiVirus.htm")}"><span>◈</span>Bảo mật</a>
      </nav>
      <div class="cb-side-caption">Kết nối</div>
      <nav class="cb-side-nav"><a href="${url("LienHe.htm")}"><span>✉</span>Liên hệ</a></nav>
      <div class="cb-side-bottom">CuaBien247<br>Chia sẻ kiến thức và kết nối cộng đồng.<br>© 2005–2026</div>
    </aside>
    <div class="cb-sidebar-overlay" aria-hidden="true"></div>
    <div class="cb-workspace">
      <header class="cb-work-topbar">
        <div style="display:flex;align-items:center;gap:12px">
          <button class="cb-mobile-toggle" type="button" aria-expanded="false" aria-controls="cb-sidebar">☰ <span>Danh mục</span></button>
          <strong>${esc(title)}</strong>
        </div>
        <span>Không gian tri thức và công nghệ</span>
      </header>
      <div class="cb-layout"><main class="cb-main"><div id="cb-page-content"></div></main></div>
      <footer class="cb-footer"><p><strong>CuaBien247</strong> · Chia sẻ kiến thức và kết nối cộng đồng</p><p>Nội dung được sắp xếp và cập nhật liên tục.</p></footer>
    </div>
  `;

  const page = app.querySelector("#cb-page-content");
  while (document.body.firstChild) page.appendChild(document.body.firstChild);
  document.body.appendChild(app);
  document.body.dataset.cuabienShell = "ready";

  const toggle = app.querySelector(".cb-mobile-toggle");
  const overlay = app.querySelector(".cb-sidebar-overlay");
  const closeMenu = () => {
    app.classList.remove("cb-menu-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = app.classList.toggle("cb-menu-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  overlay.addEventListener("click", closeMenu);
  app.querySelectorAll(".cb-sidebar a").forEach((link) => link.addEventListener("click", closeMenu));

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
