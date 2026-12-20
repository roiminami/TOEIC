// ============================================================================
// 南式TOEIC鬼特訓 - 共通ユーティリティ・音声・単語帳 (app-common.js)
// ============================================================================

(function (global) {
    'use strict';

    const WORDBOOK_STORAGE_KEY = 'toeic_my_wordbook_v1';

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));
    }

    function escapeCsv(value) {
        let str = String(value ?? '');
        // 数式インジェクション対策: =, +, -, @, タブ, CR で始まるセル（先頭空白の後も含む）は
        // Excel / Sheets が数式として解釈しうるため、シングルクォートを前置して文字列化する
        if (/^\s*[=+\-@\t\r]/.test(str)) {
            str = `'${str}`;
        }
        return `"${str.replace(/"/g, '""')}"`;
    }

    function dateStamp() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function debounce(fn, wait = 150) {
        let timer = null;
        return function (...args) {
            if (timer) clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), wait);
        };
    }

    function toTimestampMs(value) {
        if (typeof value === 'number' && Number.isFinite(value)) return value;
        const str = String(value ?? '').trim();
        if (!str) return 0;
        if (/^\d+$/.test(str)) {
            const num = Number(str);
            return Number.isFinite(num) ? num : 0;
        }
        const parsed = Date.parse(str);
        return Number.isFinite(parsed) ? parsed : 0;
    }

    function toIsoStringSafe(value, fallbackIso) {
        const ms = toTimestampMs(value);
        if (ms > 0) return new Date(ms).toISOString();
        return fallbackIso || new Date().toISOString();
    }

    function isPlainObject(value) {
        return value !== null && typeof value === 'object' && !Array.isArray(value);
    }

    // JSON文字列を安全に読む。壊れている・プリミティブの場合は fallback
    function safeJsonParse(raw, fallback) {
        try {
            const parsed = JSON.parse(raw);
            return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
        } catch {
            return fallback;
        }
    }

    // localStorage の安全な読み書き（容量不足・プライベートモードでも例外を投げない）。
    // 失敗をユーザーへ知らせるかどうかは呼び出し側（各ページ）の責務。
    // ※ auth.js が setItem / removeItem を監視しているため、toeic_ キーの
    //   書き込みは通常どおりクラウド同期の予約に乗る。
    function safeStorageGet(key) {
        try {
            return localStorage.getItem(key);
        } catch {
            return null;
        }
    }

    function safeStorageSet(key, value) {
        try {
            localStorage.setItem(key, String(value));
            return true;
        } catch {
            return false;
        }
    }

    function safeStorageRemove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch {
            return false;
        }
    }

    function getStoredInt(key) {
        try {
            const parsed = parseInt(localStorage.getItem(key) || '0', 10);
            return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
        } catch {
            return 0;
        }
    }

    function getStoredJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
        } catch {
            return fallback;
        }
    }

    function getInProgressCount(unit) {
        const obj = getStoredJson('toeic_answered_list_' + unit, null);
        if (!obj || Array.isArray(obj)) return 0;
        return Object.keys(obj).length;
    }

    function getMistakeCount(unit) {
        const arr = getStoredJson('toeic_ghost_favorites_' + unit, []);
        if (!Array.isArray(arr)) return 0;
        return new Set(arr).size;
    }

    function shuffleArray(list) {
        const arr = Array.isArray(list) ? [...list] : [];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    function refreshIcons() {
        if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
            lucide.createIcons();
        }
    }

    let focusLinkBarObserved = false;

    function syncFocusLinkBarHeight() {
        const applyHeight = () => {
            const bar = document.getElementById('focuslink-global-bar');
            const h = bar ? Math.ceil(bar.getBoundingClientRect().height) : 0;
            document.documentElement.style.setProperty('--fl-bar-height', `${h}px`);
            return bar;
        };

        const observe = (bar) => {
            if (focusLinkBarObserved) return;
            focusLinkBarObserved = true;
            if (typeof ResizeObserver !== 'undefined') {
                new ResizeObserver(applyHeight).observe(bar);
            }
            window.addEventListener('resize', applyHeight);
        };

        const existing = applyHeight();
        if (existing) {
            observe(existing);
            return;
        }

        const mo = new MutationObserver(() => {
            const mounted = applyHeight();
            if (mounted) {
                mo.disconnect();
                observe(mounted);
            }
        });
        mo.observe(document.body, { childList: true });
        setTimeout(() => mo.disconnect(), 10000);
    }

    function bindLoginModalEvents() {
        const loginModal = document.getElementById('login-modal');
        if (!loginModal || loginModal.dataset.bound === '1') return;
        loginModal.dataset.bound = '1';

        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal && typeof global.closeLoginModal === 'function') {
                global.closeLoginModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !loginModal.classList.contains('hidden')) {
                if (typeof global.closeLoginModal === 'function') {
                    global.closeLoginModal();
                }
            }
        });
    }

    function maskAnswerInText(text, answer) {
        const raw = String(text ?? '');
        const target = String(answer ?? '').trim();
        if (!raw || !target) return raw;
        const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const left = /^\w/.test(target) ? '\\b' : '';
        const right = /\w$/.test(target) ? '\\b' : '';
        return raw.replace(new RegExp(`${left}${escaped}${right}`, 'gi'), '_____');
    }

    function normalizeWordKey(word) {
        return String(word ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
    }

    function makeWordbookId(index = 0) {
        return `wb_${Date.now()}_${index}_${Math.random().toString(36).slice(2, 7)}`;
    }

    /**
     * test.html / wordbook.html 双方の旧スキーマ揺れを完全吸収して正規化する
     */
    function normalizeWordbookEntry(raw, index = 0, resolveBook = null) {
        if (!raw || typeof raw !== 'object') return null;
        const word = String(raw.word ?? raw.term ?? raw.headword ?? raw.answer ?? '').trim().replace(/\s+/g, ' ');
        if (!word) return null;

        const nowIso = new Date().toISOString();
        const unit = String(raw.unit ?? '').trim();
        const resolvedBook = typeof resolveBook === 'function' ? resolveBook(unit) : '';

        // 旧 test.html キー (correctCount/wrongCount) と wordbook.html キー (drillCorrect/drillAttempts) を統合。
        // 両スキーマ併記の保存では同値になるため max で二重計上にならず、
        // 片側だけ進んだデータ（旧画面での特訓等）も取りこぼさない
        const oldCorrect = Math.max(0, parseInt(raw.correctCount || 0, 10) || 0);
        const oldWrong = Math.max(0, parseInt(raw.wrongCount || 0, 10) || 0);
        const newCorrect = Math.max(0, parseInt(raw.drillCorrect || 0, 10) || 0);
        const newAttempts = Math.max(0, parseInt(raw.drillAttempts || 0, 10) || 0);

        const drillCorrect = Math.max(newCorrect, oldCorrect);
        const drillAttempts = Math.max(drillCorrect, newAttempts, oldCorrect + oldWrong);

        const createdAt = toIsoStringSafe(raw.createdAt, nowIso);
        const updatedAt = toIsoStringSafe(raw.updatedAt ?? raw.createdAt, createdAt);

        const entry = {
            ...raw,
            id: String(raw.id || makeWordbookId(index)),
            word,
            meaning: String(raw.meaning ?? raw.ja ?? raw.translation ?? raw.definition ?? '').trim(),
            pos: String(raw.pos ?? raw.partOfSpeech ?? '').trim(),
            example: String(raw.example ?? raw.sentence ?? raw.stem ?? '').trim(),
            note: String(raw.note ?? raw.memo ?? raw.explanation ?? '').trim(),
            unit,
            // book が空文字で保存されていても単元から補完する（?? は空文字を素通しするため）
            book: String(raw.book ?? '').trim() || String(resolvedBook ?? '').trim(),
            mastered: Boolean(raw.mastered),
            drillCorrect,
            drillAttempts,
            createdAt,
            updatedAt
        };
        delete entry.correctCount;
        delete entry.wrongCount;
        return entry;
    }

    function loadWordbook(resolveBook = null) {
        const parsed = getStoredJson(WORDBOOK_STORAGE_KEY, []);
        if (!Array.isArray(parsed)) return [];
        return parsed.map((item, i) => normalizeWordbookEntry(item, i, resolveBook)).filter(Boolean);
    }

    function saveWordbook(entries) {
        try {
            localStorage.setItem(WORDBOOK_STORAGE_KEY, JSON.stringify(entries));
            return true;
        } catch {
            return false;
        }
    }

    function getWordbookCount() {
        return loadWordbook().length;
    }

    function recordWordbookDrillResult(entry, isCorrect) {
        if (!entry) return;
        entry.drillAttempts = (entry.drillAttempts || 0) + 1;
        if (isCorrect) entry.drillCorrect = (entry.drillCorrect || 0) + 1;
        entry.updatedAt = new Date().toISOString();
    }

    function downloadCsv(filename, csvContent) {
        // Excel で日本語・中国語が文字化けしないよう UTF-8 BOM を付与（付与済みなら二重に付けない）
        const content = String(csvContent ?? '');
        const withBom = content.startsWith('\uFEFF') ? content : `\uFEFF${content}`;
        const blob = new Blob([withBom], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function createSpeechEngine(selectId, speedId) {
        const synth = global.speechSynthesis || null;
        let selectedVoice = null;
        // ユーザーが選んだ値（'auto' 含む）。voiceschanged のたびに populate() が
        // auto 選択を最良ボイス名で上書きしないよう、希望値を別に保持する
        let desiredVoiceName = null;
        let speakSeq = 0;
        let activeUtterance = null;
        let populated = false;
        let initialized = false;

        function isJapaneseVoice(v) {
            const lang = String(v.lang || '').toLowerCase();
            const name = String(v.name || '').toLowerCase();
            return lang.includes('ja')
                || lang.includes('jp')
                || name.includes('ichiro')
                || name.includes('ayumi')
                || name.includes('kyoko')
                || name.includes('otoya')
                || name.includes('haruka')
                || name.includes('sayaka');
        }

        function scoreEnglishVoice(v) {
            const lang = String(v.lang || '').toLowerCase();
            const name = String(v.name || '').toLowerCase();
            let score = 0;
            if (lang.includes('us')) score += 60;
            if (lang.includes('gb') || lang.includes('uk')) score += 50;
            if (name.includes('natural')) score += 100;
            if (name.includes('neural')) score += 80;
            return score;
        }

        function getEnglishVoices() {
            if (!synth) return [];
            return synth.getVoices()
                .filter(v => String(v.lang || '').toLowerCase().includes('en') && !isJapaneseVoice(v))
                .sort((a, b) => scoreEnglishVoice(b) - scoreEnglishVoice(a));
        }

        function getBestVoice() {
            return getEnglishVoices()[0] || null;
        }

        function populate() {
            if (!synth) return;
            const select = selectId ? document.getElementById(selectId) : null;
            const enVoices = getEnglishVoices();
            if (enVoices.length > 0) populated = true;

            if (!select) {
                selectedVoice = enVoices[0] || null;
                return;
            }

            const prevValue = select.value;
            select.innerHTML = '<option value="auto">自動（主要アクセント）</option>';
            enVoices.forEach(v => {
                const opt = document.createElement('option');
                opt.value = v.name;
                const lang = String(v.lang || '').toLowerCase();
                let accentTag = '[米]';
                if (lang.includes('gb') || lang.includes('uk')) accentTag = '[英]';
                else if (lang.includes('au')) accentTag = '[豪]';
                else if (lang.includes('ca')) accentTag = '[加]';
                opt.textContent = `${accentTag} ${v.name}`;
                select.appendChild(opt);
            });

            const wanted = desiredVoiceName ?? prevValue ?? 'auto';
            desiredVoiceName = wanted;
            if (wanted !== 'auto' && enVoices.some(v => v.name === wanted)) {
                select.value = wanted;
                selectedVoice = enVoices.find(v => v.name === wanted) || null;
            } else {
                // auto 選択時は表示を auto のまま維持し、実ボイスだけ最良のものを割り当てる。
                // 希望ボイスが一時的に一覧から消えた場合も desiredVoiceName を残し、
                // 戻ってきた voiceschanged で復元する（表示はその間 auto）
                selectedVoice = enVoices[0] || null;
                select.value = 'auto';
            }
        }

        function init() {
            if (!synth || initialized) return;
            initialized = true;
            const select = selectId ? document.getElementById(selectId) : null;
            populate();
            if (synth.onvoiceschanged !== undefined) {
                synth.addEventListener('voiceschanged', populate);
            }
            if (select) {
                select.addEventListener('change', () => {
                    desiredVoiceName = select.value;
                    selectedVoice = select.value === 'auto'
                        ? getBestVoice()
                        : (synth.getVoices().find(v => v.name === select.value) || null);
                });
            }
        }

        function stop() {
            speakSeq += 1; // 遅延実行待ちの speak を無効化
            if (synth) synth.cancel();
        }

        function speak(text) {
            if (!synth || !text) return;
            if (!populated) populate();
            const cleaned = String(text).replace(/<[^>]*>/g, '').replace(/____+/g, 'blank').trim();
            if (!cleaned) return;

            if (!selectedVoice || desiredVoiceName === 'auto') {
                selectedVoice = getBestVoice() || selectedVoice;
            }

            const seq = ++speakSeq;
            let started = false;
            const start = () => {
                if (started || seq !== speakSeq) return; // 後続の speak / stop に追い越された
                started = true;
                if (!selectedVoice || desiredVoiceName === 'auto') {
                    selectedVoice = getBestVoice() || selectedVoice;
                }
                synth.resume();
                // activeUtterance に保持し続ける（Chrome の GC で無音になる問題の回避）
                activeUtterance = new SpeechSynthesisUtterance(cleaned);
                if (selectedVoice) {
                    activeUtterance.voice = selectedVoice;
                    activeUtterance.lang = selectedVoice.lang || 'en-US';
                } else {
                    activeUtterance.lang = 'en-US';
                }
                activeUtterance.volume = 1;
                const speedEl = speedId ? document.getElementById(speedId) : null;
                const rate = speedEl ? parseFloat(speedEl.value) : NaN;
                activeUtterance.rate = Number.isFinite(rate) && rate > 0 ? Math.min(2, Math.max(0.5, rate)) : 1.0;
                synth.speak(activeUtterance);
            };

            // モバイル等で voices がまだ空の場合は voiceschanged を少し待ってから鳴らす
            // （空のまま speak すると無音になる端末がある。来なければ言語指定のみで開始）
            let voiceWaitDone = false;
            try { voiceWaitDone = synth.getVoices().length > 0; } catch { voiceWaitDone = true; }
            // iOS Safari は voiceschanged 待ちでタップ文脈を外れると無音になるため待たない
            const isIOSDevice = /iP(hone|ad|od)/.test(navigator.userAgent || '')
                || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
            if (isIOSDevice) voiceWaitDone = true;
            if (!voiceWaitDone) {
                let waited = false;
                const proceed = () => {
                    if (waited) return;
                    waited = true;
                    populate();
                    if (synth.speaking || synth.pending) synth.cancel();
                    start();
                };
                if (synth.addEventListener) synth.addEventListener('voiceschanged', proceed, { once: true });
                setTimeout(proceed, 700);
                return;
            }

            if (synth.speaking || synth.pending) {
                synth.cancel();
                // iOS Safari はタップ（ユーザー操作）の文脈を外れると発音がブロックされるため
                // 遅延させず同期的に開始する。Chrome 等は cancel 直後の speak が
                // 無音になることがあるため少し遅らせる
                const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent || '')
                    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                if (isIOS) start();
                else setTimeout(start, 60);
            } else {
                start();
            }
        }

        function unfreezeOnFirstClick() {
            // スマホのタップでも確実に解錠できるよう pointerdown / touchend でも受ける
            const unlock = () => {
                if (synth) synth.resume();
                if (!populated) populate();
                ['pointerdown', 'touchend', 'click'].forEach(type =>
                    document.removeEventListener(type, unlock, { capture: true }));
            };
            ['pointerdown', 'touchend', 'click'].forEach(type =>
                document.addEventListener(type, unlock, { capture: true }));
        }

        return { init, speak, stop, getBestVoice, unfreezeOnFirstClick };
    }

    function showCustomAlert(title, message, iconType = 'info') {
        const modal = document.getElementById('custom-modal');
        const titleEl = document.getElementById('modal-title');
        const msgEl = document.getElementById('modal-message');
        const cancelBtn = document.getElementById('modal-cancel-btn');
        const iconEl = document.getElementById('modal-icon-container');
        const confirmBtn = document.getElementById('modal-confirm-btn');

        if (!modal || !titleEl || !msgEl || !cancelBtn || !iconEl || !confirmBtn) {
            global.alert(`${title}\n${message}`);
            return;
        }
        titleEl.textContent = title;
        msgEl.textContent = message;
        cancelBtn.classList.add('hidden');
        iconEl.innerHTML =
            iconType === 'success'
                ? '<i data-lucide="check-circle" class="w-4 h-4 text-[#2E6B53]"></i>'
                : (iconType === 'warning'
                    ? '<i data-lucide="alert-circle" class="w-4 h-4 text-[#9B3E3B]"></i>'
                    : '<i data-lucide="info" class="w-4 h-4 text-[#9A6B2F]"></i>');
        confirmBtn.onclick = () => modal.classList.add('hidden');
        modal.classList.remove('hidden');
        refreshIcons();
    }

    function showCustomConfirm(title, message, onConfirm) {
        const modal = document.getElementById('custom-modal');
        const titleEl = document.getElementById('modal-title');
        const msgEl = document.getElementById('modal-message');
        const cancelBtn = document.getElementById('modal-cancel-btn');
        const iconEl = document.getElementById('modal-icon-container');
        const confirmBtn = document.getElementById('modal-confirm-btn');

        if (!modal || !titleEl || !msgEl || !cancelBtn || !iconEl || !confirmBtn) {
            if (global.confirm(`${title}\n${message}`) && typeof onConfirm === 'function') {
                onConfirm();
            }
            return;
        }
        titleEl.textContent = title;
        msgEl.textContent = message;
        cancelBtn.classList.remove('hidden');
        iconEl.innerHTML = '<i data-lucide="help-circle" class="w-4 h-4 text-[#9A6B2F]"></i>';
        confirmBtn.onclick = () => {
            modal.classList.add('hidden');
            if (typeof onConfirm === 'function') onConfirm();
        };
        cancelBtn.onclick = () => modal.classList.add('hidden');
        modal.classList.remove('hidden');
        refreshIcons();
    }

    function bindCustomModalEscape() {
        const modal = document.getElementById('custom-modal');
        if (!modal || modal.dataset.bound === '1') return;
        modal.dataset.bound = '1';

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
            }
        });
    }

    global.MinamiCommon = {
        WORDBOOK_STORAGE_KEY,
        escapeHtml,
        escapeCsv,
        dateStamp,
        debounce,
        toTimestampMs,
        toIsoStringSafe,
        isPlainObject,
        safeJsonParse,
        safeStorageGet,
        safeStorageSet,
        safeStorageRemove,
        getStoredInt,
        getStoredJson,
        getInProgressCount,
        getMistakeCount,
        shuffleArray,
        refreshIcons,
        syncFocusLinkBarHeight,
        bindLoginModalEvents,
        bindCustomModalEscape,
        maskAnswerInText,
        normalizeWordKey,
        makeWordbookId,
        normalizeWordbookEntry,
        loadWordbook,
        saveWordbook,
        getWordbookCount,
        recordWordbookDrillResult,
        downloadCsv,
        createSpeechEngine,
        showCustomAlert,
        showCustomConfirm
    };
})(window);