// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0331-0340.js)
// 题目编号 0331-0340
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "following",
        pos: "介",
        ipa: "/ˈfɑːloʊɪŋ/",
        cn: "在……之后",
        jp: "～の後に",
        family: "follow / follows / follower",
        tips: "the page following the table of contents（目录之后的那一页）中 following 是介词，相当于 after。",
        desc: "Following the meeting, we had lunch."
    },
    {
        word: "investor",
        pos: "名",
        ipa: "/ɪnˈvestər/",
        cn: "投资者",
        jp: "投資家",
        family: "invest / investments / investors / investing",
        tips: "announced to investors that...（向投资者宣布……）中 investors 是介词 to 的宾语。investment 是“投资”。",
        desc: "The investor bought many shares."
    },
    {
        word: "work",
        pos: "名",
        ipa: "/wɜːrk/",
        cn: "作品；工作",
        jp: "作品、仕事",
        family: "works / working / worked",
        tips: "all the works in the museum（博物馆的所有作品）中 works 是复数名词。working 是形容词“工作的”。",
        desc: "This work of art is famous."
    },
    {
        word: "compliant",
        pos: "形",
        ipa: "/kəmˈplaɪənt/",
        cn: "遵从的，符合的",
        jp: "準拠した、従順な",
        family: "complied / compliance / comply",
        tips: "be compliant with X（遵从 X）中 compliant 是形容词。comply 是不及物动词，compliance 是名词。",
        desc: "The product is compliant with the rules."
    },
    {
        word: "institute",
        pos: "动",
        ipa: "/ˈɪnstɪtuːt/",
        cn: "制定，开始实行",
        jp: "制定する、導入する",
        family: "is instituting / to institute / have instituted",
        tips: "is instituting an open-door policy（正在制订开放政策）中 institute 作动词。注意主谓一致与三单现的 s。",
        desc: "They will institute a new policy."
    },
    {
        word: "present",
        pos: "动",
        ipa: "/prɪˈzent/",
        cn: "授予，呈现",
        jp: "授与する、提示する",
        family: "was presenting / has presented / was presented / had been presenting",
        tips: "was presented to Joyce Perry（被授予乔伊斯·佩里）是被动语态。present 作及物动词，主动语态要有宾语。",
        desc: "She will present the award tomorrow."
    },
    {
        word: "distribute",
        pos: "动",
        ipa: "/dɪˈstrɪbjuːt/",
        cn: "分发，分配",
        jp: "配布する、分配する",
        family: "distributed / distributing / was distributing / will distribute",
        tips: "will distribute forms next week（下周分发表格）中 next week 是时间关键词。-ing 形式作谓语必须有 be 动词。",
        desc: "Please distribute the handouts."
    },
    {
        word: "recruit",
        pos: "动",
        ipa: "/rɪˈkruːt/",
        cn: "招聘，招募",
        jp: "採用する、募集する",
        family: "recruits / recruiting / recruitment",
        tips: "is now recruiting a manager（目前正在招聘经理）是现在进行时。recruit 作名词表示“新职员”。",
        desc: "We need to recruit more staff."
    },
    {
        word: "pertain",
        pos: "动",
        ipa: "/pərˈteɪn/",
        cn: "与……相关",
        jp: "～に関係する",
        family: "pertinent / pertains / pertaining",
        tips: "pertains only to companies（只与公司相关）中主语单数，动词带三单现 s。pertain to X 意为“与 X 相关”。",
        desc: "These rules pertain to all staff."
    },
    {
        word: "achieve",
        pos: "动",
        ipa: "/əˈtʃiːv/",
        cn: "实现，达到",
        jp: "達成する",
        family: "achieving / achieves / achievable",
        tips: "could possibly achieve the goal（或能实现目标）中助动词后接动词原形。achievable 是形容词“可能达成的”。",
        desc: "We achieved our goal."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0331]
    {
        id: 1,
        target: "following",
        category: "練習",
        stem: "A short break ________ the morning session, giving participants time to check messages before the afternoon workshops begin.",
        options: ["follower", "following", "follow", "follows"],
        correct: "follows",
        explanations: {
            guide: "主语 A short break 是单数且缺谓语，选第三人称单数 follows（在……之后）。",
            family: "follower (n.追随者) | following (prep.之后) | follow (v.跟随) | follows (v.第三人称单数跟随)。",
            details: "A short break ________ the morning session 中主语为单数，空格处缺谓语动词并带宾语，需要第三人称单数形式；介词 following 放在此处会使句子缺少谓语，名词和动词原形与单数主语不一致。",
            cn: "上午的会议之后有一个短暂休息，让参加者有时间在下午工作坊开始前查看消息。",
            jp: "午前のセッションの後には短い休憩が続き（follows）、参加者は午後のワークショップが始まる前にメッセージを確認できます。"
        }
    },
    // [0332]
    {
        id: 2,
        target: "investor",
        category: "練習",
        stem: "________ in new equipment can raise productivity, but managers should first confirm that the machines will be used often enough to justify the cost.",
        options: ["investments", "investing", "investors", "invest"],
        correct: "investing",
        explanations: {
            guide: "句首 ________ in new equipment 需要动名词作主语，选 investing（投资）。",
            family: "investments (n.复数投资) | investing (v-ing/动名词投资) | investors (n.复数投资者) | invest (v.投资)。",
            details: "________ in new equipment can raise productivity 中空格是主语中心词并带介词短语 in new equipment，需要动名词表示投资这一行为；复数名词与 can raise 的语义搭配不如动名词自然，动词原形不能作主语。",
            cn: "投资新设备可以提高生产率，但管理者应先确认这些机器的使用频率足以证明成本合理。",
            jp: "新しい設備への投資（Investing）は生産性を高めますが、管理者はまず機械がコストに見合うほど頻繁に使われるか確認すべきです。"
        }
    },
    // [0333]
    {
        id: 3,
        target: "work",
        category: "練習",
        stem: "Employees ________ from home on Fridays must still join the morning meeting online and remain available by phone during office hours.",
        options: ["works", "worked", "working", "work"],
        correct: "working",
        explanations: {
            guide: "Employees ________ from home 中需要现在分词后置修饰名词，选 working（工作的）。",
            family: "works (n.复数作品/v.第三人称单数工作) | worked (v-ed过去式/过去分词工作) | working (v-ing现在分词工作) | work (n./v.工作)。",
            details: "Employees ________ from home on Fridays must still join 中主句谓语是 must join，空格处需要非谓语形式后置修饰 Employees 并带 from home；过去分词表示被动与语义不合，名词和动词形式会使句中出现多余谓语。",
            cn: "周五在家工作的员工仍必须在线参加晨会，并在办公时间内保持电话畅通。",
            jp: "金曜日に自宅で働く（working）従業員は、朝の会議にオンラインで参加し、勤務時間中は電話で連絡が取れるようにしなければなりません。"
        }
    },
    // [0334]
    {
        id: 4,
        target: "compliant",
        category: "練習",
        stem: "The factory has been in ________ with the new safety regulations since last year, after inspectors confirmed that every machine met the required standards.",
        options: ["compliance", "comply", "compliant", "complied"],
        correct: "compliance",
        explanations: {
            guide: "be in ________ with X 中介词 in 后需要名词，选 compliance（遵从）。",
            family: "compliance (n.遵从) | comply (v.遵从) | compliant (adj.遵从的) | complied (v-ed过去式/过去分词遵从)。",
            details: "has been in ________ with the new safety regulations 中 in 是介词，后面需要名词构成 be in compliance with；形容词 compliant 应构成 be compliant with，不能跟在 in 后，动词形式也不能作介词宾语。",
            cn: "自去年检查员确认每台机器都符合所需标准以来，该工厂一直遵守新的安全规定。",
            jp: "検査官がすべての機械が必要な基準を満たしていることを確認して以来、その工場は昨年から新しい安全規制に準拠（compliance）しています。"
        }
    },
    // [0335]
    {
        id: 5,
        target: "institute",
        category: "練習",
        stem: "Since the beginning of the year, the managers ________ a new policy that allows employees to work from home two days a week.",
        options: ["have instituted", "institute", "is instituting", "to institute"],
        correct: "have instituted",
        explanations: {
            guide: "主语 the managers 是复数且有 Since 时间状语，选现在完成时 have instituted（已制定）。",
            family: "have instituted (v.现在完成时已制定) | institute (v.原形/现在时制定) | is instituting (v.现在进行时正在制定) | to institute (v.不定式制定)。",
            details: "Since the beginning of the year 提示动作与现在相关，空格处需要谓语动词，主语 the managers 为复数，应使用 have 加过去分词的现在完成时；不定式不能作谓语，is instituting 与复数主语不一致，动词原形不能与 Since 的完成语义搭配。",
            cn: "自今年年初以来，管理者们已制定了一项新政策，允许员工每周在家工作两天。",
            jp: "今年の初め以来、管理者たちは従業員が週2日在宅勤務できる新しい方針を制定してきました（have instituted）。"
        }
    },
    // [0336]
    {
        id: 6,
        target: "present",
        category: "練習",
        stem: "Since its founding in 2010, the committee ________ the award to more than fifty employees whose ideas improved customer service.",
        options: ["has presented", "was presenting", "had been presenting", "was presented"],
        correct: "has presented",
        explanations: {
            guide: "主语 the committee 主动授予且有 Since 状语，选现在完成时 has presented（已授予）。",
            family: "has presented (v.现在完成时已授予) | was presenting (v.过去进行时正在授予) | had been presenting (v.过去完成进行时一直在授予) | was presented (v.被动语态过去时被授予)。",
            details: "Since its founding in 2010 提示动作持续到现在，空格后有宾语 the award 和 to 短语，主语 the committee 是授予的一方，需要主动语态现在完成时；被动形式与宾语冲突，过去进行时和过去完成进行时与 Since 的时间范围不合。",
            cn: "自2010年成立以来，该委员会已将该奖项授予50多名其想法改善了客户服务的员工。",
            jp: "2010年の設立以来、委員会は顧客サービスを改善したアイデアを持つ50人以上の従業員に賞を授与してきました（has presented）。"
        }
    },
    // [0337]
    {
        id: 7,
        target: "distribute",
        category: "練習",
        stem: "Yesterday, staff in the accounting department ________ travel reimbursement forms to employees who had attended the conference in Osaka.",
        options: ["distributing", "will distribute", "distributed", "was distributing"],
        correct: "distributed",
        explanations: {
            guide: "Yesterday 提示过去时且主语主动分发，选 distributed（分发了）。",
            family: "distributing (v-ing现在分词/动名词分发) | will distribute (v.将来时将分发) | distributed (v-ed过去式/过去分词分发) | was distributing (v.过去进行时正在分发)。",
            details: "Yesterday 是过去时间关键词，空格处需要谓语动词且后有宾语 forms，主语 staff 主动分发，应使用过去式；-ing 形式单独不能作谓语，将来时与 Yesterday 冲突，过去进行时表示当时正在进行，与叙述已完成分发的语境不如过去式贴切。",
            cn: "昨天，会计部门的工作人员向参加了大阪会议的员工分发了差旅报销表。",
            jp: "昨日、経理部のスタッフは大阪の会議に出席した従業員に出張旅費精算書を配布しました（distributed）。"
        }
    },
    // [0338]
    {
        id: 8,
        target: "recruit",
        category: "練習",
        stem: "The ________ of experienced engineers has become difficult for small manufacturers, many of which cannot match the salaries offered by larger firms.",
        options: ["recruiting", "recruitment", "recruits", "recruit"],
        correct: "recruitment",
        explanations: {
            guide: "The ________ of engineers 中需要名词作主语，选 recruitment（招聘）。",
            family: "recruiting (v-ing/动名词招聘) | recruitment (n.招聘) | recruits (v.第三人称单数/n.复数招聘/新职员) | recruit (v./n.招聘/新职员)。",
            details: "The ________ of experienced engineers has become difficult 中空格是主语中心词，of 引出对象，需要表示招聘行为的名词；动名词 recruiting 虽可作主语，但与 of 短语搭配不如名词自然，动词形式和指人的名词放在此处语义不合。",
            cn: "对许多无法与大公司薪资匹敌的小型制造商来说，招聘有经验的工程师已经变得困难。",
            jp: "経験豊富なエンジニアの採用（recruitment）は、大企業が提示する給与に合わせられない多くの中小メーカーにとって難しくなっています。"
        }
    },
    // [0339]
    {
        id: 9,
        target: "pertain",
        category: "練習",
        stem: "Issues ________ to safety must be reported immediately, even if they seem minor, so that managers can decide whether work should stop.",
        options: ["pertains", "pertinent", "pertaining", "pertain"],
        correct: "pertaining",
        explanations: {
            guide: "Issues ________ to safety 中需要现在分词后置修饰名词，选 pertaining（与……相关的）。",
            family: "pertains (v.第三人称单数相关) | pertinent (adj.相关的) | pertaining (v-ing现在分词相关) | pertain (v.相关)。",
            details: "Issues ________ to safety must be reported 中主句谓语是 must be reported，空格处需要非谓语形式后置修饰 Issues 并带 to safety；形容词 pertinent 通常构成 be pertinent to，不能直接后置带 to 短语，动词形式会使句中出现多余谓语。",
            cn: "与安全相关的问题必须立即报告，即使看起来微不足道，以便管理者决定是否应停工。",
            jp: "安全に関係する（pertaining）問題は、些細に見えても、作業を止めるべきか管理者が判断できるよう、直ちに報告しなければなりません。"
        }
    },
    // [0340]
    {
        id: 10,
        target: "achieve",
        category: "練習",
        stem: "Managers hope to ________ the sales target by March, although demand has been weaker than expected since the beginning of the year.",
        options: ["achievable", "achieves", "achieve", "achieving"],
        correct: "achieve",
        explanations: {
            guide: "hope to ________ 中不定式 to 后接动词原形，选 achieve（实现）。",
            family: "achievable (adj.可能达成的) | achieves (v.第三人称单数实现) | achieve (v.实现) | achieving (v-ing/动名词实现)。",
            details: "hope to ________ the sales target by March 中 to 是不定式标记，后面需要动词原形带宾语；形容词不能带宾语，第三人称单数和 -ing 形式也不能跟在 to 后作谓语。",
            cn: "管理者希望在3月前实现销售目标，尽管自今年年初以来需求一直弱于预期。",
            jp: "需要が年初から予想より弱いものの、管理者は3月までに売上目標を達成する（achieve）ことを望んでいます。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0331]
    {
        id: 11,
        target: "following",
        category: "本番",
        stem: "The acknowledgements section of a book usually appears on the page ________ the table of contents.",
        options: ["follow", "following", "follows", "follower"],
        correct: "following",
        explanations: {
            guide: "the page ________ the table of contents 中需要介词连接名词，选 following（在……之后）。",
            family: "follow (v.跟随) | following (prep.之后) | follows (v.第三人称单数跟随) | follower (n.追随者)。",
            details: "连接空格前的名词 page 和之后的名词短语 the table of contents 的应是介词 following，相当于 after；following 还有作形容词“接着的”、名词“下述”等用法。动词形式和表示追随者的名词不能连接两个名词作后置修饰。acknowledgements 意为“作者的致谢”。",
            cn: "一本书的致谢部分一般在目录之后的那一页。",
            jp: "本の謝辞のセクションは通常、目次の後（following）のページに現れます。"
        }
    },
    // [0332]
    {
        id: 12,
        target: "investor",
        category: "本番",
        stem: "Philips Pharmaceuticals announced to ________ that its sales revenue in the fourth quarter is likely to exceed expectations.",
        options: ["invest", "investments", "investors", "investing"],
        correct: "investors",
        explanations: {
            guide: "announced to ________ that... 中 to 是介词，需要名词指人，选 investors（投资者）。",
            family: "invest (v.投资) | investments (n.复数投资) | investors (n.复数投资者) | investing (v-ing/动名词投资)。",
            details: "空格前的 to 是介词，announce to 人 that 从句这一句型提示空格应为表示人的名词；动词 announce 不能接不定式，所以动词原形错误。表示投资的名词和动名词放在此处语义不合。exceed 意为“超过”。",
            cn: "Philips 制药公司向投资者宣布，第四季度的总销售额很可能会超出预期。",
            jp: "Philips Pharmaceuticalsは投資家（investors）に、第4四半期の売上収益が予想を超える可能性が高いと発表しました。"
        }
    },
    // [0333]
    {
        id: 13,
        target: "work",
        category: "本番",
        stem: "Of all the ________ in the museum, the landscape painting by Susan Owen is by far the most famous.",
        options: ["work", "works", "working", "worked"],
        correct: "works",
        explanations: {
            guide: "all the ________ in the museum 中需要复数名词，选 works（作品）。",
            family: "work (n.工作) | works (n.复数作品) | working (adj.工作的) | worked (v-ed过去式/过去分词工作)。",
            details: "空格中需要填入名词，而可以表示包括句中主语 landscape painting 在内的集合名词是 works；空格前的 all 如果接可数名词，应使用复数形式，单数形式错误，作不可数名词时表示工作也与句意不符。landscape 意为“风景”，by far 表示“显然、得多”。",
            cn: "在博物馆的所有作品中，苏珊·欧文的风景画显然是最有名的。",
            jp: "美術館のすべての作品（works）の中で、Susan Owenの風景画が断然最も有名です。"
        }
    },
    // [0334]
    {
        id: 14,
        target: "compliant",
        category: "本番",
        stem: "Please ensure that your submissions are ________ with the requirements of the Jules Mann Art Prize as outlined in the rulebook.",
        options: ["complied", "compliance", "comply", "compliant"],
        correct: "compliant",
        explanations: {
            guide: "are ________ with X 中空格作补语，选形容词 compliant（遵从的）。",
            family: "complied (v-ed过去式/过去分词遵从) | compliance (n.遵从) | comply (v.遵从) | compliant (adj.遵从的)。",
            details: "空格中填入形容词后，可构成 be compliant with X 这一用法；动词 comply 是不及物动词，若为 complying 则可成立，但过去分词 complied 不行。若选择名词 compliance，则需要改为 are in compliance with X 的句型。原书解析中 compliant 被误印为 complaint，题干选项按原书转录。",
            cn: "报名时请确认您的作品符合规则手册中 Jules Mann 艺术奖的要求。",
            jp: "提出物がルールブックに記載されたJules Mann Art Prizeの要件に準拠している（compliant）ことを確認してください。"
        }
    },
    // [0335]
    {
        id: 15,
        target: "institute",
        category: "本番",
        stem: "The new supervisor ________ an open-door policy for staff to come in and talk about their concerns with day-to-day operations.",
        options: ["institute", "is instituting", "to institute", "have instituted"],
        correct: "is instituting",
        explanations: {
            guide: "主语 The new supervisor 是第三人称单数且缺谓语，选 is instituting（正在制订）。",
            family: "institute (v.原形/现在时制定) | is instituting (v.现在进行时正在制定) | to institute (v.不定式制定) | have instituted (v.现在完成时已制定)。",
            details: "本句主语是 The new supervisor，找不到谓语动词，to come in and talk 是不定式，所以空格处需要谓语动词，不定式先排除；主语为第三人称单数，一般现在时应为 institutes，现在完成时应为 has instituted，唯一主谓一致的是现在进行时。institute 作动词表示制定、开始实行制度等。",
            cn: "新主管正在制订一项开放政策，让员工进来谈谈他们对于日常运作的担忧。",
            jp: "新しい上司は、スタッフが日常業務に関する懸念を話しに来られるよう、オープンな方針を導入しているところです（is instituting）。"
        }
    },
    // [0336]
    {
        id: 16,
        target: "present",
        category: "本番",
        stem: "The Employee of the Year Award ________ to Office Support Assistant, Joyce Perry for her outstanding work ethic.",
        options: ["was presenting", "has presented", "was presented", "had been presenting"],
        correct: "was presented",
        explanations: {
            guide: "主语 Award 与 present 是被动关系且空格后无宾语，选 was presented（被授予）。",
            family: "was presenting (v.过去进行时正在授予) | has presented (v.现在完成时已授予) | was presented (v.被动语态过去时被授予) | had been presenting (v.过去完成进行时一直在授予)。",
            details: "句中没有谓语动词，空格处应填入谓语，四个选项都对应第三人称单数主语，无法从主谓一致判断；从语态看，主语 Award 与动词 present 存在被授予奖项的被动关系，且空格后是介词 to、没有宾语，主动语态必须有宾语，因此只有被动语态正确。work ethic 意为“工作精神、工作态度”。",
            cn: "“年度最佳员工奖”被授予办公室业务助理乔伊斯·佩里，以表彰其卓越的工作态度。",
            jp: "Employee of the Year Awardは、優れた職業倫理により、オフィスサポートアシスタントのJoyce Perryに授与されました（was presented）。"
        }
    },
    // [0337]
    {
        id: 17,
        target: "distribute",
        category: "本番",
        stem: "The accounting department ________ travel reimbursement forms at the meeting next week.",
        options: ["distributed", "distributing", "was distributing", "will distribute"],
        correct: "will distribute",
        explanations: {
            guide: "next week 是将来时间关键词，选 will distribute（将分发）。",
            family: "distributed (v-ed过去式/过去分词分发) | distributing (v-ing现在分词/动名词分发) | was distributing (v.过去进行时正在分发) | will distribute (v.将来时将分发)。",
            details: "该句主语是 accounting department，空格处需要填入谓语动词，-ing 形式作谓语必须有 be 动词，先排除；剩下的选项均主谓一致且是主动语态，从时态看 next week 这一时间关键词决定应使用将来时。reimbursement 意为“退还、报销”。",
            cn: "会计部将在下周的会议上分发差旅报销表。",
            jp: "経理部は来週の会議で出張旅費精算書を配布します（will distribute）。"
        }
    },
    // [0338]
    {
        id: 18,
        target: "recruit",
        category: "本番",
        stem: "Seaside Hotel is now ________ a manager for their newly opened branch in Urayasu.",
        options: ["recruit", "recruits", "recruiting", "recruitment"],
        correct: "recruiting",
        explanations: {
            guide: "is now ________ 中 be 动词后需要现在分词构成进行时，选 recruiting（正在招聘）。",
            family: "recruit (v.原形/现在时招聘) | recruits (v.第三人称单数/n.复数招聘/新职员) | recruiting (v-ing现在分词招聘) | recruitment (n.招聘)。",
            details: "现在分词 recruiting 与空格前的 is 组合，形成现在进行时的句子，now 也提示正在进行；动词原形和第三人称单数不能与 be 动词一起使用，名词也不能作谓语。recruit 还常作名词表示新职员。",
            cn: "Seaside 酒店目前正在为其位于浦安的新分店招聘经理。",
            jp: "Seaside Hotelは現在、浦安に新しくオープンした支店のマネージャーを募集しています（recruiting）。"
        }
    },
    // [0339]
    {
        id: 19,
        target: "pertain",
        category: "本番",
        stem: "The new city regulation ________ only to companies with 100 or more employees.",
        options: ["pertinent", "pertains", "pertaining", "pertain"],
        correct: "pertains",
        explanations: {
            guide: "主语 regulation 是单数且缺谓语，选带三单现 s 的 pertains（相关）。",
            family: "pertinent (adj.相关的) | pertains (v.第三人称单数相关) | pertaining (v-ing现在分词相关) | pertain (v.相关)。",
            details: "The new city regulation 是主语，空格处需要谓语动词，候选只剩动词形式；主语数量是单数，因此带有三单现 s 的形式正确，动词原形需要带 s。形容词不能作谓语，现在分词可作后置修饰，如 issues pertaining to X。",
            cn: "这项新城市条例只与拥有100名以上雇员的企业相关。",
            jp: "新しい市の規制は、従業員100名以上の企業にのみ関係します（pertains）。"
        }
    },
    // [0340]
    {
        id: 20,
        target: "achieve",
        category: "本番",
        stem: "Fountain Investment could possibly ________ the goal of a 30 percent reduction in operational costs for the year.",
        options: ["achieve", "achieving", "achieves", "achievable"],
        correct: "achieve",
        explanations: {
            guide: "could possibly ________ 中助动词加副词后接动词原形，选 achieve（实现）。",
            family: "achieve (v.实现) | achieving (v-ing/动名词实现) | achieves (v.第三人称单数实现) | achievable (adj.可能达成的)。",
            details: "空格前副词 possibly 前有助动词 could，所以动词原形正确；助动词加空格、助动词加副词加空格是动词原形为正确答案的基本模式。-ing 形式、第三人称单数和形容词都不能跟在助动词后作谓语。investment 意为“投资”，reduction 意为“削减、减少”。",
            cn: "Fountain 投资或能实现今年运营成本降低30%的目标。",
            jp: "Fountain Investmentは今年、運営コスト30パーセント削減の目標を達成できる（achieve）可能性があります。"
        }
    }
];
