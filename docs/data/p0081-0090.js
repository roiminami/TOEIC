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
        stem: "The ________ between price and quality is not always clear, so buyers should check both before deciding.",
        options: ["relate", "relative", "relatively", "relation"],
        correct: "relation",
        explanations: {
            guide: "空格后有 between，需要能与 between 搭配作主语中心词的名词，选 relation（关系）。",
            family: "relate (v.使互相关联) | relative (adj.相对的; n.亲戚) | relatively (adv.相对地) | relation (n.关系)。",
            details: "The 后缺主语中心词，后面 between price and quality 修饰该名词；动词、形容词和副词都不能被冠词 the 限定后作主语，名词 relation 才能构成 The relation between... 这一结构。",
            cn: "价格与质量之间的关系并不总是明确的，因此买家在做决定前应检查这两方面。",
            jp: "価格と品質の関係（relation）は常に明確とは限らないため、購入者は決める前に両方を確認すべきです。"
        }
    },
    // [0082]
    {
        id: 2,
        target: "latest",
        category: "練習",
        stem: "Because the train was ________, several passengers missed the meeting that was scheduled to start at nine.",
        options: ["late", "lately", "lateness", "latest"],
        correct: "late",
        explanations: {
            guide: "be 动词 was 后需要作表语的形容词，结合错过会议的原因选 late（晚点的）。",
            family: "late (adj.迟的) | lately (adv.近来) | lateness (n.迟到/晚) | latest (adj.最新的)。",
            details: "the train was ________ 是主系表结构，空格作表语说明火车的状态；副词不能作表语，名词作表语需与 train 构成对等且通常要冠词，latest 无冠词也不合句意，只有 late 说明晚点导致误会。",
            cn: "由于火车晚点了，几名乘客错过了定于九点开始的会议。",
            jp: "電車が遅れた（late）ため、数名の乗客は9時に始まる予定だった会議に間に合いませんでした。"
        }
    },
    // [0083]
    {
        id: 3,
        target: "overwhelmingly",
        category: "練習",
        stem: "The amount of work may ________ new employees unless managers divide the tasks into smaller steps.",
        options: ["overwhelm", "overwhelmingly", "overwhelmed", "overwhelming"],
        correct: "overwhelm",
        explanations: {
            guide: "情态动词 may 后必须接动词原形作谓语，选 overwhelm（使不堪重负）。",
            family: "overwhelm (v.压倒) | overwhelmingly (adv.压倒性地) | overwhelmed (v-ed过去式/过去分词) | overwhelming (adj.压倒的)。",
            details: "may 是情态动词，后面缺谓语动词原形，宾语是 new employees；副词、形容词和过去分词都不能在 may 后独立作谓语。",
            cn: "如果管理者不把任务拆成更小的步骤，工作量可能会让新员工不堪重负。",
            jp: "管理者が仕事を小さな段階に分けなければ、仕事量が新入社員を圧倒してしまう（overwhelm）かもしれません。"
        }
    },
    // [0084]
    {
        id: 4,
        target: "submission",
        category: "練習",
        stem: "________ your application early will give you more time to correct any mistakes before the deadline.",
        options: ["submit", "submission", "submitted", "submitting"],
        correct: "submitting",
        explanations: {
            guide: "句首缺主语且后面带宾语 your application，需要动名词短语作主语，选 submitting（提交）。",
            family: "submit (v.提交) | submission (n.提交物) | submitted (v-ed过去式/过去分词) | submitting (v-ing/动名词，提交)。",
            details: "________ your application early 整体作主语，后接谓语 will give；submit 是及物动词，动名词作主语时必须带宾语，这里正好有 your application。原形和过去式不能作主语，名词后也不能直接接宾语。",
            cn: "提前提交申请能让你有更多时间在截止日期前改正错误。",
            jp: "申請書を早めに提出すること（submitting）で、締め切り前に間違いを直す時間をより多く確保できます。"
        }
    },
    // [0085]
    {
        id: 5,
        target: "majority",
        category: "練習",
        stem: "Traffic is a ________ problem in the city center, especially during the morning rush hour when buses are delayed.",
        options: ["majoring", "majority", "majors", "major"],
        correct: "major",
        explanations: {
            guide: "a 与名词 problem 之间需要形容词修饰 problem，选 major（重大的）。",
            family: "majoring (v-ing/动名词，主修) | majority (n.大多数) | majors (n.复数; v.第三人称单数) | major (adj.主要的; n.主修科目; v.主修)。",
            details: "a ________ problem 中 problem 已是中心名词，空格只能填定语；名词复数和动名词不能放在 a 与单数名词之间，majority 也不能修饰 problem，只有形容词 major 构成 a major problem 这一搭配。",
            cn: "交通是市中心的一个重大问题，尤其是在公交车延误的早高峰时段。",
            jp: "交通は市内中心部の主要な（major）問題であり、特にバスが遅れる朝のラッシュ時には深刻です。"
        }
    },
    // [0086]
    {
        id: 6,
        target: "feasibility",
        category: "練習",
        stem: "Working from home is ________ than commuting every day for employees who live far from the office.",
        options: ["more feasible", "feasibility", "feasibly", "feasible"],
        correct: "more feasible",
        explanations: {
            guide: "空格后有 than，需要比较级形式，选 more feasible（更可行的）。",
            family: "more feasible (adj.比较级，更可行的) | feasibility (n.可行性) | feasibly (adv.可行地) | feasible (adj.可行的)。",
            details: "is ________ than... 是比较结构，than 前必须用比较级；原级形容词不能直接接 than，名词和副词也不能作 is 的表语完成比较。",
            cn: "对于住得离办公室很远的员工来说，在家工作比每天通勤更可行。",
            jp: "オフィスから遠くに住む従業員にとって、在宅勤務は毎日通勤するより実行可能（more feasible）です。"
        }
    },
    // [0087]
    {
        id: 7,
        target: "private",
        category: "練習",
        stem: "The manager spoke ________ with each employee about the changes, rather than announcing them in front of everyone.",
        options: ["privatization", "privatize", "privately", "private"],
        correct: "privately",
        explanations: {
            guide: "空格修饰动词 spoke，表示说话方式，需要副词，选 privately（私下地）。",
            family: "privatization (n.私有化) | privatize (v.使私有化) | privately (adv.个人地) | private (adj.私人的)。",
            details: "spoke ________ with each employee 中谓语已完整，空格说明 spoke 的方式；形容词、动词和名词都不能修饰动词，只有副词 privately 与后面的 rather than announcing... 形成对照。",
            cn: "经理私下与每位员工谈了这些变化，而不是当着所有人的面宣布。",
            jp: "マネージャーは、全員の前で発表するのではなく、各従業員と個人的に（privately）変更について話しました。"
        }
    },
    // [0088]
    {
        id: 8,
        target: "consultation",
        category: "練習",
        stem: "The company hired a ________ to review its marketing strategy and suggest ways to reach younger customers.",
        options: ["consulted", "to consult", "consultation", "consultant"],
        correct: "consultant",
        explanations: {
            guide: "a 后需要可数名词单数作 hired 的宾语，且能执行 review 的动作，选 consultant（顾问）。",
            family: "consulted (v-ed过去式/过去分词) | to consult (不定式，咨询) | consultation (n.咨询) | consultant (n.顾问)。",
            details: "hired a ________ to review... 中空格是被雇用的人，后面不定式说明其职责；表示“咨询”的名词不能被人雇用去做事，动词形式也不能跟在 a 后作宾语。",
            cn: "该公司聘请了一名顾问来审查其营销策略，并提出吸引年轻客户的方法。",
            jp: "その会社は、マーケティング戦略を見直し、若い顧客に届く方法を提案してもらうため、コンサルタント（consultant）を雇いました。"
        }
    },
    // [0089]
    {
        id: 9,
        target: "loss",
        category: "練習",
        stem: "If we lower prices too much, we may ________ money even though sales increase.",
        options: ["lose", "loss", "lost", "losing"],
        correct: "lose",
        explanations: {
            guide: "may 后接动词原形，且宾语是 money，选 lose（损失）。",
            family: "lose (v.失去) | loss (n.损失/亏损) | lost (v-ed过去式/过去分词，失去) | losing (v-ing/动名词，失去)。",
            details: "we may ________ money 中 may 后缺谓语原形；名词、过去式和动名词都不能跟在情态动词后作谓语。注意 lose money 是固定搭配，表示“亏钱”。",
            cn: "如果我们把价格降得太低，即使销量增加，也可能会亏钱。",
            jp: "価格を下げすぎると、売上が増えてもお金を失う（lose）可能性があります。"
        }
    },
    // [0090]
    {
        id: 10,
        target: "cooperative",
        category: "練習",
        stem: "The two departments worked ________ to finish the project on time, sharing information at every stage.",
        options: ["cooperatively", "cooperate", "cooperatives", "cooperative"],
        correct: "cooperatively",
        explanations: {
            guide: "空格修饰 worked，表示合作方式，需要副词，选 cooperatively（合作地）。",
            family: "cooperatively (adv.合作地) | cooperate (v.合作) | cooperatives (n.复数，合作社) | cooperative (adj.合作的)。",
            details: "worked ________ to finish... 中 worked 已是谓语，空格说明工作方式；形容词不能修饰动词，动词原形和名词复数也不能放在谓语后作方式状语。",
            cn: "两个部门合作完成了项目并按时交付，在每个阶段都共享信息。",
            jp: "2つの部門は、各段階で情報を共有しながら、協力して（cooperatively）プロジェクトを期限内に終えました。"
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
            guide: "be 动词与形容词之间常填副词修饰形容词，选 relatively（相对地）。",
            family: "relative (adj.相对的; n.亲戚) | relatively (adv.相对地) | relation (n.关系) | relate (v.使互相关联)。",
            details: "he is unknown 已构成完整的主系表结构，空格只能作修饰语；紧随其后的是形容词 unknown，能修饰形容词的只有副词，名词和动词都进不了 is 与 unknown 之间。",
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
            guide: "所有格与名词之间需要形容词修饰名词，结合句意选 latest（最新的）。",
            family: "late (adj.迟的) | lately (adv.近来) | latest (adj.最新的/最近的) | lateness (n.迟)。",
            details: "Ms. Patel's ________ novel 中 novel 是主语中心词，空格作定语；副词和名词不能修饰 novel，两个形容词中只有 latest 能与“小说已被译成13种语言”这一出版语境相合。",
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
            guide: "主语与谓语动词之间常填副词修饰动词，选 overwhelmingly（压倒性地）。",
            family: "overwhelm (v.压倒) | overwhelming (adj.压倒的) | overwhelmingly (adv.压倒性地) | overwhelmed (v-ed过去式/过去分词)。",
            details: "The residents ________ approved... 中主语和谓语都已齐全，空格只能修饰 approved；形容词不能修饰动词，再插入一个动词形式会使句子多出谓语。overwhelmingly 与 approve 搭配表示以压倒性多数通过。",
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
            guide: "句首缺主语中心词，需要名词，选 submission（参赛作品）。",
            family: "submission (n.提交物) | submitted (v-ed过去式/过去分词) | submit (v.提交) | submitting (v-ing/动名词，提交)。",
            details: "The most imaginative ________ in the competition will receive... 中空格被形容词修饰并作主语；动词原形和过去式不能作主语，动名词 submitting 因 submit 是及物动词必须带宾语，这里没有宾语。比赛语境中 submission 指提交的作品。",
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
            guide: "a great majority of X 是固定表达，意为“X 的大部分”，选 majority。",
            family: "major (adj.主要的; n.主修科目; v.主修) | majority (n.大多数/大部分) | majors (n.复数; v.第三人称单数) | majoring (v-ing/动名词，主修)。",
            details: "A great ________ of employees use... 中空格作主语中心词并与 of employees 连用；形容词不能作主语，名词复数和动名词也构不成 a great ___ of 这一数量表达。谓语 use 为复数，与 employees 的数量概念一致。",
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
            guide: "冠词与介词之间填名词，study the feasibility of X 是重要表达，选 feasibility（可行性）。",
            family: "feasible (adj.可行的) | more feasible (adj.比较级，更可行的) | feasibility (n.可行性) | feasibly (adv.可行地)。",
            details: "studying the ________ of retooling... 中 the 与 of 之间缺宾语中心词，只能填名词；形容词、比较级和副词都不能被 the 限定后作 studying 的宾语。retool 指更新工厂设备。",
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
            guide: "所有格与名词之间要看后面的名词，需要形容词修饰 details，选 private（私人的）。",
            family: "private (adj.私人的) | privatize (v.使私有化) | privately (adv.个人地) | privatization (n.私营化/私有化)。",
            details: "patients' ________ details 中 details 已是宾语中心词，空格作定语；不能只看前面的所有格就选名词，否则会出现两个名词中心词。动词和副词也不能修饰 details。consent 指书面同意。",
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
            guide: "介词后填名词，且无冠词时选不可数名词，选 consultation（咨询）。",
            family: "consulted (v-ed过去式/过去分词) | consultation (n.咨询) | consultant (n.顾问) | to consult (不定式，咨询)。",
            details: "for ________ during the week 中 for 与 during 之间缺名词；可数名词 consultant 单数无冠词不能使用，动词形式和不定式也不能直接跟在介词 for 后。pharmacy 指药房。",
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
            guide: "a 加形容词后需要名词作宾语，record a loss 意为“出现亏损”，选 loss。",
            family: "lost (v-ed过去式/过去分词，失去) | loss (n.损失) | lose (v.失去) | losing (v-ing/动名词，失去)。",
            details: "record a substantial ________ 中 substantial 修饰空格，整体作 record 的宾语，中心词必须是名词；动词形式不能作宾语，动名词前不加 a、也不被形容词 substantial 修饰。substantial 意为大量的。",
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
            guide: "冠词与名词之间填形容词修饰 venture，cooperative venture 意为“合作企业”，选 cooperative。",
            family: "cooperate (v.合作) | cooperatively (adv.合作地) | cooperatives (n.复数，合作社) | cooperative (adj.合作的)。",
            details: "a ________ venture 中 venture 是主语中心词，空格作定语；动词、副词和名词复数都不能放在 a 与单数名词之间修饰 venture。dawn of the Internet 指互联网出现之初。",
            cn: "在互联网出现之初，为了开发出最早的搜索引擎之一，一些人创立了一家名为“Next Net”的合作公司。",
            jp: "インターネットの黎明期に、最初の検索エンジンの一つを作るため、Next Net という共同の（cooperative）事業が設立されました。"
        }
    }
];
