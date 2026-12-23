// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0211-0220.js)
// 题目编号 0211-0220
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "remarkably",
        pos: "副",
        ipa: "/rɪˈmɑːrkəbli/",
        cn: "惊人地，显著地",
        jp: "著しく、驚くほど",
        family: "remark / remarks / remarking",
        tips: "a remarkably rapid increase（惊人的快速增长）中副词修饰形容词 rapid。remark 可作名词“评论”或动词“评论”，remarking 是现在分词/动名词。",
        desc: "Sales grew remarkably last year."
    },
    {
        word: "explanation",
        pos: "名",
        ipa: "/ˌekspləˈneɪʃn/",
        cn: "说明，解释",
        jp: "説明",
        family: "explain / explanatory / explanations / explaining",
        tips: "contains explanations for installation（包含安装说明）中及物动词后需要名词宾语，且用复数。explanatory 是形容词“说明性的”，explain 是动词。",
        desc: "Please give a clear explanation."
    },
    {
        word: "prosperous",
        pos: "形",
        ipa: "/ˈprɑːspərəs/",
        cn: "繁荣的，兴旺的",
        jp: "繁栄した、成功した",
        family: "prosper / prosperity / prospered",
        tips: "prosperous business relationships（良好的业务关系）中形容词修饰名词。prosper 是动词“繁荣”，prosperity 是名词“繁荣”。",
        desc: "It is a prosperous city."
    },
    {
        word: "easily",
        pos: "副",
        ipa: "/ˈiːzəli/",
        cn: "轻易地，容易地",
        jp: "簡単に、容易に",
        family: "easy / easing / ease",
        tips: "easily exceeding forecasts（轻易超过预期）中副词修饰现在分词 exceeding。easy 是形容词“简单的”，ease 可作动词“缓和”或名词“简单”。",
        desc: "She easily passed the test."
    },
    {
        word: "profitable",
        pos: "形",
        ipa: "/ˈprɑːfɪtəbl/",
        cn: "有利可图的，赚钱的",
        jp: "利益の出る、儲かる",
        family: "profit / profitably / profits",
        tips: "less profitable than...（不如……赚钱）中形容词作 be 动词补语并构成比较。profit 是名词“利润”或动词“获利”，profitably 是副词。",
        desc: "The business is profitable."
    },
    {
        word: "security",
        pos: "名",
        ipa: "/sɪˈkjʊrəti/",
        cn: "安全，保安",
        jp: "安全、警備",
        family: "secure / secured / securely",
        tips: "airport security（机场安全）是复合名词，security 是不可数名词作中心词。secure 是形容词“安全的”或动词“固定”，securely 是副词。",
        desc: "Airport security is strict."
    },
    {
        word: "substitute",
        pos: "名",
        ipa: "/ˈsʌbstɪtuːt/",
        cn: "代替者，替补",
        jp: "代役、代替者",
        family: "substitutive / substitutions / substitutes",
        tips: "as a substitute for the anchor（代替主播）中冠词与介词之间需要单数名词。substitute 也可作动词，substitute X for Y 表示“用 X 代替 Y”。",
        desc: "He acted as a substitute."
    },
    {
        word: "practically",
        pos: "副",
        ipa: "/ˈpræktɪkli/",
        cn: "几乎，实际上",
        jp: "ほとんど、事実上",
        family: "practical / practice / practicing",
        tips: "practically every morning（几乎每天早上）中 practically 意为“几乎”，修饰 every。practical 是形容词“实用的”，practice 可作名词“练习”或动词“练习”。",
        desc: "Practically everyone agreed."
    },
    {
        word: "attached",
        pos: "形",
        ipa: "/əˈtætʃt/",
        cn: "附上的，附件中的",
        jp: "添付された",
        family: "attach / attaching / attachment",
        tips: "the attached application form（附件中的申请表）中过去分词作形容词，form 是 attach 的接受方。attachment 是名词“附件”，attach 是动词“附上”。",
        desc: "Please fill in the attached form."
    },
    {
        word: "complication",
        pos: "名",
        ipa: "/ˌkɑːmplɪˈkeɪʃn/",
        cn: "困难，复杂情况",
        jp: "困難、複雑化",
        family: "complications / complicated / complicating",
        tips: "a further complication（进一步的困难）中冠词与形容词后需要单数名词。complicated 是形容词“复杂的”，complicating 是现在分词/动名词。",
        desc: "There was a complication with the flight."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0211]
    {
        id: 1,
        target: "remarkably",
        category: "練習",
        stem: "At the end of the presentation, the director made a brief ________ about the need to reduce travel costs before inviting questions from the audience.",
        options: ["remarks", "remarking", "remark", "remarkably"],
        correct: "remark",
        explanations: {
            guide: "a brief ________ about... 中冠词与形容词后需要单数名词，选 remark（评论、讲话）。",
            family: "remarks (n.复数/v.第三人称单数，评论) | remarking (v-ing/动名词，评论) | remark (n.评论/讲话) | remarkably (adv.惊人地)。",
            details: "made a brief ________ about the need... 中 a brief 后缺单数名词中心词，about 说明讲话内容；复数形式与 a 不合，动名词和副词也不能作中心词。",
            cn: "演讲结束时，主管就降低差旅费用的必要性简短讲了几句，然后邀请听众提问。",
            jp: "プレゼンテーションの終わりに、部長は聴衆からの質問を受ける前に、出張費削減の必要性について短い発言（remark）をしました。"
        }
    },
    // [0212]
    {
        id: 2,
        target: "explanation",
        category: "練習",
        stem: "Each invoice is sent with an ________ note that shows how the total amount was calculated, including taxes and delivery charges.",
        options: ["explanations", "explanatory", "explain", "explaining"],
        correct: "explanatory",
        explanations: {
            guide: "an ________ note 中空格修饰名词 note，选形容词 explanatory（说明性的）。",
            family: "explanations (n.复数，说明) | explanatory (adj.说明性的) | explain (v.说明) | explaining (v-ing/动名词，说明)。",
            details: "sent with an ________ note that shows... 中冠词与名词之间需要形容词；复数名词不能跟在 an 后作定语，动词原形也不能修饰名词，现在分词在此处语义不合。",
            cn: "每张发票都附有一份说明，显示总金额是如何计算的，包括税费和运费。",
            jp: "各請求書には、税金や配送料を含め、合計金額がどのように計算されたかを示す説明（explanatory）文が添えられています。"
        }
    },
    // [0213]
    {
        id: 3,
        target: "prosperous",
        category: "練習",
        stem: "Local leaders hope that the new shopping center will bring economic ________ to the town by attracting visitors from neighboring communities.",
        options: ["prosperity", "prosper", "prospered", "prosperous"],
        correct: "prosperity",
        explanations: {
            guide: "bring economic ________ to... 中形容词后需要名词，选 prosperity（繁荣）。",
            family: "prosperity (n.繁荣) | prosper (v.繁荣) | prospered (v-ed过去式/过去分词) | prosperous (adj.繁荣的)。",
            details: "will bring economic ________ to the town 中 bring 的宾语是 economic 修饰的名词中心词；动词原形、过去式和形容词都不能作宾语中心词。",
            cn: "当地领导希望新购物中心通过吸引邻近社区的访客，为该镇带来经济繁荣。",
            jp: "地元の指導者たちは、新しいショッピングセンターが近隣地域から訪問者を呼び込むことで、町に経済的繁栄（prosperity）をもたらすことを期待しています。"
        }
    },
    // [0214]
    {
        id: 4,
        target: "easily",
        category: "練習",
        stem: "Because the new software was designed for beginners, most employees were able to learn the basic functions with ________ during the first training session.",
        options: ["ease", "easing", "easy", "easily"],
        correct: "ease",
        explanations: {
            guide: "with ________ 中介词后需要名词，with ease 表示“轻而易举地”，选 ease。",
            family: "ease (n.简单/容易) | easing (v-ing/动名词，缓和) | easy (adj.简单的) | easily (adv.轻易地)。",
            details: "were able to learn the basic functions with ________ 中 with 是介词，后面缺名词构成方式状语；形容词和副词不能作介词宾语，动名词在此处语义不合。",
            cn: "由于新软件是为初学者设计的，大多数员工在第一次培训中就能轻松学会基本功能。",
            jp: "新しいソフトウェアは初心者向けに設計されていたため、ほとんどの従業員は最初の研修で基本機能を簡単に（with ease）習得できました。"
        }
    },
    // [0215]
    {
        id: 5,
        target: "profitable",
        category: "練習",
        stem: "Although sales rose by ten percent last quarter, the company still reported a net ________ because advertising expenses increased even more sharply.",
        options: ["profitably", "profits", "profit", "profitable"],
        correct: "profit",
        explanations: {
            guide: "a net ________ 中冠词与形容词后需要单数名词，选 profit（利润）。",
            family: "profitably (adv.有益地) | profits (n.复数/v.第三人称单数，利润/获利) | profit (n.利润) | profitable (adj.有利可图的)。",
            details: "reported a net ________ because... 中 a net 后缺单数名词中心词；复数形式与 a 不合，副词和形容词也不能作宾语中心词。",
            cn: "尽管上季度销售额增长了10%，该公司仍报告了净利润，因为广告费用增长得更为明显。",
            jp: "前四半期に売上は10％増加しましたが、広告費がさらに急増したため、同社は依然として純利益（profit）を計上しました。"
        }
    },
    // [0216]
    {
        id: 6,
        target: "security",
        category: "練習",
        stem: "The documents are stored in a ________ location that can be accessed only by employees with a special identification card.",
        options: ["secure", "secured", "securely", "security"],
        correct: "secure",
        explanations: {
            guide: "a ________ location 中空格修饰名词 location，选形容词 secure（安全的）。",
            family: "secure (adj.安全的) | secured (v-ed过去式/过去分词，固定) | securely (adv.安全地) | security (n.安全)。",
            details: "stored in a ________ location that can be accessed only by... 中冠词与名词之间需要形容词，且后文的门禁说明地点安全；名词和副词不能作定语，过去分词在此处语义不合。",
            cn: "这些文件存放在一个安全地点，只有持有特殊身份证的员工才能进入。",
            jp: "書類は、特別な身分証明カードを持つ従業員だけがアクセスできる安全な（secure）場所に保管されています。"
        }
    },
    // [0217]
    {
        id: 7,
        target: "substitute",
        category: "練習",
        stem: "When two teachers called in sick on the same morning, the school hired ________ from a local agency to cover their classes for the rest of the week.",
        options: ["substitutive", "substitutes", "substitute", "substitutions"],
        correct: "substitutes",
        explanations: {
            guide: "hired ________ to cover their classes 中空格指多名代课者，用复数名词 substitutes。",
            family: "substitutive (adj.代替的) | substitutes (n.复数，代替者) | substitute (n.代替者) | substitutions (n.复数，代替)。",
            details: "When two teachers called in sick... the school hired ________ 中前面有 two teachers，后面需要复数名词与之对应；单数形式数量不符，表示代替行为的名词和形容词也不能指人作宾语。",
            cn: "当两名教师在同一天早上请病假时，学校从当地机构聘请了代课教师，负责本周剩余时间的课程。",
            jp: "2人の教師が同じ朝に病欠したため、学校は地元の業者から代役（substitutes）を雇い、その週の残りの授業を担当させました。"
        }
    },
    // [0218]
    {
        id: 8,
        target: "practically",
        category: "練習",
        stem: "The committee is looking for a ________ solution that can be put into effect immediately without requiring a large increase in the annual budget.",
        options: ["practicing", "practice", "practically", "practical"],
        correct: "practical",
        explanations: {
            guide: "a ________ solution 中空格修饰名词 solution，选形容词 practical（实用的）。",
            family: "practicing (v-ing/动名词，练习) | practice (n./v.练习) | practically (adv.几乎) | practical (adj.实用的)。",
            details: "looking for a ________ solution that can be put into effect immediately 中冠词与名词之间需要形容词，后文说明方案要切实可行；副词不能修饰名词，名词和动名词作定语语义不合。",
            cn: "委员会正在寻找一个实用的解决方案，既能立即实施，又不需要大幅增加年度预算。",
            jp: "委員会は、年間予算を大幅に増やすことなく、すぐに実行できる実用的な（practical）解決策を探しています。"
        }
    },
    // [0219]
    {
        id: 9,
        target: "attached",
        category: "練習",
        stem: "Please review the ________ report before Friday's meeting, paying particular attention to the sales figures for the second quarter.",
        options: ["attachment", "attaching", "attach", "attached"],
        correct: "attached",
        explanations: {
            guide: "the ________ report 中 report 是被附上的一方，选过去分词 attached。",
            family: "attachment (n.附件) | attaching (v-ing/动名词，附上) | attach (v.附上) | attached (adj./v-ed，附上的)。",
            details: "review the ________ report before Friday's meeting 中冠词与名词之间需要形容词性分词，且 report 与 attach 是被动关系；现在分词表示主动，动词原形和名词都不能作定语。",
            cn: "请在周五会议前查看附件中的报告，特别注意第二季度的销售数据。",
            jp: "金曜日の会議前に添付（attached）報告書を確認し、特に第2四半期の売上数値に注意してください。"
        }
    },
    // [0220]
    {
        id: 10,
        target: "complication",
        category: "練習",
        stem: "Installing the new system proved to be a ________ process because the old computers could not run the latest version of the software.",
        options: ["complications", "complicating", "complicated", "complication"],
        correct: "complicated",
        explanations: {
            guide: "a ________ process 中空格修饰名词 process，选形容词 complicated（复杂的）。",
            family: "complications (n.复数，困难) | complicating (v-ing/动名词，使复杂化) | complicated (adj.复杂的) | complication (n.困难)。",
            details: "proved to be a ________ process because... 中冠词与名词之间需要形容词，后文的 because 说明过程复杂的原因；名词不能作定语，现在分词在此处语义不合。",
            cn: "安装新系统被证明是一个复杂的过程，因为旧电脑无法运行最新版本的软件。",
            jp: "古いコンピューターでは最新バージョンのソフトウェアを実行できなかったため、新システムの導入は複雑な（complicated）作業であることが分かりました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0211]
    {
        id: 11,
        target: "remarkably",
        category: "本番",
        stem: "In the last decade, there has been a ________ rapid increase in the number of public locations for wireless Internet usage.",
        options: ["remark", "remarks", "remarking", "remarkably"],
        correct: "remarkably",
        explanations: {
            guide: "a ________ rapid increase 中空格修饰形容词 rapid，选副词 remarkably（惊人地）。",
            family: "remark (n./v.评论) | remarks (n.复数/v.第三人称单数，评论) | remarking (v-ing/动名词，评论) | remarkably (adv.惊人地)。",
            details: "a ________ rapid increase 中空格位于形容词 rapid 之前，需要副词修饰 rapid；名词、动词第三人称单数和现在分词都不能修饰形容词。",
            cn: "在过去的10年中，使用无线互联网的公共场所数量在以惊人的速度增长。",
            jp: "過去10年間で、無線インターネットを利用できる公共の場所の数は著しく（remarkably）急速に増加しました。"
        }
    },
    // [0212]
    {
        id: 12,
        target: "explanation",
        category: "本番",
        stem: "All products made by Trust Computers come with a user's manual that contains ________ for installation as well as operating procedures.",
        options: ["explain", "explanatory", "explanations", "explaining"],
        correct: "explanations",
        explanations: {
            guide: "contains ________ for installation 中及物动词后需要名词宾语，选 explanations（说明）。",
            family: "explain (v.说明) | explanatory (adj.说明性的) | explanations (n.复数，说明) | explaining (v-ing/动名词，说明)。",
            details: "a user's manual that contains ________ for installation 中 contains 是及物动词，后面缺名词宾语；动名词作宾语时后面应直接接宾语构成 explaining X 的形式，与 for 短语不合，动词原形和形容词也不能作宾语。",
            cn: "Trust Computers 公司制造的所有产品都配有用户手册，包括操作说明和安装说明。",
            jp: "トラスト・コンピューターズ社製の全製品には、操作手順と設置に関する説明（explanations）を含むユーザーマニュアルが付属しています。"
        }
    },
    // [0213]
    {
        id: 13,
        target: "prosperous",
        category: "本番",
        stem: "During the workshop, small business owners will learn how to develop ________ business relationships with their clients.",
        options: ["prosper", "prosperity", "prosperous", "prospered"],
        correct: "prosperous",
        explanations: {
            guide: "develop ________ business relationships 中空格修饰名词 relationships，选 prosperous（繁荣的）。",
            family: "prosper (v.繁荣) | prosperity (n.繁荣) | prosperous (adj.繁荣的) | prospered (v-ed过去式/过去分词)。",
            details: "develop ________ business relationships with their clients 中 develop 的宾语是 relationships，空格在名词前作定语，需要形容词；动词原形和名词不能作定语，不及物动词的过去分词表示已经繁荣了的完成意义，语义不合。",
            cn: "在研讨会上，小企业主将学习如何与客户建立良好的交易关系。",
            jp: "ワークショップでは、小規模事業主が顧客と良好な（prosperous）取引関係を築く方法を学びます。"
        }
    },
    // [0214]
    {
        id: 14,
        target: "easily",
        category: "本番",
        stem: "Green Net Corporation reported a net profit of 40 million dollars for the third quarter, ________ exceeding analysts' forecasts.",
        options: ["easy", "easing", "ease", "easily"],
        correct: "easily",
        explanations: {
            guide: "________ exceeding analysts' forecasts 中空格修饰现在分词 exceeding，选副词 easily（轻易地）。",
            family: "easy (adj.简单的) | easing (v-ing/动名词，缓和) | ease (n./v.简单/缓和) | easily (adv.轻易地)。",
            details: "reported a net profit..., ________ exceeding analysts' forecasts 中去掉空格后主句加分词结构依然成立，空格应是修饰 exceeding 的副词；形容词、名词和动名词都不能修饰现在分词。",
            cn: "Green Net 公司报告第3季度的净收入为4000万美元，轻而易举地超过了分析师的预期。",
            jp: "グリーンネット社は第3四半期の純利益が4,000万ドルで、アナリストの予想を簡単に（easily）上回ったと発表しました。"
        }
    },
    // [0215]
    {
        id: 15,
        target: "profitable",
        category: "本番",
        stem: "Tiger Motors intentionally cut back on fleet sales, which are less ________ than sales to individual customers.",
        options: ["profit", "profitable", "profitably", "profits"],
        correct: "profitable",
        explanations: {
            guide: "are less ________ than... 中空格是 be 动词补语并构成比较，选形容词 profitable（有利可图的）。",
            family: "profit (n./v.利润/获利) | profitable (adj.有利可图的) | profitably (adv.有益地) | profits (n.复数/v.第三人称单数，利润/获利)。",
            details: "fleet sales, which are less ________ than sales to individual customers 中空格与 less than 构成比较表达，且是 are 的补语，需要形容词；名词、副词和动词形式都不能作补语与 less than 搭配。",
            cn: "Tiger 汽车公司有意地缩减了对企业的车辆销售，这比对个人客户的销售利润要低。",
            jp: "タイガーモーターズは意図的にフリート販売を削減しました。これは個人顧客への販売よりも利益が少ない（less profitable）からです。"
        }
    },
    // [0216]
    {
        id: 16,
        target: "security",
        category: "本番",
        stem: "Newly hired staff members are required to attend a three-day training course on airport ________.",
        options: ["secure", "secured", "security", "securely"],
        correct: "security",
        explanations: {
            guide: "airport ________ 构成复合名词“机场安全”，选 security。",
            family: "secure (adj./v.安全的/固定) | secured (v-ed过去式/过去分词) | security (n.安全) | securely (adv.安全地)。",
            details: "a training course on airport ________ 中 airport 是可数名词，不能以单数无冠词形式单独作介词宾语，应看作后面不可数名词的修饰语，构成 airport security 这一复合名词；形容词、过去分词和副词都不能作中心词。",
            cn: "新员工被要求参加为期3天的机场安全培训课程。",
            jp: "新入社員は、空港の警備（security）に関する3日間の研修コースに参加することが求められます。"
        }
    },
    // [0217]
    {
        id: 17,
        target: "substitute",
        category: "本番",
        stem: "Diego Martinez is going to appear on a prime-time news program as a ________ for the anchor, David Lee.",
        options: ["substitute", "substitutive", "substitutions", "substitutes"],
        correct: "substitute",
        explanations: {
            guide: "as a ________ for the anchor 中冠词与介词之间需要单数名词指人，选 substitute（代替者）。",
            family: "substitute (n.代替者) | substitutive (adj.代替的) | substitutions (n.复数，代替) | substitutes (n.复数/v.第三人称单数，代替者/代替)。",
            details: "appear ... as a ________ for the anchor 中 a 限定单数，且空格指代替主播的人；表示代替行为的复数名词和复数形式都与 a 及句意不合，形容词不能作宾语中心词。substitute 也是动词，substitute X for Y 表示用 X 代替 Y。",
            cn: "迭戈·马丁内斯将在黄金时段的新闻节目中代替主播大卫·李。",
            jp: "ディエゴ・マルティネスは、プライムタイムのニュース番組にアンカーのデビッド・リーの代役（substitute）として出演します。"
        }
    },
    // [0218]
    {
        id: 18,
        target: "practically",
        category: "本番",
        stem: "Charlie Evans starts his day with a cup of coffee at Turner's Café ________ every morning.",
        options: ["practical", "practically", "practice", "practicing"],
        correct: "practically",
        explanations: {
            guide: "________ every morning 中空格修饰 every，practically 意为“几乎”，选 practically。",
            family: "practical (adj.实用的) | practically (adv.几乎) | practice (n./v.练习) | practicing (v-ing/动名词，练习)。",
            details: "starts his day with a cup of coffee at Turner's Café ________ every morning 中去掉空格句子依然成立，空格是修饰 every morning 的状语；形容词、名词和动名词都不能修饰 every。",
            cn: "查理·埃文斯几乎每天都是在特纳咖啡馆喝杯咖啡开始他的一天。",
            jp: "チャーリー・エバンスは、ほとんど（practically）毎朝ターナーズ・カフェでコーヒーを飲んで一日を始めます。"
        }
    },
    // [0219]
    {
        id: 19,
        target: "attached",
        category: "本番",
        stem: "If you wish to enroll in the course, please complete the ________ application form and send it to us as quickly as possible.",
        options: ["attach", "attaching", "attached", "attachment"],
        correct: "attached",
        explanations: {
            guide: "the ________ application form 中 form 是 attach 的接受方，选过去分词 attached。",
            family: "attach (v.附上) | attaching (v-ing/动名词，附上) | attached (adj./v-ed，附上的) | attachment (n.附件)。",
            details: "complete the ________ application form 中冠词与名词之间需要形容词性分词，且申请表是被附上的一方，所以用过去分词；现在分词表示主动，动词原形和名词都不能作定语。",
            cn: "如果你想报名参加该课程，请尽快填写附件中的申请书并交给我们。",
            jp: "コースに登録したい場合は、添付（attached）の申込書に記入して、できるだけ早くお送りください。"
        }
    },
    // [0220]
    {
        id: 20,
        target: "complication",
        category: "本番",
        stem: "The delayed departure of the plane added a further ________ to Mr. Gonzalez's journey.",
        options: ["complications", "complicated", "complicating", "complication"],
        correct: "complication",
        explanations: {
            guide: "a further ________ to... 中冠词与形容词后需要单数名词，选 complication（困难）。",
            family: "complications (n.复数，困难) | complicated (adj.复杂的) | complicating (v-ing/动名词，使复杂化) | complication (n.困难)。",
            details: "added a further ________ to Mr. Gonzalez's journey 中 a further 后缺单数名词中心词；复数形式不能跟在 a 后，形容词不能作宾语，动名词作宾语时不加冠词和形容词。",
            cn: "航班起飞的延迟使冈萨雷斯先生的旅行更加困难。",
            jp: "飛行機の出発の遅れは、ゴンザレス氏の旅にさらなる困難（complication）を加えました。"
        }
    }
];
