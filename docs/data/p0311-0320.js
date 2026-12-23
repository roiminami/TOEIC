// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0311-0320.js)
// 题目编号 0311-0320
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "preference",
        pos: "名",
        ipa: "/ˈprefrəns/",
        cn: "喜好，偏好",
        jp: "好み、優先",
        family: "preferable / preferred / preferably / preferences",
        tips: "meal preferences（用餐偏好）中 preferences 与 meal 构成复合名词。preferably 是副词“最好，宁可”，preferable 是形容词“更合适的”。",
        desc: "Please tell us your meal preference."
    },
    {
        word: "invalid",
        pos: "形",
        ipa: "/ɪnˈvælɪd/",
        cn: "无效的",
        jp: "無効な",
        family: "invalidly / invalidity / invalided",
        tips: "be declared invalid（被宣布无效）中空格作补语，用形容词 invalid。declare X Y 表示“宣布 X 为 Y”；invalidity 是名词“不能自理/无效”。",
        desc: "The ticket is invalid after today."
    },
    {
        word: "safety",
        pos: "名",
        ipa: "/ˈseɪfti/",
        cn: "安全",
        jp: "安全",
        family: "safe / safely / safes",
        tips: "safety regulations（安全规定）是复合名词，空格用名词 safety 修饰 regulations。safe 是形容词“安全的”，safes 是“保险柜”的复数。",
        desc: "Safety is our top priority."
    },
    {
        word: "dependent",
        pos: "形",
        ipa: "/dɪˈpendənt/",
        cn: "取决于……的，依赖的",
        jp: "依存している",
        family: "depended / dependence / dependable",
        tips: "be dependent on X 表示“取决于 X”，空格作 be 动词补语用形容词 dependent。dependable 是“可靠的”，dependence 是名词“依赖”。",
        desc: "Success is dependent on hard work."
    },
    {
        word: "extract",
        pos: "名",
        ipa: "/ˈekstrækt/",
        cn: "摘录",
        jp: "抜粋",
        family: "extractable / extracted / extractability",
        tips: "an extract from a novel（小说的摘录）中冠词与介词之间用名词 extract。extract 作动词意为“提取，提炼”，extractable 是形容词“可提取的”。",
        desc: "We read an extract from the novel."
    },
    {
        word: "indicative",
        pos: "形",
        ipa: "/ɪnˈdɪkətɪv/",
        cn: "表示……的，预示……的",
        jp: "示している、表している",
        family: "indicate / indicated / indication",
        tips: "be indicative of X 表示“表示 X，预示 X”，空格作 were 的补语用形容词 indicative。indication 是名词“表明，象征”。fiscal year 是“财年”。",
        desc: "His smile was indicative of relief."
    },
    {
        word: "controllable",
        pos: "形",
        ipa: "/kənˈtrəʊləbl/",
        cn: "可控的",
        jp: "制御可能な",
        family: "controlling / controllability / controls",
        tips: "make vehicles controllable（使车辆可控）是 make 加宾语加补语结构，空格用形容词 controllable。controllability 是名词“可控制性”。",
        desc: "The car remained controllable on the ice."
    },
    {
        word: "perfectly",
        pos: "副",
        ipa: "/ˈpɜːfɪktli/",
        cn: "完美地，完全地",
        jp: "完璧に、完全に",
        family: "perfect / perfected / perfection",
        tips: "match perfectly with...（与……完美结合）中空格修饰动词 match，用副词 perfectly。perfection 是名词“完美”，drapes 是“帘子”。",
        desc: "The colors match perfectly."
    },
    {
        word: "distinctly",
        pos: "副",
        ipa: "/dɪˈstɪŋktli/",
        cn: "明显地，清楚地",
        jp: "はっきりと、明らかに",
        family: "distinct / distinguish / distinction",
        tips: "distinctly different from...（与……明显不同）中空格修饰形容词 different，用副词 distinctly。distinct 是形容词“截然不同的”，exclusivity 是“独特性”。",
        desc: "The two designs are distinctly different."
    },
    {
        word: "specifically",
        pos: "副",
        ipa: "/spəˈsɪfɪkli/",
        cn: "特意地，专门地",
        jp: "特に、具体的に",
        family: "specify / specifying / specifications",
        tips: "designed specifically to appeal to...（专门为吸引……而设计）中空格修饰不定式短语，用副词 specifically。specifications 是名词“规格书”的复数。",
        desc: "This course is specifically for beginners."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0311]
    {
        id: 1,
        target: "preference",
        category: "練習",
        stem: "Although both dates are possible, it is ________ to hold the workshop on a Saturday so that part-time staff can also attend.",
        options: ["preferable", "preferred", "preferences", "preferably"],
        correct: "preferable",
        explanations: {
            guide: "it is ________ to hold... 中空格作 be 动词补语，选形容词 preferable（更合适的）。",
            family: "preferable (adj.更合适的) | preferred (v-ed过去式/过去分词更喜欢的) | preferences (n.复数喜好) | preferably (adv.最好/宁可)。",
            details: "it is ________ to hold the workshop on a Saturday 中空格是 is 的补语，后接 to 不定式说明评价，需要形容词；名词 preferences 和副词 preferably 不能作补语，preferred 表示“被偏好的”与 it is 的结构不合。",
            cn: "虽然两个日期都可以，但最好在周六举办研讨会，这样兼职员工也能参加。",
            jp: "どちらの日程も可能ですが、パートタイムスタッフも参加できるよう、ワークショップは土曜日に開催するのが望ましい（preferable）です。"
        }
    },
    // [0312]
    {
        id: 2,
        target: "invalid",
        category: "練習",
        stem: "Because of a printing error, the ________ of the ballot papers was questioned, and the committee decided to count the votes again.",
        options: ["invalid", "invalided", "invalidly", "invalidity"],
        correct: "invalidity",
        explanations: {
            guide: "the ________ of the ballot papers 中冠词后需要名词作主语，选 invalidity（有效性/无效）。",
            family: "invalid (adj.无效的) | invalided (v-ed过去式/过去分词因伤病退役) | invalidly (adv.无效地) | invalidity (n.无效/不能自理)。",
            details: "the ________ of the ballot papers was questioned 中空格是主语中心词，后面 of 说明对象，需要名词；形容词、副词和动词形式都不能作主语中心词。",
            cn: "由于印刷错误，选票的有效性受到质疑，委员会决定重新计票。",
            jp: "印刷ミスのため、投票用紙の有効性（invalidity）が疑問視され、委員会は票を数え直すことにしました。"
        }
    },
    // [0313]
    {
        id: 3,
        target: "safety",
        category: "練習",
        stem: "The new helmets are designed to keep construction workers ________ even when they are working at considerable heights.",
        options: ["safe", "safely", "safety", "safes"],
        correct: "safe",
        explanations: {
            guide: "keep workers ________ 中空格是宾语 workers 的补语，选形容词 safe（安全的）。",
            family: "safe (adj.安全的) | safely (adv.安全地) | safety (n.安全) | safes (n.复数保险柜)。",
            details: "keep construction workers ________ even when... 中 keep 加宾语加补语，空格说明 workers 的状态，需要形容词；副词 safely 不能作补语，名词 safety 和 safes 放在此处语义不合。",
            cn: "新头盔旨在即使工人在相当高的地方作业，也能保证建筑工人的安全。",
            jp: "新しいヘルメットは、かなりの高さで作業しているときでも建設作業者を安全に（safe）保つよう設計されています。"
        }
    },
    // [0314]
    {
        id: 4,
        target: "dependent",
        category: "練習",
        stem: "The company's heavy ________ on a single supplier became a serious problem when that supplier suddenly raised its prices last year.",
        options: ["dependable", "dependent", "dependence", "depended"],
        correct: "dependence",
        explanations: {
            guide: "heavy ________ on a single supplier 中形容词后需要名词作主语，选 dependence（依赖）。",
            family: "dependable (adj.可靠的) | dependent (adj.取决于……的) | dependence (n.依赖) | depended (v-ed过去式/过去分词依靠)。",
            details: "The company's heavy ________ on a single supplier became a serious problem 中空格位于形容词 heavy 之后、介词 on 之前，是主语中心词，需要名词；形容词和动词形式不能作主语中心词。",
            cn: "该公司对单一供应商的严重依赖，在该供应商去年突然涨价时成了一个严重问题。",
            jp: "同社の単一サプライヤーへの大きな依存（dependence）は、そのサプライヤーが昨年突然値上げした際に深刻な問題となりました。"
        }
    },
    // [0315]
    {
        id: 5,
        target: "extract",
        category: "練習",
        stem: "The figures ________ from the annual report were checked twice before they were included in the presentation to investors.",
        options: ["extractable", "extracted", "extract", "extractability"],
        correct: "extracted",
        explanations: {
            guide: "figures ________ from the annual report 中空格后置修饰 figures，选过去分词 extracted（提取的）。",
            family: "extractable (adj.可提取的) | extracted (v-ed过去式/过去分词提取的) | extract (n./v.摘录/提取) | extractability (n.提取性)。",
            details: "The figures ________ from the annual report were checked twice 中空格是对 figures 的后置修饰，from 提示来源，figures 是被提取的，用过去分词；形容词和名词不能构成这一后置修饰结构。",
            cn: "从年度报告中提取的数据在纳入给投资者的演示之前被核对了两次。",
            jp: "年次報告書から抽出された（extracted）数値は、投資家向けプレゼンテーションに含める前に2回確認されました。"
        }
    },
    // [0316]
    {
        id: 6,
        target: "indicative",
        category: "練習",
        stem: "The sharp rise in inquiries this month may be an ________ of growing interest in the new service among small business owners.",
        options: ["indicative", "indicated", "indicate", "indication"],
        correct: "indication",
        explanations: {
            guide: "an ________ of growing interest 中冠词后需要名词，选 indication（表明/迹象）。",
            family: "indicative (adj.表示……的) | indicated (v-ed过去式/过去分词表明的) | indicate (v.表明) | indication (n.表明/象征)。",
            details: "may be an ________ of growing interest 中空格位于冠词 an 之后、介词 of 之前，是表语中心词，需要名词；形容词 indicative 需接 of 作补语但不能跟在 an 后，动词形式也不能作中心词。",
            cn: "本月咨询量的急剧上升可能表明小企业主对新服务的兴趣正在增长。",
            jp: "今月の問い合わせの急増は、小規模事業者の間で新しいサービスへの関心が高まっている兆候（indication）かもしれません。"
        }
    },
    // [0317]
    {
        id: 7,
        target: "controllable",
        category: "練習",
        stem: "Thanks to the improved braking system, the delivery vans remained ________ even on the steep, icy roads around the depot this morning.",
        options: ["controllability", "controls", "controlling", "controllable"],
        correct: "controllable",
        explanations: {
            guide: "remained ________ 中空格作 remained 的补语说明 vans 的状态，选形容词 controllable（可控的）。",
            family: "controllability (n.可控制性) | controls (v./n.控制/控制装置) | controlling (v-ing/现在分词控制) | controllable (adj.可控的)。",
            details: "the delivery vans remained ________ even on the steep, icy roads 中空格是 remained 的补语，说明主语 vans 的状态，需要形容词；名词 controllability 和 controls、现在分词 controlling 都不能作状态补语。",
            cn: "由于制动系统得到改进，今天早上送货车即使在仓库周围陡峭结冰的道路上也保持可控。",
            jp: "改良されたブレーキシステムのおかげで、配達バンは今朝、倉庫周辺の急で凍った道路でも制御可能（controllable）なままでした。"
        }
    },
    // [0318]
    {
        id: 8,
        target: "perfectly",
        category: "練習",
        stem: "The hotel's new lounge, with its wooden floors and soft lighting, is a ________ place for guests to relax after a long flight.",
        options: ["perfected", "perfect", "perfection", "perfectly"],
        correct: "perfect",
        explanations: {
            guide: "a ________ place 中空格修饰名词 place，选形容词 perfect（完美的）。",
            family: "perfected (v-ed过去式/过去分词使完美) | perfect (adj.完美的) | perfection (n.完美) | perfectly (adv.完美地)。",
            details: "is a ________ place for guests to relax 中空格位于冠词与名词 place 之间，需要形容词修饰 place；副词 perfectly 不能修饰名词，名词 perfection 和过去分词 perfected 放在此处语义不合。",
            cn: "酒店的新休息室配有木地板和柔和的灯光，是客人长途飞行后放松的理想场所。",
            jp: "木の床と柔らかい照明を備えたホテルの新しいラウンジは、長距離フライトの後にゲストがくつろぐのに最適な（perfect）場所です。"
        }
    },
    // [0319]
    {
        id: 9,
        target: "distinctly",
        category: "練習",
        stem: "The two departments have ________ roles within the company, although they often work together on the same projects.",
        options: ["distinct", "distinction", "distinctly", "distinguish"],
        correct: "distinct",
        explanations: {
            guide: "have ________ roles 中空格修饰名词 roles，选形容词 distinct（截然不同的）。",
            family: "distinct (adj.截然不同的) | distinction (n.区别) | distinctly (adv.明显地) | distinguish (v.区分)。",
            details: "have ________ roles within the company 中空格位于动词 have 与名词 roles 之间，需要形容词修饰 roles；副词 distinctly 不能修饰名词，动词和名词 distinction 也放不进这一位置。",
            cn: "这两个部门在公司内有着截然不同的职责，尽管它们经常在同一项目上合作。",
            jp: "2つの部門は社内で明確に異なる（distinct）役割を持っていますが、同じプロジェクトで協力することもよくあります。"
        }
    },
    // [0320]
    {
        id: 10,
        target: "specifically",
        category: "練習",
        stem: "Before ordering the new machines, the factory manager asked the supplier for detailed ________ covering size, weight, and power consumption.",
        options: ["specifically", "specify", "specifications", "specifying"],
        correct: "specifications",
        explanations: {
            guide: "detailed ________ covering... 中形容词后需要名词作宾语，选 specifications（规格）。",
            family: "specifically (adv.特意地) | specify (v.明示) | specifications (n.复数规格书) | specifying (v-ing/现在分词明示)。",
            details: "asked the supplier for detailed ________ covering size, weight, and power consumption 中空格位于形容词 detailed 之后，是 for 的宾语中心词，需要名词；副词和动词形式不能作宾语中心词。",
            cn: "在订购新机器之前，工厂经理向供应商索要了涵盖尺寸、重量和耗电量的详细规格。",
            jp: "新しい機械を注文する前に、工場長はサプライヤーにサイズ、重量、消費電力を網羅した詳細な仕様（specifications）を求めました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0311]
    {
        id: 11,
        target: "preference",
        category: "本番",
        stem: "When making an online flight booking, passengers are requested to specify their meal ________.",
        options: ["preferable", "preferred", "preferably", "preferences"],
        correct: "preferences",
        explanations: {
            guide: "meal ________ 中空格与 meal 构成复合名词，选 preferences（喜好）。",
            family: "preferable (adj.更合适的) | preferred (v-ed过去式/过去分词更喜欢的) | preferably (adv.最好/宁可) | preferences (n.复数喜好)。",
            details: "specify their meal ________ 中空格在名词 meal 之后，需要名词与之构成复合名词“用餐偏好”，作 specify 的宾语；形容词 preferable 和副词 preferably 不能作宾语中心词，过去分词 preferred 单独使用不能接在名词之后。",
            cn: "在网上订机票时，乘客被要求指定他们的用餐偏好。",
            jp: "オンラインでフライトを予約する際、乗客は食事の好み（preferences）を指定するよう求められます。"
        }
    },
    // [0312]
    {
        id: 12,
        target: "invalid",
        category: "本番",
        stem: "The results of the survey were declared ________ when an error was found in the counting system.",
        options: ["invalid", "invalidly", "invalidity", "invalided"],
        correct: "invalid",
        explanations: {
            guide: "were declared ________ 中空格是补语，选形容词 invalid（无效的）。declare X Y 是“宣布 X 为 Y”。",
            family: "invalid (adj.无效的) | invalidly (adv.无效地) | invalidity (n.不能自理/无效) | invalided (v-ed过去式/过去分词因伤病退役)。",
            details: "results were declared ________ 中 declare 用于 declare 加宾语加补语结构，被动语态下空格需要形容词或名词作补语，符合句意的是形容词 invalid；invalidly 是副词，invalidity 和 invalided 与句意不合。",
            cn: "统计系统中发现了错误，调查结果被宣布无效。",
            jp: "集計システムにエラーが見つかったため、調査結果は無効（invalid）と宣言されました。"
        }
    },
    // [0313]
    {
        id: 13,
        target: "safety",
        category: "本番",
        stem: "The Glasgow Glass Factory recently issued important updates to its ________ regulations for employees.",
        options: ["safe", "safely", "safety", "safes"],
        correct: "safety",
        explanations: {
            guide: "its ________ regulations 中空格与 regulations 构成复合名词，选 safety（安全）。",
            family: "safe (adj.安全的) | safely (adv.安全地) | safety (n.安全) | safes (n.复数保险柜)。",
            details: "updates to its ________ regulations 中空格前是所有格、后是名词 regulations，形容词 safe 虽可放入但“很安全的规定”意思不通；用名词 safety 构成 safety regulations“安全规定”才符合句意，副词和 safes 都放不进此处。",
            cn: "格拉斯哥玻璃厂最近向员工发布了安全规定的重要更新信息。",
            jp: "Glasgow Glass Factoryは最近、従業員向けの安全（safety）規則に関する重要な更新を発行しました。"
        }
    },
    // [0314]
    {
        id: 14,
        target: "dependent",
        category: "本番",
        stem: "According to a recent survey, a company's performance is ________ on employees' perceptions that they are receiving fair performance evaluations.",
        options: ["depended", "dependence", "dependable", "dependent"],
        correct: "dependent",
        explanations: {
            guide: "is ________ on... 中空格作 be 动词补语，构成 be dependent on X（取决于 X），选 dependent。perception 是“看法，见解”。",
            family: "depended (v-ed过去式/过去分词依靠) | dependence (n.依赖) | dependable (adj.可靠的) | dependent (adj.取决于……的)。",
            details: "performance is ________ on employees' perceptions 中空格是 is 的补语并与 on 搭配，be dependent on 表示“取决于”；depend 是动词须用主动语态，过去分词 depended 变成被动与句意不合，dependence 和 dependable 作补语也与句意不符。",
            cn: "最近的调查显示，一家公司的业绩取决于公司员工是否认为他们得到了公平的工作表现评价。",
            jp: "最近の調査によると、企業の業績は、従業員が公平な業績評価を受けているという認識に依存しています（dependent）。"
        }
    },
    // [0315]
    {
        id: 15,
        target: "extract",
        category: "本番",
        stem: "An ________ from Ms. Nielsen's award-winning novel, Number the Stars was printed in today's Copenhagen Times.",
        options: ["extract", "extractable", "extracted", "extractability"],
        correct: "extract",
        explanations: {
            guide: "An ________ from... 中冠词与介词之间需要名词，选 extract（摘录）。",
            family: "extract (n./v.摘录/提取) | extractable (adj.可提取的) | extracted (v-ed过去式/过去分词提取的) | extractability (n.提取性)。",
            details: "An ________ from Ms. Nielsen's award-winning novel was printed 中空格位于冠词与介词之间，是主语中心词，需要名词，符合“小说的摘录”的是 extract；extractability 表示“提取性”意思不通，形容词和过去分词不能作主语中心词。",
            cn: "今天的《哥本哈根时报》刊登了尼尔森女士获奖小说《数星星》的摘录。",
            jp: "本日のCopenhagen Timesに、Nielsen氏の受賞小説『Number the Stars』の抜粋（extract）が掲載されました。"
        }
    },
    // [0316]
    {
        id: 16,
        target: "indicative",
        category: "本番",
        stem: "Mr. Schulz said that results in the first half of the fiscal year were not always ________ of outcomes for the full year.",
        options: ["indicate", "indicative", "indicated", "indication"],
        correct: "indicative",
        explanations: {
            guide: "were not always ________ of... 中空格作 were 的补语，be indicative of X 表示“表示 X，预示 X”，选 indicative。fiscal year 是“财年”。",
            family: "indicate (v.表明) | indicative (adj.表示……的) | indicated (v-ed过去式/过去分词表明的) | indication (n.表明/象征)。",
            details: "results were not always ________ of outcomes 中空格应填作 were 补语的形容词或被动语态的过去分词，与 of 搭配且符合句意的是 indicative；indicated 不与介词 of 搭配，动词 indicate 和名词 indication 也放不进补语位置。",
            cn: "舒尔茨先生说上半财年的结果未必总是全年业绩的反映。",
            jp: "Schulz氏は、上半期の結果が必ずしも通期の成果を示す（indicative）ものではないと述べました。"
        }
    },
    // [0317]
    {
        id: 17,
        target: "controllable",
        category: "本番",
        stem: "Mars Motors' new clamping system makes their vehicles ________ even during emergency braking.",
        options: ["controlling", "controllable", "controllability", "controls"],
        correct: "controllable",
        explanations: {
            guide: "makes their vehicles ________ 中空格是宾语补语，说明车辆状态，选形容词 controllable（可控的）。",
            family: "controlling (v-ing/现在分词控制) | controllable (adj.可控的) | controllability (n.可控制性) | controls (v./n.控制/控制装置)。",
            details: "makes their vehicles ________ even during emergency braking 中是 make 加宾语加补语结构，宾语与补语有“车辆等于可控状态”的关系，需要表示状态的形容词；名词 controllability 和 controls 作补语与句意不合，也没有 make 加宾语加 doing 的结构。",
            cn: "Mars 汽车公司新的夹紧系统让车辆在紧急制动状态下也是可控的。",
            jp: "Mars Motorsの新しいクランプシステムにより、車両は緊急ブレーキ時でも制御可能（controllable）になります。"
        }
    },
    // [0318]
    {
        id: 18,
        target: "perfectly",
        category: "本番",
        stem: "The newspaper recently employed an interior designer to match the drapes and wallpaper ________ with the antique desk in the editor's office.",
        options: ["perfect", "perfected", "perfectly", "perfection"],
        correct: "perfectly",
        explanations: {
            guide: "match ... ________ with... 中空格修饰动词 match，选副词 perfectly（完美地）。drapes 是“帘子”。",
            family: "perfect (adj.完美的) | perfected (v-ed过去式/过去分词使完美) | perfectly (adv.完美地) | perfection (n.完美)。",
            details: "to match the drapes and wallpaper ________ with the antique desk 中去掉空格 match 加宾语加 with 的结构也成立，空格是修饰 match 的状语，需要副词；形容词 perfect、过去分词和名词 perfection 都不能修饰动词。",
            cn: "这家报社最近聘请了一位室内设计师，以便让编辑室的窗帘和壁纸能与古董办公桌完美结合。",
            jp: "新聞社は最近、編集室のカーテンと壁紙がアンティークデスクと完璧に（perfectly）合うよう、インテリアデザイナーを雇いました。"
        }
    },
    // [0319]
    {
        id: 19,
        target: "distinctly",
        category: "本番",
        stem: "The walls of the main dining room were decorated with a pattern ________ different from the other dining areas to create a sense of exclusivity.",
        options: ["distinct", "distinctly", "distinguish", "distinction"],
        correct: "distinctly",
        explanations: {
            guide: "a pattern ________ different from... 中空格修饰形容词 different，选副词 distinctly（明显地）。exclusivity 是“独特性”。",
            family: "distinct (adj.截然不同的) | distinctly (adv.明显地/清楚地) | distinguish (v.区分) | distinction (n.区别)。",
            details: "decorated with a pattern ________ different from the other dining areas 中即使去掉空格句子也能衔接，空格是修饰语，修饰形容词 different 的应是副词；distinct 是形容词，distinguish 是动词，distinction 是名词，都不能修饰形容词。",
            cn: "主餐厅的墙壁为了营造一种独特的感觉，装饰了与其他餐厅空间明显不同的图案。",
            jp: "メインダイニングルームの壁は、特別感を演出するため、他のダイニングエリアとは明らかに（distinctly）異なるパターンで装飾されました。"
        }
    },
    // [0320]
    {
        id: 20,
        target: "specifically",
        category: "本番",
        stem: "Yamato Insurance Group has designed a new automobile insurance policy ________ to appeal to senior drivers.",
        options: ["specify", "specifying", "specifications", "specifically"],
        correct: "specifically",
        explanations: {
            guide: "designed a policy ________ to appeal to... 中空格修饰不定式短语，选副词 specifically（特意地）。",
            family: "specify (v.明示) | specifying (v-ing/现在分词明示) | specifications (n.复数规格书) | specifically (adv.特意地)。",
            details: "has designed a new automobile insurance policy ________ to appeal to senior drivers 中去掉空格句子也成立，空格是修饰语，修饰 to 引导的状语短语的应是副词；动词 specify、现在分词和名词 specifications 都放不进这一位置。",
            cn: "大和保险集团专门为吸引高龄驾驶人员而制订了新的汽车保险政策。",
            jp: "Yamato Insurance Groupは、高齢ドライバーにアピールするために特別に（specifically）新しい自動車保険を設計しました。"
        }
    }
];
