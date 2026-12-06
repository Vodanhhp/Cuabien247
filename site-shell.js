(() => {
  "use strict";
  const script = document.currentScript;
  if (!script || !document.body || document.body.dataset.cuabienShell === "ready") return;

  // CuaBien247 is hosted at the domain root; never derive the SPA base from a nested page URL.
  const root = new URL("/", location.origin);
  const url = (path = "") => new URL(path, root).href;
  const esc = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const title = document.title.replace(/\s*[|–-]\s*CuaBien247.*$/i, "").trim() || "Không gian tri thức và công nghệ";
  const path = decodeURI(location.pathname).toLowerCase();

  document.head.querySelectorAll('style,link[rel="stylesheet"]').forEach(node => { node.dataset.cbRouteStyle = "true"; });

  const style = document.createElement("style");
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap');
    :root {
      color-scheme:light;
      --cb-bg:#f3f6f5; --cb-panel:#fff; --cb-panel-alt:#f7faf9;
      --cb-sidebar:#102f2b; --cb-sidebar-soft:#1e4943;
      --cb-text:#172b28; --cb-muted:#5f7268; --cb-border:#e6ece9;
      --cb-primary:#176b5c; --cb-primary-strong:#10594c;
      --cb-success-bg:#e9f7f0; --cb-success-text:#23835f;
      --cb-shadow:0 3px 12px #163d3310; --cb-radius:12px;
      font-family:'Be Vietnam Pro',Arial,sans-serif;
      color:var(--cb-text); background:var(--cb-bg);
    }
    *,*::before,*::after{box-sizing:border-box}
    html{scroll-behavior:smooth}
    body{margin:0!important;padding:0!important;background:var(--cb-bg)!important;color:var(--cb-text)!important;font-family:'Be Vietnam Pro',Arial,sans-serif!important;font-size:13px;line-height:1.65}
    body>*:not(#cuabien-app){display:none!important}
    #cuabien-app{min-height:100vh;display:flex;background:var(--cb-bg);color:var(--cb-text)}
    .cb-sidebar{position:fixed;inset:0 auto 0 0;z-index:30;width:245px;background:var(--cb-sidebar);color:#dce9e6;display:flex;flex-direction:column;padding:24px 15px;overflow-y:auto}
    .cb-brand{display:flex;align-items:center;gap:11px;padding:0 9px 35px;text-decoration:none!important}
    .cb-brand-icon{width:40px;height:40px;flex:0 0 40px;border-radius:12px;background:#1e7567;display:grid;place-items:center;color:#fff;font-size:15px;font-weight:800;letter-spacing:-1px}
    .cb-brand-copy b{display:block;letter-spacing:1.8px;font-size:16px;color:#fff;line-height:1.3}
    .cb-brand-copy small{display:block;font-size:8px;letter-spacing:1px;color:#91b5ac;margin-top:3px}
    .cb-main-nav,.cb-utility-nav{display:grid;gap:2px}
    .cb-main-nav{margin:0 0 12px}
    .cb-utility-nav{margin-top:12px;padding-top:12px;border-top:1px solid #31534d}
    .cb-main-nav .cb-nav-link,.cb-utility-nav .cb-nav-link{border:0;background:transparent;color:#b9cfca!important;padding:10px 12px;border-radius:9px;display:flex;align-items:center;gap:11px;text-align:left;text-decoration:none!important;margin:1px 0;font-size:12px;font-weight:500;min-height:39px;transition:background .15s,color .15s}
    .cb-main-nav .cb-nav-link:hover,.cb-main-nav .cb-nav-link:focus-visible,.cb-main-nav .cb-nav-link[aria-current=page],.cb-utility-nav .cb-nav-link:hover,.cb-utility-nav .cb-nav-link:focus-visible,.cb-utility-nav .cb-nav-link[aria-current=page]{background:var(--cb-sidebar-soft);color:#fff!important}
    .cb-main-nav .cb-nav-link[aria-current=page],.cb-utility-nav .cb-nav-link[aria-current=page]{box-shadow:inset 3px 0 #56c4a8;font-weight:700}
    .cb-main-nav .cb-nav-icon,.cb-utility-nav .cb-nav-icon{width:18px;flex:0 0 18px;text-align:center;font-size:15px;color:#91b5ac}
    .cb-main-nav .cb-nav-link[aria-current=page] .cb-nav-icon,.cb-main-nav .cb-nav-link:hover .cb-nav-icon,.cb-utility-nav .cb-nav-link[aria-current=page] .cb-nav-icon,.cb-utility-nav .cb-nav-link:hover .cb-nav-icon{color:#79d6bb}
    .cb-nav-group{margin:5px 0 8px;border-radius:9px}
    .cb-nav-group-title{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 11px;border-radius:9px;color:#91aaa3;font-size:10px;letter-spacing:1.05px;font-weight:700;cursor:pointer;user-select:none}
    .cb-nav-group-title::-webkit-details-marker{display:none}
    .cb-nav-group-title::marker{content:""}
    .cb-nav-group-title:hover,.cb-nav-group[open]>.cb-nav-group-title{background:#1a403a;color:#fff}
    .cb-nav-chevron{font-size:13px;transition:transform .15s;color:#8eaaa2}
    .cb-nav-group[open]>.cb-nav-group-title .cb-nav-chevron{transform:rotate(180deg);color:#79d6bb}
    .cb-nav{display:grid;gap:2px;padding:3px 0 2px 7px}
    .cb-nav a{border:0;background:transparent;color:#b9cfca!important;padding:12px 13px;border-radius:9px;display:flex;align-items:center;gap:12px;text-align:left;text-decoration:none!important;margin:2px 0;font-size:13px;font-weight:500;min-height:39px;transition:background .15s,color .15s}
    .cb-nav a:hover,.cb-nav a:focus-visible,.cb-nav a[aria-current=page]{background:var(--cb-sidebar-soft);color:#fff!important}
    .cb-nav a[aria-current=page]{box-shadow:inset 3px 0 #56c4a8;font-weight:700}
    .cb-nav-icon{width:18px;flex:0 0 18px;text-align:center;font-size:15px;color:#91b5ac}
    .cb-nav a[aria-current=page] .cb-nav-icon,.cb-nav a:hover .cb-nav-icon{color:#79d6bb}

    .cb-nav a{border:0;background:transparent;color:#b9cfca!important;padding:10px 12px;border-radius:9px;display:flex;align-items:center;gap:11px;text-align:left;text-decoration:none!important;margin:1px 0;font-size:12px;font-weight:500;min-height:39px;transition:background .15s,color .15s}
    .cb-nav a:hover,.cb-nav a:focus-visible,.cb-nav a[aria-current=page]{background:var(--cb-sidebar-soft);color:#fff!important}
    .cb-nav a[aria-current=page]{box-shadow:inset 3px 0 #56c4a8;font-weight:700}
    .cb-nav-icon{width:18px;flex:0 0 18px;text-align:center;font-size:15px;color:#91b5ac}
    .cb-nav a[aria-current=page] .cb-nav-icon,.cb-nav a:hover .cb-nav-icon{color:#79d6bb}
    .cb-nav-child{margin-left:14px!important;padding-left:11px!important;border-left:1px solid #31564f!important;border-radius:0 8px 8px 0!important;font-size:11px!important;min-height:34px!important}
    .cb-sidebar-bottom{margin-top:auto;padding:14px 8px 0;color:#85a59d;font-size:9px;line-height:1.55;border-top:1px solid #31564f}
    .cb-workspace{margin-left:245px;width:calc(100% - 245px);min-width:0;min-height:100vh;display:flex;flex-direction:column}
    .cb-topbar{height:94px;min-height:94px;background:var(--cb-panel);border-bottom:1px solid var(--cb-border);padding:17px 34px;display:flex;align-items:center;justify-content:space-between;gap:15px;position:sticky;top:0;z-index:15}
    .cb-page-heading-wrap{min-width:0}
    .cb-eyebrow{display:block;color:var(--cb-muted);font-size:9px;letter-spacing:1.2px;font-weight:700;margin-bottom:3px}
    .cb-topbar h1{font-size:22px;line-height:1.3;margin:0;font-weight:700;color:var(--cb-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .cb-topbar-note{font-size:10px;color:var(--cb-muted);white-space:nowrap}
    .cb-mobile-toggle{display:none;border:1px solid var(--cb-border);background:var(--cb-panel);color:var(--cb-primary);border-radius:9px;width:37px;height:37px;align-items:center;justify-content:center;font-size:18px}
    .cb-content-area{width:100%;max-width:1600px;margin:0 auto;padding:27px 34px;flex:1;min-width:0}
    .cb-content-card{background:var(--cb-panel);border:1px solid var(--cb-border);border-radius:var(--cb-radius);padding:20px;box-shadow:var(--cb-shadow);min-width:0;min-height:calc(100vh - 170px)}
    #cb-page-content{min-width:0;width:100%;color:var(--cb-text);font-family:'Be Vietnam Pro',Arial,sans-serif;font-size:13px;line-height:1.65}
    #cb-page-content h1,#cb-page-content h2,#cb-page-content h3,#cb-page-content h4{font-family:'Be Vietnam Pro',Arial,sans-serif!important;color:var(--cb-text);line-height:1.4}
    #cb-page-content h1{font-size:20px;margin:0 0 16px}
    #cb-page-content h2{font-size:16px;margin:18px 0 10px}
    #cb-page-content h3{font-size:14px;margin:14px 0 8px}
    #cb-page-content p{line-height:1.7}
    #cb-page-content img,#cb-page-content video,#cb-page-content iframe{max-width:100%;height:auto}
    #cb-page-content a{color:var(--cb-primary)!important;text-decoration:none}
    #cb-page-content a:hover{color:var(--cb-primary-strong)!important;text-decoration:underline}
    #cb-page-content :is(button,input,select,textarea){font:inherit;max-width:100%;border-radius:8px}
    #cb-page-content :is(input,select,textarea){border:1px solid #d5e2dc;padding:9px 11px;background:#fff;color:var(--cb-text)}
    #cb-page-content :is(input,select,textarea):focus{outline:0;border-color:var(--cb-primary);box-shadow:0 0 0 3px #176b5c18}
    #cb-page-content :is(button,.btn,.button,.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary){border-radius:8px}
    #cb-page-content :is(.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary){background:var(--cb-primary)!important;border-color:var(--cb-primary)!important;color:#fff!important}
    #cb-page-content :is(.btn-download,.btn-more,.btn-submit,.home-more,.btn-primary):hover{background:var(--cb-primary-strong)!important}
    #cb-page-content :is(.btn-back,.btn-secondary){color:var(--cb-primary)!important;background:var(--cb-success-bg)!important;border:1px solid #cce8dc!important}
    #cb-page-content table{border-collapse:collapse;max-width:100%;font-family:inherit}
    #cb-page-content th{background:#edf4f1;color:#28594d;font-weight:700}
    #cb-page-content :is(th,td){border:1px solid var(--cb-border);padding:8px 10px}
    #cb-page-content hr{border:0;border-top:1px solid var(--cb-border);margin:18px 0}
    #cb-page-content :is(.page-title,.featured-title,.doc-title,.post-title,.update-title){color:var(--cb-primary)!important}
    #cb-page-content :is(.featured-card,.sub-card,.doc-card,.post-card,.home-post-card,.contact-container,.update-box,.home-category){border-color:var(--cb-border)!important;border-radius:10px!important;box-shadow:var(--cb-shadow)}
    #cb-page-content :is(.doc-list,.post-list,.sub-grid,.home-post-list){gap:12px!important}
    #cb-page-content :is(.doc-card,.post-card,.featured-card,.sub-card,.home-post-card){background:#fff!important;border:1px solid var(--cb-border)!important;border-radius:10px!important}
    #cb-page-content :is(.doc-card,.post-card,.featured-card,.sub-card,.home-post-card):hover{border-color:#a7cfc1!important;box-shadow:0 5px 16px #163d3315!important}
    #cb-page-content :is(.doc-meta,.post-desc,.featured-desc,.update-desc){color:var(--cb-muted)!important}
    #cb-page-content :is(.file-badge,.update-badge){background:var(--cb-success-bg)!important;color:var(--cb-primary)!important;border-color:#cce8dc!important}
    #cb-page-content :is(.page-header,.doc-header){border-color:var(--cb-border)!important}
    #cb-page-content :is(#content,#center,.main-content,.container,.content){max-width:100%;min-width:0}
    #cb-page-content #content{background:var(--cb-panel-alt)!important;border:1px solid var(--cb-border)!important;border-radius:10px!important;min-height:0!important;padding:16px!important}
    #cb-page-content #content-header{background:var(--cb-primary)!important;border:0!important;border-radius:8px!important;color:#fff!important}
    #cb-page-content #footer{background:var(--cb-primary)!important;border-radius:8px!important}
    #cb-page-content #menu{background:var(--cb-primary)!important;border-radius:9px!important}
    #cb-page-content #menu a{color:#fff!important}
    #cb-page-content .main_list,#cb-page-content .pdf-link a{background:var(--cb-success-bg)!important;border-radius:9px!important}
    #cb-page-content :is(.home-hero,.welcome){background:linear-gradient(110deg,#16483f,#236d5e)!important;color:#fff!important;border-radius:14px}
    #cb-page-content .home-hero :is(h1,p){color:#fff!important}
    #cb-page-content .home-section-title{color:var(--cb-primary)!important}
    #cb-page-content .home-category-icon{background:var(--cb-success-bg)!important;color:var(--cb-primary)!important}
    #cb-page-content .home-category strong{color:var(--cb-primary)!important}
    #cb-page-content :is(.home-category,.home-feature){background:var(--cb-panel)!important;color:var(--cb-text)!important}
    #cb-page-content :is(.home-feature:hover,.home-category:hover){background:var(--cb-panel-alt)!important}
    #cb-page-content :is(.breadcrumb,.pagination){background:var(--cb-panel-alt);border-radius:8px;padding:9px 12px}
    #cb-page-content :is(.breadcrumb a,.pagination a){color:var(--cb-primary)!important}
    #cb-page-content a:focus-visible,#cuabien-app button:focus-visible{outline:3px solid #78cbb3;outline-offset:2px}
    .cb-footer{padding:15px 25px;background:#fff;border-top:1px solid var(--cb-border);color:var(--cb-muted);font-size:10px;text-align:center}
    .cb-footer p{margin:2px 0}
    .cb-sidebar-backdrop{display:none}
    @media(max-width:1050px){.cb-content-area{padding:22px}.cb-content-card{padding:18px}}
    @media(max-width:680px){
      .cb-sidebar{width:min(285px,86vw);transform:translateX(-105%);transition:transform .22s ease;box-shadow:8px 0 28px #061d1825}
      #cuabien-app.cb-menu-open .cb-sidebar{transform:translateX(0)}
      .cb-sidebar-backdrop{display:block;position:fixed;inset:0;z-index:25;background:#102b27a8;opacity:0;pointer-events:none;transition:opacity .2s}
      #cuabien-app.cb-menu-open .cb-sidebar-backdrop{opacity:1;pointer-events:auto}
      .cb-workspace{margin-left:0;width:100%}
      .cb-topbar{height:66px;min-height:66px;padding:9px 13px;gap:9px}
      .cb-mobile-toggle{display:inline-flex;flex:0 0 37px}
      .cb-topbar h1{font-size:15px}
      .cb-topbar-note{display:none}
      .cb-content-area{padding:12px 10px}
      .cb-content-card{padding:13px;min-height:calc(100vh - 125px)}
      #cb-page-content h1{font-size:18px}
      #cb-page-content h2{font-size:15px}
      #cb-page-content table{display:block;overflow-x:auto;white-space:nowrap}
      .cb-footer{padding:12px 8px}
    }
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important}}
  `;
  document.head.append(style);

  const mainItems = [
    ["⌂","Trang chủ","index.html"],
    ["ϟ","Điện tử – Vi mạch","Tai_Lieu/Dien_Tu/Dien_Tu_Vi_Mach.htm"],
    ["⌘","Vi điều khiển","Tai_Lieu/Dien_Tu/Vi_Dieu_Khien/Vi_Dieu_Khien.html"],
    ["▦","Máy tính & Phần cứng","Tai_Lieu/May_Tinh/PC_Thiet_Bi_Ngoai_Vi.htm"],
    ["⌁","Tin học – Internet – IoT","Tai_Lieu/May_Tinh/TinHoc_Internet_IoT.htm"],
    ["⌨","Lập trình","Tai_Lieu/Lap_Trinh/Ngon_Ngu_Lap_Trinh.htm"],
    ["◎","Thiết kế website","Tai_Lieu/Thiet_Ke_Web/Thiet_Ke_Web.htm"],
    ["⚙","Thủ thuật","Download_Drivers.htm"],
    ["⇩","Phần mềm","Download_Phanmem.htm"]
  ];
  const ecosystemItems = [
    ["↗","Vieclamhp247","https://vieclamhp247.com"],
    ["↗","BaotriMini","https://baotri.vieclamhp247.com"],
    ["↗","Loto_Lab","https://loto.vieclamhp247.com"]
  ];
  const utilityItems = [
    ["⌕","Tra cứu mã SMD","Marking%20smd.html"],
    ["✉","Liên hệ","LienHe.htm"]
  ];
  const makeLinks = (items) => items.map(([icon,label,target]) => {
    const href = url(target);
    const targetPath = new URL(href).pathname.toLowerCase();
    const targetDir = targetPath.slice(0,targetPath.lastIndexOf("/") + 1);
    const active = path === targetPath ||
      (targetDir !== root.pathname.toLowerCase() && path.startsWith(targetDir)) ||
      (target === "index.html" && (path.endsWith("/") || path.endsWith("/index.html")));
    const external = /^https?:\/\//i.test(target);
    return '<a class="cb-nav-link" href="' + esc(href) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + (active ? ' aria-current="page"' : '') +
      '><span class="cb-nav-icon" aria-hidden="true">' + icon + '</span><span>' + esc(label) + '</span></a>';
  }).join("");
  const ecosystemActive = ecosystemItems.some(([, ,target]) => path === new URL(url(target)).pathname.toLowerCase());
  const navHtml =
    '<nav class="cb-main-nav" aria-label="Danh mục chính">' + makeLinks(mainItems) + '</nav>' +
    '<details class="cb-nav-group cb-ecosystem"' + (ecosystemActive ? ' open' : '') + '>' +
      '<summary class="cb-nav-group-title">HỆ SINH THÁI 247<span class="cb-nav-chevron" aria-hidden="true">⌄</span></summary>' +
      '<nav class="cb-nav">' + makeLinks(ecosystemItems) + '</nav></details>' +
    '<nav class="cb-utility-nav" aria-label="Công cụ và liên hệ">' + makeLinks(utilityItems) + '</nav>';

  const app=document.createElement("div");
  app.id="cuabien-app";
  app.innerHTML=`
    <aside class="cb-sidebar" id="cb-sidebar" aria-label="Điều hướng chính">
      <a class="cb-brand" href="${url("index.html")}">
        <span class="cb-brand-icon">247</span>
        <span class="cb-brand-copy"><b>CUABIEN247</b><small>TRI THỨC • CÔNG NGHỆ</small></span>
      </a>
      ${navHtml}
      <div class="cb-sidebar-bottom">CuaBien247<br>Không gian chia sẻ kiến thức và tài liệu kỹ thuật.</div>
    </aside>
    <div class="cb-sidebar-backdrop" aria-hidden="true"></div>
    <div class="cb-workspace">
      <header class="cb-topbar">
        <button class="cb-mobile-toggle" type="button" aria-label="Mở danh mục" aria-expanded="false" aria-controls="cb-sidebar">☰</button>
        <div class="cb-page-heading-wrap"><span class="cb-eyebrow">CUABIEN247 · HỆ SINH THÁI TRI THỨC 247</span><h1>${esc(title)}</h1></div>
        <span class="cb-topbar-note">Chia sẻ kiến thức · Kết nối cộng đồng</span>
      </header>
      <main class="cb-content-area"><div class="cb-content-card"><div id="cb-page-content"></div></div></main>
      <footer class="cb-footer"><p><strong>CuaBien247</strong> · Chia sẻ kiến thức và kết nối cộng đồng</p></footer>
    </div>
  `;

  const page=app.querySelector("#cb-page-content");
  while(document.body.firstChild) page.appendChild(document.body.firstChild);
  document.body.appendChild(app);
  document.body.dataset.cuabienShell="ready";

  const toggle=app.querySelector(".cb-mobile-toggle");
  const backdrop=app.querySelector(".cb-sidebar-backdrop");
  const closeMenu=()=>{app.classList.remove("cb-menu-open");toggle.setAttribute("aria-expanded","false")};
  toggle.addEventListener("click",()=>{
    const open=app.classList.toggle("cb-menu-open");
    toggle.setAttribute("aria-expanded",String(open));
  });
  backdrop.addEventListener("click",closeMenu);
  app.querySelectorAll(".cb-sidebar a").forEach(link=>link.addEventListener("click",closeMenu));

  const homeUrl = new URL("index.html", root);
  let currentPageUrl = new URL(location.href);
  const routeStyles = () => document.head.querySelectorAll("[data-cb-route-style]");
  const rewriteAssetUrl = (value, base) => {
    const raw = String(value || "").trim();
    if (!raw || raw.startsWith("#") || /^(?:data:|blob:|https?:|\/\/|mailto:|tel:|javascript:)/i.test(raw)) return raw;
    try { return new URL(raw, base).href; } catch (_) { return raw; }
  };
  const rewriteCssUrls = (css, base) => String(css)
    .replace(/url\((\s*)(['"]?)(.*?)\2(\s*)\)/gi, (match, before, quote, value, after) => "url(" + before + quote + rewriteAssetUrl(value, base) + quote + after)
    .replace(/@import\s+(['"])(.*?)\1/gi, (match, quote, value) => "@import " + quote + rewriteAssetUrl(value, base) + quote);
  const rewritePageAssets = (container, base) => {
    container.querySelectorAll("[href],[src],[poster],[action],[srcset],[style]").forEach(node => {
      ["href","src","poster","action"].forEach(attr => {
        if (node.hasAttribute(attr)) node.setAttribute(attr, rewriteAssetUrl(node.getAttribute(attr), base));
      });
      if (node.hasAttribute("srcset")) {
        const value = node.getAttribute("srcset").split(",").map(part => {
          const bits = part.trim().split(/\s+/);
          bits[0] = rewriteAssetUrl(bits[0], base);
          return bits.join(" ");
        }).join(", ");
        node.setAttribute("srcset", value);
      }
      if (node.hasAttribute("style")) node.setAttribute("style", rewriteCssUrls(node.getAttribute("style"), base));
    });
  };
  const updateNavigation = destination => {
    app.querySelectorAll(".cb-sidebar a[href]").forEach(link => {
      const href = new URL(link.href, root);
      const active = href.origin === destination.origin && href.pathname.toLowerCase() === destination.pathname.toLowerCase();
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  const updatePageHeading = pageTitle => {
    const cleanTitle = String(pageTitle || "CuaBien247").replace(/\s*[|–-]\s*CuaBien247.*$/i, "").trim() || "CuaBien247";
    document.title = cleanTitle + " | CuaBien247";
    const headingNode = app.querySelector(".cb-page-heading-wrap h1");
    if (headingNode) headingNode.textContent = cleanTitle;
  };
  const runPageScripts = async (sourceDocument, base) => {
    const scripts = Array.from(sourceDocument.querySelectorAll("script")).filter(oldScript => {
      if (oldScript.type === "application/ld+json" || oldScript.type === "application/json") return false;
      return !/site-shell\.js(?:[?#]|$)/i.test(oldScript.getAttribute("src") || "");
    });
    for (const oldScript of scripts) {
      const script = document.createElement("script");
      Array.from(oldScript.attributes).forEach(attr => {
        if (attr.name !== "src" && attr.name !== "async" && attr.name !== "defer") script.setAttribute(attr.name, attr.value);
      });
      if (oldScript.src) {
        script.src = rewriteAssetUrl(oldScript.getAttribute("src"), base);
        script.async = false;
        await new Promise(resolve => {
          script.onload = resolve;
          script.onerror = resolve;
          document.body.appendChild(script);
        });
      } else {
        script.textContent = oldScript.textContent;
        document.body.appendChild(script);
        if (script.type === "module") await new Promise(resolve => {
          script.onload = resolve;
          script.onerror = resolve;
        });
      }
      script.dataset.cbRouteScript = "true";
    }
  };
  const loadPage = async (destination, options = {}) => {
    const push = options.push !== false;
    if (destination.origin !== root.origin) return;
    const rootPath = root.pathname.endsWith("/") ? root.pathname : root.pathname + "/";
    if (!destination.pathname.startsWith(rootPath)) return;
    page.setAttribute("aria-busy", "true");
    const previousContent = page.innerHTML;
    try {
      const response = await fetch(destination.href, { credentials: "same-origin" });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const html = await response.text();
      const sourceDocument = new DOMParser().parseFromString(html, "text/html");
      if (!sourceDocument.body) throw new Error("Không đọc được nội dung trang");
      const fragment = document.createDocumentFragment();
      const bodyClone = sourceDocument.body.cloneNode(true);
      bodyClone.querySelectorAll("script").forEach(node => node.remove());
      rewritePageAssets(bodyClone, destination);
      while (bodyClone.firstChild) fragment.appendChild(bodyClone.firstChild);

      routeStyles().forEach(node => node.remove());
      sourceDocument.head.querySelectorAll('link[rel="stylesheet"],style').forEach(sourceStyle => {
        const node = sourceStyle.cloneNode(true);
        node.dataset.cbRouteStyle = "true";
        if (node.tagName === "LINK") node.href = rewriteAssetUrl(sourceStyle.getAttribute("href"), destination);
        else node.textContent = rewriteCssUrls(node.textContent, destination);
        document.head.appendChild(node);
      });

      document.querySelectorAll("script[data-cb-route-script]").forEach(node => node.remove());
      page.replaceChildren(fragment);
      currentPageUrl = new URL(destination.href);
      updatePageHeading(sourceDocument.title);
      updateNavigation(destination);
      closeMenu();
      await runPageScripts(sourceDocument, destination);

      if (push) {
        const relative = destination.pathname.slice(rootPath.length) + destination.search;
        history.pushState({ cuabienPage: destination.href }, "", root.pathname + "#/" + relative);
      }
      const firstHeading = page.querySelector("h1,.page-title,.featured-title");
      if (firstHeading) firstHeading.classList.add("cb-page-heading");
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch (error) {
      page.innerHTML = previousContent;
      console.error("CuaBien247 SPA navigation error:", error);
      const notice = document.createElement("p");
      notice.className = "cb-navigation-error";
      notice.textContent = "Không thể tải nội dung này. Vui lòng thử lại. (" + error.message + ")";
      page.prepend(notice);
    } finally {
      page.removeAttribute("aria-busy");
    }
  };

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest && event.target.closest("a[href]");
    if (!anchor || anchor.hasAttribute("download")) return;
    const explicitTarget = anchor.getAttribute("target");
    if (explicitTarget && explicitTarget.toLowerCase() !== "_self") return;
    const rawHref = anchor.getAttribute("href") || "";
    // Hash routes must be handled explicitly; otherwise the browser appends them
    // to whichever legacy HTML page is currently in the address bar.
    if (rawHref.startsWith("#/")) {
      event.preventDefault();
      loadPage(new URL(rawHref.slice(2), root));
      return;
    }
    const destination = new URL(anchor.href, document.baseURI);
    const rootPath = root.pathname.endsWith("/") ? root.pathname : root.pathname + "/";
    if (destination.origin !== root.origin || !destination.pathname.startsWith(rootPath)) return;
    if (!/\.(?:htm|html)$/i.test(destination.pathname)) return;
    event.preventDefault();
    loadPage(destination);
  });
  window.addEventListener("popstate", () => {
    const saved = history.state && history.state.cuabienPage;
    loadPage(saved ? new URL(saved) : homeUrl, { push: false });
  });

  const initialRoute = location.hash.startsWith("#/") ? new URL(location.hash.slice(2), root) : null;
  const initialRelative = currentPageUrl.pathname.startsWith(root.pathname)
    ? currentPageUrl.pathname.slice(root.pathname.length) + currentPageUrl.search
    : "";
  const canonicalRoute = initialRoute || (initialRelative && !/^index[.]html$/i.test(initialRelative) ? new URL(initialRelative, root) : null);
  const initialHash = canonicalRoute ? "#/" + canonicalRoute.pathname.slice(root.pathname.length) + canonicalRoute.search : "";
  history.replaceState({ cuabienPage: (canonicalRoute || homeUrl).href }, "", root.pathname + initialHash);
  if (canonicalRoute && canonicalRoute.href !== currentPageUrl.href) loadPage(canonicalRoute, { push: false });
  else {
    const heading=page.querySelector("h1,.page-title,.featured-title");
    if(heading) heading.classList.add("cb-page-heading");
    updateNavigation(currentPageUrl);
  }
  const heading=page.querySelector("h1,.page-title,.featured-title");
  if(heading) heading.classList.add("cb-page-heading");
})();