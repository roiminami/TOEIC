// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0371-0380.js)
// 题目编号 0371-0380
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "buy",
        pos: "动",
        ipa: "/baɪ/",
        cn: "购买",
        jp: "買う",
        family: "buys / bought / buying",
        tips: "产品是被购买的一方时用 be bought；can 后接动词原形，can be bought 是含情态动词的被动语态。",
        desc: "You can buy tickets online."
    },
    {
        word: "broken",
        pos: "形",
        ipa: "/ˈbroʊkən/",
        cn: "坏了的，破损的",
        jp: "壊れた",
        family: "break / breaks / breaking / breaker",
        tips: "物品坏了用 be broken；breaker 作名词指“断路器”或“破坏者”。",
        desc: "The machine is broken."
    },
    {
        word: "spend",
        pos: "动",
        ipa: "/spend/",
        cn: "花费（金钱/时间）",
        jp: "使う、費やす",
        family: "spends / spent / spending",
        tips: "money spent on X 表示“用于 X 的钱”，过去分词作后置定语表被动；spend money on 表示“把钱花在……上”。",
        desc: "We spent a lot on utilities."
    },
    {
        word: "focus",
        pos: "动",
        ipa: "/ˈfoʊkəs/",
        cn: "集中，专注",
        jp: "集中する、注力する",
        family: "focuses / focused / focusing",
        tips: "focus on 表示“专注于”；分词结构中逻辑主语是主动方时用现在分词 focusing。streamline 指使有效率，simplify 指简化。",
        desc: "Please focus on the task."
    },
    {
        word: "require",
        pos: "动",
        ipa: "/rɪˈkwaɪər/",
        cn: "要求，需要",
        jp: "要求する、必要とする",
        family: "requires / required / requiring",
        tips: "人被要求做某事用 be required to do；require 后接宾语时是主动语态。",
        desc: "Participants are required to register."
    },
    {
        word: "invite",
        pos: "动",
        ipa: "/ɪnˈvaɪt/",
        cn: "邀请",
        jp: "招待する",
        family: "invites / invited / inviting",
        tips: "a letter inviting them 表示“一封邀请他们的信”，现在分词带宾语作定语；过去分词不伴随宾语。",
        desc: "They invited us to dinner."
    },
    {
        word: "return",
        pos: "动",
        ipa: "/rɪˈtɜːrn/",
        cn: "回复；返回",
        jp: "返信する；戻る",
        family: "returns / returned / returning",
        tips: "request 等表示要求、建议的动词后 that 从句谓语用动词原形（虚拟语气）；return a call 表示“回电话”。",
        desc: "Please return my call today."
    },
    {
        word: "submit",
        pos: "动",
        ipa: "/səbˈmɪt/",
        cn: "提交",
        jp: "提出する",
        family: "submits / submitted / submitting",
        tips: "submit a proposal 表示“提交提案”；主语复数时现在完成时用 have submitted。curator 指馆长。",
        desc: "Please submit the form by Friday."
    },
    {
        word: "tour",
        pos: "动",
        ipa: "/tʊər/",
        cn: "巡回演出；游览",
        jp: "巡演する；旅行する",
        family: "tours / toured / touring",
        tips: "having + 过去分词表示谓语动作之前发生的事；tour countries 表示“在各国巡回演出”。",
        desc: "The band toured Asia last year."
    },
    {
        word: "replace",
        pos: "动",
        ipa: "/rɪˈpleɪs/",
        cn: "更换，替换",
        jp: "交代させる、置き換える",
        family: "replaces / replaced / replacement",
        tips: "plans to replace 表示“更换……的计划”，不定式作 plans 的后置定语；replacement 是名词“替代者/更换”。chairperson 指会长、议长。",
        desc: "We replaced the old machine."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0371]
    {
        id: 1,
        target: "buy",
        category: "練習",
        stem: "Customers who prefer not to shop online can also ________ Nippon Noodle products at Asian grocery stores in most major cities.",
        options: ["be bought", "buying", "buy", "to buy"],
        correct: "buy",
        explanations: {
            guide: "can 后接动词原形，主语 Customers 是购买方且后接宾语，用 buy。",
            family: "be bought (被动原形被购买) | buying (v-ing现在分词购买) | buy (v.原形购买) | to buy (不定式购买).",
            details: "空格位于 can also 之后且后接宾语 Nippon Noodle products，主语 Customers 是购买的一方，需要主动原形 buy。be bought 构成被动则不能再带宾语，buying 和 to buy 不能跟在 can 后。",
            cn: "不喜欢网上购物的顾客也可以在大多数大城市的亚洲食品杂货店购买 Nippon Noodle 的产品。",
            jp: "オンラインで買い物をしたくない顧客は、ほとんどの主要都市のアジア系食料品店でもNippon Noodleの製品を買えます（buy）。"
        }
    },
    // [0372]
    {
        id: 2,
        target: "broken",
        category: "練習",
        stem: "When the circuit ________ tripped during the storm, the garden lamps stopped working and the manufacturer sent a technician the following morning.",
        options: ["breaking", "breaks", "broken", "breaker"],
        correct: "breaker",
        explanations: {
            guide: "the circuit ________ 中需要名词构成复合名词 circuit breaker（断路器），后接谓语 tripped。",
            family: "breaking (v-ing现在分词弄坏) | breaks (v.第三人称单数弄坏) | broken (adj./过去分词坏了的) | breaker (n.断路器/破坏者).",
            details: "空格位于 the circuit 之后、谓语 tripped 之前，需要名词中心词构成 circuit breaker；broken 是形容词，breaks 和 breaking 是动词形式，放在此处都会使主语结构不完整或多出谓语。",
            cn: "暴风雨期间断路器跳闸，花园灯停止工作，厂家第二天上午派了一名技术人员。",
            jp: "嵐の間にサーキットブレーカー（breaker）が落ちてガーデンランプが止まり、メーカーは翌朝技術者を派遣しました。"
        }
    },
    // [0373]
    {
        id: 3,
        target: "spend",
        category: "練習",
        stem: "According to the budget plan, households ________ more on utilities next year as electricity prices continue to rise across the region.",
        options: ["spent", "will spend", "spend", "spends"],
        correct: "will spend",
        explanations: {
            guide: "next year 表示将来，主语 households 是花费方，用 will spend 带宾语 more。",
            family: "spent (v-ed过去式/过去分词花费) | will spend (将来时将花费) | spend (v.原形花费) | spends (v.第三人称单数花费).",
            details: "空格需要主语 households 的谓语且后接宾语 more on utilities，next year 决定将来时，用 will spend。spent 是过去形式，spend 原形与将来语境不合，spends 只用于第三人称单数。",
            cn: "根据预算计划，随着全地区电价持续上涨，家庭明年将在公共费用上花费更多。",
            jp: "予算計画によると、地域全体で電気料金が上がり続けるため、世帯は来年公共料金により多く使う（will spend）でしょう。"
        }
    },
    // [0374]
    {
        id: 4,
        target: "focus",
        category: "練習",
        stem: "First State Bank remained ________ on simplifying loan procedures even after competitors began offering lower interest rates to business clients.",
        options: ["focusing", "focuses", "focus", "focused"],
        correct: "focused",
        explanations: {
            guide: "remained 后接形容词补语表示状态，用 focused on。",
            family: "focusing (v-ing现在分词集中) | focuses (v.第三人称单数集中) | focus (v.原形集中) | focused (v-ed过去式/过去分词集中的).",
            details: "空格位于 remained 之后、on 之前，需要形容词补语说明银行保持的状态，be/remain focused on 是固定搭配。focusing 是现在分词，不能作 remained 的补语表示状态；focus 和 focuses 是动词形式，结构不合。",
            cn: "即使竞争对手开始向企业客户提供更低利率，第一国家银行仍专注于简化贷款程序。",
            jp: "競合他社が法人顧客へより低い金利を提示し始めた後も、First State Bankは融資手続きの簡素化に集中し続けました（focused）。"
        }
    },
    // [0375]
    {
        id: 5,
        target: "require",
        category: "練習",
        stem: "The new policy ________ all participants in business trips to submit travel expense reports within five days, starting next month.",
        options: ["are required", "will require", "have required", "are requiring"],
        correct: "will require",
        explanations: {
            guide: "starting next month 表示将来，主语 policy 主动要求且后接宾语，用 will require。",
            family: "are required (被动语态被要求) | will require (将来时将要求) | have required (现在完成时已要求) | are requiring (现在进行时正在要求).",
            details: "空格需要主语 The new policy 的谓语，后接宾语 all participants 和不定式 to submit；starting next month 决定将来时，用主动的 will require。are required 是被动且主语单复数不合，have required 和 are requiring 时态与 next month 不符。",
            cn: "新政策将从下月起要求所有出差参与者在五天内提交旅行费用报告。",
            jp: "新方針は来月から、出張参加者全員に5日以内に旅費報告書を提出するよう求めます（will require）。"
        }
    },
    // [0376]
    {
        id: 6,
        target: "invite",
        category: "練習",
        stem: "The letter ________ by the mayor last week asked residents to attend a community meeting on May 1 to discuss the new park.",
        options: ["invite", "are invited", "inviting", "invited"],
        correct: "invited",
        explanations: {
            guide: "letter 与 invite 是被动关系且后接 by the mayor，用过去分词 invited 作后置定语。",
            family: "invite (v.原形邀请) | are invited (被动语态被邀请) | inviting (v-ing现在分词邀请) | invited (v-ed过去式/过去分词邀请).",
            details: "主句谓语是 asked，空格位于主语 The letter 之后、by the mayor 之前，是修饰 letter 的分词短语；信是被发出邀请的一方且有 by 短语，用过去分词 invited。inviting 表示信主动邀请且不能接 by 施事者，invite 和 are invited 会多出谓语。",
            cn: "市长上周发出的信要求居民参加5月1日的社区集会，讨论新公园事宜。",
            jp: "先週市長によって送られた（invited）手紙は、新しい公園について話し合うため5月1日の地域集会への出席を住民に求めました。"
        }
    },
    // [0377]
    {
        id: 7,
        target: "return",
        category: "練習",
        stem: "Mr. Stallard asked sales representatives ________ their customers' telephone calls immediately, even when they were away from the office.",
        options: ["returned", "return", "to return", "returning"],
        correct: "to return",
        explanations: {
            guide: "ask somebody to do 表示“要求某人做某事”，用不定式 to return。",
            family: "returned (v-ed过去式/过去分词回复) | return (v.原形回复) | to return (不定式回复) | returning (v-ing现在分词回复).",
            details: "空格位于 asked sales representatives 之后、宾语 their customers' telephone calls 之前，是 ask somebody to do 结构，需要不定式 to return。return 原形不能直接跟在宾语后，returned 和 returning 也不能构成该结构。",
            cn: "史泰拉德先生要求销售代表即使不在办公室，也要立即回复客户的电话。",
            jp: "Stallard氏は、営業担当者がオフィスを離れているときでも顧客の電話に直ちに返信する（to return）よう求めました。"
        }
    },
    // [0378]
    {
        id: 8,
        target: "submit",
        category: "練習",
        stem: "The historical society promised that its members ________ a budget proposal for the exhibition before the end of the month.",
        options: ["submitting", "are submitted", "would submit", "have submitted"],
        correct: "would submit",
        explanations: {
            guide: "promised 后 that 从句表示过去看将来，用 would submit 带宾语。",
            family: "submitting (v-ing现在分词提交) | are submitted (被动语态被提交) | would submit (过去将来/虚拟将提交) | have submitted (现在完成时已提交).",
            details: "主句谓语 promised 是过去时，that 从句中 before the end of the month 表示当时之后将要做的事，用 would submit。have submitted 表示已经完成，与承诺将来提交的语境不合；are submitted 是被动且不能带宾语，submitting 不能单独作谓语。",
            cn: "历史协会承诺，其会员将在月底前提交展览预算方案。",
            jp: "歴史協会は、会員が月末までに展覧会の予算案を提出する（would submit）と約束しました。"
        }
    },
    // [0379]
    {
        id: 9,
        target: "tour",
        category: "練習",
        stem: "The Tokyo Symphony Orchestra has been performing for over 20 years, having ________ more than 12 countries worldwide since its first overseas concert.",
        options: ["toured", "touring", "tour", "tours"],
        correct: "toured",
        explanations: {
            guide: "having 后接过去分词，since 提示完成意义，用 toured。",
            family: "toured (v-ed过去式/过去分词巡回演出) | touring (v-ing现在分词巡回演出) | tour (v.原形巡回演出) | tours (v.第三人称单数/n.复数巡回演出).",
            details: "空格位于 having 之后、宾语 more than 12 countries 之前，需要过去分词 toured 构成 having toured，表示主句动作之前已完成的巡演。touring 不能跟在 having 后表示完成，tour 和 tours 结构不合。",
            cn: "东京交响乐团演出已有20余年，自首次海外音乐会以来已在世界上超过12个国家巡回演出。",
            jp: "東京交響楽団は20年以上演奏を続けており、初の海外公演以来、世界12か国以上を巡演してきました（toured）。"
        }
    },
    // [0380]
    {
        id: 10,
        target: "replace",
        category: "練習",
        stem: "The board announced a ________ for its CEO on Monday, ending weeks of speculation about who would lead the company next.",
        options: ["replacement", "to replace", "replaced", "replace"],
        correct: "replacement",
        explanations: {
            guide: "a ________ for 中冠词后需要名词作宾语，用 replacement。",
            family: "replacement (n.替代者/更换) | to replace (不定式更换) | replaced (v-ed过去式/过去分词更换) | replace (v.原形更换).",
            details: "空格位于 announced a 之后、for its CEO 之前，需要单数名词中心词，replacement 表示“替代者”符合语境。to replace 是不定式，不能跟在冠词 a 后；replaced 和 replace 是动词形式，不能作 announced 的名词宾语。",
            cn: "董事会周一宣布了首席执行官的继任者，结束了数周来关于谁将领导公司的猜测。",
            jp: "取締役会は月曜日にCEOの後任（replacement）を発表し、次に誰が会社を率いるかについての数週間の憶測に終止符を打ちました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0371]
    {
        id: 11,
        target: "buy",
        category: "本番",
        stem: "Nippon Noodle sells most of its products online, but some of them can also ________ at Asian grocery stores.",
        options: ["buy", "buying", "to buy", "be bought"],
        correct: "be bought",
        explanations: {
            guide: "can 后接动词原形，产品是被购买的一方，用 be bought。",
            family: "buy (v.原形购买) | buying (v-ing现在分词购买) | to buy (不定式购买) | be bought (被动原形被购买).",
            details: "空格前有助动词 can，应填入动词原形；逗号后从句主语 some of them 中的 them 指 its products，产品是被购买的一方，所以被动语态 be bought 正确。产品不是购买的一方，主动语态 buy 填入后语意不通；buying 和 to buy 不能跟在 can 后。",
            cn: "Nippon Noodle 公司的大部分产品都在网上销售，但一些产品也可以在亚洲的食品杂货店购买。",
            jp: "Nippon Noodleは製品の大半をオンラインで販売していますが、一部はアジア系食料品店でも買えます（be bought）。"
        }
    },
    // [0372]
    {
        id: 12,
        target: "broken",
        category: "本番",
        stem: "Mr. Murphy sent a letter of complaint to the manufacturer, as two of the garden lamps he received were ________ and did not operate properly.",
        options: ["broken", "breaker", "breaks", "breaking"],
        correct: "broken",
        explanations: {
            guide: "were 后接过去分词，灯是被损坏的一方，用 broken。",
            family: "broken (adj./过去分词坏了的) | breaker (n.断路器/破坏者) | breaks (v.第三人称单数弄坏) | breaking (v-ing现在分词弄坏).",
            details: "句子结构是主句加 as 引导的从句；as 从句主语 two of the garden lamps 是被损坏的一方，所以与空格前 were 组合成被动语态的过去分词 broken 正确。空格前的 the garden lamps he received 中省略了作宾语的关系代词。breaker 是名词，breaks 和 breaking 不能作 were 的补语表示状态。",
            cn: "墨菲先生向厂家发出了投诉信，原因是收到的花园灯中有两盏坏了，无法正常工作。",
            jp: "Murphy氏はメーカーへ苦情の手紙を送りました。受け取ったガーデンランプのうち2つが壊れていて（broken）、正常に作動しなかったためです。"
        }
    },
    // [0373]
    {
        id: 13,
        target: "spend",
        category: "本番",
        stem: "According to a national survey, purchases of cars fell 0.2 percent, while money ________ on utilities was unchanged.",
        options: ["spend", "spends", "spent", "will spend"],
        correct: "spent",
        explanations: {
            guide: "while 从句谓语是 was unchanged，空格到 utilities 是主语修饰语，用过去分词 spent。",
            family: "spend (v.原形花费) | spends (v.第三人称单数花费) | spent (v-ed过去式/过去分词花费) | will spend (将来时将花费).",
            details: "while 引导的从句主语是 money，谓语动词是 was unchanged；从空格到 utilities 是主语的修饰语，所以用作后置定语的过去分词 spent 正确，money spent on X 中过去分词表被动。spend、spends、will spend 都是谓语形式，会使从句多出谓语。",
            cn: "一项全国调查显示，尽管公共费用支出金额没有变化，购车数量却下降了0.2%。",
            jp: "全国調査によると、公共料金に使われた（spent）金額は変わらなかった一方、車の購入は0.2％減少しました。"
        }
    },
    // [0374]
    {
        id: 14,
        target: "focus",
        category: "本番",
        stem: "First State Bank has streamlined its procedures for business clients, ________ on simplifying the process for obtaining short-term loans.",
        options: ["focus", "focusing", "focused", "focuses"],
        correct: "focusing",
        explanations: {
            guide: "主句谓语 has streamlined 已存在，逗号后分词结构逻辑主语是银行且主动，用 focusing。",
            family: "focus (v.原形集中) | focusing (v-ing现在分词集中) | focused (v-ed过去式/过去分词集中的) | focuses (v.第三人称单数集中).",
            details: "从句首到逗号是主句，空格后是分词结构作状语；分词的逻辑主语是主句主语 First State Bank，银行是 focus on 之后搭配的行动方，所以表示主动意义的现在分词 focusing 正确。表示被动意义的过去分词 focused 填入后语意不通，focus 和 focuses 会多出谓语。",
            cn: "第一国家银行致力于简化使用短期借款的流程，为法人客户简化了程序。",
            jp: "First State Bankは法人顧客向け手続きを効率化し、短期融資取得プロセスの簡素化に注力しています（focusing）。"
        }
    },
    // [0375]
    {
        id: 15,
        target: "require",
        category: "本番",
        stem: "Participants in last week's business trip ________ to submit the travel expense report as promptly as possible.",
        options: ["have required", "are requiring", "will require", "are required"],
        correct: "are required",
        explanations: {
            guide: "参加者是被要求的一方且后接 to submit，用被动语态 are required。",
            family: "have required (现在完成时已要求) | are requiring (现在进行时正在要求) | will require (将来时将要求) | are required (被动语态被要求).",
            details: "空格处需要主语 Participants 的谓语动词；参加者是被要求提交报告的一方，所以被动语态 are required 正确。空格后没有作为及物动词 require 宾语的名词，也表明被动语态正确，其他选项都与主动语态不一致。",
            cn: "上周参与出差的人被要求尽快提交旅行费用报告。",
            jp: "先週の出張参加者は、旅費報告書をできるだけ早く提出するよう求められています（are required）。"
        }
    },
    // [0376]
    {
        id: 16,
        target: "invite",
        category: "本番",
        stem: "Residents of Yankton recently received a letter from the mayor ________ them to attend a community meeting on May 1.",
        options: ["inviting", "invite", "invited", "are invited"],
        correct: "inviting",
        explanations: {
            guide: "空格后是为 a letter 添加信息的分词短语且带宾语 them，用现在分词 inviting。",
            family: "inviting (v-ing现在分词邀请) | invite (v.原形邀请) | invited (v-ed过去式/过去分词邀请) | are invited (被动语态被邀请).",
            details: "空格前为主句，空格后是为 a letter 添加补充信息的分词短语；现在分词 inviting 伴随着宾语 them，作表主动意义的修饰语，表示“邀请他们的一封信”。书信不是被邀请的一方，过去分词 invited 填入后语意不通，且过去分词不伴随宾语；invite 和 are invited 会多出谓语。",
            cn: "扬克顿的居民最近收到了市长的邀请函，将参加5月1日的社区集会。",
            jp: "Yanktonの住民は最近、5月1日の地域集会への出席を招待する（inviting）市長からの手紙を受け取りました。"
        }
    },
    // [0377]
    {
        id: 17,
        target: "return",
        category: "本番",
        stem: "Mr. Stallard has requested that sales representatives ________ their customers' telephone calls immediately and without fail.",
        options: ["return", "returned", "returning", "to return"],
        correct: "return",
        explanations: {
            guide: "request 后的 that 从句谓语用动词原形 return，与主语单复数和时态无关。",
            family: "return (v.原形回复) | returned (v-ed过去式/过去分词回复) | returning (v-ing现在分词回复) | to return (不定式回复).",
            details: "在表示要求和建议的动词 request 后的 that 从句中，谓语动词形式与主语的单复数和时态无关，使用动词原形表示想要实现的愿望，因此 return 正确。过去时 returned 填入后语意不通；表示要求、建议的动词还有 ask、demand、insist、recommend、suggest 等。",
            cn: "史泰拉德先生要求销售代表能够立即回复客户的电话。",
            jp: "Stallard氏は、営業担当者が顧客の電話に直ちに必ず返信する（return）よう求めました。"
        }
    },
    // [0378]
    {
        id: 18,
        target: "submit",
        category: "本番",
        stem: "Members of the historical society ________ a budget proposal for the exhibition to the museum's curator.",
        options: ["are submitted", "have submitted", "submitting", "would submit"],
        correct: "have submitted",
        explanations: {
            guide: "空格后紧接宾语 a budget proposal，主语 Members 复数，用现在完成时 have submitted。",
            family: "are submitted (被动语态被提交) | have submitted (现在完成时已提交) | submitting (v-ing现在分词提交) | would submit (过去将来/虚拟将提交).",
            details: "空格后紧接宾语 a budget proposal，作为主语 Members 的谓语动词发挥作用的现在完成时 have submitted 正确。are submitted 是被动语态，不接宾语；would submit 表示过去习惯的用法，但“习惯性地提出一项展览会预算方案”句意不合适；submitting 不能单独作谓语。",
            cn: "历史协会的会员们向博物馆馆长提交了展览预算方案。",
            jp: "歴史協会の会員は、展覧会の予算案を博物館の館長へ提出しました（have submitted）。"
        }
    },
    // [0379]
    {
        id: 19,
        target: "tour",
        category: "本番",
        stem: "The Tokyo Symphony Orchestra has been performing for over 20 years, having ________ more than 12 countries worldwide.",
        options: ["tour", "tours", "toured", "touring"],
        correct: "toured",
        explanations: {
            guide: "having 后接过去分词构成分词结构，表示谓语之前的事，用 toured。",
            family: "tour (v.原形巡回演出) | tours (v.第三人称单数/n.复数巡回演出) | toured (v-ed过去式/过去分词巡回演出) | touring (v-ing现在分词巡回演出).",
            details: "句首到逗号是主句，逗号后是以现在分词 having 开头的分词结构 having + 过去分词，表示谓语动词 has been performing 之前的事，toured 正确。如果把 tours 看作名词则句意不通；tour 和 touring 不能跟在 having 后构成完成式分词结构。",
            cn: "东京交响乐团在世界上超过12个国家巡回演出已有20余年。",
            jp: "東京交響楽団は20年以上演奏を続けており、世界12か国以上を巡演してきました（toured）。"
        }
    },
    // [0380]
    {
        id: 20,
        target: "replace",
        category: "本番",
        stem: "Smooth Communication's Chairperson, Mr. Roberts said the board had no plans ________ its CEO because they had absolute confidence in his ability.",
        options: ["replace", "replaced", "to replace", "replacement"],
        correct: "to replace",
        explanations: {
            guide: "plans 后接不定式作后置定语且带宾语 its CEO，用 to replace。",
            family: "replace (v.原形更换) | replaced (v-ed过去式/过去分词更换) | to replace (不定式更换) | replacement (n.替代者/更换).",
            details: "空格前是 Mr. Roberts said (that)...，省略了连接词 that；填入不定式 to replace 并紧接着宾语 its CEO，构成“更换 CEO 的计划”，不定式是修饰名词 plans 的后置定语。表示被动意义的过去分词 replaced 不接宾语，replace 原形和名词 replacement 不能作 plans 的后置定语带宾语。",
            cn: "Smooth Communication 公司董事长罗伯茨先生表示，董事会完全信任首席执行官的能力，因此不会安排换人。",
            jp: "Smooth Communicationの会長Roberts氏は、取締役会がCEOの能力に絶対の信頼を置いているため、交代させる（to replace）計画はないと述べました。"
        }
    }
];
