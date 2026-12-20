// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0051-0060.js)
// 题目编号 0051-0060
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "description",
        pos: "名",
        ipa: "/dɪˈskrɪpʃn/",
        cn: "说明，描述",
        jp: "説明、描写",
        family: "describe / describes / described / descriptions",
        tips: "名词后缀 -tion 是典型的名词标识。常见结构为“冠词 + 形容词 + 空格”，空格处填作宾语的名词，如 a written description（书面说明）。",
        desc: "Please read the description carefully."
    },
    {
        word: "attractive",
        pos: "形",
        ipa: "/əˈtræktɪv/",
        cn: "有吸引力的，有魅力的",
        jp: "魅力的な、惹きつける",
        family: "attract / attractive / attractively / attraction",
        tips: "形容词后缀 -ive。常见结构为“冠词 + 空格 + 名词”，空格处填修饰名词的形容词，如 an attractive package（有吸引力的福利待遇）。",
        desc: "The job has an attractive salary."
    },
    {
        word: "national",
        pos: "形",
        ipa: "/ˈnæʃnəl/",
        cn: "全国性的，国家级的",
        jp: "全国的な、国家の",
        family: "nation / national / nationality / nationally",
        tips: "形容词后缀 -al。常见结构为“冠词 + 空格 + 名词”，如 a national award（国家级奖励）。注意不要与名词 nation（国家）、nationality（国籍）混淆。",
        desc: "She won a national prize."
    },
    {
        word: "enthusiastically",
        pos: "副",
        ipa: "/ɪnˌθuːziˈæstɪkli/",
        cn: "热情地，热心地",
        jp: "熱心に、熱狂的に",
        family: "enthusiastic / enthusiasm / enthuse",
        tips: "托业高频位置考点：“主语 (S) + 副词 + 谓语动词 (V)”。常与 support、endorse、welcome 等动词搭配，表示“热情地”。",
        desc: "They enthusiastically supported the plan."
    },
    {
        word: "excess",
        pos: "名",
        ipa: "/ˈekses/",
        cn: "过量，超过；剩余",
        jp: "過剰、超過；余分",
        family: "excessive / excessively / exceed",
        tips: "重要表达 in excess of X（超过 X）中，excess 为名词，置于两个介词 in 与 of 之间。注意不要与形容词 excessive（过量的）和动词 exceed（超过）混淆。",
        desc: "The cost was in excess of 100 dollars."
    },
    {
        word: "repeatedly",
        pos: "副",
        ipa: "/rɪˈpiːtɪdli/",
        cn: "反复地，再三地",
        jp: "繰り返し、何度も",
        family: "repeat / repeated / repeats",
        tips: "副词后缀 -ly。现在完成时 has/have 与过去分词之间是副词的常见位置，如 has repeatedly requested（反复要求）。",
        desc: "He repeatedly asked for help."
    },
    {
        word: "subscription",
        pos: "名",
        ipa: "/səbˈskrɪpʃn/",
        cn: "订阅，订购",
        jp: "購読、定期購読",
        family: "subscribe / subscribed / subscribing / subscriptions",
        tips: "名词后缀 -tion。常见搭配：a subscription to a magazine（杂志订阅）、get a free subscription（获得免费订阅）。",
        desc: "I have a subscription to this magazine."
    },
    {
        word: "direction",
        pos: "名",
        ipa: "/dəˈrekʃn/",
        cn: "指示，领导；方向",
        jp: "指示、指導；方向",
        family: "direct / directed / directly / director",
        tips: "重要表达 under the direction of X（在 X 的领导/指示下）中，direction 为名词，置于冠词 the 与介词 of 之间。",
        desc: "The team works under her direction."
    },
    {
        word: "reservation",
        pos: "名",
        ipa: "/ˌrezərˈveɪʃn/",
        cn: "预约，预订",
        jp: "予約",
        family: "reserve / reserves / reserved / reservations",
        tips: "名词后缀 -tion。常见搭配 make reservations（预约），常以复数形式作 make 的宾语。注意不要与动词 reserve（预约/保留）混淆。",
        desc: "I made a reservation for tonight."
    },
    {
        word: "emphasis",
        pos: "名",
        ipa: "/ˈemfəsɪs/",
        cn: "强调，重点",
        jp: "強調、重点",
        family: "emphasize / emphasized / emphasizes / emphatic",
        tips: "重要表达 put [place] an emphasis on X（重视 X，将重点放在 X 上）中，emphasis 为名词，置于冠词 an 与介词 on 之间。",
        desc: "Our school puts an emphasis on reading."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0051]
    {
        id: 1,
        target: "description",
        category: "練習",
        stem: "In the report, the manager will ________ how the new system reduced waiting times at the front desk.",
        options: ["describes", "description", "describe", "described"],
        correct: "describe",
        explanations: {
            guide: "will 后接动词原形；describe how ... 表示说明如何……。",
            family: "describes (v.第三人称单数) | description (n.说明/描述) | describe (v.说明/描述) | described (v-ed过去式/过去分词)。",
            details: "主语 the manager 后有 will，后面 how 引导的从句作宾语，空格须是动词原形 describe。describes 是第三人称单数形式、described 是过去式/过去分词，都不能跟在 will 后；description 是名词，不能作谓语。",
            cn: "在报告中，经理将说明新系统如何减少了前台的等待时间。",
            jp: "報告書の中で、マネージャーは新しいシステムが受付での待ち時間をどのように減らしたかを説明します（describe）。"
        }
    },
    // [0052]
    {
        id: 2,
        target: "attractive",
        category: "練習",
        stem: "The old castle is the main ________ for tourists who visit the town for the first time.",
        options: ["attraction", "attractively", "attractive", "attract"],
        correct: "attraction",
        explanations: {
            guide: "冠词加形容词后需要名词中心词；main attraction 表示主要景点、吸引物。",
            family: "attraction (n.吸引/吸引力) | attractively (adv.有魅力地) | attractive (adj.有吸引力的) | attract (v.吸引)。",
            details: "空格前是 the main，后面接 for tourists，空格是 is 后表语的中心词，所以需要名词 attraction。attractive 是形容词，后面缺少被修饰的名词；attract 是动词、attractively 是副词，都不能作表语中心词。",
            cn: "这座古城堡是首次来到该镇的游客的主要景点。",
            jp: "その古い城は、初めて町を訪れる観光客にとって主な見どころ（attraction）です。"
        }
    },
    // [0053]
    {
        id: 3,
        target: "national",
        category: "練習",
        stem: "The new product is now sold ________, in stores from Hokkaido to Okinawa.",
        options: ["nationality", "nation", "national", "nationally"],
        correct: "nationally",
        explanations: {
            guide: "修饰动词 sold 用副词；nationally 表示在全国范围内。",
            family: "nationality (n.国籍) | nation (n.国家) | national (adj.全国性的/国家级的) | nationally (adv.全国性地)。",
            details: "is sold 已构成完整的被动结构，空格后的逗号部分补充销售范围，空格只能修饰 sold，所以需要副词 nationally。national 是形容词，不能修饰动词；nation、nationality 是名词，此处没有名词位置。",
            cn: "这款新产品现在在全国销售，从北海道到冲绳的商店都有售。",
            jp: "その新製品は現在、北海道から沖縄までの店舗で全国的に（nationally）販売されています。"
        }
    },
    // [0054]
    {
        id: 4,
        target: "enthusiastically",
        category: "練習",
        stem: "The students were ________ about the new science program and asked many questions after class.",
        options: ["enthusiasm", "enthusiastically", "enthuse", "enthusiastic"],
        correct: "enthusiastic",
        explanations: {
            guide: "be enthusiastic about 表示对……热心、热衷于……。",
            family: "enthusiasm (n.热情) | enthusiastically (adv.热情地) | enthuse (v.兴奋地说) | enthusiastic (adj.热心的)。",
            details: "空格在 were 与 about 之间作表语，说明 students 的态度，所以需要形容词 enthusiastic。enthusiasm 是名词，与 about 不构成表语搭配；enthuse 是动词、enthusiastically 是副词，都不能作表语。",
            cn: "学生们对新的科学课程很热心，课后问了许多问题。",
            jp: "生徒たちは新しい理科プログラムに熱心で（enthusiastic）、授業後に多くの質問をしました。"
        }
    },
    // [0055]
    {
        id: 5,
        target: "excess",
        category: "練習",
        stem: "The repair bill came to an amount in ________ of what the company had originally budgeted for the project.",
        options: ["excessively", "excessive", "excess", "exceed"],
        correct: "excess",
        explanations: {
            guide: "in excess of 是固定表达，表示超过；两个介词之间填名词。",
            family: "excessively (adv.过量地) | excessive (adj.过量的) | excess (n.过量/超过) | exceed (v.超过)。",
            details: "空格在 in 与 of 之间，须作介词 in 的宾语，所以需要名词 excess，构成 in excess of what ...。excessive 是形容词、excessively 是副词、exceed 是动词，都不能作介词宾语。",
            cn: "维修账单的金额超过了公司最初为该项目预算的金额。",
            jp: "修理費の請求額は、会社が当初そのプロジェクトに予算していた額を超えていました（in excess of）。"
        }
    },
    // [0056]
    {
        id: 6,
        target: "repeatedly",
        category: "練習",
        stem: "Please ________ your name and phone number slowly so that I can write them down correctly.",
        options: ["repeatedly", "repeats", "repeated", "repeat"],
        correct: "repeat",
        explanations: {
            guide: "Please 后面的祈使句用动词原形。",
            family: "repeatedly (adv.反复地) | repeats (v.第三人称单数) | repeated (v-ed过去式/过去分词) | repeat (v.重复)。",
            details: "Please 后缺少谓语，后面又有宾语 your name and phone number，所以需要动词原形 repeat。repeats 是第三人称单数形式、repeated 是过去式/过去分词，都不用于祈使句；repeatedly 是副词，不能作谓语。",
            cn: "请慢慢重复您的姓名和电话号码，以便我能正确记录下来。",
            jp: "正しく書き留められるよう、名前と電話番号をゆっくり繰り返してください（repeat）。"
        }
    },
    // [0057]
    {
        id: 7,
        target: "subscription",
        category: "練習",
        stem: "If you ________ to our newsletter today, you will receive a discount coupon by email tomorrow.",
        options: ["subscribing", "subscribe", "subscribed", "subscription"],
        correct: "subscribe",
        explanations: {
            guide: "主语 you 后需要动词原形；subscribe to 表示订阅。",
            family: "subscribing (v-ing/动名词，订阅) | subscribe (v.订阅) | subscribed (v-ed过去式/过去分词) | subscription (n.订阅)。",
            details: "If you 后缺少谓语，后面接 to our newsletter，所以需要动词 subscribe 构成 subscribe to。subscription 是名词，不能作谓语；subscribed、subscribing 是过去式/过去分词与现在分词，没有 be 动词配合时不能在 you 后作谓语。",
            cn: "如果您今天订阅我们的通讯，明天将通过电子邮件收到一张折扣券。",
            jp: "今日ニュースレターを購読（subscribe）すると、明日メールで割引クーポンが届きます。"
        }
    },
    // [0058]
    {
        id: 8,
        target: "direction",
        category: "練習",
        stem: "Under the ________ of the new manager, the team finished the project two weeks ahead of schedule.",
        options: ["direct", "directed", "directly", "direction"],
        correct: "direction",
        explanations: {
            guide: "under the direction of 是固定表达，表示在……的领导下；冠词与介词之间填名词。",
            family: "direct (adj.直接的; v.指示/瞄准) | directed (v-ed过去式/过去分词) | directly (adv.直接地) | direction (n.指示/领导; 方向)。",
            details: "空格在 the 与 of 之间，是介词 under 的宾语中心词，所以需要名词 direction。direct 是形容词/动词、directed 是过去式/过去分词、directly 是副词，都不能放在 the 与 of 之间作中心词。",
            cn: "在新经理的领导下，该团队提前两周完成了项目。",
            jp: "新しいマネージャーの指導（direction）のもとで、チームは予定より2週間早くプロジェクトを終えました。"
        }
    },
    // [0059]
    {
        id: 9,
        target: "reservation",
        category: "練習",
        stem: "The seats near the window are ________ for customers who made a booking in advance.",
        options: ["reserved", "reservations", "reserve", "reserves"],
        correct: "reserved",
        explanations: {
            guide: "be reserved for 表示为……预留、保留。",
            family: "reserved (v-ed过去式/过去分词) | reservations (n.复数，预约) | reserve (v.预约/保留; n.储备) | reserves (v.第三人称单数; n.复数，储备)。",
            details: "空格在 are 与 for 之间作表语，说明 seats 的状态，所以需要过去分词 reserved。reservations 是名词，作表语与句意不合；reserve、reserves 是动词形式，不能跟在 are 后作表语。",
            cn: "靠窗的座位是为提前预订的顾客预留的。",
            jp: "窓際の席は、事前に予約した客のために確保されています（reserved）。"
        }
    },
    // [0060]
    {
        id: 10,
        target: "emphasis",
        category: "練習",
        stem: "In his speech, the president will ________ the importance of training new employees carefully.",
        options: ["emphasis", "emphasizes", "emphasized", "emphasize"],
        correct: "emphasize",
        explanations: {
            guide: "will 后接动词原形；emphasize the importance of ... 表示强调……的重要性。",
            family: "emphasis (n.强调/重点) | emphasizes (v.第三人称单数) | emphasized (v-ed过去式/过去分词) | emphasize (v.强调)。",
            details: "will 后缺少谓语，后面又有宾语 the importance，所以需要动词原形 emphasize。emphasizes 是第三人称单数形式、emphasized 是过去式/过去分词，都不能跟在 will 后；emphasis 是名词，不能作谓语。",
            cn: "总统在演讲中将强调认真培训新员工的重要性。",
            jp: "大統領は演説で、新入社員を丁寧に研修することの重要性を強調します（emphasize）。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0051]
    {
        id: 11,
        target: "description",
        category: "本番",
        stem: "Please view the written ________ of the product online before contacting a company representative with a question.",
        options: ["describe", "describes", "described", "description"],
        correct: "description",
        explanations: {
            guide: "冠词加形容词后填名词作宾语；-tion 结尾是典型的名词标识。",
            family: "describe (v.说明/描述) | describes (v.第三人称单数) | described (v-ed过去式/过去分词) | description (n.说明/描述)。",
            details: "view 后面是 the written，后面又接 of the product，缺少宾语中心词，所以需要名词 description。describe、describes、described 都是动词形式，不能放在 the written 后作宾语中心词。",
            cn: "在咨询企业代表问题之前，请先阅读网上写的产品说明。",
            jp: "担当者に質問する前に、オンラインに掲載されている製品の説明（description）をご覧ください。"
        }
    },
    // [0052]
    {
        id: 12,
        target: "attractive",
        category: "本番",
        stem: "Lucky Corporation often receives interest from the most promising applicants because of the ________ package it offers to its staff.",
        options: ["attract", "attractive", "attractively", "attraction"],
        correct: "attractive",
        explanations: {
            guide: "冠词与名词之间填形容词，修饰后面的名词。",
            family: "attract (v.吸引) | attractive (adj.有吸引力的/有魅力的) | attractively (adv.有魅力地) | attraction (n.吸引)。",
            details: "空格在 the 与名词 package 之间，须修饰 package，所以需要形容词 attractive。attract 是动词、attractively 是副词，都不能修饰名词；attraction 是名词，与 package 叠加不合句意。注释：package 在此指公司提供给员工的整套福利待遇。",
            cn: "Lucky 公司因其提供给员工的吸引人的福利待遇，经常受到最有前途的求职者的青睐。",
            jp: "ラッキー社は従業員に提供する魅力的な（attractive）待遇のため、最も有望な応募者からしばしば関心を集めています。"
        }
    },
    // [0053]
    {
        id: 13,
        target: "national",
        category: "本番",
        stem: "The Westchester Philharmonic received a ________ award for its education program three years ago.",
        options: ["nation", "national", "nationality", "nationally"],
        correct: "national",
        explanations: {
            guide: "冠词与名词之间填形容词；a national award 表示国家级奖励。",
            family: "nation (n.国家) | national (adj.全国性的/国家级的) | nationality (n.国籍) | nationally (adv.全国性地)。",
            details: "空格在 a 与名词 award 之间，整体作 received 的宾语，空格须修饰 award，所以需要形容词 national。nation、nationality 是名词，不能作定语构成“国家级奖励”；nationally 是副词，不能修饰名词。",
            cn: "韦斯特切斯特爱乐乐团因其 3 年前的教育项目而获得了一项国家级奖励。",
            jp: "ウェストチェスター・フィルハーモニックは、3年前の教育プログラムにより国家レベルの（national）賞を受賞しました。"
        }
    },
    // [0054]
    {
        id: 14,
        target: "enthusiastically",
        category: "本番",
        stem: "City employees ________ endorsed the new benefits plan proposed by the city's Department of Health.",
        options: ["enthusiastically", "enthusiastic", "enthusiasm", "enthuse"],
        correct: "enthusiastically",
        explanations: {
            guide: "主语与谓语之间常填副词，修饰后面的谓语动词。",
            family: "enthusiastically (adv.热情地/热心地) | enthusiastic (adj.热心的) | enthusiasm (n.热情) | enthuse (v.兴奋地说)。",
            details: "City employees 是主语、endorsed 是谓语、the new benefits plan 是宾语，句子已完整，空格在主谓之间只能修饰 endorsed，所以需要副词 enthusiastically。enthusiastic 是形容词、enthusiasm 是名词、enthuse 是动词，插入主谓之间都会破坏句子结构。",
            cn: "市政府雇员们热情地支持市健康部门发起的新福利计划。",
            jp: "市の職員は、市の保健局が提案した新しい福利厚生プランを熱心に（enthusiastically）支持しました。"
        }
    },
    // [0055]
    {
        id: 15,
        target: "excess",
        category: "本番",
        stem: "It is estimated that Coyote Oil's net profit last year was in ________ of 1 billion dollars.",
        options: ["excessive", "excess", "excessively", "exceed"],
        correct: "excess",
        explanations: {
            guide: "两个介词之间填名词；in excess of 表示超过。",
            family: "excessive (adj.过量的) | excess (n.过量/超过) | excessively (adv.过量地) | exceed (v.超过)。",
            details: "空格在 in 与 of 之间，须作介词 in 的宾语，所以需要名词 excess。excessive 是形容词、excessively 是副词，都不能作介词宾语；exceed 是动词，须像 exceed expectations 那样直接接宾语，不能放在 in 与 of 之间。",
            cn: "据估计，Coyote 石油去年的纯利润超过了 10 亿美元。",
            jp: "コヨーテ・オイルの昨年の純利益は10億ドルを超えていた（in excess of）と推定されています。"
        }
    },
    // [0056]
    {
        id: 16,
        target: "repeatedly",
        category: "本番",
        stem: "The Department of Transportation has ________ requested information about Mr. Becker's updated address.",
        options: ["repeat", "repeated", "repeatedly", "repeats"],
        correct: "repeatedly",
        explanations: {
            guide: "现在完成时 has 与过去分词之间常填副词，修饰谓语。",
            family: "repeat (v.重复) | repeated (v-ed过去式/过去分词) | repeatedly (adv.反复地/重复地) | repeats (v.第三人称单数)。",
            details: "has requested information 已构成完整的现在完成时结构，空格在 has 与 requested 之间，只能修饰 requested，所以需要副词 repeatedly。repeat、repeated、repeats 都是动词形式，填入会破坏完成时结构。",
            cn: "交通部门反复询问后得到了贝克尔先生更新过的地址信息。",
            jp: "運輸局はベッカー氏の更新された住所に関する情報を繰り返し（repeatedly）求めました。"
        }
    },
    // [0057]
    {
        id: 17,
        target: "subscription",
        category: "本番",
        stem: "Buy one of our surfboards and get a free ________ to Surfing Life magazine.",
        options: ["subscription", "subscribe", "subscribed", "subscribing"],
        correct: "subscription",
        explanations: {
            guide: "冠词加形容词后填名词作宾语；-tion 结尾多为名词。",
            family: "subscription (n.订阅) | subscribe (v.订阅) | subscribed (v-ed过去式/过去分词) | subscribing (v-ing/动名词，订阅)。",
            details: "get a free 后缺少宾语中心词，后面又接 to Surfing Life magazine，所以需要名词 subscription。subscribe、subscribed 是动词形式；subscribing 虽是动名词、也可作宾语，但通常不加 a，而是像 regularly subscribing to X 那样受副词修饰，此处不合。",
            cn: "购买一块我们的冲浪板，可免费订阅《冲浪生活》杂志。",
            jp: "当社のサーフボードを1枚購入すると、『サーフィン・ライフ』誌の無料定期購読（subscription）が得られます。"
        }
    },
    // [0058]
    {
        id: 18,
        target: "direction",
        category: "本番",
        stem: "The supermarket chain has had a very successful year under the ________ of its new CEO, Aditya Kumar.",
        options: ["direct", "direction", "directed", "directly"],
        correct: "direction",
        explanations: {
            guide: "冠词与介词之间填名词；under the direction of 表示在……的指示下。",
            family: "direct (adj.直接的; v.瞄准/指示; adv.直接地) | direction (n.指示/领导; 方向) | directed (v-ed过去式/过去分词) | directly (adv.直接地)。",
            details: "空格在 the 与 of 之间，是介词 under 的宾语中心词，所以需要名词 direction。direct 是形容词/动词/副词、directed 是过去式/过去分词、directly 是副词，都不能作此处的中心词。",
            cn: "那家超市连锁店在新首席执行官阿迪蒂亚·库马尔的领导下，度过了非常成功的一年。",
            jp: "そのスーパーマーケット・チェーンは、新しいCEOであるアディティア・クマール氏の指導（direction）のもとで、非常に成功した1年を送りました。"
        }
    },
    // [0059]
    {
        id: 19,
        target: "reservation",
        category: "本番",
        stem: "No seats for the concert are guaranteed unless you make ________ and payments in advance.",
        options: ["reserve", "reserves", "reserved", "reservations"],
        correct: "reservations",
        explanations: {
            guide: "及物动词后填名词作宾语；make reservations 表示预约。",
            family: "reserve (v.预约; n.储备) | reserves (v.第三人称单数; n.复数，储备) | reserved (v-ed过去式/过去分词) | reservations (n.复数，预约)。",
            details: "make 后缺少宾语，且空格与 payments 并列，所以需要名词 reservations。reserve、reserves 作名词时表示储备，与音乐会座位的语境不合；reserved 是过去式/过去分词，不能作宾语。",
            cn: "那场音乐会不保证有座位，除非你提前预约和支付。",
            jp: "事前に予約（reservations）と支払いをしない限り、コンサートの座席は保証されません。"
        }
    },
    // [0060]
    {
        id: 20,
        target: "emphasis",
        category: "本番",
        stem: "The new sales manager has been putting an ________ on attracting new clients rather than just selling higher volumes.",
        options: ["emphasize", "emphasized", "emphasis", "emphasizes"],
        correct: "emphasis",
        explanations: {
            guide: "冠词与介词之间填名词；put an emphasis on 表示重视、将重点放在……上。",
            family: "emphasize (v.强调) | emphasized (v-ed过去式/过去分词) | emphasis (n.强调/重点) | emphasizes (v.第三人称单数)。",
            details: "空格在 an 与 on 之间，是 putting 的宾语中心词，所以需要名词 emphasis。emphasize、emphasized、emphasizes 都是动词形式，不能放在冠词 an 后作名词成分。",
            cn: "新销售经理一直将重点放在吸引新顾客上，而不仅仅是售卖更多的数量。",
            jp: "新しい営業マネージャーは、単に販売量を増やすことよりも、新規顧客の獲得に重点（emphasis）を置いてきました。"
        }
    }
];
