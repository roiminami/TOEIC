/**
 * 3D本棚 & フロントコンソール 統合設定 (books.js)
 */
const my3DBooksDataset = [
    {
        bookId: "progress",
        enabled: true,
        title: "学習履歴",
        typeTag: "履歴・分析",
        author: "SYSTEM",
        slogan: "弱点を可視化し克服。",
        sloganColor: "text-amber-600 font-extrabold",
        coverBg: "#1c1a16",
        coverBorder: "#967633",
        backBg: "#282520",
        spineBg: "#12100e",
        initLeft: "20%",
        initTop: "2%",
        scopeCode: "HISTORY",
        lockBadgeStyle: "bg-amber-600/20 text-amber-600 border border-amber-600/30",
        dotColor: "bg-amber-600 shadow-amber-600/50"
    },
    {
        bookId: "gold",
        enabled: true,
        title: "金フレーズ暗記道場",
        typeTag: "新形式対応",
        author: "TOEIC GOLD",
        slogan: "最新・最強。",
        sloganColor: "text-red-600",
        coverBg: "#b59247",
        coverBorder: "#967633",
        backBg: "#a0803b",
        spineBg: "#8c6e30",
        initLeft: "40%",
        initTop: "2%",
        scopeCode: "GOLD",
        lockBadgeStyle: "bg-amber-500/20 text-amber-700 border border-amber-500/30",
        dotColor: "bg-amber-500 shadow-amber-500/50"
    },
    {
        bookId: "Part5",
        enabled: true, // config.js に id 1001〜1010（data/p0001-0010.js〜p0091-0100.js）収録済み
        title: "Part 5（全2000問中100問収録）",
        typeTag: "文法・語彙",
        author: "TOEIC 990",
        slogan: "頂点を極めよ。",
        sloganColor: "text-neutral-500",
        coverBg: "#1a202c",
        coverBorder: "#2d3748",
        backBg: "#2d3748",
        spineBg: "#111827",
        initLeft: "60%",
        initTop: "2%",
        scopeCode: "PART5",
        lockBadgeStyle: "bg-neutral-800/20 text-neutral-800 border border-neutral-800/30",
        dotColor: "bg-neutral-800 shadow-neutral-800/50"
    },
    {
        bookId: "xueda-cocreate",
        enabled: true,
        title: "学搭共創",
        typeTag: "難語強化",
        author: "FocusLink",
        slogan: "学びを繋ぎ共創する。",
        sloganColor: "text-teal-700",
        coverBg: "#0F766E",
        coverBorder: "#14B8A6",
        backBg: "#115E59",
        spineBg: "#134E4A",
        initLeft: "20%",
        initTop: "22%",
        scopeCode: "COCREATE",
        lockBadgeStyle: "bg-cyan-500/20 text-cyan-800 border border-cyan-500/40",
        dotColor: "bg-cyan-500 shadow-cyan-500/50"
    }
];

function escapeBookText(value) {
    if (window.MinamiCommon && typeof window.MinamiCommon.escapeHtml === 'function') {
        return window.MinamiCommon.escapeHtml(value);
    }
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
}

function render3DBooks() {
    const wrapper = document.getElementById('deskAssetWrapper');
    if (!wrapper) return;

    const existing = wrapper.querySelectorAll('.book-3d-space');
    existing.forEach((el) => el.remove());

    my3DBooksDataset.forEach((book) => {
        const isEnabled = book.enabled !== false;
        const bookContainer = document.createElement('div');
        bookContainer.className = `book-3d-space${isEnabled ? '' : ' is-disabled'}`;
        bookContainer.style.left = book.initLeft;
        bookContainer.style.top = book.initTop;
        bookContainer.dataset.bookId = book.bookId;
        bookContainer.setAttribute('role', 'button');
        bookContainer.setAttribute('tabindex', isEnabled ? '0' : '-1');
        bookContainer.setAttribute('aria-disabled', String(!isEnabled));
        bookContainer.setAttribute('aria-pressed', 'false');
        bookContainer.setAttribute(
            'aria-label',
            isEnabled ? `${book.title} を表示` : `${book.title}（準備中）`
        );

        bookContainer.innerHTML = `
            <div class="book-3d-box">
                <div class="book-ambient-shadow"></div>
                <div class="book-face front flex flex-col justify-between p-1 overflow-hidden select-none" style="background: ${escapeBookText(book.coverBg)}; border: 1px solid ${escapeBookText(book.coverBorder)};">
                    <div class="self-center text-[4.5px] text-amber-950/90 font-black border border-dashed border-amber-950/40 rounded px-0.5 book-tag-scale bg-amber-100/80 leading-none">${escapeBookText(book.typeTag)}</div>
                    <div class="flex flex-col items-center my-auto tracking-tighter w-full px-0.5">
                        <span class="text-[8.5px] font-black text-white bg-slate-900/90 px-1 py-0.5 rounded shadow-sm my-0.5 leading-tight tracking-normal text-center block break-words w-full">${escapeBookText(book.title)}</span>
                        <span class="text-[4.5px] text-white/75 font-bold scale-75 leading-none mt-0.5">${escapeBookText(book.author)}</span>
                    </div>
                    <div class="bg-white -mx-1 -mb-1 p-0.5 text-center border-t border-amber-950/20 shrink-0">
                        <span class="text-[5px] font-black ${escapeBookText(book.sloganColor)} block scale-90 tracking-wide truncate">${escapeBookText(book.slogan)}</span>
                    </div>
                </div>
                <div class="book-face back" style="background: ${escapeBookText(book.backBg)};"></div>
                <div class="book-face spine" style="background: ${escapeBookText(book.spineBg)};"></div>
                <div class="book-face page-right"></div>
                <div class="book-face page-top"></div>
                <div class="book-face page-bottom"></div>
            </div>
        `;

        const activate = () => {
            if (!isEnabled) {
                if (window.MinamiCommon && typeof window.MinamiCommon.showCustomAlert === 'function') {
                    window.MinamiCommon.showCustomAlert('準備中', `「${book.title}」は現在収録準備中です。`, 'info');
                }
                return;
            }
            window.syncBookVisuals(book.bookId);
            if (typeof window.setBookFilter === 'function') {
                window.setBookFilter(book.bookId, { fromUserClick: true });
            }
        };

        bookContainer.addEventListener('click', (e) => {
            e.preventDefault();
            activate();
        });
        bookContainer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
            }
        });

        wrapper.appendChild(bookContainer);
    });
}

window.syncBookVisuals = function (activeBookId) {
    const books = document.querySelectorAll('.book-3d-space');
    books.forEach((b) => {
        const isAll = !activeBookId || activeBookId === 'all';
        const isActive = b.dataset.bookId === activeBookId;
        b.classList.toggle('is-selected', !isAll && isActive);
        b.classList.toggle('is-dimmed', !isAll && !isActive);
        b.setAttribute('aria-pressed', String(!isAll && isActive));
    });
};

window.resetBookVisuals = function () {
    window.syncBookVisuals('all');
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        render3DBooks();
    });
} else {
    render3DBooks();
}