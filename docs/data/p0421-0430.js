// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0421-0430.js)
// 题目编号 0421-0430
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "dedicate",
        pos: "动",
        ipa: "/ˈdedɪkeɪt/",
        cn: "致力于；奉献",
        jp: "捧げる、専念する",
        family: "dedication / dedicating / dedicated / dedicatedly",
        tips: "be dedicated to doing 表示“致力于做某事”，这里 to 是介词，后接动名词。dedication 是名词“奉献、投入”。",
        desc: "She dedicates her time to research."
    },
    {
        word: "originate",
        pos: "动",
        ipa: "/əˈrɪdʒɪneɪt/",
        cn: "起源；出发",
        jp: "起源する、出発する",
        family: "originating / are originating / will originate",
        tips: "flights originating from Haneda 中现在分词短语作定语修饰主语 flights，谓语是后面的 have been delayed。",
        desc: "The flight originates in Tokyo."
    },
    {
        word: "recommend",
        pos: "动",
        ipa: "/ˌrekəˈmend/",
        cn: "推荐，建议",
        jp: "勧める、推薦する",
        family: "recommends / recommended / recommending",
        tips: "be highly recommended 表示“备受推荐”，被动语态；recommend 是及物动词，后面需要宾语。",
        desc: "I recommend this restaurant."
    },
    {
        word: "print",
        pos: "动",
        ipa: "/prɪnt/",
        cn: "打印",
        jp: "印刷する",
        family: "printed / be printed / printing",
        tips: "ask that documents be printed 中表示要求的动词后 that 从句谓语用原形，documents 是被打印的一方，用 be printed。",
        desc: "Please print the document."
    },
    {
        word: "access",
        pos: "动/名",
        ipa: "/ˈækses/",
        cn: "访问；通道，权限",
        jp: "アクセスする；利用権",
        family: "accessed / accessibly / accessing",
        tips: "can be accessed 表示“可以被访问”，access 作及物动词需要宾语；作名词时意为“访问权限”。",
        desc: "You can access the file online."
    },
    {
        word: "serve",
        pos: "动",
        ipa: "/sɜːrv/",
        cn: "提供（食物）；服务",
        jp: "（食事を）出す、仕える",
        family: "serves / serving / served",
        tips: "all food served at the restaurant 中过去分词作定语修饰 food，相当于 food that is served。",
        desc: "The restaurant serves lunch."
    },
    {
        word: "inform",
        pos: "动",
        ipa: "/ɪnˈfɔːrm/",
        cn: "通知，告知",
        jp: "知らせる、通知する",
        family: "have informed / being informed / have been informed / was informing",
        tips: "inform 是及物动词，inform a person that... 表示“通知某人……”。should have been informed 表示“本应被通知”。",
        desc: "Please inform me of any changes."
    },
    {
        word: "delight",
        pos: "动",
        ipa: "/dɪˈlaɪt/",
        cn: "使高兴",
        jp: "喜ばせる",
        family: "delighting / delighted / delights",
        tips: "delight 是及物动词“使高兴”，现在分词 delighting 后接宾语作分词结构；be delighted 表示“感到高兴”。",
        desc: "The news delighted everyone."
    },
    {
        word: "fix",
        pos: "动",
        ipa: "/fɪks/",
        cn: "修理",
        jp: "修理する",
        family: "fixes / are fixing / have fixed / are being fixed",
        tips: "are being fixed 是现在进行时的被动语态，表示“正在被修理”；fix 是及物动词，主动语态需要宾语。",
        desc: "They fixed the elevator."
    },
    {
        word: "retire",
        pos: "动",
        ipa: "/rɪˈtaɪər/",
        cn: "退休",
        jp: "退職する",
        family: "retired / retiree / retirement / to retire",
        tips: "be to retire 表示“将要退休”；retire 是不及物动词，不能构成被动语态。retiree 是“退休人员”，retirement 是“退休（生活）”。",
        desc: "He will retire next year."
    }
];

