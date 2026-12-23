// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0481-0490.js)
// 题目编号 0481-0490
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "prior to",
        pos: "介",
        ipa: "/ˈpraɪər tuː/",
        cn: "在……之前",
        jp: "～の前に",
        family: "prior / priority / prioritize",
        tips: "prior to 是介词短语，后接名词或动名词，这里的 to 不是不定式，不能接动词原形。",
        desc: "Please sign in prior to the meeting."
    },
    {
        word: "such as",
        pos: "介",
        ipa: "/sʌtʃ æz/",
        cn: "例如，诸如",
        jp: "～のような、例えば",
        family: "such / as / like",
        tips: "such as 后接名词，举例说明前面的名词；as of 后接时间，表示“截至/从……起”。",
        desc: "Fruits such as apples are healthy."
    },
    {
        word: "in addition to",
        pos: "介",
        ipa: "/ɪn əˈdɪʃn tuː/",
        cn: "除了……之外（还）",
        jp: "～に加えて",
        family: "addition / additional / additionally",
        tips: "in addition to 是介词短语，后接名词或动名词；moreover 是副词，后接完整句子。注意 accommodation 意为“住宿”。",
        desc: "In addition to English, she speaks French."
    },
    {
        word: "as long as",
        pos: "连",
        ipa: "/æz lɔːŋ æz/",
        cn: "只要",
        jp: "～である限り、～しさえすれば",
        family: "long / length / along",
        tips: "as long as 引导条件状语从句，意为“只要”，相当于 on condition that；in spite of、due to 是介词，后接名词。",
        desc: "You can stay as long as you like."
    },
    {
        word: "despite",
        pos: "介",
        ipa: "/dɪˈspaɪt/",
        cn: "尽管",
        jp: "～にもかかわらず",
        family: "in spite of / although / however",
        tips: "despite 是介词，后接名词结构；although、whereas 是连词，后接完整分句；however 是副词。",
        desc: "Despite the rain, we went out."
    },
    {
        word: "given that",
        pos: "连",
        ipa: "/ˈɡɪvn ðæt/",
        cn: "鉴于，考虑到",
        jp: "～であることを考えると",
        family: "given / give / gave",
        tips: "given that 是连词，后接完整分句；given 单独使用是介词，后接名词，两者容易混淆。significantly 意为“显著地”。",
        desc: "Given that it is late, we should leave."
    },
    {
        word: "as",
        pos: "连",
        ipa: "/æz/",
        cn: "因为；当……时",
        jp: "～なので、～のとき",
        family: "because / since / due to",
        tips: "as 作连词可表示原因，后接分句；due to 是介词，后接名词。rating 意为“等级，级别”。",
        desc: "As it was raining, we stayed home."
    },
    {
        word: "rather than",
        pos: "介",
        ipa: "/ˈræðər ðæn/",
        cn: "而不是",
        jp: "～よりむしろ、～ではなく",
        family: "rather / instead of / prefer",
        tips: "rather than 后可接名词、动名词或动词原形，表示取舍；even though、so that 是连词，后接分句。",
        desc: "I will walk rather than drive."
    },
    {
        word: "since",
        pos: "连",
        ipa: "/sɪns/",
        cn: "自……以来；因为",
        jp: "～以来、～なので",
        family: "for / from / because",
        tips: "since 引导时间状语从句时，主句常用现在完成时，表示“自……以来一直……”。",
        desc: "She has worked here since 2020."
    },
    {
        word: "but",
        pos: "连",
        ipa: "/bʌt/",
        cn: "但是",
        jp: "しかし",
        family: "and / or / however",
        tips: "but 是并列连词，连接两个分句表示转折；either 常与 or 组成 either X or Y；then 是副词。",
        desc: "The room is small but clean."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0481]
    {
        id: 1,
        target: "prior to",
        category: "練習",
        stem: "The outdoor ceremony was moved indoors ________ the weather forecast predicted heavy rain throughout the afternoon.",
        options: ["soon", "because", "prior to", "so that"],
        correct: "because",
        explanations: {
            guide: "空格后是完整分句且表示原因，选连词 because。",
            family: "soon (adv.不久) | because (conj.因为) | prior to (prep.在……之前) | so that (conj.以便)",
            details: "空格前是完整句子，空格后 the weather forecast predicted... 也是主谓齐全的分句，中间需要连词。前后是“改到室内←预报大雨”的因果关系，所以选 because。prior to 是介词，后面不能接完整分句；so that 表示目的，与句意不符；soon 没有连接功能。",
            cn: "由于天气预报预测整个下午都有大雨，户外仪式改到了室内举行。",
            jp: "天気予報で午後ずっと大雨が予想されたため、屋外の式典は屋内に変更されました。"
        }
    },
    // [0482]
    {
        id: 2,
        target: "such as",
        category: "練習",
        stem: "________ April 1, all employees who wish to use the company gym must register their membership cards at the front desk.",
        options: ["such as", "so that", "as of", "in that"],
        correct: "as of",
        explanations: {
            guide: "空格后接具体日期表示“从……起”，选介词 as of。",
            family: "such as (prep.例如) | so that (conj.以便) | as of (prep.从……起/截至) | in that (conj.因为)",
            details: "空格后 April 1 是时间名词，后面又是完整主句，需要介词短语作时间状语。as of 加日期表示规定自该日起生效，句意通顺。such as 用于举例，后接日期不合逻辑；so that、in that 是连词，后面应接分句而不是日期。",
            cn: "从4月1日起，所有想使用公司健身房的员工都必须在前台登记会员卡。",
            jp: "4月1日以降、社内ジムを利用したい従業員は全員、受付で会員証を登録しなければなりません。"
        }
    },
    // [0483]
    {
        id: 3,
        target: "in addition to",
        category: "練習",
        stem: "The new software automatically backs up all files every night. ________, it sends a summary report to the manager each morning.",
        options: ["In addition to", "Moreover", "As much as", "Included in"],
        correct: "Moreover",
        explanations: {
            guide: "句首空格后是逗号加完整句子补充信息，选副词 Moreover（此外）。",
            family: "In addition to (prep.除了……之外) | Moreover (adv.此外) | As much as (prep.多达) | Included in (prep.包含在……中)",
            details: "空格在句首，后面直接是逗号和完整句子 it sends...，需要能独立作状语的副词。Moreover 表示在前一句基础上再补充一点，句意通顺。In addition to 是介词，后面必须接名词或动名词，不能直接接句子；As much as 用于数量前；Included in 在这里意思不通。",
            cn: "新软件每晚会自动备份所有文件。此外，它每天早上还会给经理发送一份汇总报告。",
            jp: "新しいソフトウェアは毎晩すべてのファイルを自動でバックアップします。さらに、毎朝マネージャーに要約レポートを送ります。"
        }
    },
    // [0484]
    {
        id: 4,
        target: "as long as",
        category: "練習",
        stem: "________ the heavy traffic on the expressway, the delivery trucks arrived at the warehouse only ten minutes behind schedule.",
        options: ["as long as", "since then", "due to", "in spite of"],
        correct: "in spite of",
        explanations: {
            guide: "空格后是名词短语且表示让步，选介词 in spite of（尽管）。",
            family: "as long as (conj.只要) | since then (adv.自那时起) | due to (prep.由于) | in spite of (prep.尽管)",
            details: "空格后 the heavy traffic 是名词结构，主句说货车只晚了十分钟，前后是让步关系，所以选介词 in spite of。due to 虽也是介词，但表示原因，“由于堵车只晚十分钟”逻辑不通；as long as 是连词，后面应接分句；since then 是副词短语，不能连接名词。",
            cn: "尽管高速公路上交通拥堵，送货卡车到达仓库时只比预定时间晚了十分钟。",
            jp: "高速道路の渋滞にもかかわらず、配送トラックは予定より10分遅れで倉庫に到着しました。"
        }
    },
    // [0485]
    {
        id: 5,
        target: "despite",
        category: "練習",
        stem: "________ the new manager had very little experience in the industry, she quickly earned the respect of her entire team.",
        options: ["Although", "However", "Despite", "Whereas"],
        correct: "Although",
        explanations: {
            guide: "空格后是完整分句且表示让步，选连词 Although（尽管）。",
            family: "Although (conj.尽管) | However (adv.然而) | Despite (prep.尽管) | Whereas (conj.鉴于/而)",
            details: "空格后 the new manager had... 是主谓齐全的分句，需要连词引导让步状语从句，所以选 Although。Despite 是介词，后面不能接完整分句；However 是副词，不能这样连接两个分句；Whereas 多表示对比或鉴于，与“经验少却赢得尊重”的让步关系不合。",
            cn: "尽管新经理在这个行业经验很少，她还是很快赢得了整个团队的尊重。",
            jp: "新しいマネージャーは業界での経験がほとんどなかったにもかかわらず、すぐにチーム全員の尊敬を集めました。"
        }
    },
    // [0486]
    {
        id: 6,
        target: "given that",
        category: "練習",
        stem: "________ the unexpected increase in demand, the factory decided to hire twenty additional workers for the night shift.",
        options: ["Owing to", "Rather than", "If so", "Given that"],
        correct: "Owing to",
        explanations: {
            guide: "空格后是名词短语且表示原因，选介词 Owing to（由于）。",
            family: "Owing to (prep.由于) | Rather than (prep.而不是) | If so (adv.如果这样) | Given that (conj.鉴于)",
            details: "空格后 the unexpected increase in demand 是名词结构，主句是决定增聘工人，前后是因果关系，需要表示原因的介词，所以选 Owing to。Given that 是连词，后面应接完整分句；Rather than 表示取舍；If so 需要 If so 加分句的形式，都不符合这里的结构。",
            cn: "由于需求意外增加，工厂决定为夜班再雇二十名工人。",
            jp: "需要の予期せぬ増加のため、工場は夜勤用にさらに20人の作業員を雇うことにしました。"
        }
    },
    // [0487]
    {
        id: 7,
        target: "as",
        category: "練習",
        stem: "________ her excellent performance during the training period, Ms. Park was offered a full-time position at the company.",
        options: ["As", "Due to", "Besides", "So that"],
        correct: "Due to",
        explanations: {
            guide: "空格后是名词短语且表示原因，选介词 Due to（由于）。",
            family: "As (conj.因为) | Due to (prep.由于) | Besides (prep.除了) | So that (conj.以便)",
            details: "空格后 her excellent performance 是名词结构，后面是完整主句，中间需要介词连接。句意是“因为表现优秀而得到全职职位”，所以选 Due to。As、So that 是连词，后面应接分句；Besides 表示“除了……之外”，与因果关系不符。",
            cn: "由于在培训期间表现出色，朴女士得到了公司的一个全职职位。",
            jp: "研修期間中の優れた働きぶりのため、パクさんは会社から正社員の職を提示されました。"
        }
    },
    // [0488]
    {
        id: 8,
        target: "rather than",
        category: "練習",
        stem: "The museum will remain open on Sundays ________ the number of weekend visitors has been declining steadily since last spring.",
        options: ["rather than", "so that", "even though", "as soon as"],
        correct: "even though",
        explanations: {
            guide: "空格后是完整分句且表示让步原因，选连词 even though（尽管）。",
            family: "rather than (prep.而不是) | so that (conj.以便) | even though (conj.尽管) | as soon as (conj.一……就)",
            details: "空格前是完整句子，空格后 the number of weekend visitors has been declining... 也是分句，需要连词。句意是“尽管周末参观者一直在减少，博物馆仍周日开放”，是让步关系，所以选 even though。rather than 后接名词结构；so that 表示目的；as soon as 表示时间紧接，都与句意不符。",
            cn: "尽管周末参观者人数自去年春天以来一直在稳步减少，博物馆仍将在周日开放。",
            jp: "週末の来館者数が昨春から着実に減少しているにもかかわらず、博物館は日曜日も開館します。"
        }
    },
    // [0489]
    {
        id: 9,
        target: "since",
        category: "練習",
        stem: "________ the downtown office focuses mainly on sales, the suburban branch handles most of the company's research and development.",
        options: ["Since", "Whereas", "When", "Before"],
        correct: "Whereas",
        explanations: {
            guide: "前后分句形成对照，选连词 Whereas（而）。",
            family: "Since (conj.自……以来/因为) | Whereas (conj.而/鉴于) | When (conj.当……时) | Before (conj.在……之前)",
            details: "空格前后都是分句，需要连词。句意是市中心办公室主攻销售、郊区分支负责研发，两者形成对照，所以选 Whereas。Since 表示时间起点或原因，When、Before 表示时间顺序，都不能表达这种对照关系。",
            cn: "市中心办公室主要负责销售，而郊区分支则承担公司大部分的研发工作。",
            jp: "都心のオフィスが主に営業を担当するのに対し、郊外の支店は会社の研究開発の大部分を担っています。"
        }
    },
    // [0490]
    {
        id: 10,
        target: "but",
        category: "練習",
        stem: "The hotel offers free Wi-Fi in all guest rooms, ________ that the service may be slower during peak hours in the evening.",
        options: ["either", "or", "then", "but"],
        correct: "but",
        explanations: {
            guide: "前后内容转折，选并列连词 but（但是）。",
            family: "either (conj.或者) | or (conj.或) | then (adv.然后) | but (conj.但是)",
            details: "空格后的 that 从句前省略了与前面相同的 please note 一类谓语，空格处需要连词。前半句说提供免费 Wi-Fi，后半句说高峰时段可能较慢，是转折关系，所以选 but。or 表示选择，与句意不符；either 常以 either X or Y 的固定组合出现；then 是副词。",
            cn: "酒店所有客房都提供免费 Wi-Fi，但晚间高峰时段网速可能会较慢。",
            jp: "ホテルでは全客室で無料Wi-Fiを提供していますが、夕方のピーク時には速度が遅くなる場合があります。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0481]
    {
        id: 11,
        target: "prior to",
        category: "本番",
        stem: "All city residents must obtain a construction permit from the city ________ building a driveway.",
        options: ["prior to", "because", "soon", "so that"],
        correct: "prior to",
        explanations: {
            guide: "空格前是句子、后是动名词短语，需要介词，选 prior to（在……之前）。",
            family: "prior to (prep.在……之前) | because (conj.因为) | soon (adv.不久) | so that (conj.以便)",
            details: "空格前是完整句子，后面 building a driveway 是名词结构（动名词短语），因此需要介词，选项中只有 prior to 是介词。注意这里的 to 不是不定式，所以不接动词原形，而接名词或动名词。because 和 so that 都是需要接分句的连词，soon 是没有连接功能的副词。",
            cn: "所有市内居民在修建私家车道之前都需要获得城市施工许可证。",
            jp: "市内の住民は全員、私道を造る前に市から建設許可を取得しなければなりません。"
        }
    },
    // [0482]
    {
        id: 12,
        target: "such as",
        category: "本番",
        stem: "The leadership workshop covers a range of topics, ________ career development, social networking, and recruiting new members.",
        options: ["so that", "as of", "in that", "such as"],
        correct: "such as",
        explanations: {
            guide: "空格后是并列名词词组作具体例子，选介词 such as（例如）。",
            family: "so that (conj.以便) | as of (prep.截至/从……起) | in that (conj.因为) | such as (prep.例如)",
            details: "空格后面是并列的名词词组，连接名词和前面句子的是介词。这些名词词组是 a range of topics 的具体例子，因此选 such as。as of 也是介词，但一般用于 as of May 12 之类的表述，后面接时间。so that 和 in that 都是连词。",
            cn: "这次领导能力研讨会涵盖了诸如职业发展、社交网络和招募新成员等广泛的主题。",
            jp: "今回のリーダーシップ研修では、キャリア開発、社交ネットワーク、新メンバーの募集など幅広いテーマを扱います。"
        }
    },
    // [0483]
    {
        id: 13,
        target: "in addition to",
        category: "本番",
        stem: "________ booking flights and making accommodation reservations, Waterfall Travel agents arrange private tours for small groups.",
        options: ["As much as", "Moreover", "Included in", "In addition to"],
        correct: "In addition to",
        explanations: {
            guide: "空格后到逗号前是动名词短语、逗号后是句子，需要介词，选 In addition to（除了……之外）。",
            family: "As much as (prep.多达) | Moreover (adv.此外) | Included in (prep.包含在……中) | In addition to (prep.除了……之外)",
            details: "空格后到逗号前是名词结构（动名词短语），逗号后是句子，因此需要介词。逗号后的句子表示追加的服务内容，所以选 In addition to。As much as 用在数词前强调数量很多；Moreover 是副词；Included in 也可以用在分词结构的句首，但在这里意思不通顺。accommodation 意为“住宿”。",
            cn: "除了预订航班和住宿外，Waterfall 旅行社还为小团体安排私人旅游。",
            jp: "航空券の予約や宿泊手配に加えて、ウォーターフォール旅行社は小グループ向けのプライベートツアーも手配します。"
        }
    },
    // [0484]
    {
        id: 14,
        target: "as long as",
        category: "本番",
        stem: "Ridgeway Associates agreed to pay an early completion bonus ________ construction of their new headquarters was completed by March 30.",
        options: ["in spite of", "as long as", "since then", "due to"],
        correct: "as long as",
        explanations: {
            guide: "空格处需要连接前后分句的连词，选 as long as（只要）。",
            family: "in spite of (prep.尽管) | as long as (conj.只要) | since then (adv.自那时起) | due to (prep.由于)",
            details: "空格中需要连接前后分句的连词，选项中可以作连词的只有 as long as，意为“只要”，表示条件，相当于 on condition that。“只要工程在3月30日前完成”意思通顺。in spite of 和 due to 都是介词，后接名词；since then 是副词。",
            cn: "Ridgeway Associates 公司同意，只要新总部的工程在3月30日之前完工，就可以支付提前完成的奖金。",
            jp: "リッジウェイ・アソシエイツは、新本社の建設が3月30日までに完了すれば、早期完了ボーナスを支払うことに同意しました。"
        }
    },
    // [0485]
    {
        id: 15,
        target: "despite",
        category: "本番",
        stem: "________ the difficulties he faced, Mr. Chang managed to complete his master's degree at the University of Abeno last year.",
        options: ["Although", "Despite", "However", "Whereas"],
        correct: "Despite",
        explanations: {
            guide: "空格后是省略关系代词的名词结构，需要介词，选 Despite（尽管）。",
            family: "Although (conj.尽管) | Despite (prep.尽管) | However (adv.然而) | Whereas (conj.鉴于/而)",
            details: "空格后的 the difficulties he faced 是关系代词 which 被省略的名词结构，空格中需要填入连接这个名词结构和逗号后句子的介词，因此选 Despite。Although 和 Whereas 都是连词，后接完整分句；However 是副词。",
            cn: "尽管面临重重困难，常先生去年还是设法获得了亚伯诺大学的硕士学位。",
            jp: "直面した困難にもかかわらず、チャン氏は昨年アベノ大学で修士号を取得することができました。"
        }
    },
    // [0486]
    {
        id: 16,
        target: "given that",
        category: "本番",
        stem: "________ Mr. Bruno contributed significantly to the success of the advertising campaign, his promotion to the manager position is well deserved.",
        options: ["If so", "Rather than", "Owing to", "Given that"],
        correct: "Given that",
        explanations: {
            guide: "空格处需要连接逗号前后分句的连词，选 Given that（鉴于）。",
            family: "If so (adv.如果这样) | Rather than (prep.而不是) | Owing to (prep.由于) | Given that (conj.鉴于)",
            details: "空格中需要连接逗号前后分句的连词，符合句意的连词是 Given that。If so 需要使用 If so 加分句的形式；Rather than 可以放在句首，但不能接完整句子；Owing to 是介词。given 单独使用是介词、given that 是连词，都表示“鉴于”，容易混淆。significantly 意为“显著地”。",
            cn: "鉴于布鲁诺先生对广告活动的成功做出的重大贡献，他是应该晋升为经理的人。",
            jp: "ブルーノ氏が広告キャンペーンの成功に大きく貢献したことを考えると、マネージャーへの昇進は当然です。"
        }
    },
    // [0487]
    {
        id: 17,
        target: "as",
        category: "本番",
        stem: "________ Isabella Hill has received a high rating on her evaluation, it is likely that her salary will increase next year.",
        options: ["Besides", "So that", "As", "Due to"],
        correct: "As",
        explanations: {
            guide: "空格处需要连接逗号前后两个分句的连词，表示原因选 As（因为）。",
            family: "Besides (prep.除了) | So that (conj.以便) | As (conj.因为) | Due to (prep.由于)",
            details: "空格中需要填入连接逗号前后两个分句的连词。在连词 So that 和 As 中，可以将“原因（获得高评价）到结果（涨工资）”的关系正确连接的是 As。So that 意为“以便”，与句意不符。Besides 和 Due to 都是介词，需要接名词。rating 意为“等级，级别”。",
            cn: "由于 Isabella Hill 得到了很高的评价，因此明年可能会给她涨工资。",
            jp: "イザベラ・ヒルが高い評価を受けたので、来年給料が上がる可能性があります。"
        }
    },
    // [0488]
    {
        id: 18,
        target: "rather than",
        category: "本番",
        stem: "Mr. Murphy has requested that the second seminar be held tomorrow ________ having him return next week.",
        options: ["even though", "rather than", "as soon as", "so that"],
        correct: "rather than",
        explanations: {
            guide: "空格后是名词结构，需要介词，选 rather than（而不是）。",
            family: "even though (conj.尽管) | rather than (prep.而不是) | as soon as (conj.一……就) | so that (conj.以便)",
            details: "空格前是句子，而后面 having him return 是动名词结构，也就是说空格后是名词结构，所以需要介词，选 rather than。even though、as soon as、so that 都是连词，后接完整分句。",
            cn: "墨菲先生要求明天举行下一次研讨会，而不是下周再回来。",
            jp: "マーフィー氏は、来週戻ってくるのではなく、明日2回目のセミナーを開催するよう依頼しました。"
        }
    },
    // [0489]
    {
        id: 19,
        target: "since",
        category: "本番",
        stem: "________ Ms. Contreras began working as a sales representative, she has successfully expanded our client base.",
        options: ["Since", "When", "Before", "Whereas"],
        correct: "Since",
        explanations: {
            guide: "前半句过去时、后半句现在完成时，选 Since（自……以来）。",
            family: "Since (conj.自……以来) | When (conj.当……时) | Before (conj.在……之前) | Whereas (conj.然而/鉴于)",
            details: "所有选项都可以作连词，因此要注意时态并考虑上下文。逗号前的半句是表示过去时间的过去式，后半句是现在完成时，表示至今为止的业绩。可以连接这两个时态的是 Since。When、Before、Whereas 都不能体现题目中的两个时态。",
            cn: "自从孔特拉斯女士成为销售代表以来，顺利地扩大了我们公司的客户数量。",
            jp: "コントレラスさんが営業担当として働き始めて以来、順調に顧客基盤を拡大してきました。"
        }
    },
    // [0490]
    {
        id: 20,
        target: "but",
        category: "本番",
        stem: "Please note that breakfast and dinner are included in the price of the room, ________ that lunch costs extra.",
        options: ["either", "but", "or", "then"],
        correct: "but",
        explanations: {
            guide: "空格后 that 从句前省略了 please note，需要连词表示转折，选 but（但是）。",
            family: "either (conj.或者) | but (conj.但是) | or (conj.或) | then (adv.然后)",
            details: "这道题的重点是注意到空格后的 that 从句前省略了 please note（与前面句子中的谓语动词相同）。注意到这一点，就知道空格中应当填入连词。前半句“早餐和晚餐包含在费用里”，后半句“午餐需要另外收费”，可以连接这两句、表示转折关系的是 but。同为并列连词的 or 与句意不符；either 经常以固定组合形式出现；then 是副词。",
            cn: "请注意，早餐和晚餐包含在房间的费用内，但午餐需要另外收费。",
            jp: "朝食と夕食は室料に含まれていますが、昼食は別料金であることにご注意ください。"
        }
    }
];
