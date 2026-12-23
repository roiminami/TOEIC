// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0411-0420.js)
// 题目编号 0411-0420
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "implement",
        pos: "动",
        ipa: "/ˈɪmplɪment/",
        cn: "实施，执行",
        jp: "実施する、実行する",
        family: "be implemented / implementing / implements / have implemented",
        tips: "will be implemented 是将来时被动语态，表示“将被实施”。minimize 意为“将……减少到最少”；procedures 是被实施的一方。",
        desc: "The new policy will be implemented next month."
    },
    {
        word: "leave",
        pos: "动",
        ipa: "/liːv/",
        cn: "留下，遗忘",
        jp: "残す、置き忘れる",
        family: "left / is being left / was left / has left",
        tips: "was left 是过去时被动语态，表示“被落下”。leave 的过去式和过去分词都是 left；has left 是现在完成时主动语态。",
        desc: "I left my umbrella on the train."
    },
    {
        word: "send",
        pos: "动",
        ipa: "/send/",
        cn: "发送，寄送",
        jp: "送る",
        family: "sent / sending / will be sent / have sent",
        tips: "send 用于 SVOO 句型，即使变成被动语态，后面也要接名词，如 will be sent a letter。acceptance 意为“接受，接纳”。",
        desc: "Please send me the document by e-mail."
    },
    {
        word: "improve",
        pos: "动",
        ipa: "/ɪmˈpruːv/",
        cn: "改善，提高",
        jp: "改善する、向上させる",
        family: "improve / would improve / was improved / improving",
        tips: "hoping it would improve 表示“希望它会改善”，would 表示过去的将来。improve 作及物动词时后面接宾语；was improved 是被动语态，后面不能直接接宾语。",
        desc: "Regular exercise will improve your health."
    },
    {
        word: "involve",
        pos: "动",
        ipa: "/ɪnˈvɑːlv/",
        cn: "使参与，涉及",
        jp: "関与させる、含む",
        family: "involve / are involving / are to involve / have been involved",
        tips: "have been involved in 表示“参与某事”，是现在完成时被动语态。involve 是及物动词，意为“使（人）参与”；completion 意为“完成，结束”。",
        desc: "The project involves three departments."
    },
    {
        word: "satisfy",
        pos: "动",
        ipa: "/ˈsætɪsfaɪ/",
        cn: "使满意",
        jp: "満足させる",
        family: "was satisfied / satisfies / has satisfied / satisfied",
        tips: "be satisfied with 表示“对……满意”，是被动语态。satisfy 是及物动词，意为“使满意”，后面需要接宾语。",
        desc: "The new service satisfied many customers."
    },
    {
        word: "praise",
        pos: "动",
        ipa: "/preɪz/",
        cn: "称赞，表扬",
        jp: "称賛する",
        family: "praises / has praised / has been praising / has been praised",
        tips: "has been praised 是现在完成时被动语态，表示“一直受到称赞”。空格后没有宾语而有 by + 人，是被动语态的线索。",
        desc: "The teacher praised the students for their work."
    },
    {
        word: "verify",
        pos: "动",
        ipa: "/ˈverɪfaɪ/",
        cn: "验证，核实",
        jp: "検証する、確認する",
        family: "were verified / has verified / verifying / verified",
        tips: "were verified 是过去时被动语态，表示“被验证”。verify 是及物动词，主语 statistics 是被验证的一方，后面有 by + 人。",
        desc: "Please verify the information before submitting it."
    },
    {
        word: "provide",
        pos: "动",
        ipa: "/prəˈvaɪd/",
        cn: "提供",
        jp: "提供する",
        family: "provide / is provided / is to provide / will have provided",
        tips: "is to provide 表示“要提供”，主语 priority 是单数。provide something to somebody 表示“向某人提供某物”；will have provided 是将来完成时。",
        desc: "The hotel provides free breakfast for guests."
    },
    {
        word: "outline",
        pos: "动",
        ipa: "/ˈaʊtlaɪn/",
        cn: "概述，总结",
        jp: "概要を述べる",
        family: "outline / outlining / outlined / outlines",
        tips: "现在分词短语 outlining marketing strategies 修饰 a book，表示“总结营销策略的书”。outlined 是过去分词，后面不能直接接宾语。",
        desc: "The report outlines the main problems."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0411]
    {
        id: 1,
        target: "implement",
        category: "練習",
        stem: "Department managers ________ the new security procedures in their teams, and most staff have already completed the required training.",
        options: ["be implemented", "have implemented", "implementing", "implements"],
        correct: "have implemented",
        explanations: {
            guide: "主语 Department managers 是复数，后文 have already completed 提示已经完成，选现在完成时 have implemented（已经实施）。",
            family: "be implemented (被动原形被实施) | have implemented (现在完成时已经实施) | implementing (v-ing实施) | implements (v.第三人称单数实施)。",
            details: "Department managers ________ the new security procedures 中主语 managers 是复数，后面有宾语，需要主动语态谓语；implements 是第三人称单数形式，implementing 不能作谓语，be implemented 是被动语态，后面不能直接接宾语。",
            cn: "部门经理已经在各自团队中实施了新的安全程序，大多数员工已经完成了所需的培训。",
            jp: "部門マネージャーはチームで新しいセキュリティ手順を実施し（have implemented）、ほとんどの職員はすでに必要な研修を完了しています。"
        }
    },
    // [0412]
    {
        id: 2,
        target: "leave",
        category: "練習",
        stem: "A visitor accidentally ________ a document containing personal information in a meeting room last week, which prompted a review of security rules.",
        options: ["left", "is being left", "has left", "was left"],
        correct: "left",
        explanations: {
            guide: "主语 A visitor 是动作执行者，last week 是过去时间，选过去式 left（落下了）。",
            family: "left (v-ed过去式落下) | is being left (现在进行时被动正在被留下) | has left (现在完成时已经离开/留下) | was left (过去时被动被落下)。",
            details: "A visitor accidentally ________ a document 中主语 visitor 是动作的执行者，后面有宾语，需要主动语态；last week 是过去的时间点，所以用过去式。was left 和 is being left 是被动语态，后面不能直接接宾语，has left 不能与 last week 连用。",
            cn: "上周一位访客不小心把一份包含个人信息的文件落在了会议室，这促使公司审查安全规定。",
            jp: "先週、訪問者が誤って個人情報を含む書類を会議室に置き忘れた（left）ため、安全規則の見直しが行われました。"
        }
    },
    // [0413]
    {
        id: 3,
        target: "send",
        category: "練習",
        stem: "The admissions office ________ acceptance letters to all successful candidates within a week of their interviews last month.",
        options: ["will be sent", "sending", "have sent", "sent"],
        correct: "sent",
        explanations: {
            guide: "主语 The admissions office 是发送方，last month 是过去时间，选过去式 sent（发送了）。",
            family: "will be sent (将来时被动将被发送) | sending (v-ing发送) | have sent (现在完成时已经发送) | sent (v-ed过去式发送)。",
            details: "The admissions office ________ acceptance letters 中主语 office 是动作的执行者，后面有宾语，需要主动语态；last month 是过去的时间点，所以用过去式。will be sent 是被动语态，后面不能接宾语，sending 不能作谓语，have sent 不能与 last month 连用。",
            cn: "招生办公室上个月在面试后一周内向所有成功候选人发送了录取通知书。",
            jp: "入試事務局は先月、面接から1週間以内に合格者全員に合格通知を送りました（sent）。"
        }
    },
    // [0414]
    {
        id: 4,
        target: "improve",
        category: "練習",
        stem: "The company announced the appointment of a new CEO, hoping the change would help ________ its falling share price over the coming months.",
        options: ["would improve", "improving", "was improved", "improve"],
        correct: "improve",
        explanations: {
            guide: "help 后面接动词原形，选 improve（改善）。",
            family: "would improve (过去的将来会改善) | improving (v-ing改善) | was improved (过去时被动被改善) | improve (v.原形改善)。",
            details: "hoping the change would help ________ its falling share price 中 help 后面需要动词原形，后面有宾语 share price，需要主动语态；would improve 前面已有 would help，不能再加 would，improving 和 was improved 都不能跟在 help 后面带宾语。",
            cn: "公司宣布任命新首席执行官，希望这一变化能在未来几个月帮助改善其下跌的股价。",
            jp: "会社は新しいCEOの任命を発表し、その変更が今後数か月で下落する株価の改善に役立つことを期待しています（improve）。"
        }
    },
    // [0415]
    {
        id: 5,
        target: "involve",
        category: "練習",
        stem: "Large construction projects often ________ several departments, outside contractors, and local residents who may be affected by the work.",
        options: ["are involving", "involve", "have been involved", "are to involve"],
        correct: "involve",
        explanations: {
            guide: "主语 Large construction projects 是复数，后面有宾语，选动词原形 involve（涉及）。",
            family: "are involving (现在进行时正在使参与) | involve (v.原形涉及) | have been involved (现在完成时被动已经参与) | are to involve (将要使参与)。",
            details: "Large construction projects often ________ several departments 中 often 提示一般现在时，主语 projects 是复数，后面有宾语，需要动词原形；have been involved 是被动语态，后面不能直接接宾语，are involving 和 are to involve 都不能表示经常性的事实。",
            cn: "大型建设项目通常涉及多个部门、外部承包商以及可能受工程影响的当地居民。",
            jp: "大規模な建設プロジェクトには、複数の部門、外部の請負業者、工事の影響を受ける可能性のある地元住民が関わる（involve）ことがよくあります。"
        }
    },
    // [0416]
    {
        id: 6,
        target: "satisfy",
        category: "練習",
        stem: "The café owner is pleased that the new menu ________ customers who want lighter meals without giving up flavor.",
        options: ["was satisfied", "has satisfied", "satisfies", "satisfied"],
        correct: "satisfies",
        explanations: {
            guide: "主语 the new menu 是单数，后面有宾语 customers，选第三人称单数 satisfies（使满意）。",
            family: "was satisfied (过去时被动感到满意) | has satisfied (现在完成时已经使满意) | satisfies (v.第三人称单数使满意) | satisfied (v-ed过去式使满意)。",
            details: "the new menu ________ customers 中主语 menu 是单数，后面有宾语，需要主动语态的第三人称单数形式；was satisfied 是被动语态，后面不能直接接宾语，satisfied 是过去式，与 is pleased 的现在时不符，has satisfied 强调已经完成，不如一般现在时贴切。",
            cn: "咖啡馆老板很高兴新菜单能让那些想要清淡餐食又不想放弃风味的顾客满意。",
            jp: "カフェのオーナーは、新しいメニューが味を諦めずに軽い食事を望む客を満足させる（satisfies）ことを喜んでいます。"
        }
    },
    // [0417]
    {
        id: 7,
        target: "praise",
        category: "練習",
        stem: "The business magazine ________ the new CEO for quickly turning around his company's mobile phone business in its latest issue.",
        options: ["has been praised", "praises", "has praised", "has been praising"],
        correct: "praises",
        explanations: {
            guide: "主语 The business magazine 是单数，后面有宾语 the new CEO，选第三人称单数 praises（称赞）。",
            family: "has been praised (现在完成时被动一直受到称赞) | praises (v.第三人称单数称赞) | has praised (现在完成时已经称赞) | has been praising (现在完成进行时一直在称赞)。",
            details: "The business magazine ________ the new CEO 中主语 magazine 是单数，后面有宾语，需要主动语态；has been praised 是被动语态，后面不能直接接宾语，in its latest issue 提示这是杂志本期的内容，用一般现在时最贴切。",
            cn: "这家商业杂志在最新一期中称赞新任首席执行官迅速扭转了公司的手机业务。",
            jp: "そのビジネス誌は最新号で、携帯電話事業を迅速に立て直した新しいCEOを称賛しています（praises）。"
        }
    },
    // [0418]
    {
        id: 8,
        target: "verify",
        category: "練習",
        stem: "Experts from the University of Hartford ________ all of the statistics published in the report before it was released to the public.",
        options: ["has verified", "verified", "were verified", "verifying"],
        correct: "verified",
        explanations: {
            guide: "主语 Experts 是复数且是动作执行者，后面有宾语，选过去式 verified（验证了）。",
            family: "has verified (现在完成时已经验证) | verified (v-ed过去式验证) | were verified (过去时被动被验证) | verifying (v-ing验证)。",
            details: "Experts ________ all of the statistics 中主语 Experts 是复数，后面有宾语，需要主动语态；has verified 是单数形式，主谓不一致，were verified 是被动语态，后面不能直接接宾语，verifying 不能作谓语。",
            cn: "哈特福德大学的专家在报告向公众发布之前，验证了报告中公布的所有统计数据。",
            jp: "ハートフォード大学の専門家は、報告書が公表される前に、報告書に掲載されたすべての統計を検証しました（verified）。"
        }
    },
    // [0419]
    {
        id: 9,
        target: "provide",
        category: "練習",
        stem: "Local fire departments ________ the highest level of service to citizens in their areas, even when budgets are tight.",
        options: ["is to provide", "provide", "will have provided", "is provided"],
        correct: "provide",
        explanations: {
            guide: "主语 Local fire departments 是复数，后面有宾语，选动词原形 provide（提供）。",
            family: "is to provide (将要提供) | provide (v.原形提供) | will have provided (将来完成时将已经提供) | is provided (被动语态被提供)。",
            details: "Local fire departments ________ the highest level of service 中主语 departments 是复数，后面有宾语，需要主动语态的动词原形；is to provide 和 is provided 是单数形式，主谓不一致，will have provided 表示将来完成，与 even when budgets are tight 的一般事实不符。",
            cn: "当地消防部门即使在预算紧张时，也为其辖区市民提供最高水平的服务。",
            jp: "地元の消防署は、予算が厳しいときでも、地域の市民に最高レベルのサービスを提供しています（provide）。"
        }
    },
    // [0420]
    {
        id: 10,
        target: "outline",
        category: "練習",
        stem: "The book ________ marketing strategies that help small businesses increase income without spending a lot on advertising.",
        options: ["outlining", "outlined", "outline", "outlines"],
        correct: "outlines",
        explanations: {
            guide: "主语 The book 是单数，后面有宾语 marketing strategies，选第三人称单数 outlines（概述）。",
            family: "outlining (v-ing概述) | outlined (v-ed过去式/过去分词概述) | outline (v.原形概述) | outlines (v.第三人称单数概述)。",
            details: "The book ________ marketing strategies 中主语 book 是单数，空格处需要谓语动词，后面有宾语，需要主动语态的第三人称单数形式；outline 是原形，主谓不一致，outlining 不能作谓语，outlined 是过去式，与 that help 的现在时不符。",
            cn: "这本书概述了帮助小企业在不花太多广告费的情况下增加收入的营销策略。",
            jp: "その本は、広告に多くを費やすことなく小規模企業が収入を増やすのに役立つマーケティング戦略の概要を述べています（outlines）。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0411]
    {
        id: 11,
        target: "implement",
        category: "本番",
        stem: "As of tomorrow, new security procedures will ________ to minimize the number of staff with access to confidential data files.",
        options: ["be implemented", "implementing", "implements", "have implemented"],
        correct: "be implemented",
        explanations: {
            guide: "助动词 will 后需要动词原形，空格后没有宾语，选被动语态 be implemented（将被实施）。",
            family: "be implemented (被动原形被实施) | implementing (v-ing实施) | implements (v.第三人称单数实施) | have implemented (现在完成时已经实施)。",
            details: "new security procedures will ________ 中 will 后需要动词原形，保留被动语态和 have implemented 两种原形结构；空格后没有作宾语的名词，主语 procedures 是被实施的一方，所以选择被动语态。implementing 和 implements 不能跟在 will 后。",
            cn: "从明天开始将实施新安全程序，以最大限度地减少有权限访问机密数据文件的员工人数。",
            jp: "明日から、機密データファイルにアクセスできる職員の数を最小限に抑えるため、新しいセキュリティ手順が実施されます（be implemented）。"
        }
    },
    // [0412]
    {
        id: 12,
        target: "leave",
        category: "本番",
        stem: "A reminder about security was sent to staff after a document containing personal information ________ in a meeting room last week.",
        options: ["left", "is being left", "was left", "has left"],
        correct: "was left",
        explanations: {
            guide: "句尾 last week 表示过去，主语 document 是被落下的一方，选过去时被动语态 was left（被落下）。",
            family: "left (v-ed过去式落下) | is being left (现在进行时被动正在被留下) | was left (过去时被动被落下) | has left (现在完成时已经离开/留下)。",
            details: "after a document ________ in a meeting room last week 中 after 之后部分的主语是 a document，空格中需要对应的谓语动词；last week 表示过去时间，主语与 leave 之间是被落下的被动关系，所以用过去时被动语态。left 是主动语态，后面没有宾语，is being left 和 has left 时态不符。",
            cn: "上周有一份包含个人信息的文件被落在会议室后，员工们都收到了关于信息安全的提醒。",
            jp: "先週、個人情報を含む書類が会議室に置き忘れられた（was left）後、職員にセキュリティに関する注意喚起が送られました。"
        }
    },
    // [0413]
    {
        id: 13,
        target: "send",
        category: "本番",
        stem: "All successful candidates ________ a letter of acceptance within a week of their interview.",
        options: ["sent", "sending", "will be sent", "have sent"],
        correct: "will be sent",
        explanations: {
            guide: "主语 candidates 是信件的被发送方，选被动语态 will be sent（将被发送）。",
            family: "sent (v-ed过去式发送) | sending (v-ing发送) | will be sent (将来时被动将被发送) | have sent (现在完成时已经发送)。",
            details: "All successful candidates ________ a letter of acceptance 中主语是合格通知的被发送方，所以用被动语态；send 用于 SVOO 句型，即使变成被动语态，后面也要接名词。sent 和 have sent 是主动语态，意思不通，sending 不能作谓语。",
            cn: "所有合格候选人都将在面试后的一周之内收到合格通知。",
            jp: "合格者全員には、面接から1週間以内に合格通知が送られます（will be sent）。"
        }
    },
    // [0414]
    {
        id: 14,
        target: "improve",
        category: "本番",
        stem: "The company announced the appointment of Mr. Ishikawa as the new CEO, hoping it ________ its falling share price.",
        options: ["improve", "would improve", "was improved", "improving"],
        correct: "would improve",
        explanations: {
            guide: "hoping it ________ 中空格后有宾语，需要主动语态，选 would improve（会改善）。",
            family: "improve (v.原形改善) | would improve (过去的将来会改善) | was improved (过去时被动被改善) | improving (v-ing改善)。",
            details: "hoping it ________ its falling share price 省略了连接词 that，空格中需要与 it 对应的谓语动词；空格后有作宾语的名词，所以是主动语态。improve 主谓不匹配，was improved 是被动语态，后面不能直接接宾语，improving 不能作谓语。",
            cn: "公司宣布任命石川先生为新首席执行官，希望借此提升下跌的股价。",
            jp: "会社は石川氏を新しいCEOに任命すると発表し、下落する株価が改善する（would improve）ことを期待しています。"
        }
    },
    // [0415]
    {
        id: 15,
        target: "involve",
        category: "本番",
        stem: "A banquet will be organized for those who ________ in the project to celebrate its completion.",
        options: ["involve", "are involving", "are to involve", "have been involved"],
        correct: "have been involved",
        explanations: {
            guide: "空格后没有宾语，involve 是及物动词，选被动语态 have been involved（参与了）。",
            family: "involve (v.原形使参与) | are involving (现在进行时正在使参与) | are to involve (将要使参与) | have been involved (现在完成时被动已经参与)。",
            details: "those who ________ in the project 中 involve 意为使人参与，是及物动词，但空格后没有宾语，此句可看作宾语在先行词位置上出现的被动句式，所以选择 have been involved 表示参与某事；其他选项都是主动语态，与句意不符。",
            cn: "为庆祝项目的完成，将为参与该项目的人们举办一场宴会。",
            jp: "プロジェクトの完成を祝うため、プロジェクトに関わった（have been involved）人々のために宴会が開かれます。"
        }
    },
    // [0416]
    {
        id: 16,
        target: "satisfy",
        category: "本番",
        stem: "Mr. Yokoyama received a letter from a customer who ________ with the service offered at his café.",
        options: ["was satisfied", "satisfies", "has satisfied", "satisfied"],
        correct: "was satisfied",
        explanations: {
            guide: "先行词 a customer 是被服务满足的一方，选被动语态 was satisfied（感到满意）。",
            family: "was satisfied (过去时被动感到满意) | satisfies (v.第三人称单数使满意) | has satisfied (现在完成时已经使满意) | satisfied (v-ed过去式使满意)。",
            details: "a customer who ________ with the service 中关系代词 who 的先行词是被服务满足的一方，所以用被动语态；satisfy 是及物动词，空格后没有作宾语的名词，这也是答题思路之一。其他选项都是主动语态，后面需要接宾语。",
            cn: "横山由纪夫先生收到了一封顾客来信，顾客表示对他的咖啡店提供的服务很满意。",
            jp: "横山氏は、カフェで提供されるサービスに満足した（was satisfied）客から手紙を受け取りました。"
        }
    },
    // [0417]
    {
        id: 17,
        target: "praise",
        category: "本番",
        stem: "The new CEO ________ by analysts and investors for quickly turning around his company's mobile phone business.",
        options: ["praises", "has praised", "has been praising", "has been praised"],
        correct: "has been praised",
        explanations: {
            guide: "空格后没有宾语而有 by + 人，选唯一的被动语态 has been praised（一直受到称赞）。",
            family: "praises (v.第三人称单数称赞) | has praised (现在完成时已经称赞) | has been praising (现在完成进行时一直在称赞) | has been praised (现在完成时被动一直受到称赞)。",
            details: "The new CEO ________ by analysts and investors 中所有选项都是与主语一致的谓语动词，也没有表示时间的状语，从语态角度考虑，空格后没有及物动词 praise 的宾语，而紧接表示动作主体的 by + 人结构，所以用被动语态；其他选项都是主动语态，后面需要接宾语。",
            cn: "新任首席执行官由于迅速重振了公司的手机业务而受到分析师和投资者的称赞。",
            jp: "新しいCEOは、会社の携帯電話事業を迅速に立て直したことで、アナリストや投資家から称賛されています（has been praised）。"
        }
    },
    // [0418]
    {
        id: 18,
        target: "verify",
        category: "本番",
        stem: "All of the statistics published in the report ________ by experts from the University of Hartford.",
        options: ["were verified", "has verified", "verifying", "verified"],
        correct: "were verified",
        explanations: {
            guide: "主语 statistics 是被验证的一方，后面有 by + 人，选被动语态 were verified（被验证）。",
            family: "were verified (过去时被动被验证) | has verified (现在完成时已经验证) | verifying (v-ing验证) | verified (v-ed过去式验证)。",
            details: "All of the statistics published in the report ________ by experts 中 published 是修饰主语的过去分词，空格中需要填入主语的谓语动词；verify 是及物动词，主语所有的统计数据是被验证的一方，空格后没有宾语，而是表示动作主体的 by + 人，所以用被动语态。has verified 是单数形式且为主动语态，verified 是主动过去式，后面需要接宾语，verifying 不能作谓语。",
            cn: "报告中公布的所有统计数据都得到了哈特福德大学专家的验证。",
            jp: "報告書に掲載されたすべての統計は、ハートフォード大学の専門家によって検証されました（were verified）。"
        }
    },
    // [0419]
    {
        id: 19,
        target: "provide",
        category: "本番",
        stem: "The priority of the fire department ________ the highest level of service to the citizens of Brewster and surrounding areas.",
        options: ["provide", "is provided", "is to provide", "will have provided"],
        correct: "is to provide",
        explanations: {
            guide: "主语 The priority 是第三人称单数，后面有宾语，选主动语态 is to provide（提供）。",
            family: "provide (v.原形提供) | is provided (被动语态被提供) | is to provide (将要提供) | will have provided (将来完成时将已经提供)。",
            details: "The priority of the fire department ________ the highest level of service 中空格中需要与第三人称单数主语对应的谓语动词，后面有作宾语的名词，因此选择主动语态；provide 主谓不一致，is provided 是被动语态，后面不能直接接宾语，将来完成时 will have provided 与句意和时态都不相符。",
            cn: "消防队的首要任务是为布鲁斯特和周边地区的市民提供最高级别的服务。",
            jp: "消防署の優先事項は、ブルースターとその周辺地域の市民に最高レベルのサービスを提供することです（is to provide）。"
        }
    },
    // [0420]
    {
        id: 20,
        target: "outline",
        category: "本番",
        stem: "Ms. Thomas is the author of Small Business Survival, a book ________ marketing strategies that help small businesses increase income.",
        options: ["outline", "outlining", "outlined", "outlines"],
        correct: "outlining",
        explanations: {
            guide: "逗号后补充说明 a book，选现在分词 outlining（总结）构成现在分词短语。",
            family: "outline (v.原形概述) | outlining (v-ing概述) | outlined (v-ed过去式/过去分词概述) | outlines (v.第三人称单数概述)。",
            details: "a book ________ marketing strategies 中句首到逗号的句子本身成立，空格后面是对书的内容进行的补充说明，填入现在分词后可与宾语构成修饰 a book 的现在分词短语；outlined 是过去分词，不能接宾语，如果选动词 outlines，逗号后面也变成完整句子，两个完整句子之间不能用逗号相连，outline 是原形不能作谓语。",
            cn: "托马斯女士是《小企业生存》一书的作者，这本书总结了帮助小企业增加收入的营销策略。",
            jp: "Thomas氏は『Small Business Survival』の著者で、その本は小規模企業が収入を増やすのに役立つマーケティング戦略の概要を述べています（outlining）。"
        }
    }
];
