// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0221-0230.js)
// 题目编号 0221-0230
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "aggressive",
        pos: "形",
        ipa: "/əˈɡresɪv/",
        cn: "积极的，进取的；侵略性的",
        jp: "積極的な、攻撃的な",
        family: "aggressively / aggression / aggressor",
        tips: "a more aggressive strategy（更积极的战略）中 more 修饰形容词。aggressor 指侵略者，是指人的名词；aggression 是名词“敌意、侵略”。",
        desc: "We need an aggressive sales plan."
    },
    {
        word: "correctly",
        pos: "副",
        ipa: "/kəˈrektli/",
        cn: "正确地",
        jp: "正しく",
        family: "correction / correcting / corrects",
        tips: "applied correctly（正确地涂抹）中副词修饰过去分词 applied。correction 是名词“订正”，corrects 是动词第三人称单数。",
        desc: "Please fill in the form correctly."
    },
    {
        word: "priority",
        pos: "名",
        ipa: "/praɪˈɔːrəti/",
        cn: "优先事项，首要任务",
        jp: "優先事項",
        family: "prior / prioritize / prioritized",
        tips: "a top priority（首要任务）中冠词与形容词后需要名词。prioritize 是动词“优先处理”，prior 是形容词“事先的”。",
        desc: "Safety is our top priority."
    },
    {
        word: "improved",
        pos: "形",
        ipa: "/ɪmˈpruːvd/",
        cn: "改善了的，提高了的",
        jp: "改善された",
        family: "improve / improves / improvement",
        tips: "improved market conditions（改善了的市场状况）中过去分词作形容词修饰名词。improvement 是名词“改善”。",
        desc: "Sales rose because of improved quality."
    },
    {
        word: "swiftly",
        pos: "副",
        ipa: "/ˈswɪftli/",
        cn: "迅速地，敏捷地",
        jp: "迅速に",
        family: "swift / swiftness / swifts",
        tips: "the board swiftly approved... 中副词修饰谓语动词 approved。swift 是形容词“迅速的”，swiftness 是名词。",
        desc: "She swiftly finished the report."
    },
    {
        word: "seemingly",
        pos: "副",
        ipa: "/ˈsiːmɪŋli/",
        cn: "看起来，表面上",
        jp: "一見、表面上は",
        family: "seeming / to seem / seems",
        tips: "have seemingly decided（似乎已经决定）中副词插入现在完成时之间。seems 是动词第三人称单数。",
        desc: "He is seemingly calm."
    },
    {
        word: "formally",
        pos: "副",
        ipa: "/ˈfɔːrməli/",
        cn: "正式地",
        jp: "正式に",
        family: "formal / formalize / formality",
        tips: "formally trained（受过正式训练的）中副词修饰形容词 trained。formal 是形容词“正式的”，formality 是名词。",
        desc: "He was formally trained as a chef."
    },
    {
        word: "rarely",
        pos: "副",
        ipa: "/ˈrerli/",
        cn: "很少，罕见地",
        jp: "めったに〜ない",
        family: "rare / rarity / rareness",
        tips: "Mr. Gao rarely grants interviews 中副词放在主语和谓语之间表示频率。rare 是形容词“稀有的”。",
        desc: "We rarely eat out."
    },
    {
        word: "retailer",
        pos: "名",
        ipa: "/ˈriːteɪlər/",
        cn: "零售商",
        jp: "小売業者",
        family: "retail / retailed / retailers",
        tips: "an appliance retailer（家电零售店）是复合名词。retail 作名词表示“零售”时不可数，retailers 是复数形式。",
        desc: "That retailer sells furniture."
    },
    {
        word: "respectfully",
        pos: "副",
        ipa: "/rɪˈspektfəli/",
        cn: "礼貌地，恭敬地",
        jp: "丁寧に、敬意をもって",
        family: "respect / respectful / respects",
        tips: "respectfully declined（礼貌地拒绝）中副词修饰动词 declined。respectful 是形容词“尊敬的”。",
        desc: "She respectfully declined the offer."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0221]
    {
        id: 1,
        target: "aggressive",
        category: "練習",
        stem: "The coach warned the players that the opposing team had a reputation as a(n) ________ that rarely gave its rivals time to control the ball.",
        options: ["aggression", "aggressively", "aggressor", "aggressive"],
        correct: "aggressor",
        explanations: {
            guide: "as a(n) ________ 后需要指人的名词，且后文 rarely gave 说明是球队作为进攻一方，选 aggressor。",
            family: "aggression (n.敌意/侵略) | aggressively (adv.积极地/侵略性地) | aggressor (n.侵略者/进攻方) | aggressive (adj.积极的/侵略性的)。",
            details: "had a reputation as a(n) ________ 中冠词后缺名词中心词，that rarely gave 的先行词必须是能发出动作的一方；抽象名词不能发出 gave 的动作，形容词和副词也不能作中心词。",
            cn: "教练提醒球员们，对方球队以进攻方著称，很少给对手控球的时间。",
            jp: "コーチは選手たちに、相手チームはライバルにボールを支配する時間をほとんど与えない攻撃側（aggressor）として知られていると警告しました。"
        }
    },
    // [0222]
    {
        id: 2,
        target: "correctly",
        category: "練習",
        stem: "Before the report is sent to the client, the editor will make one final ________ to the figures in the table so that the totals match the invoices.",
        options: ["correctly", "corrects", "correction", "correcting"],
        correct: "correction",
        explanations: {
            guide: "make one final ________ to... 中形容词 final 后需要名词，选 correction（订正）。",
            family: "correctly (adv.正确地) | corrects (v.第三人称单数，订正) | correction (n.订正) | correcting (v-ing/动名词，订正)。",
            details: "make one final ________ to the figures 中 one final 后缺名词中心词，to 说明订正对象；副词和动词形式都不能作 make 的宾语中心词。",
            cn: "报告发送给客户之前，编辑会对表格中的数字做最后一次订正，使总额与发票一致。",
            jp: "報告書を顧客に送る前に、編集者は合計が請求書と一致するよう、表の数字に最後の訂正（correction）を加えます。"
        }
    },
    // [0223]
    {
        id: 3,
        target: "priority",
        category: "練習",
        stem: "When several repairs are waiting and only two engineers are available, the manager must ________ the jobs that affect the largest number of customers first.",
        options: ["priority", "prioritized", "prior", "prioritize"],
        correct: "prioritize",
        explanations: {
            guide: "must ________ the jobs 中情态动词后接动词原形并带宾语，选 prioritize（优先处理）。",
            family: "priority (n.优先事项) | prioritized (v-ed过去式/过去分词) | prior (adj.事先的) | prioritize (v.优先处理)。",
            details: "must ________ the jobs that... 中 must 后缺动词原形作谓语；名词、形容词和过去分词都不能跟在 must 后带宾语。",
            cn: "当多项维修在等待而只有两名工程师可用时，经理必须优先处理影响客户数量最多的工作。",
            jp: "複数の修理が待っていて技術者が2人しかいない場合、マネージャーは最も多くの顧客に影響する仕事を優先（prioritize）しなければなりません。"
        }
    },
    // [0224]
    {
        id: 4,
        target: "improved",
        category: "練習",
        stem: "The new software has brought about a noticeable ________ in the speed at which orders are processed, especially during the busiest weeks of the year.",
        options: ["improvement", "improves", "improve", "improved"],
        correct: "improvement",
        explanations: {
            guide: "a noticeable ________ in... 中冠词与形容词后需要名词，选 improvement（改善）。",
            family: "improvement (n.改善) | improves (v.第三人称单数，改善) | improve (v.改善) | improved (adj./v-ed，改善了的)。",
            details: "brought about a noticeable ________ in the speed 中 a noticeable 后缺名词中心词，in 说明改善的方面；动词和过去分词不能作中心词。",
            cn: "新软件明显提高了订单处理速度，尤其是在一年中最繁忙的几周。",
            jp: "新しいソフトウェアは、特に一年で最も忙しい時期に、注文処理の速度に目立った改善（improvement）をもたらしました。"
        }
    },
    // [0225]
    {
        id: 5,
        target: "swiftly",
        category: "練習",
        stem: "Customers who reported the fault online received a ________ response from the support team, even though the problem was reported late on a Friday evening.",
        options: ["swiftness", "swift", "swiftly", "swifts"],
        correct: "swift",
        explanations: {
            guide: "a ________ response 中空格修饰名词 response，选形容词 swift（迅速的）。",
            family: "swiftness (n.迅速) | swift (adj.迅速的) | swiftly (adv.迅速地) | swifts (n.复数，雨燕)。",
            details: "received a ________ response 中 a 与 response 之间需要形容词；副词不能修饰名词，抽象名词作定语语义不合，复数名词更不能放在 a 和单数名词之间。",
            cn: "在线报告故障的客户得到了支持团队的迅速回复，尽管问题是在周五晚上很晚才报告的。",
            jp: "オンラインで故障を報告した顧客は、金曜の夜遅くに報告したにもかかわらず、サポートチームから迅速な（swift）返答を受けました。"
        }
    },
    // [0226]
    {
        id: 6,
        target: "seemingly",
        category: "練習",
        stem: "Although the two reports use different figures, it ________ that both departments counted the same group of customers twice during the survey period.",
        options: ["seeming", "to seem", "seems", "seemingly"],
        correct: "seems",
        explanations: {
            guide: "it ________ that... 是固定结构，空格作谓语，选动词 seems（似乎）。",
            family: "seeming (adj.表面上的) | to seem (v.不定式，似乎) | seems (v.第三人称单数，似乎) | seemingly (adv.看起来)。",
            details: "it ________ that both departments counted... 中 it 是形式主语，后缺谓语动词，that 从句是真正主语；形容词、副词和不定式都不能作谓语。",
            cn: "虽然两份报告使用了不同的数字，但似乎两个部门在调查期间都把同一组客户计算了两次。",
            jp: "2つの報告書は異なる数値を使っていますが、両部門とも調査期間中に同じ顧客グループを2回数えたようです（seems）。"
        }
    },
    // [0227]
    {
        id: 7,
        target: "formally",
        category: "練習",
        stem: "Applicants are asked to wear ________ clothing to the interview, although the company allows casual dress during normal working hours.",
        options: ["formally", "formality", "formal", "formalize"],
        correct: "formal",
        explanations: {
            guide: "wear ________ clothing 中空格修饰名词 clothing，选形容词 formal（正式的）。",
            family: "formally (adv.正式地) | formality (n.形式上的礼节) | formal (adj.正式的) | formalize (v.使正式化)。",
            details: "wear ________ clothing 中空格位于动词宾语 clothing 前，需要形容词作定语；副词不能修饰名词，名词和动词放在此处也不成立。",
            cn: "申请人被要求穿正式服装参加面试，尽管公司在正常工作时间允许休闲着装。",
            jp: "応募者は面接に正式な（formal）服装を着るよう求められますが、会社は通常の勤務時間中のカジュアルな服装を許可しています。"
        }
    },
    // [0228]
    {
        id: 8,
        target: "rarely",
        category: "練習",
        stem: "Because the museum opens only on weekends, visitors have a ________ chance to see the collection unless they plan their trip carefully in advance.",
        options: ["rare", "rarity", "rarely", "rareness"],
        correct: "rare",
        explanations: {
            guide: "a ________ chance 中空格修饰名词 chance，选形容词 rare（稀有的、难得的）。",
            family: "rare (adj.稀有的) | rarity (n.珍品/稀有) | rarely (adv.很少) | rareness (n.稀奇)。",
            details: "have a ________ chance to see... 中 a 与 chance 之间需要形容词；副词不能修饰名词，两个抽象名词作定语语义不合。",
            cn: "由于博物馆只在周末开放，游客很难有机会看到藏品，除非提前仔细规划行程。",
            jp: "博物館は週末しか開いていないため、事前に旅行を慎重に計画しない限り、訪問者がコレクションを見る機会はめったに（rare）ありません。"
        }
    },
    // [0229]
    {
        id: 9,
        target: "retailer",
        category: "練習",
        stem: "Several online ________ have lowered their prices this month in an effort to attract customers who usually shop in physical stores.",
        options: ["retailer", "retailed", "retailers", "retail"],
        correct: "retailers",
        explanations: {
            guide: "Several online ________ have lowered 中 Several 后需要复数名词作主语，选 retailers（零售商们）。",
            family: "retailer (n.零售商) | retailed (v-ed过去式/过去分词，零售) | retailers (n.复数，零售商) | retail (adj./n.零售的/零售)。",
            details: "Several online ________ have lowered their prices 中 Several 要求复数名词，且谓语 have 也是复数；单数名词、不可数名词和动词形式都与主谓一致不合。",
            cn: "几家在线零售商本月降低了价格，试图吸引通常在实体店购物的客户。",
            jp: "いくつかのオンライン小売業者（retailers）は、通常実店舗で買い物をする顧客を引き付けるため、今月価格を下げました。"
        }
    },
    // [0230]
    {
        id: 10,
        target: "respectfully",
        category: "練習",
        stem: "The students listened in silence and remained ________ toward the guest speaker, even when they disagreed with some of his conclusions.",
        options: ["respect", "respectfully", "respects", "respectful"],
        correct: "respectful",
        explanations: {
            guide: "remained ________ toward... 中系动词后需要形容词作补语，选 respectful（尊敬的）。",
            family: "respect (v./n.尊敬) | respectfully (adv.礼貌地) | respects (v./n.第三人称单数/复数，尊敬) | respectful (adj.尊敬的)。",
            details: "remained ________ toward the guest speaker 中 remained 是系动词，后缺形容词补语说明主语状态；副词、名词和动词形式不能作补语。",
            cn: "学生们静静地听着，对客座演讲者保持尊敬，即使他们不同意他的一些结论。",
            jp: "学生たちは静かに聞き、結論の一部に同意しなくても、ゲストスピーカーに対して敬意を（respectful）持ち続けました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0221]
    {
        id: 11,
        target: "aggressive",
        category: "本番",
        stem: "Nelson College of Marketing will take on a more ________ strategy to attract participants for its training workshops.",
        options: ["aggressive", "aggressively", "aggression", "aggressor"],
        correct: "aggressive",
        explanations: {
            guide: "more ________ strategy 中空格修饰 strategy，选形容词 aggressive（积极的）。take on X 表示“决定做 X”。",
            family: "aggressive (adj.积极的) | aggressively (adv.积极地) | aggression (n.敌意) | aggressor (n.侵略者)。",
            details: "a more ________ strategy 中 more 是副词修饰空格，空格整体修饰名词 strategy，所以需要形容词；副词不能直接修饰名词，两个名词放在 strategy 前语义不通。",
            cn: "纳尔逊市场营销学院将采取更积极的战略来吸引参加其培训研讨会的人。",
            jp: "ネルソン・カレッジ・オブ・マーケティングは、研修ワークショップの参加者を集めるため、より積極的な（aggressive）戦略を採用します。"
        }
    },
    // [0222]
    {
        id: 12,
        target: "correctly",
        category: "本番",
        stem: "Charmody skin cream is only effective if applied ________ and immediately after the skin has been washed.",
        options: ["correction", "correctly", "correcting", "corrects"],
        correct: "correctly",
        explanations: {
            guide: "修饰过去分词 applied 的应为副词 correctly（正确地）。if 从句是 if (it is) applied 的省略形式。",
            family: "correction (n.订正) | correctly (adv.正确地) | correcting (v-ing/动名词，订正) | corrects (v.第三人称单数，订正)。",
            details: "if applied ________ and immediately... 中空格与 immediately 并列修饰 applied，需要副词；名词和动词形式不能修饰过去分词。",
            cn: "Charmody 护肤霜只有在清洁皮肤后立即正确地使用才有效。",
            jp: "Charmodyのスキンクリームは、肌を洗った直後に正しく（correctly）塗った場合にのみ効果があります。"
        }
    },
    // [0223]
    {
        id: 13,
        target: "priority",
        category: "本番",
        stem: "Every business owner knows that quality of service is a top ________ to attract and retain customers.",
        options: ["prior", "priority", "prioritize", "prioritized"],
        correct: "priority",
        explanations: {
            guide: "a top ________ 中缺少 is 的补语名词，选 priority（优先事项）。retain 表示“保持、留住”。",
            family: "prior (adj.事先的) | priority (n.优先事项) | prioritize (v.优先处理) | prioritized (v-ed过去式/过去分词)。",
            details: "is a top ________ 中 a top 后缺名词作补语，把 top 看作名词会使句意不通；形容词 prior 和动词形式都不能作补语中心词。",
            cn: "每个企业老板都知道，服务质量是吸引和留住客户的首要任务。",
            jp: "すべての事業主は、サービスの質が顧客を引き付け、維持するための最優先事項（priority）であることを知っています。"
        }
    },
    // [0224]
    {
        id: 14,
        target: "improved",
        category: "本番",
        stem: "Lion Construction reported yesterday that its net income had increased by nearly 20 percent in the second quarter, mainly because of ________ market conditions.",
        options: ["improve", "improved", "improves", "improvement"],
        correct: "improved",
        explanations: {
            guide: "空格修饰名词 market conditions，选形容词 improved（被改善了的）。net income 表示“净利润”。",
            family: "improve (v.改善) | improved (adj./v-ed，被改善了的) | improves (v.第三人称单数，改善) | improvement (n.改善)。",
            details: "because of ________ market conditions 中空格位于介词短语内、名词前，需要形容词修饰 conditions；动词和名词放在此处结构不成立。",
            cn: "Lion 建设公司昨天报告说，其第二季度净利润增长近 20%，主要是由于市场状况的改善。",
            jp: "Lion Constructionは昨日、第2四半期の純利益が市場環境の改善（improved）により約20%増加したと報告しました。"
        }
    },
    // [0225]
    {
        id: 15,
        target: "swiftly",
        category: "本番",
        stem: "With time running out before the busy season, the board ________ approved a plan to hire temporary factory workers until production targets were met.",
        options: ["swiftly", "swift", "swiftness", "swifts"],
        correct: "swiftly",
        explanations: {
            guide: "即使除去空格句子也成立，空格是修饰语；修饰谓语动词 approved 的是副词 swiftly（迅速地）。",
            family: "swiftly (adv.迅速地) | swift (adj.迅速的) | swiftness (n.迅速) | swifts (n.复数，雨燕)。",
            details: "the board ________ approved a plan 中主语和谓语都齐全，空格只能是修饰 approved 的副词；形容词和名词不能修饰动词。",
            cn: "距旺季到来的时间越来越短，董事会迅速批准了一项雇用工厂临时工人的计划，直到完成生产目标。",
            jp: "繁忙期までの時間が迫る中、取締役会は生産目標が達成されるまで工場の臨時工を雇う計画を迅速に（swiftly）承認しました。"
        }
    },
    // [0226]
    {
        id: 16,
        target: "seemingly",
        category: "本番",
        stem: "The hiring committee have ________ decided that they will appoint Mr. Tremblay as the next CEO.",
        options: ["seeming", "seemingly", "to seem", "seems"],
        correct: "seemingly",
        explanations: {
            guide: "空格插入现在完成时 have decided 之间修饰动词部分，选副词 seemingly（看起来）。",
            family: "seeming (adj.表面上的) | seemingly (adv.看起来) | to seem (v.不定式，似乎) | seems (v.第三人称单数，似乎)。",
            details: "have ________ decided 中 have 与过去分词之间需要副词；形容词和动词形式插入此处结构不成立，have to seem 的形式句意也不通。",
            cn: "招聘委员会似乎已经决定将任命特雷姆布雷先生为下任首席执行官。",
            jp: "採用委員会は、Tremblay氏を次のCEOに任命することを一見（seemingly）決定したようです。"
        }
    },
    // [0227]
    {
        id: 17,
        target: "formally",
        category: "本番",
        stem: "Tracy Hahn is a ________ trained pastry chef who has been working professionally with chocolate for over 10 years.",
        options: ["formal", "formally", "formalize", "formality"],
        correct: "formally",
        explanations: {
            guide: "副词 formally（正式地）修饰其后形容词 trained，意为“受过正式训练的”，句意通顺。",
            family: "formal (adj.正式的) | formally (adv.正式地) | formalize (v.使正式化) | formality (n.形式上的礼节)。",
            details: "a ________ trained pastry chef 中 trained 是形容词，空格修饰 trained 需要副词；形容词 formal 修饰教育、服装等，不修饰“受过训练的厨师”这样的人，名词和动词也不能修饰形容词。",
            cn: "特雷西·哈恩是一位经过正式培训的烘焙厨师，从事巧克力制作工作已超过 10 年。",
            jp: "Tracy Hahnは、10年以上チョコレートを専門に扱ってきた、正式に（formally）訓練を受けたペストリーシェフです。"
        }
    },
    // [0228]
    {
        id: 18,
        target: "rarely",
        category: "本番",
        stem: "Mr. Gao ________ grants interviews and almost never allows journalists onto his company's campus.",
        options: ["rare", "rarely", "rarity", "rareness"],
        correct: "rarely",
        explanations: {
            guide: "除去空格句子要素齐全，空格是修饰语；在主语和谓语之间修饰 grants 的是副词 rarely（很少）。grant 表示“给予、准许”，campus 指企业用地。",
            family: "rare (adj.稀有的) | rarely (adv.很少) | rarity (n.珍品) | rareness (n.稀奇)。",
            details: "Mr. Gao ________ grants interviews 中主语和谓语齐全，空格只能是修饰谓语的副词；形容词和名词不能修饰动词。",
            cn: "高先生很少接受采访，也几乎从不允许记者进入公司。",
            jp: "Gao氏はめったに（rarely）インタビューに応じず、記者が会社の敷地に入ることもほとんど許可しません。"
        }
    },
    // [0229]
    {
        id: 19,
        target: "retailer",
        category: "本番",
        stem: "Big Buy, an appliance ________ serving New Jersey, has recently opened a new store on Route 17 in Paramus.",
        options: ["retailer", "retail", "retailed", "retailers"],
        correct: "retailer",
        explanations: {
            guide: "空格处填与主语 Big Buy 同位语的名词，构成 appliance retailer（家电零售店）这一复合名词。",
            family: "retailer (n.零售商) | retail (adj./n.零售的/零售) | retailed (v-ed过去式/过去分词，零售) | retailers (n.复数，零售商)。",
            details: "an appliance ________ serving New Jersey 中 an 后需要单数名词作同位语；retail 作名词时不可数不能加 an，复数形式与 an 不合，动词形式不能作同位语中心词。",
            cn: "在新泽西州经营的家电零售商 Big Buy 公司最近在帕拉莫斯的 17 号线上开了一家新店。",
            jp: "ニュージャージー州で営業する家電小売業者（retailer）のBig Buyは最近、ParamusのRoute 17に新しい店舗を開きました。"
        }
    },
    // [0230]
    {
        id: 20,
        target: "respectfully",
        category: "本番",
        stem: "Janet Morris ________ declined an award for product design, as she felt others had contributed much more than her.",
        options: ["respect", "respectful", "respectfully", "respects"],
        correct: "respectfully",
        explanations: {
            guide: "空格在主语和谓语之间，修饰动词 declined 的是副词 respectfully（礼貌地）。decline 表示“婉拒”，contribute 表示“贡献”。",
            family: "respect (v./n.尊敬) | respectful (adj.尊敬的) | respectfully (adv.礼貌地) | respects (v./n.第三人称单数/复数，尊敬)。",
            details: "Janet Morris ________ declined an award 中主语谓语齐全，空格只能是修饰 declined 的副词；形容词、名词和动词形式不能修饰谓语动词。",
            cn: "珍妮特·莫里斯礼貌地拒绝了产品设计奖，因为她觉得其他人的贡献比自己更大。",
            jp: "Janet Morrisは、他の人々の貢献の方がはるかに大きいと感じたため、製品デザインの賞を丁寧に（respectfully）辞退しました。"
        }
    }
];