// 2. 题目数据库 (Questions Database)
const questionsDatabase = [
    // [0421]
    {
        id: 1,
        target: "dedicate",
        category: "練習",
        stem: "Ms. Ida is known for her ________ to providing accurate weather forecasts to the Kyoto area, even during severe storms.",
        options: ["dedicated", "dedication", "dedicatedly", "dedicating"],
        correct: "dedication",
        explanations: {
            guide: "her ________ to providing 中所有格后需要名词作中心词，选 dedication（投入、奉献）。",
            family: "dedicated (v-ed/adj.致力于的) | dedication (n.奉献/投入) | dedicatedly (adv.一心一意地) | dedicating (v-ing/动名词致力于)。",
            details: "known for her ________ to providing... 中 her 后缺名词中心词，to providing 说明投入的对象；过去分词和副词不能作中心词，动名词 dedicating 后缺少宾语，结构不完整。",
            cn: "艾达女士以致力于为京都地区提供准确的天气预报而闻名，即使在暴风雨期间也是如此。",
            jp: "Ida氏は、激しい嵐の間でも京都地域に正確な天気予報を提供することへの献身（dedication）で知られています。"
        }
    },
    // [0422]
    {
        id: 2,
        target: "originate",
        category: "練習",
        stem: "According to the latest update, flights that ________ from Haneda on weekday mornings are rarely delayed, even in bad weather.",
        options: ["originating", "originate", "will originate", "are originating"],
        correct: "originate",
        explanations: {
            guide: "flights that ________ from Haneda 中关系代词 that 后需要谓语动词，主语 flights 为复数，选 originate（出发）。",
            family: "originating (v-ing现在分词出发) | originate (v.出发/起源) | will originate (v.将来时将出发) | are originating (v.现在进行时正在出发)。",
            details: "flights that ________ from Haneda... are rarely delayed 中 that 从句缺谓语，主语是复数 flights；现在分词不能作谓语，将来时与 are rarely delayed 的一般现在时语境不合，进行时也不表示航班的常规出发地。",
            cn: "根据最新消息，工作日上午从羽田出发的航班即使在恶劣天气下也很少延误。",
            jp: "最新情報によると、平日の朝に羽田から出発する（originate）便は、悪天候でもめったに遅れません。"
        }
    },
    // [0423]
    {
        id: 3,
        target: "recommend",
        category: "練習",
        stem: "The latest edition of the city guidebook highly ________ Turner Hospital to readers who are looking for reliable medical care.",
        options: ["recommends", "recommended", "recommending", "recommend"],
        correct: "recommends",
        explanations: {
            guide: "主语 The latest edition 是单数，后接宾语 Turner Hospital，选 recommends（推荐）。",
            family: "recommends (v.第三人称单数推荐) | recommended (v-ed过去式/过去分词推荐) | recommending (v-ing现在分词推荐) | recommend (v.原形推荐)。",
            details: "The latest edition... highly ________ Turner Hospital to readers 中主语单数、空格后有宾语，需要第三人称单数谓语；过去分词和现在分词不能作谓语，动词原形与单数主语不一致。",
            cn: "最新版城市指南强烈向寻求可靠医疗服务的读者推荐特纳医院。",
            jp: "最新版の市ガイドブックは、信頼できる医療を探している読者にTurner病院を強く勧めています（recommends）。"
        }
    },
    // [0424]
    {
        id: 4,
        target: "print",
        category: "練習",
        stem: "Visitors who do not have access to the Internet from home can ________ documents at the circulation desk for a small fee.",
        options: ["printed", "be printed", "printing", "print"],
        correct: "print",
        explanations: {
            guide: "情态动词 can 后接动词原形，后接宾语 documents，选 print（打印）。",
            family: "printed (v-ed过去式/过去分词打印) | be printed (v.被动语态被打印) | printing (v-ing/动名词打印) | print (v.原形打印)。",
            details: "Visitors... can ________ documents at the circulation desk 中 can 后缺动词原形作谓语并带宾语 documents，说明访客自己打印；被动形式 be printed 后不能再接宾语，过去分词和 -ing 形式也不能跟在 can 后。",
            cn: "无法在家上网的访客可以在借阅柜台付少量费用打印文件。",
            jp: "自宅でインターネットを利用できない来館者は、貸出カウンターで少額の料金で書類を印刷（print）できます。"
        }
    },
    // [0425]
    {
        id: 5,
        target: "access",
        category: "練習",
        stem: "Employees who are given usernames and passwords have ________ to online documents from anywhere, even when working at home.",
        options: ["accessed", "accessing", "accessibly", "access"],
        correct: "access",
        explanations: {
            guide: "have ________ to online documents 中 have 后需要名词，access to 表示“访问……的权限”。",
            family: "accessed (v-ed过去式/过去分词访问) | accessing (v-ing/动名词访问) | accessibly (adv.易接近地) | access (n./v.访问权限/访问)。",
            details: "have ________ to online documents from anywhere 中 have 后缺名词宾语，to 说明对象，构成 have access to；过去分词和副词不能作宾语，动名词 accessing 后缺少宾语且与 to 搭配不合。",
            cn: "被提供用户名和密码的员工可以在任何地方访问在线文档，即使在家工作时也是如此。",
            jp: "ユーザー名とパスワードを与えられた従業員は、自宅で働くときでも、どこからでもオンライン文書へのアクセス権（access）を持っています。"
        }
    },
    // [0426]
    {
        id: 6,
        target: "serve",
        category: "練習",
        stem: "To ensure quality and hygiene, staff ________ food at the restaurant are required to wash their hands every hour.",
        options: ["served", "serve", "serving", "serves"],
        correct: "serving",
        explanations: {
            guide: "staff ________ food 中空格后有宾语 food，需要现在分词 serving 作定语修饰 staff。",
            family: "served (v-ed过去式/过去分词提供) | serve (v.原形提供) | serving (v-ing现在分词提供) | serves (v.第三人称单数提供)。",
            details: "staff ________ food at the restaurant are required... 中谓语是 are required，空格部分修饰主语 staff 且后接宾语 food，表示主动，需要现在分词；过去分词不能接宾语，动词原形和第三人称单数会使句中出现两个谓语。",
            cn: "为确保质量和卫生，在餐厅供应食物的员工必须每小时洗手。",
            jp: "品質と衛生を確保するため、レストランで食事を提供している（serving）スタッフは毎時間手を洗うことが求められています。"
        }
    },
    // [0427]
    {
        id: 7,
        target: "inform",
        category: "練習",
        stem: "Ms. Zhao should ________ the training team that she was required to speak at the seminar, instead of waiting until the day itself.",
        options: ["being informed", "have informed", "was informing", "have been informed"],
        correct: "have informed",
        explanations: {
            guide: "should 后接动词原形，空格后有宾语 the training team 并接 that 从句，选 have informed（本应通知）。",
            family: "being informed (v-ing被动正在被通知) | have informed (v.完成式已经通知) | was informing (v.过去进行时正在通知) | have been informed (v.完成式被动已被通知)。",
            details: "Ms. Zhao should ________ the training team that... 中 should 后需要原形结构，空格后有作宾语的人 the training team，说明是主动通知；被动形式 have been informed 后不能再接宾语，being informed 和 was informing 也不能跟在 should 后。",
            cn: "赵女士本应通知培训团队她要在研讨会上发言，而不是等到当天。",
            jp: "Zhao氏は、当日まで待つのではなく、セミナーで話す必要があることを研修チームに知らせるべきでした（have informed）。"
        }
    },
    // [0428]
    {
        id: 8,
        target: "delight",
        category: "練習",
        stem: "The event organizers and audience members alike were ________ by Steven Holloway's stellar rendition of Starry Night at the open air concert.",
        options: ["delighting", "delights", "delight", "delighted"],
        correct: "delighted",
        explanations: {
            guide: "were ________ by 中 be 动词后接 by 表示被动感受，选过去分词 delighted（感到高兴）。",
            family: "delighting (v-ing现在分词使高兴) | delights (v.第三人称单数使高兴) | delight (v./n.使高兴/喜悦) | delighted (v-ed/adj.感到高兴的)。",
            details: "organizers and audience members... were ________ by the rendition 中主语是感到高兴的一方，by 引出原因，需要表示感受的过去分词；现在分词 delighting 后需要宾语，动词原形和第三人称单数不能跟在 were 后作补语。",
            cn: "活动主办方和观众都因史蒂文·霍洛韦在露天音乐会上精彩演奏《星夜》而感到高兴。",
            jp: "イベント主催者も観客も、野外コンサートでのSteven Hollowayの素晴らしい『星月夜』の演奏に喜びました（delighted）。"
        }
    },
    // [0429]
    {
        id: 9,
        target: "fix",
        category: "練習",
        stem: "The maintenance workers ________ the elevators in the lobby yesterday, so employees no longer need to use the rear entrance.",
        options: ["fixes", "are being fixed", "have fixed", "are fixing"],
        correct: "have fixed",
        explanations: {
            guide: "主语 workers 后接宾语 the elevators，空格需要主动语态谓语，选 have fixed（已经修好）。",
            family: "fixes (v.第三人称单数修理) | are being fixed (v.现在进行时被动正在被修理) | have fixed (v.完成式已经修理) | are fixing (v.现在进行时正在修理)。",
            details: "The maintenance workers ________ the elevators... yesterday 中空格后有宾语，说明工人主动修理，需要主动语态；被动形式 are being fixed 后不能接宾语，fixes 与复数主语不一致，are fixing 与 yesterday 的过去时间不合。",
            cn: "维修工人昨天已经修好了大堂的电梯，因此员工不再需要使用后门入口。",
            jp: "保守作業員が昨日ロビーのエレベーターを修理した（have fixed）ため、従業員は裏口を使う必要がなくなりました。"
        }
    },
    // [0430]
    {
        id: 10,
        target: "retire",
        category: "練習",
        stem: "An organizing committee was assembled to arrange a farewell party for a ________ who had worked at the company for thirty years.",
        options: ["retirement", "retiree", "retired", "to retire"],
        correct: "retiree",
        explanations: {
            guide: "a ________ who 中冠词后需要单数名词且指人，选 retiree（退休人员）。",
            family: "retirement (n.退休) | retiree (n.退休人员) | retired (v-ed/adj.已退休的) | to retire (v.不定式退休)。",
            details: "a farewell party for a ________ who had worked... 中 a 后缺单数名词中心词，who 从句说明指的是人；retirement 表示“退休”这一事，与 who 不合，过去分词和不定式不能作中心词。",
            cn: "成立了一个筹备委员会，为一位在公司工作了三十年的退休人员举办欢送会。",
            jp: "会社で30年間働いた退職者（retiree）の送別会を手配するため、組織委員会が結成されました。"
        }
    },
    // [0421]
    {
        id: 11,
        target: "dedicate",
        category: "本番",
        stem: "A team of the meteorologists led by Ms. Ida is ________ to providing accurate weather forecasts to the Kyoto area.",
        options: ["dedication", "dedicating", "dedicated", "dedicatedly"],
        correct: "dedicated",
        explanations: {
            guide: "be dedicated to doing 表示“致力于做某事”，选过去分词 dedicated。",
            family: "dedication (n.奉献/投入) | dedicating (v-ing/动名词致力于) | dedicated (v-ed/adj.致力于的) | dedicatedly (adv.一心一意地)。",
            details: "dedicate 是 dedicate X to Y 结构中的及物动词。空格后没有宾语，因此考虑宾语处于主语位置上的被动句式，选择过去分词 dedicated。be dedicated to doing 是重要结构，这里的 to 是介词。meteorologist 意为“气象学家”。",
            cn: "由艾达女士领导的气象学家小组致力于为京都地区提供准确的天气预报。",
            jp: "Ida氏が率いる気象学者のチームは、京都地域に正確な天気予報を提供することに専念しています（dedicated）。"
        }
    },
    // [0422]
    {
        id: 12,
        target: "originate",
        category: "本番",
        stem: "According to traffic updates, all flights ________ from Haneda have been delayed due to the inclement weather.",
        options: ["originating", "are originating", "originate", "will originate"],
        correct: "originating",
        explanations: {
            guide: "主语 all flights 的谓语是 have been delayed，空格处用现在分词 originating 作定语修饰主语。",
            family: "originating (v-ing现在分词出发) | are originating (v.现在进行时正在出发) | originate (v.原形出发) | will originate (v.将来时将出发)。",
            details: "空格前的 all flights 是主语，后面的 have been delayed 是谓语动词。可以与空格后的 from Haneda 连在一起作定语修饰主语的是现在分词 originating。不能只看空格前后就选择作谓语动词的 originate 或 will originate。inclement 意为“恶劣的”，originate 意为“发源、出发”。",
            cn: "根据最新的交通信息，由于天气恶劣，所有从羽田起飞的航班都延误了。",
            jp: "交通情報によると、悪天候のため羽田発（originating）の全便が遅れています。"
        }
    },
    // [0423]
    {
        id: 13,
        target: "recommend",
        category: "本番",
        stem: "Turner Hospital has established a good reputation and has been highly ________ for the professional conduct of its employees.",
        options: ["recommend", "recommends", "recommended", "recommending"],
        correct: "recommended",
        explanations: {
            guide: "has been highly ________ 中 be 动词后需要过去分词构成被动语态，选 recommended（备受推荐）。",
            family: "recommend (v.原形推荐) | recommends (v.第三人称单数推荐) | recommended (v-ed过去分词推荐) | recommending (v-ing现在分词推荐)。",
            details: "可以与空格前 be 动词 been 连用的是过去分词 recommended 或现在分词 recommending。recommend 表示“推荐”，是及物动词。由于空格后没有名词，考虑是宾语出现在主语位置上的被动句式，因此选择过去分词 recommended。reputation 意为“名誉”，conduct 意为“行为举止”。",
            cn: "特纳医院因其员工的专业性而建立了良好的声誉，并备受推荐。",
            jp: "Turner病院は従業員の専門的な振る舞いで良い評判を築き、高く推薦されています（recommended）。"
        }
    },
    // [0424]
    {
        id: 14,
        target: "print",
        category: "本番",
        stem: "Visitors who do not have access to the Internet from home can ask that documents ________ for them at the circulation desk.",
        options: ["print", "printed", "be printed", "printing"],
        correct: "be printed",
        explanations: {
            guide: "ask that 从句中谓语用原形，documents 是被打印的一方，选 be printed。",
            family: "print (v.原形打印) | printed (v-ed过去式/过去分词打印) | be printed (v.被动语态被打印) | printing (v-ing/动名词打印)。",
            details: "像 ask 这样表示要求的动词后面的 that 从句中的谓语动词是原形（虚拟语气现在时）。此外，that 从句中的主语 documents 是“被打印”的一方，因此应该使用被动语态 be printed。从 documents (should) be printed 的角度考虑更容易理解。circulation 意为“（图书馆的）借出”。",
            cn: "不能在家里上网的访客可以要求在借阅柜台打印文件。",
            jp: "自宅でインターネットを利用できない来館者は、貸出カウンターで書類を印刷してもらうよう依頼できます（be printed）。"
        }
    },
    // [0425]
    {
        id: 15,
        target: "access",
        category: "本番",
        stem: "Many businesses use online documents, which can be ________ from anywhere by employees, who are given usernames and passwords.",
        options: ["access", "accessed", "accessibly", "accessing"],
        correct: "accessed",
        explanations: {
            guide: "which can be ________ 中关系代词先行词 online documents 是被访问的一方，选过去分词 accessed。",
            family: "access (n./v.访问权限/访问) | accessed (v-ed过去分词访问) | accessibly (adv.易接近地) | accessing (v-ing现在分词访问)。",
            details: "空格前关系代词 which 的先行词 online documents 是被员工访问的一方，因此正确答案是表示被动的过去分词 accessed。access 意为“访问”，为及物动词，所以现在分词 accessing 后需要接宾语。access 作名词作补语填入空格则句意不通。",
            cn: "许多企业都在使用在线文档，被提供了用户名和密码的员工可以在任何地方访问这些文档。",
            jp: "多くの企業がオンライン文書を使用しており、ユーザー名とパスワードを与えられた従業員はどこからでもアクセスできます（accessed）。"
        }
    },
    // [0426]
    {
        id: 16,
        target: "serve",
        category: "本番",
        stem: "The manager makes a point of testing all food ________ at the restaurant to ensure quality.",
        options: ["serve", "serves", "serving", "served"],
        correct: "served",
        explanations: {
            guide: "all food ________ at the restaurant 中食物是被提供的，选过去分词 served 作定语。",
            family: "serve (v.原形提供) | serves (v.第三人称单数提供) | serving (v-ing现在分词提供) | served (v-ed过去分词提供)。",
            details: "空格前是完整的句子，空格后是 all food 的修饰语。食物是被餐厅提供的，所以正确答案是表示被动的过去分词 served。这里可以认为是 all food (that is) served 的省略形式。make a point of doing 的意思是“决心做”。",
            cn: "为了确保质量，经理强调要对餐厅供应的所有食物都进行检验。",
            jp: "品質を確保するため、マネージャーはレストランで提供される（served）すべての食品を検査することにしています。"
        }
    },
    // [0427]
    {
        id: 17,
        target: "inform",
        category: "本番",
        stem: "Ms. Zhao should ________ that she was required to speak at a training seminar, but only found out on the day.",
        options: ["have informed", "being informed", "have been informed", "was informing"],
        correct: "have been informed",
        explanations: {
            guide: "should 后接原形结构，空格后直接接 that 从句、没有宾语，选被动 have been informed（本应被通知）。",
            family: "have informed (v.完成式已经通知) | being informed (v-ing被动正在被通知) | have been informed (v.完成式被动已被通知) | was informing (v.过去进行时正在通知)。",
            details: "助动词 should 后面需要接动词原形。动词 inform 是 inform + 人 + that 从句句型中的及物动词。空格后直接接 that 从句，所以认为是作宾语的人出现在主语位置上的被动句式，因此选择 have been informed。have informed 后面则需要作宾语的人。",
            cn: "赵女士本应被通知要在一个培训研讨会上发言，但她直到当天才知道。",
            jp: "Zhao氏は研修セミナーで話す必要があることを知らされるべきでした（have been informed）が、当日まで知りませんでした。"
        }
    },
    // [0428]
    {
        id: 18,
        target: "delight",
        category: "本番",
        stem: "Steven Holloway's rendition of Starry Night at the open air concert was stellar, ________ the event organizers and audience members alike.",
        options: ["delighting", "delight", "delighted", "delights"],
        correct: "delighting",
        explanations: {
            guide: "逗号后分词结构且后接宾语，选现在分词 delighting（使……高兴）。",
            family: "delighting (v-ing现在分词使高兴) | delight (v./n.使高兴/喜悦) | delighted (v-ed/adj.感到高兴的) | delights (v.第三人称单数使高兴)。",
            details: "句首到逗号是一个完整的句子。逗号后面的部分是分词结构，空格后有作宾语的名词，因此正确答案是表示主动意思的现在分词 delighting。delight 是及物动词“使高兴”，过去分词 delighted 不能接宾语。rendition 意为“演奏、上演”，stellar 意为“精彩的”。",
            cn: "史蒂文·霍洛韦在露天音乐会上演奏的《星夜》非常精彩，令活动的主办方和观众都非常高兴。",
            jp: "野外コンサートでのSteven Hollowayの『星月夜』の演奏は素晴らしく、イベント主催者も観客も喜ばせました（delighting）。"
        }
    },
    // [0429]
    {
        id: 19,
        target: "fix",
        category: "本番",
        stem: "Employees should use the elevators at the rear entrance while the ones in the lobby ________.",
        options: ["fixes", "are fixing", "have fixed", "are being fixed"],
        correct: "are being fixed",
        explanations: {
            guide: "while 从句主语 the ones 指电梯，电梯是被修理的一方，选现在进行时被动 are being fixed。",
            family: "fixes (v.第三人称单数修理) | are fixing (v.现在进行时正在修理) | have fixed (v.完成式已经修理) | are being fixed (v.现在进行时被动正在被修理)。",
            details: "在连词 while 后面的部分中，主语 the ones 指代 the elevators，空格中需要填入与之对应的谓语动词。电梯是“被修理”的一方，因此正确答案是现在进行时的被动语态 are being fixed。主动语态的 fixes、are fixing、have fixed 与句意不符，fix 是及物动词，主动时需要接宾语。",
            cn: "大堂的电梯在修理时，员工可以使用后门的电梯。",
            jp: "ロビーのエレベーターが修理されている（are being fixed）間、従業員は裏口のエレベーターを使うべきです。"
        }
    },
    // [0430]
    {
        id: 20,
        target: "retire",
        category: "本番",
        stem: "An organizing committee was assembled to arrange a farewell party for Bruce Marshal, who is ________ in May.",
        options: ["retired", "retiree", "retirement", "to retire"],
        correct: "to retire",
        explanations: {
            guide: "is ________ in May 中 be 动词后接不定式表示将要退休，选 to retire。",
            family: "retired (v-ed/adj.已退休的) | retiree (n.退休人员) | retirement (n.退休) | to retire (v.不定式退休)。",
            details: "与前面的 be 动词 is 连接，表示“将要做……”的是不定式 to retire。retire 是不及物动词，意为“退休”，所以不能填入 retired 构成被动语态。retiree 是可数名词“退休人员”，需要接冠词；retirement 是名词“退休”，与句意不符。",
            cn: "为了给将在5月退休的布鲁斯·马歇尔准备欢送会，一个组织委员会被召集了起来。",
            jp: "5月に退職する（to retire）Bruce Marshalの送別会を手配するため、組織委員会が結成されました。"
        }
    }
];
