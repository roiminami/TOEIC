// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0191-0200.js)
// 题目编号 0191-0200
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "lecture",
        pos: "名",
        ipa: "/ˈlektʃər/",
        cn: "讲座，演讲",
        jp: "講義、講演",
        family: "lectured / lectures / lecturer",
        tips: "participate in lectures（参加讲座）中，介词后需要名词。lecture 是可数名词，单数形式不能无冠词使用；lecturer 指讲师、演讲者，是指人的名词。",
        desc: "She gave a lecture on marketing."
    },
    {
        word: "advertising",
        pos: "名",
        ipa: "/ˈædvərtaɪzɪŋ/",
        cn: "广告业；广告活动",
        jp: "広告業；広告活動",
        family: "advertiser / advertised / advertises",
        tips: "experience in advertising（广告业经验）中 advertising 是不可数名词，可无冠词使用。advertiser 是可数名词，指广告主；advertised 和 advertises 都是动词形式。",
        desc: "He works in advertising."
    },
    {
        word: "contribution",
        pos: "名",
        ipa: "/ˌkɑːntrɪˈbjuːʃn/",
        cn: "贡献；捐助",
        jp: "貢献；寄付",
        family: "contribute / contributed / contributions / contributor",
        tips: "contributions from several members（几位成员的贡献）中，介词之间应填名词。contributor 指贡献者、捐助者，是指人的可数名词；contribute 是动词。",
        desc: "Thank you for your contribution."
    },
    {
        word: "confident",
        pos: "形",
        ipa: "/ˈkɑːnfɪdənt/",
        cn: "自信的，有信心的",
        jp: "自信がある、確信している",
        family: "confidential / confidently / confidence",
        tips: "be confident that... 表示“确信……”，主语通常是人。注意 confidential 意为“机密的”，多修饰 information 等名词；confidence 是名词，confidently 是副词。",
        desc: "I am confident that we can win."
    },
    {
        word: "approval",
        pos: "名",
        ipa: "/əˈpruːvl/",
        cn: "批准，认可",
        jp: "承認、認可",
        family: "approve / approved / approvingly",
        tips: "submit something for approval（提交某物以待批准）中，介词 for 后应填名词 approval。approve 是动词，approvingly 是副词，意为“赞许地”。",
        desc: "We need approval from the manager."
    },
    {
        word: "revised",
        pos: "形",
        ipa: "/rɪˈvaɪzd/",
        cn: "修订后的，修改后的",
        jp: "改訂された、修正された",
        family: "revise / revising / revision",
        tips: "名词前需要形容词时，要判断主动或被动关系：policy 被修订，用过去分词 revised。revising 表示主动进行修订，revision 是名词，意为“修订”。",
        desc: "This is the revised edition."
    },
    {
        word: "manufacturer",
        pos: "名",
        ipa: "/ˌmænjuˈfæktʃərər/",
        cn: "制造商，生产商",
        jp: "製造業者、メーカー",
        family: "manufacture / manufactures / manufacturing",
        tips: "a reliable manufacturer of X（可靠的 X 制造商）中，冠词与形容词后应填名词。manufacture 作名词时是不可数名词，不能加冠词 a；manufacturing 指制造业。",
        desc: "That company is a car manufacturer."
    },
    {
        word: "scheduled",
        pos: "形",
        ipa: "/ˈskedʒuːld/",
        cn: "预定的，计划好的",
        jp: "予定された、スケジュールされた",
        family: "schedule / scheduling / scheduler",
        tips: "scheduled travel plans（预定的出差计划）中，计划是被安排的一方，用过去分词 scheduled 作定语。scheduler 指日程管理软件或安排日程的人。",
        desc: "The scheduled meeting starts at ten."
    },
    {
        word: "evenly",
        pos: "副",
        ipa: "/ˈiːvnli/",
        cn: "均匀地，平均地",
        jp: "均等に、均一に",
        family: "even / evens / evening",
        tips: "spread or divide something evenly 表示“均匀地分散或分配”，more evenly 是与 more 连用的比较形式。even 作形容词意为“均匀的”，作副词意为“甚至”；evening 是名词“傍晚”。",
        desc: "Divide the money evenly."
    },
    {
        word: "preparation",
        pos: "名",
        ipa: "/ˌprepəˈreɪʃn/",
        cn: "准备，筹备",
        jp: "準備",
        family: "preparations / prepare / prepares / preparers",
        tips: "Preparations are nearly complete（准备工作基本完成）中，主语是复数名词，与 are 一致。preparer 指准备者，是指人的名词；prepare 是动词。",
        desc: "We made preparations for the trip."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0191]
    {
        id: 1,
        target: "lecture",
        category: "練習",
        stem: "The university has invited a well-known ________ to speak to first-year students about how technology is changing the way companies hire and train new employees.",
        options: ["lectures", "lecture", "lectured", "lecturer"],
        correct: "lecturer",
        explanations: {
            guide: "a well-known ________ to speak 中空格指发出 speak 动作的人，选 lecturer（讲师）。",
            family: "lectures (n.复数，讲座) | lecture (n.讲座/演讲) | lectured (v-ed过去式/过去分词，讲授) | lecturer (n.讲师/演讲者)。",
            details: "invited a well-known ________ to speak... 中 a 后缺名词中心词，且 to speak 的动作发出者必须是人；讲座本身不能 speak，复数形式与 a 不合，动词形式也不能作宾语中心词。",
            cn: "大学邀请了一位知名讲师向一年级学生演讲，谈技术如何改变企业招聘和培训新员工的方式。",
            jp: "大学は、テクノロジーが企業の採用と新入社員研修の方法をどのように変えているかについて、1年生に講演する著名な講師（lecturer）を招きました。"
        }
    },
    // [0192]
    {
        id: 2,
        target: "advertising",
        category: "練習",
        stem: "The magazine charges each ________ a fee based on the size of the advertisement and the number of readers who are expected to see it.",
        options: ["advertised", "advertiser", "advertising", "advertises"],
        correct: "advertiser",
        explanations: {
            guide: "each 后接单数可数名词，且空格是付费的一方，选 advertiser（广告主）。",
            family: "advertised (v-ed过去式/过去分词，做广告) | advertiser (n.广告主) | advertising (n.广告业) | advertises (v.第三人称单数，做广告)。",
            details: "charges each ________ a fee 中 each 后缺单数名词作宾语；不可数名词不能跟在 each 后，动词形式也不能作 charges 的宾语。",
            cn: "这家杂志向每位广告主收取费用，费用取决于广告版面大小和预计看到广告的读者人数。",
            jp: "その雑誌は、広告の大きさと目にする見込みの読者数に基づいて、各広告主（advertiser）に料金を請求します。"
        }
    },
    // [0193]
    {
        id: 3,
        target: "contribution",
        category: "練習",
        stem: "Employees who wish to ________ to the charity fund may have a small amount taken from their monthly pay after they complete a simple form.",
        options: ["contribute", "contributions", "contributor", "contributed"],
        correct: "contribute",
        explanations: {
            guide: "wish to 后接动词原形，contribute to 表示“为……捐助”，选 contribute。",
            family: "contribute (v.贡献/捐助) | contributions (n.复数，贡献) | contributor (n.贡献者/捐助者) | contributed (v-ed过去式/过去分词)。",
            details: "who wish to ________ to the charity fund 中不定式 to 后缺动词原形；名词和过去式都不能跟在 to 后作谓语核心。",
            cn: "希望向慈善基金捐款的员工在填写一份简单表格后，可以从月薪中扣除一小笔金额。",
            jp: "慈善基金に寄付（contribute）したい従業員は、簡単な書類に記入すれば、月給から少額を差し引いてもらえます。"
        }
    },
    // [0194]
    {
        id: 4,
        target: "confident",
        category: "練習",
        stem: "Because the report contains ________ information about salaries, it should be stored in a locked cabinet and shared only with senior managers.",
        options: ["confident", "confidence", "confidently", "confidential"],
        correct: "confidential",
        explanations: {
            guide: "confidential information 是固定搭配，表示“机密信息”，选 confidential。",
            family: "confident (adj.自信的) | confidence (n.信心) | confidently (adv.自信地) | confidential (adj.机密的)。",
            details: "contains ________ information 中空格修饰 information，后文的 locked cabinet 和 only with senior managers 表明信息需要保密；表示人有信心的形容词不能修饰 information，名词作定语语义不合，副词不能修饰名词。",
            cn: "由于该报告包含有关薪资的机密信息，应将其存放在上锁的文件柜中，并且只与高级管理人员共享。",
            jp: "その報告書には給与に関する機密（confidential）情報が含まれているため、鍵のかかるキャビネットに保管し、上級管理職とのみ共有すべきです。"
        }
    },
    // [0195]
    {
        id: 5,
        target: "approval",
        category: "練習",
        stem: "The finance director must ________ every purchase over $5,000 before the accounting department can process the payment and notify the supplier.",
        options: ["approve", "approvingly", "approved", "approval"],
        correct: "approve",
        explanations: {
            guide: "must 后接动词原形，宾语是 every purchase，选 approve（批准）。",
            family: "approve (v.批准) | approvingly (adv.赞许地) | approved (v-ed过去式/过去分词) | approval (n.批准)。",
            details: "must ________ every purchase 中情态动词后缺动词原形作谓语并带宾语；副词、过去分词和名词都不能跟在 must 后带宾语。",
            cn: "财务总监必须批准每一笔超过 5,000 美元的采购，会计部门才能处理付款并通知供应商。",
            jp: "財務責任者が5,000ドルを超えるすべての購入を承認（approve）しなければ、経理部門は支払いを処理して仕入先に通知できません。"
        }
    },
    // [0196]
    {
        id: 6,
        target: "revised",
        category: "練習",
        stem: "The editor asked for a complete ________ of the second chapter because several figures were out of date and the conclusion no longer matched the data.",
        options: ["revise", "revised", "revision", "revising"],
        correct: "revision",
        explanations: {
            guide: "a complete ________ of... 中冠词与形容词后需要名词，选 revision（修订）。",
            family: "revise (v.修订) | revised (adj./v-ed，修订后的) | revision (n.修订) | revising (v-ing/动名词，修订)。",
            details: "asked for a complete ________ of the second chapter 中 a complete 后缺名词中心词，of 说明修订对象；动词原形和过去分词不能作中心词，动名词表示动作过程，与 a complete 的搭配不自然，此处需要表示修订工作的名词。",
            cn: "编辑要求对第二章进行全面修订，因为几个数据已经过时，结论也不再与数据相符。",
            jp: "いくつかの数値が古くなり、結論がデータと合わなくなっていたため、編集者は第2章の全面的な改訂（revision）を求めました。"
        }
    },
    // [0197]
    {
        id: 7,
        target: "manufacturer",
        category: "練習",
        stem: "The company plans to ________ most of its parts in a new factory near the port so that shipping costs can be reduced over the next few years.",
        options: ["manufactures", "manufacture", "manufacturing", "manufacturer"],
        correct: "manufacture",
        explanations: {
            guide: "plans to 后接动词原形，宾语是 most of its parts，选 manufacture（制造）。",
            family: "manufactures (v.第三人称单数，制造) | manufacture (v.制造) | manufacturing (n./v-ing，制造业/制造) | manufacturer (n.制造商)。",
            details: "plans to ________ most of its parts 中不定式 to 后缺动词原形作谓语并带宾语；第三人称单数、-ing 形式和名词都不能进入 plans to 结构。",
            cn: "该公司计划在港口附近的新工厂制造其大部分零部件，以便在未来几年降低运输成本。",
            jp: "その会社は、今後数年間で輸送費を削減できるよう、港の近くの新しい工場で部品の大部分を製造（manufacture）する計画です。"
        }
    },
    // [0198]
    {
        id: 8,
        target: "scheduled",
        category: "練習",
        stem: "Please ________ the training session for a time when all new employees can attend without missing their regular duties in the warehouse.",
        options: ["schedule", "scheduling", "scheduler", "scheduled"],
        correct: "schedule",
        explanations: {
            guide: "Please 后接动词原形构成祈使句，schedule something for a time 表示“把某事安排在某时”，选 schedule。",
            family: "schedule (n./v.日程/安排) | scheduling (v-ing/动名词，安排日程) | scheduler (n.日程管理软件/安排者) | scheduled (adj.预定的)。",
            details: "Please ________ the training session for a time... 是祈使句，缺谓语原形；-ing 形式和过去分词不是原形，名词不能作谓语。",
            cn: "请将培训安排在所有新员工都能参加、又不会耽误仓库日常工作的时间。",
            jp: "新入社員全員が倉庫での通常業務を欠かさずに参加できる時間に、研修を予定（schedule）してください。"
        }
    },
    // [0199]
    {
        id: 9,
        target: "evenly",
        category: "練習",
        stem: "The manager divided the additional work ________ among the four teams so that no group would be responsible for much more than the others during the busiest month.",
        options: ["even", "evening", "evenly", "evens"],
        correct: "evenly",
        explanations: {
            guide: "divide something evenly among... 表示“把某物平均分配给……”，选 evenly（平均地）。",
            family: "even (adj.均匀的/adv.甚至) | evening (n.傍晚) | evenly (adv.均匀地) | evens (v.第三人称单数，使相等)。",
            details: "divided the additional work ________ among the four teams 中句子成分已完整，空格修饰 divided 说明分配方式，需要副词；even 作副词意为“甚至”，语义不合，名词和动词第三人称单数不能修饰 divided。",
            cn: "经理将额外工作平均分配给四个团队，以免在最忙的月份某个团队承担的工作远多于其他团队。",
            jp: "マネージャーは、最も忙しい月にどのグループも他よりはるかに多くを担当しないよう、追加の仕事を4つのチームに均等に（evenly）分けました。"
        }
    },
    // [0200]
    {
        id: 10,
        target: "preparation",
        category: "練習",
        stem: "________ all the documents carefully before you submit your application, because missing pages may delay the process for several weeks.",
        options: ["Preparers", "Preparations", "Prepares", "Prepare"],
        correct: "Prepare",
        explanations: {
            guide: "句首空格后直接接宾语，需要祈使句的动词原形，选 Prepare（准备）。",
            family: "Preparers (n.复数，准备者) | Preparations (n.复数，准备工作) | Prepares (v.第三人称单数，准备) | Prepare (v.准备)。",
            details: "________ all the documents carefully before you submit... 中空格后直接接宾语，且是对读者的指示，需要祈使句原形；名词后缺谓语，第三人称单数不能作祈使句谓语。",
            cn: "在提交申请前仔细准备好所有文件，因为缺页可能会使流程延迟数周。",
            jp: "ページが不足すると手続きが数週間遅れる可能性があるため、申請書を提出する前にすべての書類を丁寧に準備（Prepare）してください。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0191]
    {
        id: 11,
        target: "lecture",
        category: "本番",
        stem: "Paul Tanaka, the founder of Wheaton Technology, will come to the Seattle headquarters to participate in ________ and interact with employees.",
        options: ["lecture", "lectured", "lectures", "lecturer"],
        correct: "lectures",
        explanations: {
            guide: "介词 in 后需要名词作宾语，无冠词时用复数形式，选 lectures（讲座）。",
            family: "lecture (n.讲座/演讲) | lectured (v-ed过去式/过去分词，讲授) | lectures (n.复数，讲座) | lecturer (n.讲师/演讲者)。",
            details: "participate in ________ and interact with employees 中 in 后缺宾语；可数名词单数不能无冠词使用，指人的名词与 participate in 的搭配语义不通，动词形式也不能作宾语。founder 意为“创始人”，interact 意为“交流”。",
            cn: "惠顿科技公司创始人保罗·田中将访问西雅图总部，参加讲座并与员工交流。",
            jp: "ウィートン・テクノロジーの創業者ポール・タナカ氏はシアトル本社を訪れ、講演（lectures）に参加して従業員と交流します。"
        }
    },
    // [0192]
    {
        id: 12,
        target: "advertising",
        category: "本番",
        stem: "All staff members of Premium Promotion have extensive experience in ________ or a related field.",
        options: ["advertising", "advertiser", "advertised", "advertises"],
        correct: "advertising",
        explanations: {
            guide: "介词 in 后需要名词作宾语，没有冠词时应选不可数名词，选 advertising（广告业）。",
            family: "advertising (n.广告业) | advertiser (n.广告主) | advertised (v-ed过去式/过去分词，做广告) | advertises (v.第三人称单数，做广告)。",
            details: "have extensive experience in ________ or a related field 中 in 后缺宾语，且空格与 field 并列表示领域；指广告主的可数名词需要冠词且语义不合，动词形式不能作宾语。extensive 意为“广泛的、丰富的”。",
            cn: "Premium Promotion 公司的所有员工在广告业或相关领域都拥有丰富的经验。",
            jp: "プレミアム・プロモーションの全従業員は、広告業（advertising）または関連分野で豊富な経験を持っています。"
        }
    },
    // [0193]
    {
        id: 13,
        target: "contribution",
        category: "本番",
        stem: "The award ceremony would not have been possible without ________ from several members, notably Mal Benjamin, who chairs the award committee.",
        options: ["contribute", "contributed", "contributions", "contributor"],
        correct: "contributions",
        explanations: {
            guide: "介词 without 与 from 之间应填名词，contributions from several members 意为“几位成员的贡献”，选 contributions。",
            family: "contribute (v.贡献/捐助) | contributed (v-ed过去式/过去分词) | contributions (n.复数，贡献) | contributor (n.贡献者/捐助者)。",
            details: "would not have been possible without ________ from several members 中 without 后缺宾语，from 说明贡献来源；指人的可数名词需要冠词且语义不合，动词形式不能作宾语。notably 意为“特别地”，chair 意为“担任……的主席”。",
            cn: "如果没有几位成员的贡献，特别是担任颁奖委员会主席的马尔·本杰明，颁奖仪式就不可能举行。",
            jp: "数名のメンバーの貢献（contributions）、特に授賞委員会の委員長を務めるマル・ベンジャミン氏の貢献がなければ、授賞式は実現しなかったでしょう。"
        }
    },
    // [0194]
    {
        id: 14,
        target: "confident",
        category: "本番",
        stem: "Since the benefits seemed evident, Mr. Tucker was ________ that his proposal would be accepted by the board of directors.",
        options: ["confident", "confidential", "confidently", "confidence"],
        correct: "confident",
        explanations: {
            guide: "be confident that... 表示“确信……”，人作主语时选 confident（有信心的）。",
            family: "confident (adj.自信的) | confidential (adj.机密的) | confidently (adv.自信地) | confidence (n.信心)。",
            details: "Mr. Tucker was ________ that his proposal would be accepted 中空格作表语并引出 that 从句，只有 confident 能与人主语搭配表示确信；表示信息机密的形容词不能形容人，名词不能进入 was ________ that 结构，副词不能作表语。evident 意为“明显的”。",
            cn: "由于好处显而易见，塔克先生很有信心自己的提案会被董事会批准。",
            jp: "利点が明らかだったため、タッカー氏は自分の提案が取締役会に承認されると確信（confident）していました。"
        }
    },
    // [0195]
    {
        id: 15,
        target: "approval",
        category: "本番",
        stem: "All requests for personal time off must be submitted for ________ using the appropriate request form.",
        options: ["approve", "approved", "approval", "approvingly"],
        correct: "approval",
        explanations: {
            guide: "submit something for approval 表示“提交某物以待批准”，介词 for 后应填名词，选 approval。",
            family: "approve (v.批准) | approved (v-ed过去式/过去分词) | approval (n.批准) | approvingly (adv.赞许地)。",
            details: "must be submitted for ________ using the appropriate request form 中 for 后缺宾语名词，using... 是分词结构，说明提交方式；动词原形、过去分词和副词都不能作 for 的宾语。",
            cn: "所有个人休假申请必须使用适当的申请表提交，以待批准。",
            jp: "すべての私用休暇の申請は、適切な申請書を使って承認（approval）を得るために提出しなければなりません。"
        }
    },
    // [0196]
    {
        id: 16,
        target: "revised",
        category: "本番",
        stem: "The assistant office manager, Ms. Reed, will explain the ________ paper recycling policy at the next weekly meeting.",
        options: ["revise", "revised", "revising", "revision"],
        correct: "revised",
        explanations: {
            guide: "空格修饰后面的名词 policy，政策是被修订的一方，用过去分词作形容词，选 revised（修订后的）。",
            family: "revise (v.修订) | revised (adj./v-ed，修订后的) | revising (v-ing/动名词，修订) | revision (n.修订)。",
            details: "explain the ________ paper recycling policy 中空格作定语，policy 与 revise 之间是被动关系，故用 revised；revising 表示主动进行修订，与 policy 的关系不合，动词原形和名词不能在此作定语。revise 意为“修订、修改”。",
            cn: "办公室经理助理里德女士将在下次周会上就修改后的纸张回收政策进行说明。",
            jp: "副オフィスマネージャーのリード氏は、次回の週次会議で改訂された（revised）紙のリサイクル方針について説明します。"
        }
    },
    // [0197]
    {
        id: 17,
        target: "manufacturer",
        category: "本番",
        stem: "Pacific Home Designs has been a reliable ________ of home furnishings for more than 30 years.",
        options: ["manufacture", "manufactures", "manufacturing", "manufacturer"],
        correct: "manufacturer",
        explanations: {
            guide: "a reliable ________ of... 中冠词与形容词后应填名词，选 manufacturer（制造商）。",
            family: "manufacture (v.制造) | manufactures (v.第三人称单数，制造) | manufacturing (n./v-ing，制造业/制造) | manufacturer (n.制造商)。",
            details: "has been a reliable ________ of home furnishings 中 a reliable 后缺名词中心词，of 说明制造对象；manufacture 作名词时是不可数名词，不能加冠词 a，第三人称单数和 -ing 形式也不能作指公司的中心名词。reliable 意为“可信赖的”，furnishings 意为“家具类”。",
            cn: "30 多年来，太平洋家居设计公司一直是一家值得信赖的家用家具制造商。",
            jp: "パシフィック・ホーム・デザインズは30年以上にわたり、信頼できる家庭用家具の製造業者（manufacturer）であり続けています。"
        }
    },
    // [0198]
    {
        id: 18,
        target: "scheduled",
        category: "本番",
        stem: "Mr. Li should be available to meet with the newly hired employees this week as he has no ________ travel plans.",
        options: ["schedule", "scheduled", "scheduling", "scheduler"],
        correct: "scheduled",
        explanations: {
            guide: "空格修饰后面的名词 travel plans，计划是被安排的一方，用过去分词作形容词，选 scheduled（预定的）。",
            family: "schedule (n./v.日程/安排) | scheduled (adj.预定的) | scheduling (v-ing/动名词，安排日程) | scheduler (n.日程管理软件/安排者)。",
            details: "he has no ________ travel plans 中空格作定语，plans 是接受安排的一方，故用 scheduled；scheduling 表示主动安排，与 plans 的关系不合，名词 schedule 作定语不成立，指软件或人的名词也不能修饰 plans。",
            cn: "李先生本周没有出差计划，所以他应该能够会见新雇员。",
            jp: "李氏は今週予定された（scheduled）出張計画がないため、新入社員と面会できるはずです。"
        }
    },
    // [0199]
    {
        id: 19,
        target: "evenly",
        category: "本番",
        stem: "To spread the workload more ________ within the organization, the project team has decided to assign roles to specific individuals.",
        options: ["even", "evens", "evening", "evenly"],
        correct: "evenly",
        explanations: {
            guide: "空格修饰动词 spread，并与 more 连用构成比较形式，选副词 evenly（均匀地）。",
            family: "even (adj.均匀的/adv.甚至) | evens (v.第三人称单数，使相等) | evening (n.傍晚) | evenly (adv.均匀地)。",
            details: "To spread the workload more ________ within the organization 中 spread 的宾语 workload 已齐，空格说明分散方式并与 more 构成比较，需要副词；even 作副词意为“甚至”，语义不通，动词和名词不能修饰 spread。workload 意为“工作量”，assign 意为“分配”。",
            cn: "为了在整个组织中更均匀地分配工作量，项目组决定将任务分配给具体个人。",
            jp: "組織内で仕事量をより均等に（evenly）分散させるため、プロジェクトチームは役割を特定の個人に割り当てることにしました。"
        }
    },
    // [0200]
    {
        id: 20,
        target: "preparation",
        category: "本番",
        stem: "________ are nearly complete for the product demonstration at the press conference on Friday next week.",
        options: ["Preparations", "Prepare", "Prepares", "Preparers"],
        correct: "Preparations",
        explanations: {
            guide: "空格作主语，谓语 are 是复数形式，应填复数名词，选 Preparations（准备工作）。",
            family: "Preparations (n.复数，准备工作) | Prepare (v.准备) | Prepares (v.第三人称单数，准备) | Preparers (n.复数，准备者)。",
            details: "________ are nearly complete for the product demonstration 中空格作主语且谓语为复数，需要复数名词；指人的名词与 nearly complete 及 for the product demonstration 语义不合，动词形式不能作主语。",
            cn: "将在下周五记者会上进行的产品演示，其准备工作已基本完成。",
            jp: "来週金曜日の記者会見での製品デモンストレーションの準備（Preparations）はほぼ完了しています。"
        }
    }
];
