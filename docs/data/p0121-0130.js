// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0121-0130.js)
// 题目编号 0121-0130
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "profitability",
        pos: "名",
        ipa: "/ˌprɑːfɪtəˈbɪləti/",
        cn: "收益性，盈利能力",
        jp: "収益性",
        family: "profitable / profited / to profit / profit",
        tips: "名词词尾 -ty 是名词标识，介词 in 后需要名词作宾语，如 a rise in profitability（收益性的增长）。注意区分形容词 profitable（有利可图的）和动词 profit（获利）。attribute X to Y 意为“把 X 归因于 Y”。",
        desc: "The company's profitability improved this year."
    },
    {
        word: "urgently",
        pos: "副",
        ipa: "/ˈɜːrdʒəntli/",
        cn: "紧急地，急切地",
        jp: "緊急に、急いで",
        family: "urgent / most urgent / urgency",
        tips: "句子结构完整时，空格常填修饰动词部分的副词；be 动词与现在分词之间填副词也是常出题型，如 is urgently seeking（正在紧急寻找）。注意区分形容词 urgent（紧急的）和名词 urgency（紧迫性）。",
        desc: "We urgently need your help."
    },
    {
        word: "confirmation",
        pos: "名",
        ipa: "/ˌkɑːnfərˈmeɪʃn/",
        cn: "确认，确认信息",
        jp: "確認",
        family: "confirms / confirmed / confirming / confirm",
        tips: "句首空格后接 of 短语并作主语时需要名词，如 Confirmation of your order（您的订单确认信息）。动名词 confirming 作主语时通常需要接宾语，如 Confirming your order is important。",
        desc: "I received a confirmation by e-mail."
    },
    {
        word: "location",
        pos: "名",
        ipa: "/loʊˈkeɪʃn/",
        cn: "场所，地点；店铺",
        jp: "場所、店舗",
        family: "locate / locates / located / locations",
        tips: "名词词尾 -tion 是名词标识。数词 three 后需要可数名词复数，如 three locations（三家店）。注意区分动词 locate（把……安置在）和形容词 located（位于……的）。",
        desc: "The hotel has a good location."
    },
    {
        word: "closely",
        pos: "副",
        ipa: "/ˈkloʊsli/",
        cn: "密切地，紧密地",
        jp: "密接に、緊密に",
        family: "close / closer / closest",
        tips: "work closely with X 意为“与 X 密切共事”，空格修饰谓语动词 work，且前面有副词 very 修饰。close 虽也有副词用法，但多用于 I work close to home（我在家附近工作）这类表示距离的说法。",
        desc: "We work closely together."
    },
    {
        word: "cooperation",
        pos: "名",
        ipa: "/koʊˌɑːpəˈreɪʃn/",
        cn: "合作，协作",
        jp: "協力、連携",
        family: "cooperate / cooperated / cooperative",
        tips: "及物动词 enhance（加强）后需要名词作宾语，如 enhance cooperation among departments（加强部门间合作）。cooperative 作形容词意为“合作的”，作名词时指“合作社”，与此语境不符。",
        desc: "Cooperation is important for success."
    },
    {
        word: "diverse",
        pos: "形",
        ipa: "/daɪˈvɜːrs/",
        cn: "多样的，各种各样的",
        jp: "多様な、さまざまな",
        family: "diversity / diversely / diversify",
        tips: "“冠词 + 空格 + 名词”结构中填修饰名词的形容词，如 a diverse group of readers（多样化的读者群）。副词 diversely 去掉 -ly 就是形容词 diverse，可通过拼写判断词性；名词词尾 -ty、动词词尾 -fy 也是标识。",
        desc: "The city has a diverse population."
    },
    {
        word: "accessible",
        pos: "形",
        ipa: "/əkˈsesəbl/",
        cn: "可接近的，容易到达的；可访问的",
        jp: "アクセスしやすい、近づきやすい",
        family: "access / accesses / accessibility",
        tips: "“be 动词 + 副词 + 空格”中空格作补语，应填形容词，词尾 -ble 是形容词标识，如 is easily accessible（很容易到达）。access 可作名词“接近”或动词“访问（计算机）”，accessibility 是名词“易接近性”。",
        desc: "The station is easily accessible."
    },
    {
        word: "consideration",
        pos: "名",
        ipa: "/kənˌsɪdəˈreɪʃn/",
        cn: "关心，体贴；考虑",
        jp: "配慮、思いやり；考慮",
        family: "consider / considerate / considerably",
        tips: "show consideration for X 意为“关心、体贴 X”，show 后需要名词作宾语。注意区分动词 consider（考虑）、形容词 considerate（体贴的）和副词 considerably（相当地）；refrain from doing 意为“节制、忍耐不做”。",
        desc: "Thank you for your consideration."
    },
    {
        word: "lengthy",
        pos: "形",
        ipa: "/ˈleŋθi/",
        cn: "长的，冗长的",
        jp: "長い、長々しい",
        family: "length / lengthily / lengthen",
        tips: "“冠词 + 空格 + 名词”中填修饰名词的形容词，如 a lengthy explanation（冗长的说明）。可通过词尾判断词性：-th 多为名词、-ly 多为副词、-en 多为动词；注意 lengthy 虽以 -y 结尾却是形容词。",
        desc: "It was a lengthy meeting."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0121]
    {
        id: 1,
        target: "profitability",
        category: "練習",
        stem: "Although the new branch required a large initial investment, it became ________ within six months of opening and has continued to grow since then.",
        options: ["profitability", "profited", "profitable", "to profit"],
        correct: "profitable",
        explanations: {
            guide: "became 后作表语表示状态变化，需要形容词，选 profitable（盈利的）。",
            family: "profitability (n.收益性) | profited (v-ed过去式/过去分词，获利) | profitable (adj.有利可图的) | to profit (不定式，获利)。",
            details: "it became ________ within six months 中 became 是系动词，空格说明主语变成的状态；名词不能在 became 后作表语说明状态，过去式和不定式也不能进入 became ___ 结构。",
            cn: "尽管新分店需要大量初期投资，但它在开业六个月内就开始盈利，此后一直持续增长。",
            jp: "新しい支店には多額の初期投資が必要でしたが、開業から6か月以内に収益を上げられる（profitable）ようになり、その後も成長を続けています。"
        }
    },
    // [0122]
    {
        id: 2,
        target: "urgently",
        category: "練習",
        stem: "Because the client needs the revised estimate by tomorrow morning, this request is ________ and should be handled before other routine work.",
        options: ["urgency", "urgent", "most urgent", "urgently"],
        correct: "urgent",
        explanations: {
            guide: "is 后作表语、且后接 and 连接的谓语，需要形容词说明 request 的性质，选 urgent（紧急的）。",
            family: "urgency (n.紧迫性) | urgent (adj.紧急的) | most urgent (adj.最高级，最紧急的) | urgently (adv.紧急地)。",
            details: "this request is ________ and should be handled... 中空格作表语；副词不能作表语，名词 urgency 与 request 不构成对等关系，最高级 most urgent 前通常需要 the 且此处没有比较范围。",
            cn: "由于客户需要在明天上午之前拿到修改后的报价，这项请求很紧急，应在其他日常工作之前处理。",
            jp: "顧客が明日の朝までに修正した見積もりを必要としているため、この依頼は緊急（urgent）であり、他の日常業務より先に対応すべきです。"
        }
    },
    // [0123]
    {
        id: 3,
        target: "confirmation",
        category: "練習",
        stem: "________ your reservation before Friday will guarantee that a room is held for you during the busy holiday season.",
        options: ["Confirmation", "Confirms", "Confirming", "Confirmed"],
        correct: "Confirming",
        explanations: {
            guide: "空格后接宾语 your reservation 并整体作主语，需要动名词，选 Confirming（确认）。",
            family: "Confirmation (n.确认) | Confirms (v.第三人称单数，确认) | Confirming (v-ing/动名词，确认) | Confirmed (v-ed过去式/过去分词，确认)。",
            details: "________ your reservation before Friday will guarantee... 中空格短语作主语且带宾语 your reservation；名词 confirmation 后不能直接接宾语，第三人称单数和过去式也不能作主语中心词。",
            cn: "在周五之前确认您的预订，将保证在繁忙的假日季为您保留一个房间。",
            jp: "金曜日までに予約を確認する（Confirming）ことで、混雑する休暇シーズン中も部屋が確保されます。"
        }
    },
    // [0124]
    {
        id: 4,
        target: "location",
        category: "練習",
        stem: "The branch ________ near the station attracts many commuters who stop by on their way home from work.",
        options: ["locate", "located", "locations", "locates"],
        correct: "located",
        explanations: {
            guide: "空格修饰主语 branch 并接地点短语 near the station，需要过去分词作定语，选 located（位于）。",
            family: "locate (v.把……安置在) | located (adj./过去分词，位于) | locations (n.复数，场所) | locates (v.第三人称单数，把……安置在)。",
            details: "The branch ________ near the station attracts... 中谓语是 attracts，空格只能是修饰 branch 的成分；动词原形和第三人称单数会与 attracts 形成双谓语，名词复数也不能修饰 branch。",
            cn: "位于车站附近的那家分店吸引了许多下班回家途中顺道光顾的通勤者。",
            jp: "駅の近くに位置する（located）支店は、仕事帰りに立ち寄る多くの通勤者を引きつけています。"
        }
    },
    // [0125]
    {
        id: 5,
        target: "closely",
        category: "練習",
        stem: "After the move, the new office is much ________ to the station than the old one, so employees spend less time commuting.",
        options: ["close", "closely", "closer", "closest"],
        correct: "closer",
        explanations: {
            guide: "much 与 than 提示比较级，is much closer to X than Y 意为“比 Y 离 X 近得多”，选 closer。",
            family: "close (adj./adv.近的/接近地) | closely (adv.密切地) | closer (adj.比较级，更近的) | closest (adj.最高级，最近的)。",
            details: "is much ________ to the station than the old one 中 than 要求比较级作表语；原级和最高级不能与 than 搭配，副词 closely 也不能在 is 后作表语表示距离。",
            cn: "搬迁后，新办公室比旧办公室离车站近得多，因此员工通勤时间更少了。",
            jp: "移転後、新しいオフィスは以前のオフィスよりも駅にずっと近く（closer）なり、従業員の通勤時間が短くなりました。"
        }
    },
    // [0126]
    {
        id: 6,
        target: "cooperation",
        category: "練習",
        stem: "Departments must ________ closely with each other if the company is to launch the new service on schedule next spring.",
        options: ["cooperate", "cooperation", "cooperative", "cooperated"],
        correct: "cooperate",
        explanations: {
            guide: "must 后接动词原形，后接 closely with each other，选 cooperate（合作）。",
            family: "cooperate (v.合作) | cooperation (n.合作) | cooperative (adj.合作的) | cooperated (v-ed过去式/过去分词，合作)。",
            details: "Departments must ________ closely with each other 中 must 后缺谓语原形；名词、形容词和过去式都不能跟在情态动词 must 后作谓语。",
            cn: "如果公司要在明年春天按计划推出新服务，各部门必须彼此密切合作。",
            jp: "会社が来春予定どおりに新サービスを開始するためには、部門同士が緊密に協力し（cooperate）なければなりません。"
        }
    },
    // [0127]
    {
        id: 7,
        target: "diverse",
        category: "練習",
        stem: "To reduce risk, the company plans to ________ its product range so that it does not depend too heavily on a single market.",
        options: ["diversity", "diverse", "diversify", "diversely"],
        correct: "diversify",
        explanations: {
            guide: "plans to 后接动词原形，宾语是 its product range，选 diversify（使多样化）。",
            family: "diversity (n.多样性) | diverse (adj.多样的) | diversify (v.使多样化) | diversely (adv.多样地)。",
            details: "plans to ________ its product range 中 to 后缺动词原形且后面带宾语；名词、形容词和副词都不能在 to 后带宾语作谓语。",
            cn: "为了降低风险，该公司计划使其产品种类多样化，以免过度依赖单一市场。",
            jp: "リスクを減らすため、その会社は単一の市場に過度に依存しないよう、製品の種類を多様化する（diversify）計画です。"
        }
    },
    // [0128]
    {
        id: 8,
        target: "accessible",
        category: "練習",
        stem: "Employees can ________ the shared files from home as long as they log in with their company accounts.",
        options: ["accessibility", "access", "accessible", "accesses"],
        correct: "access",
        explanations: {
            guide: "can 后接动词原形，宾语是 the shared files，选 access（访问）。",
            family: "accessibility (n.易接近性) | access (v.访问/接近) | accessible (adj.可接近的) | accesses (v.第三人称单数，访问)。",
            details: "Employees can ________ the shared files 中 can 后缺谓语原形；名词和形容词不能跟在情态动词后带宾语，第三人称单数形式也不能跟在 can 后。",
            cn: "只要用公司账户登录，员工就可以在家访问共享文件。",
            jp: "会社のアカウントでログインすれば、従業員は自宅から共有ファイルにアクセス（access）できます。"
        }
    },
    // [0129]
    {
        id: 9,
        target: "consideration",
        category: "練習",
        stem: "A ________ manager listens carefully to employees' concerns before making decisions that affect their schedules.",
        options: ["considerate", "consider", "considerably", "consideration"],
        correct: "considerate",
        explanations: {
            guide: "a 与名词 manager 之间需要形容词，且语义是“体贴的”，选 considerate。",
            family: "considerate (adj.体贴的) | consider (v.考虑) | considerably (adv.相当地) | consideration (n.关心/考虑)。",
            details: "A ________ manager listens... 中 manager 是主语中心词，空格作定语；动词、副词和名词都不能修饰 manager。注意 considerate 表示“体贴的”，与表示程度的 considerably 不要混淆。",
            cn: "体贴的经理在做出影响员工日程的决定之前，会仔细倾听员工的担忧。",
            jp: "思いやりのある（considerate）マネージャーは、従業員のスケジュールに影響する決定をする前に、従業員の懸念に注意深く耳を傾けます。"
        }
    },
    // [0130]
    {
        id: 10,
        target: "lengthy",
        category: "練習",
        stem: "Although the instructions were ________, they were clear enough for new employees to follow without asking for help.",
        options: ["length", "lengthen", "lengthily", "lengthy"],
        correct: "lengthy",
        explanations: {
            guide: "were 后作表语说明 instructions 的性质，需要形容词，选 lengthy（冗长的）。",
            family: "length (n.长度) | lengthen (v.延长) | lengthily (adv.冗长地) | lengthy (adj.长的/冗长的)。",
            details: "the instructions were ________ 中空格作表语；名词 length 与 instructions 不构成对等关系，动词和副词也不能在 were 后作表语。词尾 -th、-en、-ly 分别提示名词、动词、副词。",
            cn: "尽管说明很冗长，但足够清楚，新员工无需求助就能照着做。",
            jp: "説明は長かった（lengthy）ものの、新入社員が助けを求めずに従えるほど明確でした。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0121]
    {
        id: 11,
        target: "profitability",
        category: "本番",
        stem: "The company's recent rise in ________ can be attributed to the managerial acumen of the newly appointed CEO, Leonie Wagner.",
        options: ["profitability", "profitable", "profited", "to profit"],
        correct: "profitability",
        explanations: {
            guide: "介词 in 后需要名词作宾语，词尾 -ty 是名词标识，选 profitability（收益性）。",
            family: "profitability (n.收益性) | profitable (adj.有利可图的) | profited (v-ed过去式/过去分词，获利) | to profit (不定式，获利)。",
            details: "The company's recent rise in ________ can be attributed to... 中从句首到空格是主语，空格是介词 in 的宾语，必须是名词；形容词、过去式和不定式都不能作介词宾语。attribute X to Y 意为“把 X 归因于 Y”，managerial 意为“经营的”，acumen 意为“精明、敏锐”。",
            cn: "那家公司最近在收益上的增长可以归功于新任命的首席执行官莱昂尼·瓦格纳在管理上的敏锐。",
            jp: "その会社の最近の収益性（profitability）の上昇は、新たに任命されたCEOレオニー・ワーグナーの経営手腕によるものと言えます。"
        }
    },
    // [0122]
    {
        id: 12,
        target: "urgently",
        category: "本番",
        stem: "Smile Fitness Center, an exclusive fitness club in Seoul, is ________ seeking full-time personal trainers.",
        options: ["urgent", "most urgent", "urgency", "urgently"],
        correct: "urgently",
        explanations: {
            guide: "排除空格后现在进行时句子依然成立，空格应填修饰动词部分的副词，选 urgently（紧急地）。",
            family: "urgent (adj.紧急的) | most urgent (adj.最高级，最紧急的) | urgency (n.紧迫性) | urgently (adv.紧急地)。",
            details: "is ________ seeking full-time personal trainers 中 is seeking 是谓语，空格说明寻找的紧迫程度，只能用副词；形容词、最高级和名词都不能修饰 seeking。be 动词和分词之间填副词也是常出题型。",
            cn: "Smile 健身中心，一家位于首尔的高级健身俱乐部，正在紧急寻找全职私教。",
            jp: "ソウルの高級フィットネスクラブであるスマイル・フィットネスセンターは、常勤のパーソナルトレーナーを緊急に（urgently）募集しています。"
        }
    },
    // [0123]
    {
        id: 13,
        target: "confirmation",
        category: "本番",
        stem: "________ of your order will be sent within 24 hours to the e-mail address you have provided.",
        options: ["Confirmation", "Confirms", "Confirmed", "Confirming"],
        correct: "Confirmation",
        explanations: {
            guide: "空格处需要句子主语，选名词 Confirmation（确认）。",
            family: "Confirmation (n.确认) | Confirms (v.第三人称单数，确认) | Confirmed (v-ed过去式/过去分词，确认) | Confirming (v-ing/动名词，确认)。",
            details: "________ of your order will be sent... 中空格后接 of 短语并作主语，必须是名词中心词；第三人称单数和过去式不能作主语，动名词 confirming 作主语时需要像 Confirming your order is... 那样接宾语，此处后面是 of 短语，不成立。",
            cn: "您的订单确认信息会在 24 小时内发送到您提供的邮箱地址。",
            jp: "ご注文の確認（Confirmation）は、24時間以内にご提供いただいたメールアドレスへ送信されます。"
        }
    },
    // [0124]
    {
        id: 14,
        target: "location",
        category: "本番",
        stem: "Smokey Joe's café has three ________ in Tokyo, including one recently opened in Aoyama.",
        options: ["locate", "locates", "located", "locations"],
        correct: "locations",
        explanations: {
            guide: "has 后缺宾语，数词 three 后需要可数名词复数，词尾 -tion 是名词标识，选 locations（场所）。",
            family: "locate (v.把……安置在) | locates (v.第三人称单数，把……安置在) | located (adj./过去分词，位于) | locations (n.复数，场所)。",
            details: "has three ________ in Tokyo 中 three 后缺宾语中心词且数量为三，必须是名词复数；动词原形、第三人称单数和形容词都不能跟在数词后作宾语。",
            cn: "Smokey Joe's 咖啡馆在东京有三家店，包括最近在青山新开的。",
            jp: "スモーキー・ジョーズ・カフェは、最近青山にオープンした店を含め、東京に3つの店舗（locations）があります。"
        }
    },
    // [0125]
    {
        id: 15,
        target: "closely",
        category: "本番",
        stem: "During the probationary period, all newly hired engineers of Thunder Engineering work very ________ with their supervisors.",
        options: ["close", "closely", "closer", "closest"],
        correct: "closely",
        explanations: {
            guide: "空格需要修饰谓语动词 work 的副词，且前面有 very 修饰，选 closely（密切地）。",
            family: "close (adj./adv.近的/接近地) | closely (adv.密切地) | closer (adj.比较级，更近的) | closest (adj.最高级，最近的)。",
            details: "work very ________ with their supervisors 中空格说明工作的方式，比较级和最高级在此没有比较对象，不能成立；close 虽有副词用法，但多用于 I work close to home 这类表示距离的说法，表示“密切共事”要用 closely。probationary 意为“见习的、试用的”，supervisor 意为“上司、监督人”。",
            cn: "在试用期，Thunder 工程所有新聘工程师都和他们的主管密切共事。",
            jp: "試用期間中、サンダー・エンジニアリングの新入社員エンジニアは全員、上司と密接に（closely）働きます。"
        }
    },
    // [0126]
    {
        id: 16,
        target: "cooperation",
        category: "本番",
        stem: "The company's annual strategy meeting was held at the headquarters on Tuesday to discuss steps to enhance ________ among the different departments.",
        options: ["cooperate", "cooperated", "cooperative", "cooperation"],
        correct: "cooperation",
        explanations: {
            guide: "及物动词 enhance 后需要名词作宾语，选 cooperation（合作）。",
            family: "cooperate (v.合作) | cooperated (v-ed过去式/过去分词，合作) | cooperative (adj.合作的) | cooperation (n.合作)。",
            details: "steps to enhance ________ among the different departments 中 enhance 缺宾语，空格必须是名词；动词原形和过去式不能作宾语，cooperative 作形容词不能作宾语，作名词时指“合作社”，与加强部门间合作的句意不符。",
            cn: "为了讨论加强不同部门间合作的步骤，公司年度战略会议于周二在总部召开。",
            jp: "異なる部門間の協力（cooperation）を強化する方策を議論するため、会社の年次戦略会議が火曜日に本社で開かれました。"
        }
    },
    // [0127]
    {
        id: 17,
        target: "diverse",
        category: "本番",
        stem: "The strategic partnership agreement with a leading Canadian business publisher will enable Bear Publishing to reach a ________ group of readers.",
        options: ["diverse", "diversity", "diversely", "diversify"],
        correct: "diverse",
        explanations: {
            guide: "空格前是冠词、后是名词，填修饰名词的形容词，选 diverse（多样的）。",
            family: "diverse (adj.多样的) | diversity (n.多样性) | diversely (adv.多样地) | diversify (v.使多样化)。",
            details: "reach a ________ group of readers 中 group 是宾语中心词，空格作定语；副词、名词和动词都不能修饰 group。副词 diversely 去掉 -ly 就是形容词，仅通过拼写就能判断词性，名词词尾 -ty 和动词词尾 -fy 也是标识。",
            cn: "与加拿大领军商务出版社的战略伙伴协议会使 Bear 出版社能够触及更多样化的读者群体。",
            jp: "カナダの大手ビジネス出版社との戦略的提携により、ベア出版はより多様な（diverse）読者層に届くことができるようになります。"
        }
    },
    // [0128]
    {
        id: 18,
        target: "accessible",
        category: "本番",
        stem: "Situated in the center of Budapest, Royal Sky Hotel is easily ________ to business travelers using public transport.",
        options: ["access", "accesses", "accessible", "accessibility"],
        correct: "accessible",
        explanations: {
            guide: "“be 动词 + 副词 + 空格”中空格作补语，应填形容词，词尾 -ble 是标识，选 accessible（可接近的）。",
            family: "access (n./v.接近/访问) | accesses (v.第三人称单数，访问) | accessible (adj.可接近的) | accessibility (n.易接近性)。",
            details: "Royal Sky Hotel is easily ________ to business travelers 中 easily 修饰空格，空格作表语说明酒店的状态；名词与主语不构成对等关系，第三人称单数也不能跟在 is 后作表语。",
            cn: "由于位于布达佩斯的中心，商务旅行者可以使用公共交通轻松到达皇家天空酒店。",
            jp: "ブダペストの中心部に位置するロイヤル・スカイ・ホテルは、公共交通機関を利用するビジネス旅行者にとってアクセスしやすい（accessible）場所にあります。"
        }
    },
    // [0129]
    {
        id: 19,
        target: "consideration",
        category: "本番",
        stem: "Please show ________ for other guests by refraining from conversing during the performance.",
        options: ["consider", "considerate", "consideration", "considerably"],
        correct: "consideration",
        explanations: {
            guide: "show 后需要名词作宾语，show consideration for X 意为“关心 X”，选 consideration。",
            family: "consider (v.考虑) | considerate (adj.体贴的) | consideration (n.关心/体贴) | considerably (adv.相当地)。",
            details: "Please show ________ for other guests 中 show 缺宾语，空格必须是名词；动词和形容词不能作 show 的宾语，副词 considerably 修饰 show 时意为“相当地展示”，与 for other guests 的搭配和句意都不通。refrain from doing 意为“节制、忍耐”，converse 意为“交谈”。",
            cn: "在演出过程中，请考虑到其他观众，不要交谈说话。",
            jp: "公演中は会話を控え、他のお客様への配慮（consideration）をお願いいたします。"
        }
    },
    // [0130]
    {
        id: 20,
        target: "lengthy",
        category: "本番",
        stem: "Ms. Carter's presentation included a ________ explanation of the hiring practices leading companies use to find suitable candidates.",
        options: ["length", "lengthy", "lengthily", "lengthen"],
        correct: "lengthy",
        explanations: {
            guide: "“冠词 + 空格 + 名词”中填修饰其后名词 explanation 的形容词，选 lengthy（长的）。",
            family: "length (n.长度) | lengthy (adj.长的/冗长的) | lengthily (adv.冗长地) | lengthen (v.延长)。",
            details: "included a ________ explanation of the hiring practices 中 explanation 是宾语中心词，空格作定语；名词、副词和动词都不能修饰 explanation。可以通过各自的词尾 -th（名词）、-ly（副词）、-en（动词）来判断词性。",
            cn: "卡特女士的演示中对领先企业用来寻找合适候选人的招聘做法作了冗长的说明。",
            jp: "カーター氏のプレゼンテーションには、大手企業が適切な候補者を見つけるために用いる採用手法についての長い（lengthy）説明が含まれていました。"
        }
    }
];
