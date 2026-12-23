// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0461-0470.js)
// 题目编号 0461-0470
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "because",
        pos: "连",
        ipa: "/bɪˈkɔːz/",
        cn: "因为",
        jp: "なぜなら、～だから",
        family: "because of / since / as",
        tips: "because 后接完整分句表原因；because of 后接名词。句首 Should 倒装表“万一”时谓语用原形。",
        desc: "I stayed home because it rained."
    },
    {
        word: "so that",
        pos: "连",
        ipa: "/soʊ ðæt/",
        cn: "以便，为了",
        jp: "～できるように",
        family: "so that S can do / in order that",
        tips: "so that S can do 表示“以便 S 可以做”，表目的；because of、apart from 是介词，后接名词。",
        desc: "Speak slowly so that everyone can understand."
    },
    {
        word: "without",
        pos: "介",
        ipa: "/wɪˈðaʊt/",
        cn: "没有，未经",
        jp: "～なしに",
        family: "without doing / unless / despite",
        tips: "without 后接名词或动名词，表示“没有/未经”；unless 是连词，后接分句；despite 后接名词表让步。authorization 意为“授权”。",
        desc: "Do not leave without your passport."
    },
    {
        word: "whereas",
        pos: "连",
        ipa: "/ˌwerˈæz/",
        cn: "然而，却",
        jp: "一方で、～であるのに対して",
        family: "whereas / while",
        tips: "whereas 连接两个分句表对比；while 也可表并列对比。throughout、despite 是介词，后接名词。",
        desc: "He is quiet, whereas his brother is talkative."
    },
    {
        word: "after",
        pos: "连",
        ipa: "/ˈæftər/",
        cn: "在……之后",
        jp: "～の後で",
        family: "after doing / after his return",
        tips: "after 既可作连词接分句，也可作介词接名词或动名词，如 after his return。among、beside、within 是介词。",
        desc: "Call me after you arrive."
    },
    {
        word: "because of",
        pos: "介",
        ipa: "/bɪˈkɔːz ʌv/",
        cn: "因为，由于",
        jp: "～のために",
        family: "because of / due to / since",
        tips: "because of 后接名词（短语）表原因；since、even though、while 是连词，后接分句。",
        desc: "The flight was delayed because of fog."
    },
    {
        word: "so",
        pos: "连",
        ipa: "/soʊ/",
        cn: "以便；因此",
        jp: "～できるように；だから",
        family: "so that S can do",
        tips: "so 与后面的 that 组成 so that S can do，表示“使 S 可以做”。fill 在此意为“处理（订单、要求等）”。",
        desc: "Hurry up so that we can catch the train."
    },
    {
        word: "once",
        pos: "连",
        ipa: "/wʌns/",
        cn: "一旦",
        jp: "いったん～すれば",
        family: "once / as soon as",
        tips: "once 作连词表示“一旦”，后接分句；moreover、meanwhile 是不具连接功能的副词。associate X with Y 意为“X 与 Y 有关”，resolve 意为“解决”。",
        desc: "Once you start, do not stop."
    },
    {
        word: "while",
        pos: "连",
        ipa: "/waɪl/",
        cn: "当……的时候；然而",
        jp: "～の間；一方で",
        family: "while (they are) attending",
        tips: "while 后可省略“主语 + be 动词”，如 while (they are) attending；because 不能这样省略，需要接完整句子。",
        desc: "While I was out, he called."
    },
    {
        word: "regardless",
        pos: "介",
        ipa: "/rɪˈɡɑːrdləs/",
        cn: "无论，不顾",
        jp: "～にかかわらず",
        family: "regardless of X",
        tips: "regardless of X 表示“无论 X”；despite 也表“尽管”，但不能接 of。remedy 意为“改善、修正”。",
        desc: "We will go regardless of the weather."
    },
];

