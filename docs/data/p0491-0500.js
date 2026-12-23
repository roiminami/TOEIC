// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0491-0500.js)
// 题目编号 0491-0500
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "aside from",
        pos: "介",
        ipa: "/əˈsaɪd frʌm/",
        cn: "除了……之外",
        jp: "～を除いて、～に加えて",
        family: "besides / except for / apart from",
        tips: "aside from 是介词，本题中是“除了……还”的意思，也有表示“除了……”（except for）的用法。",
        desc: "Aside from math, he likes science."
    },
    {
        word: "so that",
        pos: "连",
        ipa: "/soʊ ðæt/",
        cn: "以便，为了",
        jp: "～できるように",
        family: "in order that / in order to / so as to",
        tips: "so that 引导目的状语从句；in order 后面要有 that 才能接分句，in order to 则接动词原形。",
        desc: "Speak slowly so that I can understand."
    },
    {
        word: "providing",
        pos: "连",
        ipa: "/prəˈvaɪdɪŋ/",
        cn: "只要，假如",
        jp: "～であれば、～という条件で",
        family: "provided / provide / provision",
        tips: "providing 看似动词 provide 的现在分词，其实是表示条件的连词；provided (that) 也表示相同意思。periodic 意为“定期的”，specifications 意为“规格（书）”。",
        desc: "Providing it rains, we will stay home."
    },
    {
        word: "whether",
        pos: "连",
        ipa: "/ˈweðər/",
        cn: "是否",
        jp: "～かどうか",
        family: "if / or / whatever",
        tips: "whether 引导名词性从句作宾语，常与 or 组合成 whether X or Y，表示“是 X 还是 Y”。",
        desc: "I do not know whether he will come."
    },
    {
        word: "even though",
        pos: "连",
        ipa: "/ˈiːvn ðoʊ/",
        cn: "尽管，即使",
        jp: "～であるにもかかわらず",
        family: "although / despite / in spite of",
        tips: "even though 是连词，后接分句，相当于 although；in spite of、because of 是介词，后接名词。",
        desc: "Even though it was cold, we went out."
    },
    {
        word: "until",
        pos: "介",
        ipa: "/ənˈtɪl/",
        cn: "直到……为止",
        jp: "～まで",
        family: "by / before / since",
        tips: "until after midnight 意为“直到午夜之后”；since 作介词时通常接过去的时间起点，如 since 2009。draft 意为“草稿，原稿”。",
        desc: "The store is open until nine."
    },
    {
        word: "once",
        pos: "连",
        ipa: "/wʌns/",
        cn: "一旦……就",
        jp: "いったん～すれば",
        family: "as soon as / unless / when",
        tips: "once 作连词表示“一……就”；unless 意为“除非”；among、despite 是介词。acknowledgement 意为“接收通知”。",
        desc: "Once you finish, you can leave."
    },
    {
        word: "regardless of",
        pos: "介",
        ipa: "/rɪˈɡɑːrdləs ʌv/",
        cn: "无论，不管",
        jp: "～にかかわらず",
        family: "regard / regarding / irrespective of",
        tips: "regardless of 除了后接名词（如 regardless of age），也可接 whether/how/what 引导的名词性从句。",
        desc: "Regardless of age, everyone can join."
    },
    {
        word: "thereby",
        pos: "副",
        ipa: "/ˌðerˈbaɪ/",
        cn: "因此，从而",
        jp: "それによって",
        family: "therefore / thus / hence",
        tips: "thereby 是副词，常修饰现在分词，构成 thereby doing 表示“从而做……”；because、whenever 是连词，during 是介词。",
        desc: "He studied hard, thereby passing the exam."
    },
    {
        word: "if",
        pos: "连",
        ipa: "/ɪf/",
        cn: "如果",
        jp: "もし～なら",
        family: "when / while / unless",
        tips: "if 引导的状语从句中，若主语与主句相同，可省略“主语+be 动词”，如 if (they are) intending...；when、while 的从句也有这种省略用法。",
        desc: "If you need help, call me."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0491]
    {
        id: 1,
        target: "aside from",
        category: "練習",
        stem: "The new manager was reviewing the sales figures ________ the rest of the team was preparing the conference room for the client meeting.",
        options: ["only if", "while", "aside from", "moreover"],
        correct: "while",
        explanations: {
            guide: "空格后是完整分句且表示同时进行，选连词 while（当……时）。",
            family: "only if (conj.只有当) | while (conj.当……时/而) | aside from (prep.除了……之外) | moreover (adv.此外)",
            details: "空格前后都是分句，需要连词。句意是经理查看销售数据的同时团队在准备会议室，两件事同时进行，所以选 while。only if 表示条件，与句意不符；aside from 是介词，后接名词；moreover 是副词，不能连接两个分句。",
            cn: "新经理在查看销售数据时，团队其他成员正在为客户会议准备会议室。",
            jp: "新しいマネージャーが売上数字を確認している間、チームの他のメンバーは顧客との会議のために会議室を準備していました。"
        }
    },
    // [0492]
    {
        id: 2,
        target: "so that",
        category: "練習",
        stem: "During the interview, the candidate spoke ________ he had already worked at the company for several years.",
        options: ["in order", "even yet", "as if", "so that"],
        correct: "as if",
        explanations: {
            guide: "空格后分句表示“好像”的虚拟语气，选连词 as if。",
            family: "in order (prep.为了) | even yet (adv.然而/即使) | as if (conj.好像) | so that (conj.以便)",
            details: "空格后 he had already worked... 是分句，需要连词。句意是候选人说话的样子好像已在公司工作多年，是与事实不符的假设，所以选 as if。so that 表示目的；in order 后面要有 that 才能接分句；even yet 是副词性表达，不能连接分句。",
            cn: "面试时，这位候选人说话的样子好像已经在公司工作了好几年。",
            jp: "面接の間、その候補者はまるで何年もその会社で働いてきたかのように話しました。"
        }
    },
    // [0493]
    {
        id: 3,
        target: "providing",
        category: "練習",
        stem: "The committee has approved the budget for the new project. ________, work on the design phase can begin next Monday.",
        options: ["Therefore", "Over", "Providing", "For"],
        correct: "Therefore",
        explanations: {
            guide: "句首空格后是逗号加完整句子表示结果，选副词 Therefore（因此）。",
            family: "Therefore (adv.因此) | Over (prep.在……之上/超过) | Providing (conj.只要) | For (conj.因为)",
            details: "空格在句首，后面是逗号和完整句子，需要能独立作状语的副词。前一句批准预算，后一句设计阶段可以开始，是因果结果关系，所以选 Therefore。Providing 是连词，后面应接条件分句；For 作连词表示原因时不能用在句首；Over 是介词或副词，在这里意思不通。",
            cn: "委员会已经批准了新项目的预算。因此，设计阶段的工作下周一就可以开始。",
            jp: "委員会は新プロジェクトの予算を承認しました。したがって、設計段階の作業は来週月曜日に開始できます。"
        }
    },
    // [0494]
    {
        id: 4,
        target: "whether",
        category: "練習",
        stem: "________ the downtown store attracts mostly tourists, the branch near the station serves mainly local residents who shop there every week.",
        options: ["such", "than", "whether", "whereas"],
        correct: "whereas",
        explanations: {
            guide: "前后分句形成对照，选连词 whereas（而）。",
            family: "such (adj.这样的) | than (conj.比) | whether (conj.是否) | whereas (conj.而/鉴于)",
            details: "空格前后都是分句，需要连词。句意是市中心店主要吸引游客、车站附近分店主要服务本地居民，两者对照，所以选 whereas。whether 引导名词性从句作宾语，这里没有及物动词需要宾语；than 一般用于比较级；such 是形容词。",
            cn: "市中心店主要吸引游客，而车站附近的分店主要服务每周在那里购物的本地居民。",
            jp: "都心の店舗は主に観光客を引き付けるのに対し、駅近くの支店は毎週買い物をする地元住民を主に相手にしています。"
        }
    },
    // [0495]
    {
        id: 5,
        target: "even though",
        category: "練習",
        stem: "________ the complete itinerary from the travel agency, the tour group decided to leave for Osaka as scheduled.",
        options: ["because of", "so that", "even though", "in spite of"],
        correct: "in spite of",
        explanations: {
            guide: "空格后是名词短语且表示让步，选介词 in spite of（尽管）。",
            family: "because of (prep.因为) | so that (conj.以便) | even though (conj.尽管) | in spite of (prep.尽管)",
            details: "空格后 the complete itinerary 是名词结构，后面是完整主句，需要介词。句意是没有行程表仍按计划出发，是让步关系，所以选 in spite of。because of 表示原因，逻辑不通；even though、so that 是连词，后面应接完整分句。",
            cn: "尽管还没有旅行社的完整行程表，旅行团还是决定按计划出发去大阪。",
            jp: "旅行代理店からの完全な旅程表がないにもかかわらず、ツアーグループは予定通り大阪へ出発することにしました。"
        }
    },
    // [0496]
    {
        id: 6,
        target: "until",
        category: "練習",
        stem: "Ms. Lee has been in charge of the accounting department ________ she joined the company as a junior clerk in 2018.",
        options: ["during", "when", "until", "since"],
        correct: "since",
        explanations: {
            guide: "主句现在完成时、空格后接过去时间起点，选 since（自……以来）。",
            family: "during (prep.在……期间) | when (conj.当……时) | until (prep./conj.直到) | since (conj./prep.自……以来)",
            details: "主句 has been 是现在完成时，空格后 she joined...in 2018 是过去的时间起点，需要表示“自……以来”的 since。during 是介词，后接名词表示期间；when 表示某个时间点，不能与现在完成时的持续意义配合；until 表示截止，与句意相反。",
            cn: "自从2018年作为初级职员加入公司以来，李女士一直负责会计部门。",
            jp: "リーさんは2018年に下級事務員として入社して以来、経理部門を担当しています。"
        }
    },
    // [0497]
    {
        id: 7,
        target: "once",
        category: "練習",
        stem: "The outdoor concert will be canceled ________ the weather improves significantly before Saturday afternoon.",
        options: ["among", "unless", "once", "despite"],
        correct: "unless",
        explanations: {
            guide: "空格后分句表示取消的例外条件，选连词 unless（除非）。",
            family: "among (prep.在……之中) | unless (conj.除非) | once (conj.一旦……就) | despite (prep.尽管)",
            details: "空格前后都是分句，需要连词。句意是除非天气明显好转，否则音乐会取消，unless 表示“除非”正好表达这个例外条件。once 表示“一……就”，与取消的逻辑不符；among、despite 是介词，后接名词。",
            cn: "除非周六下午之前天气明显好转，否则户外音乐会将被取消。",
            jp: "土曜日の午後までに天気が大幅に回復しない限り、屋外コンサートは中止されます。"
        }
    },
    // [0498]
    {
        id: 8,
        target: "regardless of",
        category: "練習",
        stem: "The delay in the shipment was mainly ________ the severe storm that hit the port area early Monday morning.",
        options: ["rather than", "due to", "even though", "regardless of"],
        correct: "due to",
        explanations: {
            guide: "空格后是名词短语且表示原因，选介词 due to（由于）。",
            family: "rather than (prep.而不是) | due to (prep.由于) | even though (conj.尽管) | regardless of (prep.无论)",
            details: "空格后 the severe storm 是名词结构，前面 was mainly 后面需要介词短语作表语说明原因，所以选 due to。regardless of 表示“无论”，与因果关系不符；rather than 表示取舍；even though 是连词，后面应接完整分句。",
            cn: "货物延误主要是由于周一清晨袭击港口地区的严重风暴。",
            jp: "出荷の遅れは主に、月曜日の早朝に港湾地区を襲った激しい嵐によるものでした。"
        }
    },
    // [0499]
    {
        id: 9,
        target: "thereby",
        category: "練習",
        stem: "________ the summer break, the library will be closed on weekends so that staff can reorganize the entire collection.",
        options: ["whenever", "during", "because", "thereby"],
        correct: "during",
        explanations: {
            guide: "空格后接表示期间的名词，选介词 during（在……期间）。",
            family: "whenever (conj.无论何时) | during (prep.在……期间) | because (conj.因为) | thereby (adv.因此)",
            details: "空格后 the summer break 是表示期间的名词，后面是完整主句，需要介词作时间状语，所以选 during。whenever、because 是连词，后面应接分句；thereby 是副词，修饰分词或动词，不能这样连接名词。",
            cn: "暑假期间，图书馆周末将关闭，以便工作人员整理全部馆藏。",
            jp: "夏休みの間、図書館は週末休館し、スタッフが蔵書全体を整理できるようにします。"
        }
    },
    // [0500]
    {
        id: 10,
        target: "if",
        category: "練習",
        stem: "Visitors are asked to register at the front desk ________ planning to tour the factory floor with one of our guides.",
        options: ["whereas", "from", "even", "if"],
        correct: "if",
        explanations: {
            guide: "空格后是省略主语和 be 动词的从句，选连词 if（如果）。",
            family: "whereas (conj.然而/鉴于) | from (prep.从) | even (adv.甚至) | if (conj.如果)",
            details: "空格后 planning to tour... 看起来是动名词结构，但选介词 from 意思不通。这里是省略了主语和 be 动词的从句，完整形式是 if they are planning...，能使这个省略句成立的是 if。whereas 也是连词，但需要完整句子；even 是副词。",
            cn: "参观者如果打算在导游带领下参观工厂车间，请在前台登记。",
            jp: "ガイドと一緒に工場フロアを見学する予定の来訪者は、受付で登録するよう求められています。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0491]
    {
        id: 11,
        target: "aside from",
        category: "本番",
        stem: "Tim Rothschild has a number of important qualifications as a market researcher ________ his experience at Bridgeport Advertising.",
        options: ["while", "only if", "moreover", "aside from"],
        correct: "aside from",
        explanations: {
            guide: "空格处需要连接前面句子和后面名词的介词，选 aside from（除了）。",
            family: "while (conj.当……时) | only if (conj.只有当) | moreover (adv.此外) | aside from (prep.除了……之外)",
            details: "空格中需要填入连接前面句子和后面名词的介词，选项中只有 aside from 是介词，意为“除了经验，还有资格”，意思通顺。while 和 only if 都是连词；moreover 是副词。aside from 也有表示“除了……”（except for）的用法，也要掌握。",
            cn: "Tim Rothschild 除了有 Bridgeport 广告公司的工作经验外，还具备一些作为市场调查人员的重要资历。",
            jp: "ティム・ロスチャイルドは、ブリッジポート・アドバタイジングでの経験に加えて、市場調査員として重要な資格をいくつか持っています。"
        }
    },
    // [0492]
    {
        id: 12,
        target: "so that",
        category: "本番",
        stem: "Mr. Hasegawa decided to purchase the movie tickets early ________ he would not have to wait in line at the box office.",
        options: ["so that", "in order", "as if", "even yet"],
        correct: "so that",
        explanations: {
            guide: "空格处需要连接前后分句的连词，表示目的选 so that（以便）。",
            family: "so that (conj.以便) | in order (prep.为了) | as if (conj.好像) | even yet (adv.然而/即使)",
            details: "空格中需要填入连接空格前后分句的连词。在连词 so that 和 as if 中，符合句意的是 so that。as if 意为“好像”，与句意不符。in order 后面要有 that 才能表示相同意思，题目中没有 that，因此不正确。even yet 是副词性表达。",
            cn: "长谷川先生为了不用在售票处排队，决定提前购买电影票。",
            jp: "長谷川氏はチケット売り場で並ばなくて済むように、映画のチケットを早めに購入することにしました。"
        }
    },
    // [0493]
    {
        id: 13,
        target: "providing",
        category: "本番",
        stem: "________ periodic maintenance is carried out according to the manufacturers specifications, the TD24 paper folder will continue to function for a good many years.",
        options: ["For", "Therefore", "Providing", "Over"],
        correct: "Providing",
        explanations: {
            guide: "空格处需要连接分句的连词，选 Providing（只要）。",
            family: "For (conj.因为) | Therefore (adv.因此) | Providing (conj.只要) | Over (prep.在……之上/超过)",
            details: "空格中需要填入连接分句的连词，只有 Providing 是连词。虽然看起来像动词 provide 的现在分词或动名词，但其实是表示条件的连词，provided (that) 也表示相同意思。For 在书面语中可以作表示“因为”的连词，但不能用在句首；Therefore 是副词；Over 是介词或副词。periodic 意为“定期的”，specifications 意为“规格（书）”。",
            cn: "只要根据制造商的规格定期进行维护，TD24 纸夹就可以使用很多年。",
            jp: "メーカーの仕様に従って定期的なメンテナンスを行えば、TD24ペーパーフォルダーは長年機能し続けます。"
        }
    },
    // [0494]
    {
        id: 14,
        target: "whether",
        category: "本番",
        stem: "Please let us know ________ you prefer to be notified by e-mail or telephone in case we have to reschedule your appointment.",
        options: ["than", "whereas", "whether", "such"],
        correct: "whether",
        explanations: {
            guide: "及物动词 know 后需要引导名词性从句的连词，选 whether（是否）。",
            family: "than (conj.比) | whereas (conj.然而/鉴于) | whether (conj.是否) | such (adj.这样的)",
            details: "前面有及物动词 know，空格中需要填入引导名词性从句作 know 宾语的连词。选项中可以接名词性从句的是 whether，和 or 组合使用，whether X or Y 表示“是 X 还是 Y”。than 一般用于比较级；whereas 是连词，以 Whereas 加分句的形式引导状语从句；such 是形容词。",
            cn: "如需要更改预约，请告知我们是希望通过电子邮件还是电话通知您。",
            jp: "予約を変更しなければならない場合に備えて、メールと電話のどちらで通知を受けたいかお知らせください。"
        }
    },
    // [0495]
    {
        id: 15,
        target: "even though",
        category: "本番",
        stem: "The tour group left for Osaka, ________ they had not received their complete itinerary from the travel agency.",
        options: ["in spite of", "because of", "even though", "so that"],
        correct: "even though",
        explanations: {
            guide: "空格处需要连接逗号前后分句的连词，表示转折选 even though（尽管）。",
            family: "in spite of (prep.尽管) | because of (prep.因为) | even though (conj.尽管) | so that (conj.以便)",
            details: "空格中需要填入连接逗号前后分句的连词。在连词 even though 和 so that 中，可以正确表达“出发去大阪”和“没有收到行程表”之间关系的是表示转折的 even though，相当于 although。so that 意为“以便”，不符合句意。in spite of 和 because of 都是介词，后接名词。",
            cn: "尽管还没有收到旅行社的完整行程表，旅行团还是出发去了大阪。",
            jp: "旅行代理店から完全な旅程表を受け取っていなかったにもかかわらず、ツアーグループは大阪へ出発しました。"
        }
    },
    // [0496]
    {
        id: 16,
        target: "until",
        category: "本番",
        stem: "Mr. Roy called to ask if the deadline for submission for the draft could be postponed ________ after midnight.",
        options: ["during", "until", "since", "when"],
        correct: "until",
        explanations: {
            guide: "与空格后的介词 after 同时使用，表示“直到……之后”选 until。",
            family: "during (prep.在……期间) | until (prep.直到) | since (prep./conj.自……以来) | when (conj.当……时)",
            details: "和空格后的介词 after 同时使用，表示“直到……之后”的是介词 until，until after midnight 意为“直到午夜之后”。during 也是介词，但不接 after。since 作介词时通常以 since 2009 的形式出现，后面接过去的时间起点。when 是连词。draft 意为“草稿，原稿”。",
            cn: "罗伊先生打电话询问原稿的提交期限是否可以推迟到午夜以后。",
            jp: "ロイ氏は、原稿の提出期限を真夜中過ぎまで延期できるかどうか電話で尋ねました。"
        }
    },
    // [0497]
    {
        id: 17,
        target: "once",
        category: "本番",
        stem: "Applicants for the position will be sent an acknowledgement letter ________ the Human Resources Department has received the applications.",
        options: ["among", "despite", "unless", "once"],
        correct: "once",
        explanations: {
            guide: "空格前后都是分句，需要连词，表示“一……就”选 once。",
            family: "among (prep.在……之中) | despite (prep.尽管) | unless (conj.除非) | once (conj.一旦……就)",
            details: "空格前后都是分句，因此空格中应当填入连接分句的连词。在连词 unless 和 once 中，可将“发送接收通知”和“接收申请资料”自然连接的是 once。unless 意为“除非”，不符合句意。among 和 despite 都是介词。acknowledgement 意为“接收通知”。",
            cn: "人力资源部收到申请资料后，就会向该职位的申请人发送接收通知。",
            jp: "人事部が応募書類を受け取り次第、その職位への応募者に受領通知が送られます。"
        }
    },
    // [0498]
    {
        id: 18,
        target: "regardless of",
        category: "本番",
        stem: "Administration keeps records of all vehicle registration numbers, ________ whether they are company owned or not.",
        options: ["due to", "even though", "rather than", "regardless of"],
        correct: "regardless of",
        explanations: {
            guide: "能接 whether 引导从句的是 regardless of（无论）。",
            family: "due to (prep.由于) | even though (conj.尽管) | rather than (prep.而不是) | regardless of (prep.无论)",
            details: "选项中可以接 whether 引导的从句的是 regardless of。regardless of 除了可以像 regardless of age 这样后面接名词，也有 regardless of whether 引导名词性从句的用法。due to 是介词，但不能这样接 whether 从句；even though 是单独使用的连词；rather than 不能接从句。",
            cn: "管理部门会记录所有车辆的车牌号，无论它们是否是公司用车。",
            jp: "管理部門は、会社所有かどうかに関係なく、すべての車両の登録番号を記録しています。"
        }
    },
    // [0499]
    {
        id: 19,
        target: "thereby",
        category: "本番",
        stem: "Producers of the children's animation series Team Power shortened the program by two minutes, ________ meeting the requirements of broadcasters.",
        options: ["thereby", "because", "whenever", "during"],
        correct: "thereby",
        explanations: {
            guide: "句子本身完整，空格处填修饰现在分词的副词 thereby（因此）。",
            family: "thereby (adv.因此) | because (conj.因为) | whenever (conj.无论何时) | during (prep.在……期间)",
            details: "即使没有空格，这也是含分词结构的完整句子，因此空格中应当填入的是修饰语。修饰现在分词 meeting 的是副词 thereby。because 和 whenever 是连词，需要接句子；during 是介词，后面需要接名词，而不能接 -ing 形式的动词。",
            cn: "系列儿童动画《团队力量》的制作人将节目时长缩短了两分钟，从而满足了播放方的要求。",
            jp: "子供向けアニメシリーズ「チーム・パワー」の制作者は、番組を2分短縮し、それによって放送局の要件を満たしました。"
        }
    },
    // [0500]
    {
        id: 20,
        target: "if",
        category: "本番",
        stem: "Employees are required to book in advance ________ intending to use a company vehicle.",
        options: ["whereas", "from", "if", "even"],
        correct: "if",
        explanations: {
            guide: "空格后是省略主语和 be 动词的从句，选连词 if（如果）。",
            family: "whereas (conj.然而/鉴于) | from (prep.从) | if (conj.如果) | even (adv.甚至)",
            details: "空格前是句子，空格后看起来是名词结构（动名词短语），但如果认为是介词是正确答案而选择 from 则意思不通。因此空格后是省略了主语和 be 动词的从句，需要使用连词，能使这个省略句成立的是 if，省略的是 if they are intending 中括号里的部分。whereas 也是连词，但需要完整句子；even 是副词。这种省略状语从句中主语和 be 动词的用法，在 when 或 while 的句型中也经常出现。",
            cn: "员工如果想使用公司车辆，需要提前预约。",
            jp: "従業員は社用車を使用する予定がある場合、事前に予約する必要があります。"
        }
    }
];
