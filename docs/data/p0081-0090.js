// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0081-0090.js)
// 题目编号 0081-0090
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "relatively",
        pos: "副",
        ipa: "/ˈrelətɪvli/",
        cn: "相对地，比较地",
        jp: "比較的、相対的に",
        family: "relative / relatively / relation / relate",
        tips: "副词后缀 -ly。常见结构为“be 动词 + 副词 + 形容词”，空格处需要修饰形容词的副词。注意不要与形容词 relative（相对的）混淆。",
        desc: "The test was relatively easy."
    },
    {
        word: "latest",
        pos: "形",
        ipa: "/ˈleɪtɪst/",
        cn: "最新的，最近的",
        jp: "最新の、最近の",
        family: "late / lately / latest / lateness",
        tips: "latest 是形容词，意为“最新的”，常修饰 book、news、model 等名词。注意区分副词 lately（近来）和形容词 late（迟的）。",
        desc: "Have you seen her latest movie?"
    },
    {
        word: "overwhelmingly",
        pos: "副",
        ipa: "/ˌoʊvərˈwelmɪŋli/",
        cn: "压倒性地；绝大多数地",
        jp: "圧倒的に",
        family: "overwhelm / overwhelming / overwhelmingly / overwhelmed",
        tips: "托业高频位置考点：“主语 (S) + 副词 + 谓语动词 (V)”。常与 approve、support、vote 等动词搭配，表示“以压倒性多数”。",
        desc: "Voters overwhelmingly supported the plan."
    },
    {
        word: "submission",
        pos: "名",
        ipa: "/səbˈmɪʃn/",
        cn: "提交（物）；参赛作品",
        jp: "提出（物）；応募作品",
        family: "submit / submitted / submitting / submission",
        tips: "名词后缀 -sion 是典型的名词标识。在比赛语境中 submission 指“提交的作品”。注意动词 submit 是及物动词，动名词作主语时后面需要带宾语。",
        desc: "Please send your submission by Friday."
    },
    {
        word: "majority",
        pos: "名",
        ipa: "/məˈdʒɔːrəti/",
        cn: "大多数，大部分",
        jp: "大多数、大部分",
        family: "major / majority / majors / majoring",
        tips: "固定表达 a great majority of X（X 的大部分）。空格处作主语时需要名词 majority，不要与形容词 major（主要的）混淆。",
        desc: "The majority of students passed."
    },
    {
        word: "feasibility",
        pos: "名",
        ipa: "/ˌfiːzəˈbɪləti/",
        cn: "可行性",
        jp: "実現可能性、実行可能性",
        family: "feasible / more feasible / feasibility / feasibly",
        tips: "名词后缀 -ity。常见结构为“冠词 + 空格 + 介词 of”，空格处填名词。重要表达：study the feasibility of X（研究 X 的可行性）。",
        desc: "We checked the feasibility of the plan."
    },
    {
        word: "private",
        pos: "形",
        ipa: "/ˈpraɪvət/",
        cn: "私人的，个人的；私密的",
        jp: "個人的な、私的な",
        family: "private / privatize / privately / privatization",
        tips: "“所有格 + 空格 + 名词”结构中，空格处应填修饰后面名词的形容词。不要只看空格前的所有格就误选名词 privatization（私有化）。",
        desc: "This is my private phone number."
    },
    {
        word: "consultation",
        pos: "名",
        ipa: "/ˌkɑːnsəlˈteɪʃn/",
        cn: "咨询，商量",
        jp: "相談、コンサルテーション",
        family: "consult / consulted / consultation / consultant",
        tips: "名词后缀 -tion。consultation 是不可数名词，可无冠词使用；consultant（顾问）是可数名词，单数时需要冠词。注意“介词 + 空格 + 介词”中间填名词。",
        desc: "The doctor offers free consultation."
    },
    {
        word: "loss",
        pos: "名",
        ipa: "/lɔːs/",
        cn: "损失，亏损",
        jp: "損失、赤字",
        family: "lose / lost / losing / loss",
        tips: "“a + 形容词 + 空格”结构中空格处需要名词作宾语。record a loss 意为“出现亏损”。注意区分动词 lose（失去）及其过去式 lost。",
        desc: "The company had a loss last year."
    },
    {
        word: "cooperative",
        pos: "形",
        ipa: "/koʊˈɑːpərətɪv/",
        cn: "合作的，协作的",
        jp: "協力的な、共同の",
        family: "cooperate / cooperatively / cooperatives / cooperative",
        tips: "形容词后缀 -ive。常见结构为“冠词 + 空格 + 名词”，空格处填修饰名词的形容词。cooperative venture 意为“合作企业”。",
        desc: "They run a cooperative farm."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0081]
    {
        id: 1,
        target: "relatively",
        category: "練習",
        stem: "He is ________ unknown in this town.",
        options: ["relate", "relative", "relatively", "relation"],
        correct: "relatively",
        explanations: {
            guide: "he is unknown 已构成完整的 SVC 结构，空格处需要修饰形容词 unknown 的副词，选 relatively（相对地）。",
            family: "relate (v.使互相关联) | relative (adj.相对的; n.亲戚) | relatively (adv.相对地) | relation (n.关系)。",
            details: "形容词 relative 和名词 relation 都不能修饰形容词 unknown；动词 relate 也不能置于 be 动词与形容词之间。",
            cn: "在这个镇上，他相对来说并不出名。",
            jp: "この町では、彼は比較的（relatively）知られていません。"
        }
    },
    // [0082]
    {
        id: 2,
        target: "latest",
        category: "練習",
        stem: "This is her ________ book.",
        options: ["late", "lately", "lateness", "latest"],
        correct: "latest",
        explanations: {
            guide: "空格后是名词 book，需要填入修饰它的形容词。结合句意表示“最新的书”，选 latest。",
            family: "late (adj.迟的) | lately (adv.近来) | lateness (n.迟到/晚) | latest (adj.最新的)。",
            details: "late 意为“迟的”，与 book 搭配语义不通；lately 是副词，lateness 是名词，都不能修饰名词 book。",
            cn: "这是她最新的一本书。",
            jp: "これは彼女の最新の（latest）本です。"
        }
    },
    // [0083]
    {
        id: 3,
        target: "overwhelmingly",
        category: "練習",
        stem: "Voters ________ approved the new plan.",
        options: ["overwhelm", "overwhelmingly", "overwhelmed", "overwhelming"],
        correct: "overwhelmingly",
        explanations: {
            guide: "主谓结构 Voters approved 已完整，在主语与动词之间需要填入副词修饰动词 approved，选 overwhelmingly（压倒性地）。",
            family: "overwhelm (v.压倒) | overwhelmingly (adv.压倒性地) | overwhelmed (v-ed过去式/过去分词) | overwhelming (adj.压倒的)。",
            details: "主语和谓语动词之间不可直接插入另一个动词（overwhelm、overwhelmed）或形容词（overwhelming）。",
            cn: "选民以压倒性的多数批准了新计划。",
            jp: "有権者は圧倒的に（overwhelmingly）新しい計画を承認しました。"
        }
    },
    // [0084]
    {
        id: 4,
        target: "submission",
        category: "練習",
        stem: "Each ________ must be sent by Friday.",
        options: ["submit", "submission", "submitted", "submitting"],
        correct: "submission",
        explanations: {
            guide: "空格处缺少句子的主语，需要填入名词，选 submission（提交物）。",
            family: "submit (v.提交) | submission (n.提交物) | submitted (v-ed过去式/过去分词) | submitting (v-ing/动名词，提交)。",
            details: "submitted 是过去式/过去分词，submit 是动词原形，都不能作主语；submitting 作动名词时因 submit 是及物动词，后面需要带宾语。",
            cn: "每份提交作品都必须在周五前寄出。",
            jp: "各提出物（submission）は金曜日までに送らなければなりません。"
        }
    },
    // [0085]
    {
        id: 5,
        target: "majority",
        category: "練習",
        stem: "A great ________ of students walk to school.",
        options: ["majoring", "major", "majors", "majority"],
        correct: "majority",
        explanations: {
            guide: "空格处需要作主语的名词，固定表达 a great majority of X 意为“X 的大部分”，选 majority。",
            family: "majoring (v-ing/动名词，主修) | major (adj.主要的; n.主修科目; v.主修) | majors (n.复数; v.第三人称单数) | majority (n.大多数)。",
            details: "major 作名词时意为“主修科目”，与句意不符；majors 和 majoring 也不能构成 a great ___ of 的表达。",
            cn: "大部分学生步行去学校。",
            jp: "学生の大多数（majority）は歩いて学校へ行きます。"
        }
    },
    // [0086]
    {
        id: 6,
        target: "feasibility",
        category: "練習",
        stem: "We are studying the ________ of the plan.",
        options: ["more feasible", "feasibility", "feasibly", "feasible"],
        correct: "feasibility",
        explanations: {
            guide: "空格前后是“冠词 the + 空格 + 介词 of”，空格处应填名词，选 feasibility（可行性）。",
            family: "more feasible (adj.比较级，更可行的) | feasibility (n.可行性) | feasibly (adv.可行地) | feasible (adj.可行的)。",
            details: "形容词 feasible、其比较级 more feasible 和副词 feasibly 都不能置于冠词与介词之间作宾语。",
            cn: "我们正在研究这个计划的可行性。",
            jp: "私たちはその計画の実現可能性（feasibility）を検討しています。"
        }
    },
    // [0087]
    {
        id: 7,
        target: "private",
        category: "練習",
        stem: "Please do not share my ________ details.",
        options: ["privatization", "privatize", "privately", "private"],
        correct: "private",
        explanations: {
            guide: "空格后是名词 details，需要填入修饰它的形容词，选 private（私人的）。",
            family: "privatization (n.私有化) | privatize (v.使私有化) | privately (adv.个人地) | private (adj.私人的)。",
            details: "不要只看空格前的所有格 my 就误选名词 privatization，还要确认空格后的名词；动词和副词也不能修饰名词 details。",
            cn: "请不要分享我的个人信息。",
            jp: "私の個人的な（private）情報を共有しないでください。"
        }
    },
    // [0088]
    {
        id: 8,
        target: "consultation",
        category: "練習",
        stem: "A doctor is available for ________ today.",
        options: ["consulted", "to consult", "consultation", "consultant"],
        correct: "consultation",
        explanations: {
            guide: "空格处于介词 for 之后，需要填入名词；空格前没有冠词，应选不可数名词 consultation（咨询）。",
            family: "consulted (v-ed过去式/过去分词) | to consult (不定式，咨询) | consultation (n.咨询) | consultant (n.顾问)。",
            details: "consultant 是可数名词，单数无冠词时不能使用；consulted 是动词形式，to consult 是不定式，都不能紧跟在介词后面。",
            cn: "今天有一位医生可以提供咨询。",
            jp: "今日は医師による相談（consultation）が受けられます。"
        }
    },
    // [0089]
    {
        id: 9,
        target: "loss",
        category: "練習",
        stem: "The company recorded a big ________ last year.",
        options: ["loss", "lose", "lost", "losing"],
        correct: "loss",
        explanations: {
            guide: "空格部分是 a big ________，缺少动词 recorded 的宾语，需要填入名词，选 loss（损失/亏损）。",
            family: "loss (n.损失/亏损) | lose (v.失去) | lost (v-ed过去式/过去分词，失去) | losing (v-ing/动名词，失去)。",
            details: "lost 和 lose 都是动词形式，不能作宾语；动名词 losing 前不加冠词 a，也不被形容词 big 修饰。",
            cn: "这家公司去年出现了大额亏损。",
            jp: "その会社は昨年、大きな損失（loss）を記録しました。"
        }
    },
    // [0090]
    {
        id: 10,
        target: "cooperative",
        category: "練習",
        stem: "They started a ________ business together.",
        options: ["cooperative", "cooperate", "cooperatives", "cooperatively"],
        correct: "cooperative",
        explanations: {
            guide: "空格处于冠词 a 与名词 business 之间，需要填入修饰名词的形容词，选 cooperative（合作的）。",
            family: "cooperative (adj.合作的) | cooperate (v.合作) | cooperatives (n.复数，合作社) | cooperatively (adv.合作地)。",
            details: "动词 cooperate、副词 cooperatively 和名词复数 cooperatives 都不能置于冠词与名词之间修饰 business。",
            cn: "他们一起创办了一家合作企业。",
            jp: "彼らは一緒に共同の（cooperative）事業を始めました。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0081]
    {
        id: 11,
        target: "relatively",
        category: "本番",
        stem: "Although Michael Young has been performing as a guitarist for many years, he is ________ unknown in the Japanese music industry.",
        options: ["relative", "relatively", "relation", "relate"],
        correct: "relatively",
        explanations: {
            guide: "空格前后是 he is unknown，SVC 结构的句子已经成立，所以空格处应该填修饰语。修饰紧跟其后形容词 unknown（不知名的）的是副词 relatively（相对地）。relative 是形容词“相对的”或名词“亲戚”。relation “关系”是名词。relate “使互相关联”是动词。",
            family: "relative (adj.相对的; n.亲戚) | relatively (adv.相对地) | relation (n.关系) | relate (v.使互相关联)。",
            details: "修饰形容词的是副词。“be 动词 + 副词 + 形容词”是词性题的高频句式，形容词、名词和动词都不能修饰形容词 unknown。",
            cn: "虽然迈克尔·杨已经作为一名吉他手表演了很多年，但相对来说，他在日本音乐界没有那么大的名声。",
            jp: "マイケル・ヤングは長年ギタリストとして演奏してきましたが、日本の音楽業界では比較的（relatively）知られていません。"
        }
    },
    // [0082]
    {
        id: 12,
        target: "latest",
        category: "本番",
        stem: "Ms. Patel's ________ novel, Clipped Wings, has been translated into 13 languages since it was first published.",
        options: ["late", "lately", "latest", "lateness"],
        correct: "latest",
        explanations: {
            guide: "该句主语是空格后的名词 novel（小说），空格处需要修饰它的形容词。在形容词 late、latest 之中，填在“Patel 女士的 ________ 小说”的空格里，使意思通顺的是 latest（最近的）。late “迟的”，意思不通。lately “近来”是副词。lateness “迟”是名词。",
            family: "late (adj.迟的) | lately (adv.近来) | latest (adj.最新的/最近的) | lateness (n.迟)。",
            details: "latest 意为“最新的”，常修饰 novel、book、news 等名词；lately 是副词“近来”，不能修饰名词。",
            cn: "帕特尔女士最新的小说《折翼》自第一次出版以来，已被译成 13 种语言。",
            jp: "パテル氏の最新の（latest）小説『Clipped Wings』は、初版以来13の言語に翻訳されています。"
        }
    },
    // [0083]
    {
        id: 13,
        target: "overwhelmingly",
        category: "本番",
        stem: "The residents of Jamestown and Tomasville ________ approved the construction of a highway to connect the two cities.",
        options: ["overwhelm", "overwhelming", "overwhelmingly", "overwhelmed"],
        correct: "overwhelmingly",
        explanations: {
            guide: "The residents S ________ approved V ... 这句话 SV 之间应填的是修饰空格后动词 approve 的副词 overwhelmingly（压倒性地）。overwhelm “压倒”是动词。overwhelming “压倒的”是形容词。overwhelmed 是动词的过去式和过去分词。",
            family: "overwhelm (v.压倒) | overwhelming (adj.压倒的) | overwhelmingly (adv.压倒性地) | overwhelmed (v-ed过去式/过去分词)。",
            details: "SV 之间填副词是词性题的常见题型。overwhelmingly 常与 approve、support 等动词搭配，表示“以压倒性多数”。",
            cn: "詹姆斯敦和托马斯维尔的居民以压倒性的多数同意修建连接两座城市的高速公路。",
            jp: "ジェームズタウンとトーマスビルの住民は、二つの都市を結ぶ高速道路の建設を圧倒的に（overwhelmingly）承認しました。"
        }
    },
    // [0084]
    {
        id: 14,
        target: "submission",
        category: "本番",
        stem: "The most imaginative ________ in the photography competition will receive a new laptop computer from Candy Computers.",
        options: ["submission", "submitted", "submit", "submitting"],
        correct: "submission",
        explanations: {
            guide: "由于缺少句子的主语，所以空格处填名词 submission（提交物）。submitted 是动词 submit（提交）的过去式和过去分词。submitting 是其现在分词和动名词。动名词可以作主语，但由于 submit 是及物动词，需要像 Submitting a photo is ... 这样带有宾语。",
            family: "submission (n.提交物) | submitted (v-ed过去式/过去分词) | submit (v.提交) | submitting (v-ing/动名词，提交)。",
            details: "submit 是动词原形，不能作主语。submission 在比赛语境中指“提交的作品/参赛作品”。",
            cn: "摄影比赛中最有想象力的作品会得到由 Candy Computers 提供的新型笔记本电脑。",
            jp: "写真コンテストで最も想像力豊かな応募作品（submission）は、Candy Computers から新しいノートパソコンを受け取ります。"
        }
    },
    // [0085]
    {
        id: 15,
        target: "majority",
        category: "本番",
        stem: "A great ________ of employees use public transport to get to work because of the cost of parking in the city.",
        options: ["major", "majority", "majors", "majoring"],
        correct: "majority",
        explanations: {
            guide: "空格处需要作为主语的名词，所以 majority 是正确答案。a great majority of X 是“X 的大部分”的意思。major 是形容词“主要的”、名词“主修科目”或动词“主修”，名词和句子意思不符。majors 是名词的复数形式或动词第三人称单数现在时。majoring 是现在分词和动名词。",
            family: "major (adj.主要的; n.主修科目; v.主修) | majority (n.大多数/大部分) | majors (n.复数; v.第三人称单数) | majoring (v-ing/动名词，主修)。",
            details: "a great majority of X 是固定表达。谓语动词 use 为复数形式，与 employees 的数量概念一致。",
            cn: "考虑到城市里的停车费用，大部分员工使用公共交通去上班。",
            jp: "市内の駐車料金のため、従業員の大多数（majority）は公共交通機関を使って通勤しています。"
        }
    },
    // [0086]
    {
        id: 16,
        target: "feasibility",
        category: "本番",
        stem: "The communications manager from Golden Egg Appliances says the company is studying the ________ of retooling its factory in Ohio.",
        options: ["feasible", "more feasible", "feasibility", "feasibly"],
        correct: "feasibility",
        explanations: {
            guide: "空格前后是“冠词 ________ 介词”，所以空格处应填名词 feasibility（可行性）。study the feasibility of X（研究 X 的可行性）是重要表达。形容词 feasible “可行的”也是重要词汇。more feasible 是其比较级。feasibly “可行地”是副词。",
            family: "feasible (adj.可行的) | more feasible (adj.比较级，更可行的) | feasibility (n.可行性) | feasibly (adv.可行地)。",
            details: "“冠词 ___ 介词”中间填名词的模式非常常见。retool 意为“替换（工厂等的）机械设备”。",
            cn: "来自 Golden Egg 电器的宣传部长表示，公司正在研究重新装备俄亥俄州工厂的可行性。",
            jp: "Golden Egg Appliances の広報部長によると、同社はオハイオ州の工場の設備更新の実現可能性（feasibility）を検討しています。"
        }
    },
    // [0087]
    {
        id: 17,
        target: "private",
        category: "本番",
        stem: "Hospital staff members are not permitted to share patients' ________ details with outside parties without written consent.",
        options: ["private", "privatize", "privately", "privatization"],
        correct: "private",
        explanations: {
            guide: "“所有格 ________ 名词”的空格处应填修饰紧跟其后名词 details（详情）的形容词 private（私人的）。privatize “使私有化”是动词。privately “个人地”是副词。privatization “私营化”是名词。不能只看到空格前的所有格就选择名词 privatization，空格后也一定要确认。",
            family: "private (adj.私人的) | privatize (v.使私有化) | privately (adv.个人地) | privatization (n.私营化/私有化)。",
            details: "consent 意为“同意，准许”。private details 指“个人信息/私人详情”。",
            cn: "没有书面同意，医院职员不允许对外透露病人的个人信息。",
            jp: "書面による同意なしに、病院の職員が患者の個人的な（private）情報を外部に共有することは許可されていません。"
        }
    },
    // [0088]
    {
        id: 18,
        target: "consultation",
        category: "本番",
        stem: "The large drugstore includes a pharmacy with a doctor on hand for ________ during the week.",
        options: ["consulted", "consultation", "consultant", "to consult"],
        correct: "consultation",
        explanations: {
            guide: "“介词 ________ 介词”的空格中应填名词 consultation 或 consultant。由于空格前没有冠词，所以选择不可数名词 consultation（咨询）。consultant “顾问”是可数名词，不能按单数或无冠词形式来使用。consulted 是动词 consult（向……咨询）的过去式和过去分词。to consult 是不定式，不能紧跟在介词后面。",
            family: "consulted (v-ed过去式/过去分词) | consultation (n.咨询) | consultant (n.顾问) | to consult (不定式，咨询)。",
            details: "pharmacy 意为“（医院等的）药房”；consultation 指“（对专业人士的）咨询”。可数与不可数的区别是本题的关键。",
            cn: "那家大型药店有一间用药咨询室，里面每天都有值班医生负责接受咨询。",
            jp: "その大型ドラッグストアには薬局があり、平日は相談（consultation）に応じる医師が常駐しています。"
        }
    },
    // [0089]
    {
        id: 19,
        target: "loss",
        category: "本番",
        stem: "The fashion chain announced that it expected to record a substantial ________ in the second quarter.",
        options: ["lost", "loss", "lose", "losing"],
        correct: "loss",
        explanations: {
            guide: "空格部分是 a substantial ________（大量的……），缺少动词 record（记录）的宾语。作为宾语的是名词，所以 loss（损失）是正确答案。lost 是动词 lose（失去）的过去式和过去分词。losing 是现在分词和动名词，动名词不加冠词 a 且不被形容词修饰，而是被副词修饰。",
            family: "lost (v-ed过去式/过去分词，失去) | loss (n.损失) | lose (v.失去) | losing (v-ing/动名词，失去)。",
            details: "lose 是动词原形，不能作宾语。substantial 意为“很多，大量的”；record a loss 意为“出现亏损”。",
            cn: "那家时装连锁店宣布预计第二季度会有大规模亏损。",
            jp: "そのファッションチェーンは、第2四半期に大きな損失（loss）を記録する見込みだと発表しました。"
        }
    },
    // [0090]
    {
        id: 20,
        target: "cooperative",
        category: "本番",
        stem: "At the dawn of the Internet, a ________ venture called Next Net was founded to create one of the first search engines.",
        options: ["cooperate", "cooperatively", "cooperatives", "cooperative"],
        correct: "cooperative",
        explanations: {
            guide: "“冠词 ________ 名词”的空格处应填形容词。修饰名词 venture（企业）的形容词是 cooperative（合作的）。cooperative venture 是“合作企业”的意思。cooperate “合作”是动词。cooperatively “合作地”是副词。cooperatives 是“合作社”这一名词的复数形式。",
            family: "cooperate (v.合作) | cooperatively (adv.合作地) | cooperatives (n.复数，合作社) | cooperative (adj.合作的)。",
            details: "dawn 意为“开始，开端”；venture 意为“冒险事业，企业”。at the dawn of the Internet 意为“在互联网出现之初”。",
            cn: "在互联网出现之初，为了开发出最早的搜索引擎之一，一些人创立了一家名为“Next Net”的合作公司。",
            jp: "インターネットの黎明期に、最初の検索エンジンの一つを作るため、Next Net という共同の（cooperative）事業が設立されました。"
        }
    }
];