// 2. 题目数据库 (Questions Database)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0461]
    {
        id: 1,
        target: "because",
        category: "練習",
        stem: "________ the renovation of the main lobby, guests are asked to use the side entrance and follow the signs to the temporary reception desk.",
        options: ["Should", "Because", "Where", "During"],
        correct: "During",
        explanations: {
            guide: "空格后是名词短语 the renovation，需要介词 During（在……期间）。",
            family: "Should (aux.万一/应该) | Because (conj.因为) | Where (conj./adv.在……地方) | During (prep.在……期间)。",
            details: "空格后到逗号前是名词短语 the renovation of the main lobby，没有谓语，需要介词引导时间状语；Because 需要接完整分句，Where 表地点，Should 倒装后需要主语和动词原形，都不能直接接名词短语。",
            cn: "在大厅装修期间，请客人使用侧门，并按照指示前往临时接待处。",
            jp: "メインロビーの改装期間中（During）、宿泊客は横の入口を使い、案内に従って臨時受付へ行くよう案内されています。"
        }
    },
    // [0462]
    {
        id: 2,
        target: "so that",
        category: "練習",
        stem: "________ the sudden increase in shipping costs, the company had to raise prices on several products imported from overseas suppliers.",
        options: ["So that", "Rather than", "Because of", "Apart from"],
        correct: "Because of",
        explanations: {
            guide: "空格后是名词短语 the sudden increase，需要介词短语 Because of（因为）。",
            family: "So that (conj.以便) | Rather than (prep.与其……不如) | Because of (prep.因为) | Apart from (prep.除了……之外/此外)。",
            details: "空格后到逗号前是名词短语 the sudden increase in shipping costs，没有谓语，需要表原因的介词；So that 需要接完整分句，Rather than 表取舍，Apart from 表排除或附加，都与“成本上升导致涨价”的因果关系不符。",
            cn: "由于运输成本突然上升，该公司不得不提高几种从海外供应商进口的产品的价格。",
            jp: "輸送コストの急激な上昇のため（Because of）、その会社は海外の供給業者から輸入するいくつかの製品の価格を上げなければなりませんでした。"
        }
    },
    // [0463]
    {
        id: 3,
        target: "without",
        category: "練習",
        stem: "New employees may not use the company cars ________ they have completed the safety training and received a supervisor's approval.",
        options: ["unless", "despite", "without", "even"],
        correct: "unless",
        explanations: {
            guide: "空格后是完整分句 they have completed...，需要连词 unless（除非）。",
            family: "unless (conj.除非) | despite (prep.尽管) | without (prep.没有/未经) | even (adv.甚至)。",
            details: "空格后 they have completed the safety training 是完整分句，表示使用公司车辆的前提条件，需要表条件的连词；despite 和 without 是介词，后面需要名词或动名词；even 是副词，不能连接分句。",
            cn: "新员工除非已完成安全培训并获得主管批准，否则不得使用公司车辆。",
            jp: "新入社員は、安全研修を修了し上司の承認を受けない限り（unless）、社用車を使用してはなりません。"
        }
    },
    // [0464]
    {
        id: 4,
        target: "whereas",
        category: "練習",
        stem: "________ the heavy rain that continued all morning, the outdoor ceremony was moved to the hall instead of being canceled.",
        options: ["whereas", "that", "throughout", "despite"],
        correct: "despite",
        explanations: {
            guide: "空格后是名词短语 the heavy rain，需要介词 despite（尽管）。",
            family: "whereas (conj.然而/却) | that (conj.引导名词从句) | throughout (prep.贯穿/遍及) | despite (prep.尽管)。",
            details: "空格后到逗号前是名词短语 the heavy rain that continued all morning，没有主句谓语，需要表让步的介词；whereas 需要接完整分句，throughout 表时间或空间范围，与“下雨但仪式改到室内”的让步关系不符，that 也不能引导这种状语。",
            cn: "尽管大雨持续了整个上午，户外仪式还是改到了大厅举行，而不是取消。",
            jp: "午前中続いた大雨にもかかわらず（despite）、屋外の式典は中止ではなくホールへ移されました。"
        }
    },
    // [0465]
    {
        id: 5,
        target: "after",
        category: "練習",
        stem: "Applicants must submit the required documents ________ two weeks of receiving the acceptance letter, or their places may be given to other candidates.",
        options: ["within", "after", "among", "beside"],
        correct: "within",
        explanations: {
            guide: "within two weeks of... 表示“在两周之内”，空格后是时间长度，需要介词 within。",
            family: "within (prep.在……之内) | after (conj./prep.在……之后) | among (prep.在……之间) | beside (prep.在……旁边)。",
            details: "空格后是 two weeks of receiving...，表示提交期限的时间范围，需要 within 构成 within two weeks of...；after 接时间点或分句，不能表示期限内，among 和 beside 表位置，与期限无关。",
            cn: "申请人必须在收到录取通知后两周内提交所需文件，否则名额可能会给其他候选人。",
            jp: "応募者は合格通知を受け取ってから2週間以内に（within）必要な書類を提出しなければならず、さもなければ枠が他の候補者に回ることがあります。"
        }
    },
    // [0466]
    {
        id: 6,
        target: "because of",
        category: "練習",
        stem: "Please remain seated ________ the presentation is in progress, and turn off your mobile phones so that other participants are not disturbed.",
        options: ["because of", "since", "while", "even though"],
        correct: "while",
        explanations: {
            guide: "空格后是分句 the presentation is in progress，表时间用连词 while（当……时）。",
            family: "because of (prep.因为) | since (conj./prep.自……以来/因为) | while (conj.当……时/然而) | even though (conj.尽管)。",
            details: "空格后 the presentation is in progress 是完整分句，表示演示进行期间需要保持就座，时间关系最贴合；because of 是介词，需要接名词；since 表原因或自某时以来，even though 表让步，都与“期间请就座”的意思不符。",
            cn: "演示进行期间请保持就座，并关闭手机，以免打扰其他参与者。",
            jp: "プレゼンテーションが行われている間は（while）着席したままで、他の参加者の邪魔にならないよう携帯電話の電源を切ってください。"
        }
    },
    // [0467]
    {
        id: 7,
        target: "so",
        category: "練習",
        stem: "Visitors are asked to wait in the lobby ________ their names are called, because the interview rooms are still being prepared.",
        options: ["even", "so", "also", "until"],
        correct: "until",
        explanations: {
            guide: "空格后是分句 their names are called，表示等待的终点用 until（直到）。",
            family: "even (adv.甚至) | so (conj.以便/因此) | also (adv.也) | until (conj./prep.直到)。",
            details: "wait in the lobby 后接时间终点，空格后 their names are called 是完整分句，需要表“直到”的连词；even 和 also 是副词，so 需要与 that 搭配表目的或表结果，都不能表示等待的终点。",
            cn: "由于面试室还在准备中，请访客在大厅等候，直到叫到他们的名字。",
            jp: "面接室の準備がまだできていないため、訪問者は名前が呼ばれるまで（until）ロビーで待つよう案内されています。"
        }
    },
    // [0468]
    {
        id: 8,
        target: "once",
        category: "練習",
        stem: "The engineering team is testing the prototype in the laboratory. ________, the design team is preparing the packaging for the product launch next month.",
        options: ["Once", "Rather", "Meanwhile", "Moreover"],
        correct: "Meanwhile",
        explanations: {
            guide: "空格位于新句子句首，表示与前句同时发生，用副词 Meanwhile（与此同时）。",
            family: "Once (conj.一旦) | Rather (adv.相当/宁可) | Meanwhile (adv.与此同时) | Moreover (adv.此外)。",
            details: "空格后是完整句子 the design team is preparing...，与前句测试原型同时进行，需要表同时的句首副词；Once 需要引导从句并与主句相连，Moreover 表递进补充，Rather 表程度或取舍，都不表示同时发生。",
            cn: "工程团队正在实验室测试原型。与此同时，设计团队正在为下个月的产品发布准备包装。",
            jp: "エンジニアリングチームは研究室で試作品をテストしています。一方で（Meanwhile）、デザインチームは来月の製品発売に向けて包装を準備しています。"
        }
    },
    // [0469]
    {
        id: 9,
        target: "while",
        category: "練習",
        stem: "Registration desks will be set up ________ the main entrance so that visitors can check in as soon as they arrive at the venue.",
        options: ["while", "because", "then", "near"],
        correct: "near",
        explanations: {
            guide: "空格后是名词 the main entrance，表示位置用介词 near（靠近）。",
            family: "while (conj.当……时/然而) | because (conj.因为) | then (adv.然后/那时) | near (prep.靠近)。",
            details: "set up ________ the main entrance 中空格后是名词，表示登记处设置的位置，需要介词；while 和 because 是连词，需要接分句或省略结构，then 是副词，都不能直接接名词表位置。",
            cn: "登记处将设在正门附近，以便访客一到会场就能签到。",
            jp: "受付デスクは正面入口の近くに（near）設置され、訪問者は会場に到着次第チェックインできます。"
        }
    },
    // [0470]
    {
        id: 10,
        target: "regardless",
        category: "練習",
        stem: "________ the initial results were disappointing, the research team decided to continue the project with a revised approach.",
        options: ["regardless", "despite", "now that", "even though"],
        correct: "even though",
        explanations: {
            guide: "空格后是完整分句 the initial results were disappointing，表让步用连词 even though（尽管）。",
            family: "regardless (prep.无论/不顾) | despite (prep.尽管) | now that (conj.由于/既然) | even though (conj.尽管)。",
            details: "空格后到逗号前是完整分句，需要表让步的连词；regardless 需要与 of 搭配接名词，despite 是介词需要接名词，now that 表原因，与“结果令人失望但仍继续”的转折关系不符。",
            cn: "尽管初步结果令人失望，研究团队还是决定用修订后的方法继续该项目。",
            jp: "初期の結果は残念なものでしたが（even though）、研究チームは修正した方法でプロジェクトを続けることにしました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0461]
    {
        id: 11,
        target: "because",
        category: "本番",
        stem: "________ track work for street railways is taking longer than expected, temporary bus services will be available until the work is complete.",
        options: ["Because", "During", "Should", "Where"],
        correct: "Because",
        explanations: {
            guide: "逗号前后都是分句，空格需要连接两个分句的连词 Because（因为）。",
            family: "Because (conj.因为) | During (prep.在……期间) | Should (aux.万一/应该) | Where (conj./adv.在……地方)。",
            details: "空格后是完整分句 track work...is taking...，逗号后又是主句，需要表原因的连词；During 是介词，后面需要名词；Should 放在句首表“万一”是倒装，谓语要用原形 be 而不是 is；Where 表地点，与句意不符。",
            cn: "由于有轨电车的工程超出了预期时间，因此在工程完成前可使用临时巴士服务。",
            jp: "路面電車の線路工事が予想より長引いているため（Because）、工事が完了するまで臨時バスが運行されます。"
        }
    },
    // [0462]
    {
        id: 12,
        target: "so that",
        category: "本番",
        stem: "________ she can spend more time with her family, Emily Gomez decided to change her job.",
        options: ["Apart from", "So that", "Because of", "Rather than"],
        correct: "So that",
        explanations: {
            guide: "空格连接两个分句，只有连词 So that（以便）符合，so that she can do 表目的。",
            family: "Apart from (prep.除了……之外/此外) | So that (conj.以便) | Because of (prep.因为) | Rather than (prep.与其……不如)。",
            details: "空格后 she can spend... 是完整分句，逗号后是主句，需要表目的的连词；Apart from 和 Because of 是介词，需要接名词；Rather than 可以放在句首，但不能接分句。",
            cn: "为了有更多时间陪伴家人，艾米丽·戈麦斯决定换工作。",
            jp: "家族とより多くの時間を過ごせるように（So that）、エミリー・ゴメスは転職を決めました。"
        }
    },
    // [0463]
    {
        id: 13,
        target: "without",
        category: "本番",
        stem: "Purchases of over $100 should not be made ________ authorization from department heads.",
        options: ["even", "despite", "unless", "without"],
        correct: "without",
        explanations: {
            guide: "空格连接前面的分句和后面的名词 authorization，需要介词 without（未经）。",
            family: "even (adv.甚至) | despite (prep.尽管) | unless (conj.除非) | without (prep.没有/未经)。",
            details: "空格后是名词 authorization，需要介词；句意是“未经部门主管批准不可以采购”，despite 表让步与句意不符；even 是副词，没有连接功能；unless 是连词，不能直接接名词。",
            cn: "未经部门主管批准，不得进行超过 100 美元的采购。",
            jp: "部門長の承認なしに（without）、100ドルを超える購入をしてはなりません。"
        }
    },
    // [0464]
    {
        id: 14,
        target: "whereas",
        category: "本番",
        stem: "In the first quarter, the company managed to expand its market share slightly ________ its closest competitor suffered major drop in sales.",
        options: ["throughout", "whereas", "that", "despite"],
        correct: "whereas",
        explanations: {
            guide: "空格连接前后两个分句，表对比关系的连词是 whereas（然而）。",
            family: "throughout (prep.贯穿/遍及) | whereas (conj.然而/却) | that (conj.引导名词从句) | despite (prep.尽管)。",
            details: "空格前后都是分句，前半是公司扩大市场份额，后半是竞争对手销售额大幅下滑，两者形成对比，需要连词；throughout 和 despite 是介词，需要接名词；that 作连词时需要接名词从句，不能引导状语从句。",
            cn: "第一季度，该公司设法扩大了一点儿市场份额，而他们最直接的竞争对手遭遇了销售额的大幅下滑。",
            jp: "第1四半期、その会社は市場シェアをわずかに拡大しましたが（whereas）、最も近い競合他社は売上の大幅な落ち込みに見舞われました。"
        }
    },
    // [0465]
    {
        id: 15,
        target: "after",
        category: "本番",
        stem: "Mr. Morozov will complete the expense report and submit it to the accounting office ________ he returns from Shanghai.",
        options: ["among", "beside", "after", "within"],
        correct: "after",
        explanations: {
            guide: "空格前后都是分句，能作连词使用的只有 after（在……之后）。",
            family: "among (prep.在……之间) | beside (prep.在……旁边) | after (conj./prep.在……之后) | within (prep.在……之内)。",
            details: "空格后 he returns from Shanghai 是完整分句，需要表时间的连词；among、beside、within 都是介词，后面需要接名词，不能直接接分句。",
            cn: "莫罗佐夫先生从上海回来后，会完成经费报告并提交给会计事务所。",
            jp: "モロゾフ氏は上海から戻った後（after）、経費報告書を完成させて会計事務所に提出します。"
        }
    },
    // [0466]
    {
        id: 16,
        target: "because of",
        category: "本番",
        stem: "Highland Road has been closed for a week ________ repairs being made to the bridge over Douglas Creek.",
        options: ["since", "even though", "while", "because of"],
        correct: "because of",
        explanations: {
            guide: "空格需要连接前面的句子和后面的名词性结构 repairs being made...，表原因的介词是 because of（因为）。",
            family: "since (conj./prep.自……以来/因为) | even though (conj.尽管) | while (conj.当……时/然而) | because of (prep.因为)。",
            details: "空格后 repairs being made to the bridge 是名词性结构，不是完整分句，需要介词；“大桥维修”是“道路封锁”的原因，since 在意思上不通，even though 和 while 都是连接句子的连词，不能直接接这种结构。",
            cn: "由于道格拉斯河上的大桥正在维修，高地公路已经被封锁了一个星期。",
            jp: "ダグラス川にかかる橋の修理のため（because of）、ハイランド通りは1週間通行止めになっています。"
        }
    },
    // [0467]
    {
        id: 17,
        target: "so",
        category: "本番",
        stem: "Pearl Online will request information such as name, billing address, and credit card number ________ that we can process and fill your order.",
        options: ["so", "even", "until", "also"],
        correct: "so",
        explanations: {
            guide: "空格前是句子，that 之后的部分也是句子，so 与 that 组成 so that S can do，表示目的。",
            family: "so (conj.以便/因此) | even (adv.甚至) | until (conj./prep.直到) | also (adv.也)。",
            details: "空格后紧跟 that we can process...，需要与 that 搭配表目的的 so；even 和 also 是副词，没有连接功能；until 虽可作连词，但不能和 that 一起使用。",
            cn: "Pearl Online 公司将处理您的订单，需要您提供姓名、账单地址和信用卡号码等信息。",
            jp: "Pearl Onlineは、注文を処理して発送できるよう（so that）、氏名、請求先住所、クレジットカード番号などの情報を求めます。"
        }
    },
    // [0468]
    {
        id: 18,
        target: "once",
        category: "本番",
        stem: "________ all technical issues associated with the new product have been resolved, the marketing plan will be finalized.",
        options: ["Rather", "Once", "Moreover", "Meanwhile"],
        correct: "Once",
        explanations: {
            guide: "逗号前后都是分句，只有 Once（一旦）可以作连词连接分句。",
            family: "Rather (adv.相当/宁可) | Once (conj.一旦) | Moreover (adv.此外) | Meanwhile (adv.与此同时)。",
            details: "空格后 all technical issues...have been resolved 是完整分句，逗号后是主句，需要表条件的连词；Rather 是副词，Moreover 和 Meanwhile 是不具连接功能的副词，不能引导从句。",
            cn: "一旦解决了与新产品相关的所有技术问题，就能决定最终的营销计划。",
            jp: "新製品に関するすべての技術的問題が解決されれば（Once）、マーケティング計画が確定します。"
        }
    },
    // [0469]
    {
        id: 19,
        target: "while",
        category: "本番",
        stem: "In the hotel lobby, there are many exhibits that participants can visit ________ attending the conference.",
        options: ["then", "while", "because", "near"],
        correct: "while",
        explanations: {
            guide: "空格后是动名词结构 attending...，可以省略 while (they are) attending 中的主语和 be 动词，选 while（当……的时候）。",
            family: "then (adv.然后/那时) | while (conj.当……时/然而) | because (conj.因为) | near (prep.靠近)。",
            details: "空格前是句子，后面是动名词结构，表示参加会议期间参观展品，需要可省略主语和 be 动词的 while；because 不能进行这样的省略，需要接完整句子；near 表位置不符合句意，then 是副词不能连接。",
            cn: "在酒店大堂，有很多展品可供与会者在参加会议期间参观。",
            jp: "ホテルのロビーには、参加者が会議に出席している間（while）に見学できる展示がたくさんあります。"
        }
    },
    // [0470]
    {
        id: 20,
        target: "regardless",
        category: "本番",
        stem: "The company has agreed to remedy the construction errors ________ of the cost.",
        options: ["despite", "even though", "regardless", "now that"],
        correct: "regardless",
        explanations: {
            guide: "regardless 与空格后的 of 组成 regardless of X（无论 X），是固定搭配。",
            family: "despite (prep.尽管) | even though (conj.尽管) | regardless (prep.无论/不顾) | now that (conj.由于/既然)。",
            details: "空格后紧跟 of the cost，需要能与 of 搭配的 regardless；despite 也有“尽管”的意思，但不能接 of，需要单独接名词；even though 和 now that 都是连词，需要接分句。",
            cn: "该公司同意无论费用多少，都将修正施工的误差。",
            jp: "その会社は、費用にかかわらず（regardless of）施工の誤りを修正することに同意しました。"
        }
    },
];
