(() => {
    const contentRoot = document.querySelector('site-shell [slot="page-content"]') || document.body;
    if (!contentRoot) {
        return;
    }

    const style = document.createElement('style');
    style.textContent = `
        :root {
            --primary: #2563eb;
            --primary-hover: #1d4ed8;
            --bg-card: #f8fafc;
            --text-dark: #1e293b;
            --text-muted: #64748b;
            --border: #e2e8f0;
            --radius: 10px;
        }
        *, *::before, *::after { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 20px;
            background: #fff;
            color: var(--text-dark);
            font: 14.5px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .schematic-catalog { min-width: 0; }
        .page-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 12px;
            border-bottom: 2px solid #eff6ff;
        }
        .page-title {
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--text-dark);
            font-size: 20px;
            font-weight: 700;
        }
        .btn-back {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 7px 14px;
            border: 1px solid #bfdbfe;
            border-radius: 999px;
            background: #eff6ff;
            color: var(--primary);
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            transition: all .2s ease;
        }
        .btn-back:hover { background: var(--primary); color: #fff; }
        .catalog-search {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
        }
        .catalog-search input {
            flex: 1;
            min-width: 0;
            padding: 10px 14px;
            border: 1px solid var(--border);
            border-radius: 999px;
            font: inherit;
        }
        .catalog-search input:focus {
            outline: 2px solid #bfdbfe;
            border-color: var(--primary);
        }
        .catalog-search p {
            margin: 0;
            color: var(--text-muted);
            font-size: 12.5px;
            white-space: nowrap;
        }
        .doc-list { display: flex; flex-direction: column; gap: 12px; }
        .doc-card {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            padding: 14px 18px;
            border: 1px solid var(--border);
            border-radius: var(--radius);
            background: var(--bg-card);
            transition: all .2s ease;
        }
        .doc-card:hover {
            border-color: var(--primary);
            background: #fff;
            box-shadow: 0 4px 12px rgba(37, 99, 235, .08);
            transform: translateY(-2px);
        }
        .doc-card[hidden], .schematic-card[hidden] { display: none !important; }
        .doc-left { display: flex; align-items: center; gap: 14px; flex: 1; min-width: 0; }
        .file-badge {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            flex-shrink: 0;
            border-radius: 8px;
            background: #eff6ff;
            color: var(--primary);
            font-size: 12px;
            font-weight: 700;
        }
        .doc-info { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
        .doc-title { color: var(--text-dark); font-size: 15px; font-weight: 700; overflow-wrap: anywhere; }
        .doc-meta { color: var(--text-muted); font-size: 12px; }
        .btn-download {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 9px 18px;
            border-radius: 999px;
            background: var(--primary);
            color: #fff;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            white-space: nowrap;
            transition: background .2s ease;
        }
        .btn-download:hover { background: var(--primary-hover); }
        .catalog-empty { margin: 18px 0; color: var(--text-muted); }
        @media (max-width: 640px) {
            body { padding: 12px; }
            .catalog-search { align-items: stretch; flex-direction: column; gap: 6px; }
            .doc-card { align-items: flex-start; flex-direction: column; gap: 12px; }
            .btn-download { width: 100%; }
        }
    `;
    document.head.append(style);

    function normalizeSearchText(text) {
        return text.normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLocaleLowerCase('vi')
            .replace(/đ/g, 'd');
    }

    function addSearch(list, cardSelector, itemName, placeholder) {
        const toolbar = document.createElement('div');
        toolbar.className = 'catalog-search';

        const input = document.createElement('input');
        input.type = 'search';
        input.placeholder = placeholder;
        input.setAttribute('aria-label', placeholder);

        const count = document.createElement('p');
        count.setAttribute('aria-live', 'polite');
        toolbar.append(input, count);
        list.parentNode.insertBefore(toolbar, list);

        const emptyState = document.createElement('p');
        emptyState.className = 'catalog-empty';
        emptyState.hidden = true;
        emptyState.textContent = 'Không tìm thấy mục phù hợp.';
        list.after(emptyState);

        const cards = Array.from(list.querySelectorAll(cardSelector));
        function filterCards() {
            const query = normalizeSearchText(input.value.trim());
            let visibleCount = 0;

            for (const card of cards) {
                const matches = normalizeSearchText(card.textContent).includes(query);
                card.hidden = !matches;
                if (matches) visibleCount++;
            }

            count.textContent = `Hiển thị ${visibleCount}/${cards.length} ${itemName}`;
            emptyState.hidden = visibleCount > 0;
        }

        input.addEventListener('input', filterCards);
        filterCards();
    }

    const schematicGrid = contentRoot.querySelector('.schematic-grid');
    if (schematicGrid) {
        addSearch(schematicGrid, '.schematic-card', 'danh mục', 'Tìm sơ đồ hoặc loại thiết bị...');
        return;
    }

    const pageTitles = {
        'Schematic Amply': '🔊 Sơ đồ mạch điện Amply',
        'Schematic_Beptu': '🍳 Sơ đồ mạch điện Bếp từ',
        'Schematic Mainboard': '🖥️ Sơ đồ Mainboard PC',
        'Schematic ATX': '🔌 Sơ đồ mạch nguồn ATX',
        'Schematic Nguồn Xung': '⚡ Sơ đồ mạch nguồn xung',
        'Schematic TV': '📺 Sơ đồ nguyên lý TV',
        'Schematic Midea': '🍳 Sơ đồ bếp từ Midea',
        'Bep Tu Noi Dia Trung Quoc': '🍳 Sơ đồ bếp từ nội địa Trung Quốc',
        'Index of /Tai_Lieu/Dien_Tu/Bep_Tu/Midea/': '🍳 Sơ đồ bếp từ Midea'
    };
    const pageTitle = pageTitles[document.title.trim()] || `🔌 ${document.title.trim()}`;
    const titleOverrides = [
        ['h83v5th5hgw9qsk', 'Tổng hợp các mạch nguồn bếp từ'],
        ['b1jnft53bf6adft', 'Mạch điện bếp Supor'],
        ['6ax4bskfc4pz9ho', 'Sơ đồ TV Samsung UA43J5500AK'],
        ['hi9h4g2gtbxr3t0', 'Sơ đồ TV LG 49 inch'],
        ['nguonbeptu_viper12a.jpg', 'Mạch nguồn bếp từ dùng IC Viper12A'],
        ['kanguru.jpg', 'Bếp từ Kangaroo'],
        ['cti613ehst.pdf', 'Sơ đồ bếp từ Samsung CTI613EHST'],
        ['/bep_tu/midea/midea.htm', 'Tổng hợp sơ đồ các loại bếp từ Midea'],
        ['/bep_tu/midea.htm', 'Bếp từ Midea']
    ];

    function resolveLink(rawHref, pageTitleKey) {
        if (location.protocol === 'file:' && rawHref.startsWith('/Tai_Lieu/')) {
            const siteRoot = `${location.href.split('/Tai_Lieu/')[0]}/`;
            return new URL(rawHref.slice(1), siteRoot);
        }

        if (pageTitleKey === 'Schematic Mainboard' && /2\.Kh/i.test(rawHref)) {
            return new URL(
                'Schematic_Mainboard/2.Kh%E1%BB%91i%20ngu%E1%BB%93n%20c%E1%BA%A5p%20tr%C6%B0%E1%BB%9Bc%20v%C3%A0%20ngu%E1%BB%93n%20k%C3%ADch.pdf',
                location.href
            );
        }

        return new URL(rawHref, location.href);
    }

    const pageTitleKey = document.title.trim();
    const entriesByHref = new Map();
    for (const sourceLink of contentRoot.querySelectorAll('a[href]')) {
        const rawHref = sourceLink.getAttribute('href').trim();
        if (!rawHref || /^(?:javascript:|#)/i.test(rawHref)) {
            continue;
        }

        const url = resolveLink(rawHref, pageTitleKey);
        if (url.hostname === 'mediafire.com' || url.hostname.endsWith('.mediafire.com')) {
            url.protocol = 'https:';
        }

        let title = sourceLink.textContent.replace(/\s+/g, ' ').trim().replace(/^[+\-–—]\s*/, '');
        title = title.replace(/^(?:So Do Mach Amply|ATX)\//i, '').replace(/\.(?:pdf|docx?|rar|zip|jpe?g|png|gif|html?)$/i, '');
        const override = titleOverrides.find(([key]) => url.href.toLowerCase().includes(key));
        if (override) {
            title = override[1];
        } else if (pageTitleKey === 'Schematic Mainboard' && /2\.kh/i.test(rawHref)) {
            title = 'Khối nguồn cấp trước và nguồn kích';
        }

        if (!title) {
            title = url.pathname.split('/').pop();
        }

        const target = sourceLink.getAttribute('target') || document.querySelector('base')?.getAttribute('target') || '';
        const entry = entriesByHref.get(url.href);
        if (entry) {
            if (title.length > entry.title.length) {
                entry.title = title;
            }
            continue;
        }

        entriesByHref.set(url.href, { href: url.href, title, target });
    }

    const entries = Array.from(entriesByHref.values());
    if (!entries.length) {
        return;
    }

    const backLinks = [
        ['/Bep_Tu/Midea/Midea.htm', '../Midea.htm'],
        ['/Bep_Tu/Trung_Quoc/Fushibao.htm', '../../Schematic/Bep_Tu.htm'],
        ['/Bep_Tu/Midea.htm', '../Schematic/Bep_Tu.htm']
    ];
    const backHref = backLinks.find(([suffix]) => location.pathname.endsWith(suffix))?.[1] || '../So%20Do%20Mach%20Dien.htm';

    const page = document.createElement('main');
    page.className = 'schematic-catalog';

    const header = document.createElement('div');
    header.className = 'page-header';
    const heading = document.createElement('h1');
    heading.className = 'page-title';
    heading.textContent = pageTitle;

    const back = document.createElement('a');
    back.className = 'btn-back';
    back.href = backHref;
    back.target = '_self';
    back.textContent = '← Quay lại kho sơ đồ';
    header.append(heading, back);

    const list = document.createElement('div');
    list.className = 'doc-list';

    for (const entry of entries) {
        const typeMatch = entry.href.match(/\.(pdf|docx?|pptx?|xlsx?|rar|zip|jpe?g|png|gif|webp|html?)(?:\/file)?(?:[?#].*)?$/i);
        const fileType = typeMatch ? typeMatch[1].toUpperCase() : 'LINK';

        const card = document.createElement('div');
        card.className = 'doc-card';

        const left = document.createElement('div');
        left.className = 'doc-left';

        const badge = document.createElement('div');
        badge.className = 'file-badge';
        badge.textContent = fileType;
        badge.setAttribute('aria-hidden', 'true');

        const info = document.createElement('div');
        info.className = 'doc-info';

        const title = document.createElement('h2');
        title.className = 'doc-title';
        title.textContent = entry.title;

        const meta = document.createElement('div');
        meta.className = 'doc-meta';
        meta.textContent = `📄 Định dạng: ${fileType}`;
        info.append(title, meta);
        left.append(badge, info);

        const link = document.createElement('a');
        link.className = 'btn-download';
        link.href = entry.href;
        link.textContent = /\.(?:html?)$/i.test(entry.href) ? 'Mở danh mục' : '📥 Mở tài liệu';
        if (entry.target) {
            link.target = entry.target;
        }
        if (link.target === '_blank') {
            link.rel = 'noopener noreferrer';
        }

        card.append(left, link);
        list.append(card);
    }

    page.append(header, list);
    contentRoot.replaceChildren(page);
    document.title = `${pageTitle.replace(/^[^\s]+\s/, '')} | CuaBien247`;
    addSearch(list, '.doc-card', 'tài liệu', 'Tìm theo tên sơ đồ hoặc model...');
})();
