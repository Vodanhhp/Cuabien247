(() => {
    const scriptUrl = document.currentScript && document.currentScript.src;
    if (!scriptUrl || !document.body || document.querySelector("site-shell")) {
        return;
    }

    const siteRoot = new URL(".", scriptUrl);
    const pageUrl = (path) => new URL(path, siteRoot).href;
    const host = document.createElement("site-shell");
    const pageContent = document.createElement("div");
    pageContent.slot = "page-content";

    const sharedStyle = document.createElement("style");
    sharedStyle.textContent = `
        body {
            margin: 0;
            color: #1e293b;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        site-shell [slot="page-content"] a:focus-visible {
            outline: 2px solid #93c5fd;
            outline-offset: 3px;
            border-radius: 4px;
        }
        site-shell [slot="page-content"] .site-clickable-card {
            cursor: pointer;
            transition: border-color .2s ease, box-shadow .2s ease;
        }
        site-shell [slot="page-content"] .site-clickable-card:hover,
        site-shell [slot="page-content"] .site-clickable-card:focus-within {
            border-color: #93c5fd;
            box-shadow: 0 4px 12px rgba(37, 99, 235, .10);
        }
        @media (prefers-reduced-motion: reduce) {
            site-shell [slot="page-content"] .site-clickable-card { transition: none; }
        }
    `;
    document.head.append(sharedStyle);

    while (document.body.firstChild) {
        pageContent.appendChild(document.body.firstChild);
    }

    const cardClassPattern = /(?:^|[-_])(?:card|item|tile|lesson|sheet)(?:$|[-_])/i;
    for (const element of pageContent.querySelectorAll("[class]")) {
        if (!Array.from(element.classList).some((name) => cardClassPattern.test(name))) {
            continue;
        }

        const links = element.querySelectorAll("a[href]");
        const controls = element.querySelector("button, input, select, textarea, summary, [contenteditable='true']");
        if (links.length === 1 && !controls) {
            element.classList.add("site-clickable-card");
        }
    }

    host.appendChild(pageContent);
    document.body.appendChild(host);

    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `
        <style>
            :host {
                --primary: #2563eb;
                --primary-hover: #1d4ed8;
                --dark-nav: #0f172a;
                --bg-page: #f1f5f9;
                --bg-card: #ffffff;
                --text-dark: #1e293b;
                --text-muted: #64748b;
                --border: #e2e8f0;
                display: block;
                min-height: 100vh;
                background: var(--bg-page);
                color: var(--text-dark);
                font: 14px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            }
            *, *::before, *::after { box-sizing: border-box; }
            a { color: inherit; text-decoration: none; }
            .site-header { background: var(--bg-card); border-bottom: 1px solid var(--border); }
            .header-inner {
                max-width: 1280px;
                margin: 0 auto;
                padding: 14px 16px;
            }
            .banner-box { display: block; max-height: 150px; overflow: hidden; }
            .banner-box img { display: block; width: 100%; max-height: 150px; object-fit: cover; }
            .navbar {
                position: sticky;
                top: 0;
                z-index: 10;
                background: var(--dark-nav);
                color: #f8fafc;
                box-shadow: 0 4px 12px rgba(0,0,0,.15);
            }
            .nav-inner {
                max-width: 1280px;
                margin: 0 auto;
                padding: 0 16px;
            }
            .mobile-toggle {
                display: none;
                width: 100%;
                margin: 8px 0;
                padding: 10px 16px;
                border: 1px solid #334155;
                border-radius: 6px;
                background: transparent;
                color: inherit;
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
            .nav-list {
                display: flex;
                align-items: center;
                gap: 6px;
                margin: 0;
                padding: 0;
                list-style: none;
            }
            .nav-item { position: relative; }
            .nav-link {
                display: flex;
                align-items: center;
                gap: 6px;
                padding: 14px 16px;
                border: 0;
                border-radius: 6px;
                background: transparent;
                color: inherit;
                font: inherit;
                font-weight: 600;
                cursor: pointer;
            }
            .nav-link:hover, .nav-link:focus-visible { background: rgba(255,255,255,.1); color: #60a5fa; }
            .dropdown {
                position: absolute;
                top: 100%;
                left: 0;
                z-index: 11;
                min-width: 250px;
                margin: 0;
                padding: 8px;
                border: 1px solid var(--border);
                border-radius: 10px;
                background: #fff;
                box-shadow: 0 10px 30px rgba(0,0,0,.15);
                color: var(--text-dark);
                list-style: none;
            }
            .dropdown a { display: block; padding: 10px 12px; border-radius: 6px; }
            .dropdown a:hover, .dropdown a:focus-visible { background: #eff6ff; color: var(--primary); }
            .main-container {
                display: grid;
                grid-template-columns: minmax(0, 1fr) 300px;
                align-items: start;
                gap: 20px;
                max-width: 1280px;
                margin: 20px auto;
                padding: 0 16px;
            }
            .content-card, .widget {
                min-width: 0;
                border: 1px solid var(--border);
                border-radius: 12px;
                background: var(--bg-card);
                box-shadow: 0 4px 6px -1px rgba(0,0,0,.05), 0 2px 4px -2px rgba(0,0,0,.05);
            }
            .content-card { overflow-x: auto; padding: 18px; }
            .right-sidebar { display: flex; flex-direction: column; gap: 16px; }
            .widget { padding: 16px; }
            .widget-title {
                margin: 0 0 12px;
                padding-bottom: 8px;
                border-bottom: 2px solid #eff6ff;
                font-size: 14px;
                font-weight: 700;
            }
            .tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
            .tool-btn {
                display: flex;
                min-height: 76px;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 10px 6px;
                border: 1px solid var(--border);
                border-radius: 8px;
                background: #f8fafc;
                text-align: center;
                font-size: 13px;
                font-weight: 600;
            }
            .tool-btn:hover { border-color: var(--primary); background: #eff6ff; color: var(--primary); }
            .tool-btn span { margin-bottom: 4px; font-size: 20px; }
            .sidebar-card { display: block; overflow: hidden; border: 1px solid var(--border); border-radius: 8px; }
            .sidebar-card img { display: block; width: 100%; }
            .site-footer {
                margin-top: 30px;
                padding: 24px 16px;
                background: var(--dark-nav);
                color: #94a3b8;
                text-align: center;
                font-size: 13px;
            }
            .site-footer p { margin: 4px 0; }
            .site-footer a { color: #60a5fa; }
            @media (max-width: 960px) {
                .main-container { grid-template-columns: minmax(0, 1fr); }
            }
            @media (max-width: 768px) {
                .nav-inner { padding: 0 12px; }
                .mobile-toggle { display: block; }
                .nav-list { display: none; flex-direction: column; align-items: stretch; padding-bottom: 12px; }
                .nav-list.show { display: flex; }
                .nav-link { width: 100%; padding: 12px 14px; text-align: left; }
                .dropdown {
                    position: static;
                    min-width: 0;
                    margin: 4px 0 0 14px;
                    border: 0;
                    border-left: 2px solid var(--primary);
                    border-radius: 0;
                    background: #1e293b;
                    box-shadow: none;
                    color: #cbd5e1;
                }
                .dropdown a:hover, .dropdown a:focus-visible { background: #334155; color: #fff; }
                .content-card { padding: 12px; }
            }
        </style>
        <header class="site-header">
            <div class="header-inner">
                <a class="banner-box" href="${pageUrl("index.html")}" aria-label="CuaBien247 - Trang chủ">
                    <img src="${pageUrl("Data/Banner/Banner_cuabien.jpg")}" alt="CuaBien247 - Chia sẻ Kiến Thức Online">
                </a>
            </div>
        </header>
        <nav class="navbar" aria-label="Điều hướng chính">
            <div class="nav-inner">
                <button class="mobile-toggle" type="button" aria-expanded="false">☰ Danh mục chuyên mục</button>
                <ul class="nav-list">
                    <li class="nav-item"><a class="nav-link" href="${pageUrl("index.html")}">🏠 Trang chủ</a></li>
                    <li class="nav-item">
                        <details>
                            <summary class="nav-link">📚 Tài liệu ▾</summary>
                            <ul class="dropdown">
                                <li><a href="${pageUrl("Tai_Lieu/Dien_Tu/Dien_Tu_Vi_Mach.htm")}">⚡ Điện Tử - Vi Mạch Số</a></li>
                                <li><a href="${pageUrl("Tai_Lieu/Dien_Tu/Vi_Dieu_Khien/VDK_Arduino.htm")}">🤖 Vi Điều Khiển - Arduino</a></li>
                                <li><a href="${pageUrl("Tai_Lieu/Thiet_Ke_Web/Thiet_Ke_Web.htm")}">🌐 Thiết Kế Web</a></li>
                                <li><a href="${pageUrl("Tai_Lieu/Lap_Trinh/Ngon_Ngu_Lap_Trinh.htm")}">💻 Ngôn Ngữ Lập Trình</a></li>
                                <li><a href="${pageUrl("Tai_Lieu/May_Tinh/TinHoc_Internet_IoT.htm")}">📡 Tin Học, Internet, IoT</a></li>
                                <li><a href="https://eg.cuabien247.com/">🔌 Mạng GPON, Đồng Trục</a></li>
                                <li><a href="${pageUrl("Tai_Lieu/May_Tinh/PC_Thiet_Bi_Ngoai_Vi.htm")}">🖥️ Phần Cứng & Thiết Bị Ngoại Vi</a></li>
                            </ul>
                        </details>
                    </li>
                    <li class="nav-item">
                        <details>
                            <summary class="nav-link">📥 Download ▾</summary>
                            <ul class="dropdown">
                                <li><a href="${pageUrl("Download_Windows.htm")}">🪟 Bộ cài Windows</a></li>
                                <li><a href="${pageUrl("Download_Phanmem.htm")}">🛠️ Phần Mềm Tiện Ích</a></li>
                                <li><a href="${pageUrl("Download_Drivers.htm")}">⚙️ Driver Phần Cứng</a></li>
                                <li><a href="${pageUrl("Download_Hardwares.htm")}">📂 Tài liệu Phần Cứng</a></li>
                                <li><a href="${pageUrl("Download_AntiVirus.htm")}">🛡️ Phần mềm AntiVirus</a></li>
                                <li><a href="${pageUrl("Download_Android.htm")}">📱 Ứng dụng Android</a></li>
                            </ul>
                        </details>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="${pageUrl("Update.htm")}">📝 Bài viết</a></li>
                    <li class="nav-item"><a class="nav-link" href="https://m.baomoi.com/" target="_blank" rel="noopener noreferrer">📰 Tin tức</a></li>
                    <li class="nav-item"><a class="nav-link" href="${pageUrl("LienHe.htm")}">📞 Liên hệ</a></li>
                </ul>
            </div>
        </nav>
        <div class="main-container">
            <div class="content-card"><slot name="page-content"></slot></div>
            <aside class="right-sidebar">
                <section class="widget">
                    <h2 class="widget-title">⚡ Công cụ tra cứu nhanh</h2>
                    <div class="tool-grid">
                        <a class="tool-btn" href="https://www.alldatasheet.com/" target="_blank" rel="noopener noreferrer"><span>🔍</span>AllDatasheet</a>
                        <a class="tool-btn" href="${pageUrl("Marking%20smd.html")}" target="_blank" rel="noopener noreferrer"><span>📟</span>Tra mã SMD</a>
                        <a class="tool-btn" href="${pageUrl("Data/Hinh_Anh/bangmaacsii2.png")}" target="_blank" rel="noopener noreferrer"><span>🔢</span>Bảng mã ASCII</a>
                        <a class="tool-btn" href="https://www.schematicsunlimited.com/" target="_blank" rel="noopener noreferrer"><span>🔌</span>Sơ đồ mạch</a>
                    </div>
                </section>
                <section class="widget">
                    <h2 class="widget-title">📌 Thông tin liên hệ</h2>
                    <a class="sidebar-card" href="${pageUrl("Data/Hinh_Anh/CardVisit_QC.jpg")}" target="_blank" rel="noopener noreferrer">
                        <img src="${pageUrl("Data/Hinh_Anh/CardVisit_QC.jpg")}" alt="Card Visit Tuấn Lương Phạm">
                    </a>
                </section>
            </aside>
        </div>
        <footer class="site-footer">
            <p>Phát triển bởi <a href="${pageUrl("Data/Hinh_Anh/CardVisit_QC.jpg")}" target="_blank" rel="noopener noreferrer">Tuấn Lương Phạm</a> © 2005-2026.</p>
            <p>Giấy phép số: 2287/GP-BC do Bộ Thông tin - Truyền thông cấp ngày 09/11/2012.</p>
        </footer>
    `;

    root.querySelector(".mobile-toggle").addEventListener("click", (event) => {
        const button = event.currentTarget;
        const navList = root.querySelector(".nav-list");
        const isOpen = navList.classList.toggle("show");
        button.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const path = event.composedPath();
        const anchor = path.find((node) => node instanceof HTMLAnchorElement);
        if (!anchor) {
            const card = path.find((node) => node instanceof HTMLElement && node.classList.contains("site-clickable-card"));
            const clickedControl = path.some((node) => node instanceof Element && node.matches("a, button, input, select, textarea, summary, [contenteditable='true']"));
            if (card && !clickedControl) {
                const cardLink = card.querySelector("a[href]");
                if (cardLink) {
                    event.preventDefault();
                    cardLink.click();
                }
            }
            return;
        }

        if (anchor.hasAttribute("download") || anchor.target === "_blank") {
            return;
        }

        const url = new URL(anchor.href, document.baseURI);
        const rootPath = siteRoot.pathname.endsWith("/") ? siteRoot.pathname : `${siteRoot.pathname}/`;
        if (url.origin !== siteRoot.origin || !url.pathname.startsWith(rootPath)) {
            return;
        }

        if (!/\.(?:htm|html)$/i.test(url.pathname)) {
            return;
        }

        const explicitTarget = anchor.getAttribute("target");
        if (explicitTarget && explicitTarget.toLowerCase() !== "_self") {
            return;
        }

        event.preventDefault();
        window.location.assign(url.href);
    }, true);
})();
