// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0341-0350.js)
// 题目编号 0341-0350
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "move",
        pos: "动",
        ipa: "/muːv/",
        cn: "搬家；移动",
        jp: "引っ越す、移動する",
        family: "moves / moving / movement",
        tips: "before/after 等介词后接动名词，before moving 表示“在搬家之前”。move 作名词表示“搬家”时是可数名词，需要冠词或所有格；movement 多表示“运动、移动”。",
        desc: "We will move to a new office next month."
    },
    {
        word: "celebrate",
        pos: "动",
        ipa: "/ˈselɪbreɪt/",
        cn: "庆祝",
        jp: "祝う",
        family: "celebrating / celebrated / celebration",
        tips: "句子已经完整时，空格后带宾语 his retirement，用现在分词 celebrating 作后置修饰，表示主动“庆祝他退休的派对”。celebration 是名词“庆祝活动”。",
        desc: "We will celebrate her promotion tonight."
    },
    {
        word: "translate",
        pos: "动",
        ipa: "/trænsˈleɪt/",
        cn: "翻译",
        jp: "翻訳する",
        family: "are translating / translated / be translated",
        tips: "require that 从句中动词用原形；主语 documents 与 translate 是被动关系，所以用 be translated。主动式 translate 则表示“文件翻译（别的东西）”。",
        desc: "Please translate this document into Japanese."
    },
    {
        word: "receive",
        pos: "动",
        ipa: "/rɪˈsiːv/",
        cn: "收到，获得",
        jp: "受け取る、受賞する",
        family: "receives / has received / is receiving / would receive",
        tips: "over the past ten years 是从过去延续到现在的时间段，与现在完成时 has received 搭配。",
        desc: "She received an award yesterday."
    },
    {
        word: "reserve",
        pos: "动",
        ipa: "/rɪˈzɜːrv/",
        cn: "预订，保留",
        jp: "予約する、確保する",
        family: "reserved / have been reserving / reserving / are reserved",
        tips: "主语 The lounges 与 reserve 是“被预订”的被动关系，且空格后没有宾语名词，用被动语态 are reserved。",
        desc: "I reserved a table for two."
    },
    {
        word: "employ",
        pos: "动",
        ipa: "/ɪmˈplɔɪ/",
        cn: "雇用",
        jp: "雇用する",
        family: "Employ / Employed / Employing / Employment",
        tips: "句首分词结构中，主语与 employ 是主动关系，用现在分词 Employing；Employed 表示被动。employment 是名词“雇用、就业”。",
        desc: "The factory employs 200 people."
    },
    {
        word: "refer",
        pos: "动",
        ipa: "/rɪˈfɜːr/",
        cn: "参考，查阅",
        jp: "参照する",
        family: "referred / referring / to refer",
        tips: "please 后面的动词用原形，祈使句中选 refer；refer to 表示“参考、查阅”。",
        desc: "Please refer to the manual."
    },
    {
        word: "begin",
        pos: "动",
        ipa: "/bɪˈɡɪn/",
        cn: "开始",
        jp: "始める、始まる",
        family: "began / begins / beginning",
        tips: "look forward to 中的 to 是介词，后面接动名词 beginning，不要误判为不定式。",
        desc: "The meeting begins at nine."
    },
    {
        word: "reduce",
        pos: "动",
        ipa: "/rɪˈduːs/",
        cn: "减少",
        jp: "減らす",
        family: "reduces / reduced / reducing",
        tips: "助动词 will 后接动词原形，即使中间插入副词 temporarily 也一样，选 reduce。",
        desc: "We need to reduce costs."
    },
    {
        word: "offer",
        pos: "动",
        ipa: "/ˈɔːfər/",
        cn: "提供",
        jp: "提供する",
        family: "is offering / offering / have offered",
        tips: "主语 The Tokyo Tribune 看作单数，空格需要谓语；单数主语对应的只有 is offering，offer 需要三单现 s，have offered 应为 has offered。",
        desc: "The hotel offers free parking."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0341]
    {
        id: 1,
        target: "move",
        category: "練習",
        stem: "Although the rent at the current site keeps rising, the company ________ its headquarters to a larger building only when the lease expires next spring.",
        options: ["moves", "movement", "move", "moving"],
        correct: "moves",
        explanations: {
            guide: "主语 the company 是第三人称单数，only when 引导的时间状语表示将来安排，谓语用 moves。",
            family: "moves (v.第三人称单数/n.复数搬家) | movement (n.运动/移动) | move (v.搬家/移动) | moving (v-ing/动名词搬家)。",
            details: "主句主语 the company 后缺谓语动词，且是第三人称单数；move 原形与主语不一致，moving 不能单独作谓语，movement 是名词不能带宾语 its headquarters。",
            cn: "尽管现址租金不断上涨，该公司也只会在明年春天租约到期时才把总部搬到更大的大楼。",
            jp: "現在の場所の賃料は上がり続けていますが、その会社は来春リースが切れたときにのみ本社をより大きなビルへ移します（moves）。"
        }
    },
    // [0342]
    {
        id: 2,
        target: "celebrate",
        category: "練習",
        stem: "The ________ of the company's fiftieth anniversary, which had been planned for months, was postponed because the chief executive was ill.",
        options: ["celebrating", "celebrated", "celebration", "celebrate"],
        correct: "celebration",
        explanations: {
            guide: "The ________ of... 中空格是主语中心词，需要名词 celebration。",
            family: "celebrating (v-ing/现在分词庆祝) | celebrated (v-ed过去式/过去分词庆祝) | celebration (n.庆祝活动) | celebrate (v.庆祝)。",
            details: "空格位于冠词 The 与 of 之间作主语中心词，which 从句修饰整个活动；动词和分词形式不能作主语中心词，只有名词 celebration 能与 of the anniversary 搭配。",
            cn: "该公司成立五十周年的庆祝活动筹划了数月，却因首席执行官生病而延期。",
            jp: "何か月も計画されていた会社の創立50周年の祝賀行事（celebration）は、最高経営責任者の病気のため延期されました。"
        }
    },
    // [0343]
    {
        id: 3,
        target: "translate",
        category: "練習",
        stem: "Applicants who submit certificates from overseas must ________ them into English and attach a signed statement confirming that the translation is accurate.",
        options: ["translate", "translated", "are translating", "be translated"],
        correct: "translate",
        explanations: {
            guide: "情态动词 must 后接动词原形，且主语 Applicants 主动翻译，选 translate。",
            family: "translate (v.翻译) | translated (v-ed过去式/过去分词翻译) | are translating (v.现在进行时翻译) | be translated (v.被动原形被翻译)。",
            details: "must 后缺动词原形作谓语并带宾语 them；be translated 是被动式，后面不能再带宾语 them，translated 与 are translating 都不能跟在 must 后。",
            cn: "提交海外证书的申请人必须将其翻译成英文，并附上确认译文准确的签名声明。",
            jp: "海外の証明書を提出する申請者は、それらを英語に翻訳し（translate）、翻訳が正確であることを確認する署名入りの声明を添付しなければなりません。"
        }
    },
    // [0344]
    {
        id: 4,
        target: "receive",
        category: "練習",
        stem: "Every spring, the school ________ applications from students who wish to join the exchange program, and decisions are announced in June.",
        options: ["has received", "is receiving", "would receive", "receives"],
        correct: "receives",
        explanations: {
            guide: "Every spring 表示每年重复的习惯，主语 the school 是第三人称单数，用 receives。",
            family: "has received (v.现在完成时已收到) | is receiving (v.现在进行时正在收到) | would receive (v.过去将来/虚拟会收到) | receives (v.第三人称单数收到)。",
            details: "主语 the school 后缺谓语，Every spring 与后文 decisions are announced in June 都表示每年例行安排，需要一般现在时；主语是单数，所以用带三单现 s 的 receives，完成时和进行时都与习惯性语境不合。",
            cn: "每年春天，该校都会接收希望参加交换项目的学生的申请，并于六月公布结果。",
            jp: "毎春、その学校は交換プログラムへの参加を希望する学生からの出願を受け付け（receives）、結果は6月に発表されます。"
        }
    },
    // [0345]
    {
        id: 5,
        target: "reserve",
        category: "練習",
        stem: "Since the new system was introduced, local residents ________ seats for weekend workshops weeks in advance to avoid disappointment.",
        options: ["are reserved", "reserving", "have been reserving", "reserved"],
        correct: "have been reserving",
        explanations: {
            guide: "Since 引导从过去延续到现在，主语 residents 主动预订，用 have been reserving。",
            family: "are reserved (v.被动语态被预订) | reserving (v-ing/现在分词预订) | have been reserving (v.现在完成进行时一直在预订) | reserved (v-ed过去式/过去分词预订)。",
            details: "主语 local residents 后缺谓语并带宾语 seats，Since the new system was introduced 表示动作从过去持续到现在，需要现在完成进行时；被动式 are reserved 后不能带宾语，reserving 不能单独作谓语，reserved 与 since 的持续语境不合。",
            cn: "自新系统推出以来，当地居民一直提前数周预订周末讲座的座位，以免失望。",
            jp: "新しいシステムが導入されて以来、地元の住民はがっかりしないよう週末ワークショップの席を数週間前から予約し続けています（have been reserving）。"
        }
    },
    // [0346]
    {
        id: 6,
        target: "employ",
        category: "練習",
        stem: "________ at the new distribution center is expected to rise sharply once the second warehouse opens early next year.",
        options: ["Employing", "Employment", "Employ", "Employed"],
        correct: "Employment",
        explanations: {
            guide: "句首空格作主语中心词，后接 at 短语和谓语 is expected，用名词 Employment。",
            family: "Employing (v-ing/现在分词雇用) | Employment (n.雇用/就业) | Employ (v.原形雇用) | Employed (v-ed过去分词被雇用)。",
            details: "空格是整句主语的中心词，后面已有谓语 is expected to rise；动词原形和分词不能作主语中心词，Employing 后面也没有宾语，只有名词 Employment 表示“就业人数、雇用”符合语境。",
            cn: "明年初第二座仓库开业后，新配送中心的就业人数预计将大幅上升。",
            jp: "来年初めに2つ目の倉庫が開業すれば、新しい配送センターでの雇用（Employment）は急増すると予想されています。"
        }
    },
    // [0347]
    {
        id: 7,
        target: "refer",
        category: "練習",
        stem: "In her speech yesterday, the director ________ to a survey showing that most employees preferred flexible working hours.",
        options: ["referring", "to refer", "refer", "referred"],
        correct: "referred",
        explanations: {
            guide: "yesterday 表示过去，主语 the director 主动提及，用过去式 referred。",
            family: "referring (v-ing/现在分词参考) | to refer (v.不定式参考) | refer (v.原形参考) | referred (v-ed过去式/过去分词参考)。",
            details: "主语 the director 后缺谓语，yesterday 限定过去时态；refer 原形与单数主语和过去时间都不合，referring 与 to refer 不能单独作谓语。",
            cn: "主任在昨天的演讲中提到了一项调查，该调查显示大多数员工更喜欢弹性工作时间。",
            jp: "昨日のスピーチで、責任者は大半の従業員が柔軟な勤務時間を好むことを示す調査に言及しました（referred）。"
        }
    },
    // [0348]
    {
        id: 8,
        target: "begin",
        category: "練習",
        stem: "Construction of the new library ________ last March, but heavy rain delayed the work for several weeks.",
        options: ["began", "beginning", "begins", "begin"],
        correct: "began",
        explanations: {
            guide: "last March 表示过去，主语 Construction 后缺谓语，用过去式 began。",
            family: "began (v.过去式开始) | beginning (v-ing/动名词开始) | begins (v.第三人称单数开始) | begin (v.原形开始)。",
            details: "主语 Construction 后缺谓语动词，last March 是明确的过去时间；beginning 不能单独作谓语，begins 与过去时间不合，begin 原形与单数主语不一致。",
            cn: "新图书馆的建设于去年三月开始，但大雨使工程延误了数周。",
            jp: "新しい図書館の建設は昨年3月に始まりましたが（began）、大雨のため工事が数週間遅れました。"
        }
    },
    // [0349]
    {
        id: 9,
        target: "reduce",
        category: "練習",
        stem: "The new software automatically ________ the time needed to process invoices, allowing the accounting team to focus on other tasks.",
        options: ["reduced", "reducing", "reduce", "reduces"],
        correct: "reduces",
        explanations: {
            guide: "主语 The new software 是第三人称单数且表示一般功能，用 reduces。",
            family: "reduced (v-ed过去式/过去分词减少) | reducing (v-ing/现在分词减少) | reduce (v.原形减少) | reduces (v.第三人称单数减少)。",
            details: "主语 The new software 后缺谓语并带宾语 the time，automatically 表示软件的一般功能，需要一般现在时；主语是单数，所以用带三单现 s 的 reduces，reducing 不能单独作谓语。",
            cn: "这款新软件能自动减少处理发票所需的时间，使会计团队能够专注于其他工作。",
            jp: "新しいソフトウェアは請求書処理に必要な時間を自動的に減らし（reduces）、経理チームが他の業務に集中できるようにします。"
        }
    },
    // [0350]
    {
        id: 10,
        target: "offer",
        category: "練習",
        stem: "Since the campaign began, several local restaurants ________ free desserts to customers who order a main course before six o'clock.",
        options: ["have offered", "offering", "offer", "is offering"],
        correct: "have offered",
        explanations: {
            guide: "主语 Several local restaurants 是复数，Since the campaign began 表示从过去延续到现在，用 have offered。",
            family: "have offered (v.现在完成时已提供) | offering (v-ing/现在分词提供) | offer (v.原形提供) | is offering (v.现在进行时正在提供)。",
            details: "主语 Several local restaurants 是复数且后带宾语 free desserts，需要复数谓语；is offering 与复数主语不一致，offering 不能单独作谓语，offer 是一般现在时，与 Since 引导的持续语境不合。",
            cn: "自活动开始以来，多家当地餐厅一直向六点前点主菜的顾客提供免费甜点。",
            jp: "キャンペーン開始以来、地元のレストラン数軒が、6時前にメインディッシュを注文する客に無料デザートを提供してきました（have offered）。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0341]
    {
        id: 11,
        target: "move",
        category: "本番",
        stem: "For a short time, Greg Smith lived in the Village of Caronport before ________ to Vancouver Island at the age of eighteen.",
        options: ["move", "moves", "moving", "movement"],
        correct: "moving",
        explanations: {
            guide: "介词 before 后接动名词，before moving 表示“在搬家之前”。",
            family: "move (v.搬家/移动) | moves (v.第三人称单数/n.复数搬家) | moving (v-ing/动名词搬家) | movement (n.运动/移动)。",
            details: "空格前的介词 before 后需要名词或动名词作宾语；move 在此作动词原形不能跟在介词后，moves 与句意不合，movement 表示“行动、运动”也不符合搬到温哥华岛的语境。介词 before/after 后选动名词是高频考点。",
            cn: "格雷格·史密斯在18岁时搬到温哥华岛之前，在卡伦波特村住了很短一段时间。",
            jp: "Greg Smithは18歳でバンクーバー島へ引っ越す（moving）前に、短い間カロンポート村に住んでいました。"
        }
    },
    // [0342]
    {
        id: 12,
        target: "celebrate",
        category: "本番",
        stem: "Gary Anderson was honored by family and friends at a party ________ his retirement after nearly 35 years of service.",
        options: ["celebrate", "celebrating", "celebrated", "celebration"],
        correct: "celebrating",
        explanations: {
            guide: "完整句后空格带宾语 his retirement，用现在分词 celebrating 后置修饰 party。",
            family: "celebrate (v.庆祝) | celebrating (v-ing/现在分词庆祝) | celebrated (v-ed过去式/过去分词庆祝) | celebration (n.庆祝活动)。",
            details: "空格前的句子已经成立，空格后应是修饰要素；紧接宾语 his retirement，celebrating 构成“庆祝他退休的派对”的现在分词短语。celebrated 表示被动，会变成“被庆祝的派对”且不带宾语；celebration 是名词，后面没有伴随名词。",
            cn: "加里·安德森结束了近35年的工作后，在庆祝他退休的派对上受到了家人和朋友的表彰。",
            jp: "Gary Andersonは約35年の勤務の後、退職を祝う（celebrating）パーティーで家族や友人から表彰されました。"
        }
    },
    // [0343]
    {
        id: 13,
        target: "translate",
        category: "本番",
        stem: "To apply for a patent, several countries still require that all documents ________ into their own languages.",
        options: ["translate", "are translating", "translated", "be translated"],
        correct: "be translated",
        explanations: {
            guide: "require that 从句谓语用原形，主语 documents 是被翻译的对象，用 be translated。",
            family: "translate (v.翻译) | are translating (v.现在进行时翻译) | translated (v-ed过去式/过去分词翻译) | be translated (v.被动原形被翻译)。",
            details: "空格处需要 require that 从句中的谓语；表示要求的动词后的 that 从句中谓语用原形，候选是 translate 与 be translated。主语 all documents 与 translate 处于“文件被翻译”的被动关系，所以选被动式 be translated。patent 意为“专利”。",
            cn: "在申请专利时，一些国家仍要求将所有文件翻译成该国语言。",
            jp: "特許を申請する際、いくつかの国では依然としてすべての書類が自国語に翻訳される（be translated）ことを要求しています。"
        }
    },
    // [0344]
    {
        id: 14,
        target: "receive",
        category: "本番",
        stem: "Future Software is a company that produces language learning materials for which it ________ numerous awards over the past ten years.",
        options: ["receives", "has received", "is receiving", "would receive"],
        correct: "has received",
        explanations: {
            guide: "over the past ten years 表示过去到现在的时间段，用现在完成时 has received。",
            family: "receives (v.第三人称单数收到) | has received (v.现在完成时已收到) | is receiving (v.现在进行时正在收到) | would receive (v.过去将来/虚拟会收到)。",
            details: "句末 over the past ten years 是表示从过去到现在的时间段的时间关键词，因此用现在完成时 has received；receives 与 is receiving 时态不符，would receive 是过去将来或虚拟语气形式。在 over the past 加时间段的时态问题中，现在完成时是关键。",
            cn: "Future软件是一家制作语言教材的公司，在过去10年中获得了多项奖项。",
            jp: "Future Softwareは語学教材を制作する会社で、過去10年間に数々の賞を受賞してきました（has received）。"
        }
    },
    // [0345]
    {
        id: 15,
        target: "reserve",
        category: "本番",
        stem: "The lounges on the third floor ________ for business and first-class passengers with a same-day return ticket.",
        options: ["reserved", "have been reserving", "reserving", "are reserved"],
        correct: "are reserved",
        explanations: {
            guide: "主语 The lounges 是被预订的对象，空格后无宾语，用被动语态 are reserved。",
            family: "reserved (v-ed过去式/过去分词预订) | have been reserving (v.现在完成进行时一直在预订) | reserving (v-ing/现在分词预订) | are reserved (v.被动语态被预订)。",
            details: "空格处需要主语 The lounges 的谓语动词；休息室和 reserve 之间是“被预订”的被动关系，所以选 are reserved。空格后没有作为及物动词 reserve 宾语的名词，也提示宾语已移到主语位置的被动句；reserving 不能单独作谓语。",
            cn: "3楼的休息室是为持有当日往返机票的商务舱和头等舱乘客保留的。",
            jp: "3階のラウンジは、当日往復チケットを持つビジネス客とファーストクラス客のために確保されています（are reserved）。"
        }
    },
    // [0346]
    {
        id: 16,
        target: "employ",
        category: "本番",
        stem: "________ more than 1,000 people, Sunshine Manufacturing is one of the most important businesses in the town of Bicol.",
        options: ["Employ", "Employed", "Employing", "Employment"],
        correct: "Employing",
        explanations: {
            guide: "句首分词结构与主语 Sunshine Manufacturing 是主动关系，用 Employing。",
            family: "Employ (v.原形雇用) | Employed (v-ed过去分词被雇用) | Employing (v-ing/现在分词雇用) | Employment (n.雇用/就业)。",
            details: "空格在句首且带宾语 more than 1,000 people，很可能是分词结构；把省略的主语 Sunshine Manufacturing 放回，即 Sunshine Manufacturing employs more than 1,000 people，主语与动词是主动关系，所以用现在分词 Employing。Employed 表示被动，意思不通；Employ 是原形，Employment 是名词。",
            cn: "Sunshine制造公司雇用了1000多人，是比科尔镇最重要的企业之一。",
            jp: "1,000人以上を雇用する（Employing）Sunshine Manufacturingは、Bicolの町で最も重要な企業の一つです。"
        }
    },
    // [0347]
    {
        id: 17,
        target: "refer",
        category: "本番",
        stem: "Before submitting a request, please ________ to the vacation policy printed in the employee manual.",
        options: ["refer", "referred", "referring", "to refer"],
        correct: "refer",
        explanations: {
            guide: "please 后用动词原形构成祈使句，refer to 表示“参考”。",
            family: "refer (v.原形参考) | referred (v-ed过去式/过去分词参考) | referring (v-ing/现在分词参考) | to refer (v.不定式参考)。",
            details: "please 后面的动词是原形，所以 refer 是正确答案。即使不知道单词意思，抓住去掉 -ing、-ed 后剩下的原形这一规律也能判断；没有 please 的祈使句句首以及助动词后选原形的题也频繁出现。",
            cn: "在提交申请之前，请参考员工手册中列出的休假政策。",
            jp: "申請を提出する前に、従業員マニュアルに掲載されている休暇ポリシーを参照してください（refer）。"
        }
    },
    // [0348]
    {
        id: 18,
        target: "begin",
        category: "本番",
        stem: "As Ms. Smith has already received a permit from the city, she looks forward to ________ construction of her driveway soon.",
        options: ["begin", "began", "begins", "beginning"],
        correct: "beginning",
        explanations: {
            guide: "look forward to 的 to 是介词，后接动名词 beginning。",
            family: "begin (v.原形开始) | began (v.过去式开始) | begins (v.第三人称单数开始) | beginning (v-ing/动名词开始)。",
            details: "空格前的 looks forward to 中 to 是介词，后面是动名词或名词，因此选 beginning。不要把 to 判断为不定式符号而选原形 begin；began 是过去式，begins 是第三人称单数现在时，都不能作介词宾语。",
            cn: "由于史密斯女士已经收到了城市的许可证，她期待着尽快开始建造她的车道。",
            jp: "Smithさんはすでに市から許可を受けているので、まもなく車道の建設を始めること（beginning）を楽しみにしています。"
        }
    },
    // [0349]
    {
        id: 19,
        target: "reduce",
        category: "本番",
        stem: "Apple Airways announced that it will temporarily ________ the number of weekly flights to Bangkok from June 1.",
        options: ["reduce", "reduces", "reduced", "reducing"],
        correct: "reduce",
        explanations: {
            guide: "助动词 will 后即使插入副词 temporarily，也接动词原形 reduce。",
            family: "reduce (v.原形减少) | reduces (v.第三人称单数减少) | reduced (v-ed过去式/过去分词减少) | reducing (v-ing/现在分词减少)。",
            details: "空格前有助动词 will，所以应填动词原形 reduce；reduces 是第三人称单数现在时，reduced 是过去式或过去分词，reducing 是现在分词或动名词，都不能放在助动词后面。助动词与空格之间插入修饰副词的模式频繁出现。",
            cn: "Apple航空公司宣布，将从6月1日起暂时减少每周飞往曼谷的航班。",
            jp: "Apple Airwaysは、6月1日からバンコクへの週間便数を一時的に減らす（reduce）と発表しました。"
        }
    },
    // [0350]
    {
        id: 20,
        target: "offer",
        category: "本番",
        stem: "The Tokyo Tribune ________ 50 percent off home delivery for new readers when they sign up for a year's subscription.",
        options: ["offer", "is offering", "offering", "have offered"],
        correct: "is offering",
        explanations: {
            guide: "主语 The Tokyo Tribune 是单数，唯一主谓一致的谓语是 is offering。",
            family: "offer (v.原形提供) | is offering (v.现在进行时正在提供) | offering (v-ing/现在分词提供) | have offered (v.现在完成时已提供)。",
            details: "把主语 The Tokyo Tribune 看作单数，空格处需要谓语动词；单数主语对应的谓语只有现在进行时 is offering。offer 需要三单现 s，应为 offers；offering 是现在分词或动名词；have offered 是现在完成时，若为 has offered 才是正确答案。",
            cn: "《东京论坛报》为注册年度订阅的新读者提供50%的送货上门折扣。",
            jp: "The Tokyo Tribuneは、1年間の購読に申し込む新規読者に宅配料金の50％割引を提供しています（is offering）。"
        }
    }
];
