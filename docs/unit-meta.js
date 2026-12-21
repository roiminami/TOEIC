// ============================================================================
// 南式TOEIC鬼特訓 - ユニットメタデータ正規化・検索補助 (unit-meta.js)
// ============================================================================

(function (global) {
    'use strict';

    const SECTION_META_MAP = {
        score600: { key: 'score600', label: '600点', badgeClass: 'bg-[#EFF5F2] text-[#2E6B53] border-[#C5DDD2]' },
        score730: { key: 'score730', label: '730点', badgeClass: 'bg-[#FAF3E3] text-[#9A6B2F] border-[#E8D4A2]' },
        score860: { key: 'score860', label: '860点', badgeClass: 'bg-[#F3EFF7] text-[#6B4E8A] border-[#D8CCE6]' },
        score990: { key: 'score990', label: '990点', badgeClass: 'bg-[#F8EFEE] text-[#A63D36] border-[#E5C7C6]' },
        '难词巩固': { key: 'hard-words', label: '難語強化', badgeClass: 'bg-[#EDF5F4] text-[#0F766E] border-[#B6DDD9]' },
        '難語強化': { key: 'hard-words', label: '難語強化', badgeClass: 'bg-[#EDF5F4] text-[#0F766E] border-[#B6DDD9]' },
        // Part 5（config.js id 1001〜1020、全2000問中200問収録）:
        // key は登録 section 原文のまま（フィルタ・保存互換のため変更しない）、label のみ日本語表示
        '词性问题 · 例题与牛刀小试': { key: '词性问题 · 例题与牛刀小试', label: '品詞問題・例題と腕試し', badgeClass: 'bg-[#EEF2F7] text-[#3D5A80] border-[#C3D2E4]' },
        '词性问题 · 牛刀小试': { key: '词性问题 · 牛刀小试', label: '品詞問題・腕試し', badgeClass: 'bg-[#EEF2F7] text-[#3D5A80] border-[#C3D2E4]' },
        '词性问题 · 实战演练（基础篇）': { key: '词性问题 · 实战演练（基础篇）', label: '品詞問題・実戦演習（基礎編）', badgeClass: 'bg-[#F3EFF7] text-[#6B4E8A] border-[#D8CCE6]' },
        '词性问题 · 实战演练（应用篇）': { key: '词性问题 · 实战演练（应用篇）', label: '品詞問題・実戦演習（応用編）', badgeClass: 'bg-[#F8EFEE] text-[#A63D36] border-[#E5C7C6]' }
    };

    const TITLE_OVERRIDES = {
        'g-600-supp1-21-24-1-6': '600点・補①：21 - 24 語・1 - 6 語',
        'g-860-supp6-101-109': '860点・補⑥：101 - 109 語'
    };

    const CIRCLED_NUM_MAP = {
        '①': '1', '②': '2', '③': '3', '④': '4', '⑤': '5',
        '⑥': '6', '⑦': '7', '⑧': '8', '⑨': '9', '⑩': '10'
    };

    function getStoredPositiveInt(key) {
        try {
            const val = parseInt(localStorage.getItem(key) || '0', 10);
            return Number.isFinite(val) && val > 0 ? val : 0;
        } catch {
            return 0;
        }
    }

    function buildIdCollisionMap(modules) {
        const counts = new Map();
        if (!Array.isArray(modules)) return counts;
        modules.forEach((mod) => {
            if (!mod) return;
            const key = String(mod.id ?? '');
            counts.set(key, (counts.get(key) || 0) + 1);
        });
        return counts;
    }

    function getDisambiguatedId(mod, idCollisionMap) {
        const rawId = String(mod?.id ?? '');
        const count = idCollisionMap && typeof idCollisionMap.get === 'function'
            ? (idCollisionMap.get(rawId) || 0)
            : 0;
        if (count <= 1) return { displayId: rawId, isDuplicate: false };

        const unit = String(mod?.unit ?? '');
        const suppMatch = unit.match(/^g-(\d+)-supp(\d+)-/i);
        if (suppMatch) return { displayId: `${rawId}-${suppMatch[1]}s${suppMatch[2]}`, isDuplicate: true };
        return { displayId: unit ? `${rawId}-${unit}` : rawId, isDuplicate: true };
    }

    function getNormalizedType(mod) {
        const unit = String(mod?.unit ?? '');
        const suppMatch = unit.match(/supp(\d+)/i);
        if (suppMatch) return `supplement${suppMatch[1]}`;
        return String(mod?.type || 'standard').toLowerCase();
    }

    // section 原文（中国語）→ 日本語表示。データ値・key は変更しない表示変換のみ。
    const SECTION_LABEL_REPLACEMENTS = [
        ['词性问题', '品詞問題'],
        ['实战演练', '実戦演習'],
        ['牛刀小试', '腕試し'],
        ['难词巩固', '難語強化'],
        ['学搭共创', '学搭共創'],
        ['基础篇', '基礎編'],
        ['应用篇', '応用編'],
        ['例题', '例題'],
        ['与', 'と'],
        ['·', '・']
    ];

    function formatSectionLabel(section) {
        let label = String(section ?? '').trim();
        if (!label) return '標準';
        const known = SECTION_META_MAP[label];
        if (known) return known.label;
        SECTION_LABEL_REPLACEMENTS.forEach(([from, to]) => {
            label = label.split(from).join(to);
        });
        return label.replace(/\s*・\s*/g, '・').trim() || '標準';
    }

    function getSectionMeta(mod) {
        const section = String(mod?.section ?? '').trim();
        if (SECTION_META_MAP[section]) return SECTION_META_MAP[section];
        return {
            key: section || 'other',
            label: formatSectionLabel(section),
            badgeClass: 'bg-[#EFECE3] text-[#57524A] border-[#E1DCCF]'
        };
    }

    function getDisplayTitle(mod) {
        const unit = String(mod?.unit ?? '');
        if (TITLE_OVERRIDES[unit]) return TITLE_OVERRIDES[unit];

        let title = String(mod?.title ?? unit).trim();
        title = title
            .replace(/^(\d+)\s*[-・]\s*[补補]([①-⑩])\s*[：:]/, '$1点・補$2：')
            .replace(/词/g, '語')
            // 無条件な「和」置換を避け、「21 - 30 語 和 1 - 6 語」のような区切りだけを置換
            .replace(/(語)\s*和\s*(\d)/g, '$1・$2')
            .replace(/\u3000+/g, ' ')
            .replace(/\s{2,}/g, ' ')
            .trim();
        return title;
    }

    function estimateUnitQuestions(mod) {
        const unit = String(mod?.unit ?? '');
        const stored = unit ? getStoredPositiveInt(`toeic_total_${unit}`) : 0;
        if (stored > 0) return { count: stored, estimated: false };

        if (Number.isFinite(mod?.count) && mod.count > 0) {
            return { count: Math.floor(mod.count), estimated: false };
        }

        const doubleRange = unit.match(/(\d+)-(\d+)-(\d+)-(\d+)$/);
        if (doubleRange) {
            const a = parseInt(doubleRange[1], 10);
            const b = parseInt(doubleRange[2], 10);
            const c = parseInt(doubleRange[3], 10);
            const d = parseInt(doubleRange[4], 10);
            if (a <= b && c <= d) {
                const sum = (b - a + 1) + (d - c + 1);
                if (sum > 0 && sum <= 200) return { count: sum, estimated: true };
            }
        }

        // Part 5（p0001-0010 等）は練習＋本番の2部構成のため、範囲の2倍が実問題数
        const part5Range = unit.match(/^p(\d+)-(\d+)$/);
        if (part5Range) {
            const start = parseInt(part5Range[1], 10);
            const end = parseInt(part5Range[2], 10);
            if (start <= end && (end - start + 1) <= 200) {
                return { count: (end - start + 1) * 2, estimated: true };
            }
        }

        const singleRange = unit.match(/(\d+)-(\d+)$/);
        if (singleRange) {
            const start = parseInt(singleRange[1], 10);
            const end = parseInt(singleRange[2], 10);
            if (start <= end && (end - start + 1) <= 200) {
                return { count: end - start + 1, estimated: true };
            }
        }

        return { count: 10, estimated: true };
    }

    function getEstimatedQuestionCount(modules) {
        if (!Array.isArray(modules) || modules.length === 0) {
            return { total: 0, isEstimated: false };
        }
        let total = 0;
        let isEstimated = false;
        modules.forEach((mod) => {
            if (!mod) return;
            const res = estimateUnitQuestions(mod);
            total += res.count;
            if (res.estimated) isEstimated = true;
        });
        return { total, isEstimated };
    }

    function getSearchAliases(mod, displayId) {
        const unit = String(mod?.unit ?? '');
        const rawTitle = String(mod?.title ?? '');
        const displayTitle = getDisplayTitle(mod);
        const secMeta = getSectionMeta(mod);
        const normType = getNormalizedType(mod);

        const aliases = [
            String(mod?.id ?? ''),
            String(displayId ?? ''),
            unit,
            rawTitle,
            displayTitle,
            String(mod?.book ?? ''),
            String(mod?.section ?? ''),
            secMeta.label,
            normType
        ];

        if (normType.startsWith('supplement')) {
            const num = normType.replace('supplement', '');
            aliases.push('補充', '补充', '補', '补', 'supp', 'supplement', `補${num}`, `补${num}`, `supp${num}`);
        }

        const circledMatches = rawTitle.match(/[①-⑩]/g);
        if (circledMatches) {
            circledMatches.forEach((ch) => {
                const n = CIRCLED_NUM_MAP[ch];
                if (n) aliases.push(`補${n}`, `补${n}`, `supp${n}`);
            });
        }

        if (mod?.book === 'xueda-cocreate') {
            aliases.push('難語', '难词', '難語強化', '难词巩固', '学搭共创', '学搭共創', 'xueda');
        }
        if (mod?.book === 'gold') {
            aliases.push('金フレーズ', '金フレ', 'gold');
        }
        if (mod?.book === 'Part5') {
            // 日本語表記でも検索できるよう補完（登録 section は中国語表記のまま）
            const section = String(mod?.section ?? '');
            aliases.push('品詞', '品詞問題', '腕試し', '実戦演習', '文法', 'part5', 'part 5', formatSectionLabel(section));
            if (section.includes('基础')) aliases.push('基礎', '基礎編');
            if (section.includes('应用')) aliases.push('応用', '応用編');
            if (section.includes('例题')) aliases.push('例題');
        }

        return [...new Set(aliases.filter(Boolean))];
    }

    global.UnitMeta = {
        buildIdCollisionMap,
        getDisambiguatedId,
        getNormalizedType,
        getSectionMeta,
        formatSectionLabel,
        getDisplayTitle,
        getEstimatedQuestionCount,
        getSearchAliases
    };
})(window);