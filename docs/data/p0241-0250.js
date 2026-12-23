// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0241-0250.js)
// 题目编号 0241-0250
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "managerial",
        pos: "形",
        ipa: "/ˌmænəˈdʒɪriəl/",
        cn: "管理的，经营的",
        jp: "管理の、経営の",
        family: "manage / manageable / manageably",
        tips: "at a managerial level 表示“在管理层级别”，冠词与名词 level 之间需要形容词。manageable 意为“可管理的”，manage 是动词，manageably 是副词。",
        desc: "She has managerial experience."
    },
    {
        word: "open",
        pos: "形",
        ipa: "/ˈoʊpən/",
        cn: "敞开的，开放的",
        jp: "開いている、開かれた",
        family: "opening / opener / opens",
        tips: "leave something open 表示“使某物保持敞开”，open 作补语。opening 可作名词“开幕、空缺”，opener 指开启工具，opens 是动词第三人称单数。",
        desc: "The door is open."
    },
    {
        word: "burning",
        pos: "名",
        ipa: "/ˈbɜːrnɪŋ/",
        cn: "燃烧",
        jp: "燃焼、燃やすこと",
        family: "burn / burned / burns",
        tips: "a way of burning X 表示“燃烧 X 的方法”，介词 of 后用动名词。burned 是过去分词，burns 是第三人称单数或名词复数。",
        desc: "Burning coal produces smoke."
    },
    {
        word: "delivery",
        pos: "名",
        ipa: "/dɪˈlɪvəri/",
        cn: "配送品，货物；配送",
        jp: "配達品、配送",
        family: "deliveries / delivers / delivering",
        tips: "all deliveries 表示“所有货物”，delivery 指配送品时是可数名词。delivers 是动词第三人称单数，delivering 是现在分词/动名词。",
        desc: "The delivery arrived this morning."
    },
    {
        word: "estimated",
        pos: "形",
        ipa: "/ˈestɪmeɪtɪd/",
        cn: "估计的，估算的",
        jp: "推定の、見積もられた",
        family: "estimate / estimates / estimating",
        tips: "an estimated 30 percent 表示“估计30%”，数字与估计之间是被动关系，用过去分词。estimate 作名词意为“估价”，estimates 是第三人称单数或名词复数。",
        desc: "The estimated cost is high."
    },
    {
        word: "valued",
        pos: "形",
        ipa: "/ˈvæljuːd/",
        cn: "估价为……的",
        jp: "評価された",
        family: "value / valuation / values",
        tips: "a deal valued at X 表示“估价为 X 的交易”，valued 是过去分词作后置定语。valuation 意为“估值”，values 是名词复数或第三人称单数。",
        desc: "The house was valued at $500,000."
    },
    {
        word: "concerning",
        pos: "介",
        ipa: "/kənˈsɜːrnɪŋ/",
        cn: "关于，涉及",
        jp: "〜に関する、〜について",
        family: "concern / concerns / concerned",
        tips: "the rules concerning X 表示“涉及 X 的规则”，concerning 是介词。concerned 意为“担忧的”，concern 可作名词“担心”或动词。",
        desc: "Rules concerning safety are strict."
    },
    {
        word: "critical",
        pos: "形",
        ipa: "/ˈkrɪtɪkl/",
        cn: "批判性的；至关重要的",
        jp: "批判的な；極めて重要な",
        family: "critic / criticized / criticism",
        tips: "be critical of X 表示“对 X 持批判态度”；critical 还有“至关重要的”之意，如 a critical issue。critic 指评论家，criticism 指批评。",
        desc: "Your support is critical."
    },
    {
        word: "initiative",
        pos: "名",
        ipa: "/ɪˈnɪʃətɪv/",
        cn: "新方案，战略，倡议",
        jp: "新たな取り組み、戦略",
        family: "initial / initially / initialization",
        tips: "growth initiative 表示“发展战略”，initiative 与前面的名词构成复合名词。initially 意为“当初”，initialization 意为“初始化”。",
        desc: "The city launched a new initiative."
    },
    {
        word: "import",
        pos: "名",
        ipa: "/ˈɪmpɔːrt/",
        cn: "进口产品，进口",
        jp: "輸入品、輸入",
        family: "Imports / Importing / Importers / Imported",
        tips: "Imports 作主语时指进口产品，是复数名词。Importers 指进口商，Importing 是动名词，Imported 是过去式/过去分词。",
        desc: "Imports rose last year."
    }
];

// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0241]
    {
        id: 1,
        target: "managerial",
        category: "練習",
        stem: "The new supervisor, who joined the company last month, will ________ a team of twelve employees working in three different offices.",
        options: ["manageable", "managerial", "manage", "manageably"],
        correct: "manage",
        explanations: {
            guide: "will 后接动词原形，宾语是 a team，选 manage（管理）。",
            family: "manageable (adj.可管理的) | managerial (adj.管理的) | manage (v.管理) | manageably (adv.可管理地)。",
            details: "will ________ a team of twelve employees 中情态动词后缺谓语原形并带宾语；形容词和副词都不能跟在 will 后带宾语。",
            cn: "上个月加入公司的新主管将管理一支在三个不同办公室工作的12人团队。",
            jp: "先月入社した新しい上司は、3つの異なるオフィスで働く12人のチームを管理（manage）します。"
        }
    },
    // [0242]
    {
        id: 2,
        target: "open",
        category: "練習",
        stem: "Unlike most museums in the area, this one is ________ to the public on Sundays and national holidays throughout the year.",
        options: ["opening", "opener", "opens", "open"],
        correct: "open",
        explanations: {
            guide: "be open to the public 表示“向公众开放”，选 open。",
            family: "opening (n./v-ing，开口/打开) | opener (n.开启工具) | opens (v.第三人称单数，打开) | open (adj.开放的)。",
            details: "this one is ________ to the public on Sundays 中空格作表语并与 to the public 搭配，需要形容词；名词和动词第三人称单数不能作表语，-ing 形式与 to the public 搭配不成立。",
            cn: "与该地区大多数博物馆不同，这家博物馆全年周日和法定节假日都向公众开放。",
            jp: "この地域のほとんどの博物館と違い、ここは日曜日と祝日も一年を通して一般に開放（open）されています。"
        }
    },
    // [0243]
    {
        id: 3,
        target: "burning",
        category: "練習",
        stem: "Residents are asked not to ________ leaves or other garden waste in their yards during the dry season, when fires can spread very quickly.",
        options: ["burned", "burn", "burns", "burning"],
        correct: "burn",
        explanations: {
            guide: "not to 后接动词原形，宾语是 leaves，选 burn（燃烧）。",
            family: "burned (v-ed过去式/过去分词) | burn (v.燃烧) | burns (v.第三人称单数) | burning (动名词，燃烧)。",
            details: "are asked not to ________ leaves or other garden waste 中不定式 to 后缺动词原形作谓语并带宾语；过去式、第三人称单数和动名词都不能进入 not to 结构。",
            cn: "要求居民在干燥季节不要在院子里焚烧树叶或其他园艺废弃物，因为此时火势蔓延很快。",
            jp: "乾燥した季節には火が急速に広がるため、住民は庭で落ち葉やその他の庭ごみを燃やさ（burn）ないよう求められています。"
        }
    },
    // [0244]
    {
        id: 4,
        target: "delivery",
        category: "練習",
        stem: "The driver is ________ packages to offices in the downtown area this afternoon, so the warehouse will be closed until he returns.",
        options: ["delivering", "deliveries", "delivery", "delivers"],
        correct: "delivering",
        explanations: {
            guide: "is 后接现在分词构成进行时，宾语是 packages，选 delivering（配送）。",
            family: "delivering (v-ing，配送) | deliveries (n.复数，货物) | delivery (n.配送品/配送) | delivers (v.第三人称单数，配送)。",
            details: "The driver is ________ packages to offices 中 is 后缺现在分词构成现在进行时并带宾语；名词不能作谓语，第三人称单数不能跟在 is 后。",
            cn: "司机今天下午正在向市中心地区的办公室配送包裹，所以仓库将关闭到他回来为止。",
            jp: "ドライバーは今日の午後、中心部のオフィスに荷物を配達（delivering）しているため、倉庫は彼が戻るまで閉まっています。"
        }
    },
    // [0245]
    {
        id: 5,
        target: "estimated",
        category: "練習",
        stem: "Before approving the project, the committee asked the contractor for an ________ of the total cost, including materials and labor.",
        options: ["estimating", "estimated", "estimates", "estimate"],
        correct: "estimate",
        explanations: {
            guide: "an ________ of the total cost 中冠词后需要名词，选 estimate（估价）。",
            family: "estimating (v-ing，估算) | estimated (adj./v-ed，估计的) | estimates (v.第三人称单数/名词复数) | estimate (n.估价/估计)。",
            details: "asked the contractor for an ________ of the total cost 中 an 后缺名词中心词，of 说明估价对象；形容词不能单独作中心词，复数形式与 an 不合，-ing 形式表示动作过程，与 for an 的搭配不成立。",
            cn: "在批准该项目之前，委员会要求承包商提供包括材料和人工在内的总成本估价。",
            jp: "プロジェクトを承認する前に、委員会は請負業者に材料費と人件費を含む総費用の見積もり（estimate）を求めました。"
        }
    },
    // [0246]
    {
        id: 6,
        target: "valued",
        category: "練習",
        stem: "The ________ of the company's shares rose sharply after it announced record profits for the third quarter in a row.",
        options: ["valued", "valuation", "value", "values"],
        correct: "value",
        explanations: {
            guide: "The ________ of the shares 中冠词后需要名词作主语，选 value（价值）。",
            family: "valued (v-ed，估价为……的) | valuation (n.估值) | value (n.价值) | values (n.复数，价值)。",
            details: "The ________ of the company's shares rose sharply 中空格作主语中心词，of 说明所属；valuation 指估值行为或结果，与 rose sharply 的搭配不如 value 自然，此处需要表示股价价值的名词，过去分词和复数形式也不能作单数主语中心词。",
            cn: "在连续第三个季度宣布创纪录利润后，该公司股票的价值大幅上涨。",
            jp: "3四半期連続で過去最高の利益を発表した後、その会社の株式の価値（value）は急上昇しました。"
        }
    },
    // [0247]
    {
        id: 7,
        target: "concerning",
        category: "練習",
        stem: "Parents were ________ about the safety of the playground equipment after two children were injured there last month.",
        options: ["concern", "concerned", "concerning", "concerns"],
        correct: "concerned",
        explanations: {
            guide: "be concerned about 表示“对……感到担忧”，选 concerned。",
            family: "concern (n./v.担心/使担心) | concerned (adj.担忧的) | concerning (prep.关于) | concerns (n.复数/第三人称单数)。",
            details: "Parents were ________ about the safety... 中空格作表语并与 about 搭配，需要形容词；介词不能作表语，名词和动词第三人称单数也不能进入 were ________ about 结构。",
            cn: "上个月有两名儿童在游乐场受伤后，家长们对游乐设备的安全感到担忧。",
            jp: "先月2人の子供がそこでけがをした後、保護者たちは遊具の安全性を心配（concerned）していました。"
        }
    },
    // [0248]
    {
        id: 8,
        target: "critical",
        category: "練習",
        stem: "The mayor's plan received strong ________ from residents who were worried about the cost of building a new stadium.",
        options: ["critic", "critical", "criticism", "criticized"],
        correct: "criticism",
        explanations: {
            guide: "received strong ________ from... 中形容词后需要名词作宾语，选 criticism（批评）。",
            family: "critic (n.评论家) | critical (adj.批判性的) | criticism (n.批评) | criticized (v-ed，被批评)。",
            details: "received strong ________ from residents 中 strong 后缺名词中心词，from 说明批评来源；指人的名词与 strong 搭配语义不合，形容词和过去分词不能作 received 的宾语中心词。",
            cn: "市长的计划受到了担心新体育场建设成本的居民的强烈批评。",
            jp: "市長の計画は、新しいスタジアムの建設費を心配する住民から強い批判（criticism）を受けました。"
        }
    },
    // [0249]
    {
        id: 9,
        target: "initiative",
        category: "練習",
        stem: "The ________ cost of installing the new system was high, but the company expects to save money on maintenance in the long run.",
        options: ["initial", "initiative", "initially", "initialization"],
        correct: "initial",
        explanations: {
            guide: "The ________ cost 中空格修饰名词 cost，需要形容词，选 initial（最初的）。",
            family: "initial (adj.最初的) | initiative (n.新方案/战略) | initially (adv.当初) | initialization (n.初始化)。",
            details: "The ________ cost of installing the new system 中空格作定语，后文 but 引出长期节省，形成最初与长期的对比，需要表示“最初的”形容词；名词作定语语义不合，副词不能修饰名词。",
            cn: "安装新系统的初始成本很高，但公司预计从长远来看可以节省维护费用。",
            jp: "新しいシステムを導入する初期（initial）費用は高かったが、会社は長期的にはメンテナンス費を節約できると見込んでいます。"
        }
    },
    // [0250]
    {
        id: 10,
        target: "import",
        category: "練習",
        stem: "________ who bring electronic goods into the country must pay the new tax, which takes effect at the beginning of next month.",
        options: ["Importing", "Imported", "Imports", "Importers"],
        correct: "Importers",
        explanations: {
            guide: "空格作主语并由 who 引导定语从句，指人，选 Importers（进口商）。",
            family: "Importing (动名词，进口) | Imported (v-ed，进口的) | Imports (n.复数，进口产品) | Importers (n.复数，进口商)。",
            details: "________ who bring electronic goods into the country must pay the new tax 中 who 从句的先行词必须是人，且谓语 bring 是复数形式；指产品的名词不能作 who 的先行词，动名词和过去分词也不能作指人的主语。",
            cn: "将电子产品带入该国的进口商必须缴纳下月初生效的新税。",
            jp: "電子製品を国内に持ち込む輸入業者（Importers）は、来月初めに施行される新しい税金を払わなければなりません。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0241]
    {
        id: 11,
        target: "managerial",
        category: "本番",
        stem: "The ideal candidate for the position will require at least 10 years of work experience in human resources at a ________ level.",
        options: ["manage", "manageable", "manageably", "managerial"],
        correct: "managerial",
        explanations: {
            guide: "空格在冠词和名词之间，需要形容词；at a managerial level 表示“在管理层级别”，选 managerial。",
            family: "manage (v.管理) | manageable (adj.可管理的) | manageably (adv.可管理地) | managerial (adj.管理的)。",
            details: "at a ________ level 中空格修饰 level，且前文说的是人事方面至少10年工作经验，需要表示“管理层”的形容词；表示“可管理的”形容词与 level 搭配语义不通，动词和副词不能修饰名词。",
            cn: "这个职位的最佳人选必须至少具备10年人事管理层工作经验。",
            jp: "その職の理想的な候補者は、人事分野で管理職レベル（managerial）の職務経験が少なくとも10年必要です。"
        }
    },
    // [0242]
    {
        id: 12,
        target: "open",
        category: "本番",
        stem: "To ventilate your home during the summer, windows and internal doors should be left ________ overnight in a secure manner.",
        options: ["open", "opening", "opener", "opens"],
        correct: "open",
        explanations: {
            guide: "leave O C 表示“将 O 保持 C 的状态”，被动形式中空格作补语，选形容词 open（敞开的）。",
            family: "open (adj.敞开的) | opening (n./v-ing，开口/打开) | opener (n.开启工具) | opens (v.第三人称单数，打开)。",
            details: "windows and internal doors should be left ________ overnight 中 left 后缺补语说明门窗保持的状态；现在分词表示正在打开的动作，语义不合，名词和动词第三人称单数不能作补语。ventilate 意为“使通风”。",
            cn: "如果想在夏天给房子通风，建议在晚上做好安全措施后，将窗户和室内的门保持敞开状态即可。",
            jp: "夏に家を換気するために、夜間は安全な方法で窓と室内のドアを開けたまま（open）にしておくべきです。"
        }
    },
    // [0243]
    {
        id: 13,
        target: "burning",
        category: "本番",
        stem: "Scientists at Warsaw's Central Laboratory have been trying to find cleaner ways of ________ coal.",
        options: ["burn", "burned", "burning", "burns"],
        correct: "burning",
        explanations: {
            guide: "a way of doing X 表示“做 X 的方法”，介词 of 后用动名词，选 burning（燃烧）。",
            family: "burn (v./n.燃烧/烧伤) | burned (v-ed过去式/过去分词) | burning (动名词，燃烧) | burns (v.第三人称单数/名词复数)。",
            details: "find cleaner ways of ________ coal 中 of 后缺宾语且后面接名词 coal，需要动名词构成 of burning coal；过去分词表示被燃烧，与 ways of 的搭配不成立，动词形式不能作介词宾语。coal 意为“煤炭”。",
            cn: "华沙中心研究所的科学家们一直在尝试寻找产生污染较少的燃烧煤炭方式。",
            jp: "ワルシャワ中央研究所の科学者たちは、石炭を燃やす（burning）よりクリーンな方法を見つけようとしています。"
        }
    },
    // [0244]
    {
        id: 14,
        target: "delivery",
        category: "本番",
        stem: "All ________ must be picked up from the storage room at least one hour before the store opens.",
        options: ["delivery", "deliveries", "delivers", "delivering"],
        correct: "deliveries",
        explanations: {
            guide: "空格作主语，all 修饰可数名词复数，选 deliveries（货物）。",
            family: "delivery (n.配送品/配送) | deliveries (n.复数，货物) | delivers (v.第三人称单数，配送) | delivering (v-ing/动名词，配送)。",
            details: "All ________ must be picked up 中空格作主语，delivery 在此处指配送品，是可数名词，all 后需要复数形式；单数形式与 all 不合，动词形式不能作主语。",
            cn: "在开店的至少一个小时之前，所有货物必须从仓库中取出来。",
            jp: "すべての配達品（deliveries）は、店が開く少なくとも1時間前に倉庫から取り出さなければなりません。"
        }
    },
    // [0245]
    {
        id: 15,
        target: "estimated",
        category: "本番",
        stem: "A survey shows that only an ________ 30 percent of the workforce in the textile industry is female.",
        options: ["estimate", "estimates", "estimated", "estimating"],
        correct: "estimated",
        explanations: {
            guide: "空格修饰后面的数词加名词，30 percent 是被估计的一方，用过去分词，选 estimated（估计的）。",
            family: "estimate (v./n.估算/估价) | estimates (v.第三人称单数/名词复数) | estimated (adj./v-ed，估计的) | estimating (v-ing，估算)。",
            details: "only an ________ 30 percent of the workforce 中空格作定语，estimate 与 30 percent 之间是被动关系，故用过去分词；现在分词表示主动估算，与数字的关系不合，动词和名词形式不能在此作定语。",
            cn: "一项调查显示，纺织业中估计只有30%的劳动力是女性。",
            jp: "調査によると、繊維産業の労働力のうち女性は推定（estimated）30パーセントにすぎません。"
        }
    },
    // [0246]
    {
        id: 16,
        target: "valued",
        category: "本番",
        stem: "Nishiwaki Corporation has been acquired by Blue Ocean Electronics in a deal ________ at 1 billion yen.",
        options: ["value", "valued", "valuation", "values"],
        correct: "valued",
        explanations: {
            guide: "a deal valued at X 表示“估价为 X 的交易”，空格作后置定语，选 valued。",
            family: "value (n./v.价值/估价) | valued (v-ed，估价为……的) | valuation (n.估值) | values (n.复数/第三人称单数)。",
            details: "in a deal ________ at 1 billion yen 中空格修饰 deal，相当于 which was valued at...，交易是被估价的一方，需要过去分词；名词 value 后应接 of 加金额，valuation 和 values 不能作后置定语接 at。",
            cn: "蓝海电子以10亿日元的价格收购了西胁基公司。",
            jp: "西脇コーポレーションは、10億円と評価された（valued）取引でブルーオーシャン・エレクトロニクスに買収されました。"
        }
    },
    // [0247]
    {
        id: 17,
        target: "concerning",
        category: "本番",
        stem: "The rules ________ employee use of company-owned mobile phones are outlined in the employee handbook.",
        options: ["concerning", "concern", "concerns", "concerned"],
        correct: "concerning",
        explanations: {
            guide: "the rules concerning X 表示“涉及 X 的规则”，介词连接前后名词，选 concerning。",
            family: "concerning (prep.关于) | concern (n./v.担心/使担心) | concerns (n.复数/第三人称单数) | concerned (adj.担忧的)。",
            details: "The rules ________ employee use of company-owned mobile phones are outlined... 中主语是 rules，谓语是 are outlined，空格需要连接 rules 与 employee use 的介词；动词形式会使句子多出谓语，表示担忧的形容词不能接名词宾语。outline 意为“说明要点”。",
            cn: "员工手册中概述了有关员工使用公司专有手机的相关规定。",
            jp: "会社所有の携帯電話の従業員による使用に関する（concerning）規則は、従業員ハンドブックに概説されています。"
        }
    },
    // [0248]
    {
        id: 18,
        target: "critical",
        category: "本番",
        stem: "Factory workers were ________ of the company for its failure to keep them informed about the shutdown plans.",
        options: ["critical", "critic", "criticized", "criticism"],
        correct: "critical",
        explanations: {
            guide: "be critical of X 表示“对 X 持批判态度”，选 critical（批判性的）。",
            family: "critical (adj.批判性的) | critic (n.评论家) | criticized (v-ed，被批评) | criticism (n.批评)。",
            details: "Factory workers were ________ of the company 中空格作表语并与 of 搭配，工人是发出批评的一方，需要形容词 critical；criticized 表示被批评，句型应为 be criticized for/by，单数名词与复数主语不合，名词 criticism 不能作表语接 of。",
            cn: "工厂的工人谴责公司没有及时向他们通报停业计划。",
            jp: "工場の労働者たちは、閉鎖計画について知らせなかったことで会社を批判（critical）していました。"
        }
    },
    // [0249]
    {
        id: 19,
        target: "initiative",
        category: "本番",
        stem: "FastLine Computers opened 10 call centers last year and plans to add another 10 this year as part of its growth ________.",
        options: ["initial", "initially", "initiative", "initialization"],
        correct: "initiative",
        explanations: {
            guide: "growth initiative 构成复合名词，表示“发展战略”，选 initiative。",
            family: "initial (adj./n.最初的/首字母) | initially (adv.当初) | initiative (n.新方案/战略) | initialization (n.初始化)。",
            details: "as part of its growth ________ 中空格与 growth 构成复合名词作 of 的宾语，需要名词 initiative；副词通常位于句首或动词前后，不能作宾语中心词，形容词和表示初始化的名词与 growth 搭配语义不通。",
            cn: "FastLine 电脑公司去年开设了10个呼叫中心，并计划今年再增设10个，作为其发展战略的一部分。",
            jp: "ファストライン・コンピューターズは昨年10のコールセンターを開設し、成長戦略（initiative）の一環として今年さらに10を追加する計画です。"
        }
    },
    // [0250]
    {
        id: 20,
        target: "import",
        category: "本番",
        stem: "________ to the state from Europe consist of food and beverages despite the large farming industry that exists here.",
        options: ["Imports", "Importing", "Importers", "Imported"],
        correct: "Imports",
        explanations: {
            guide: "空格作主语，谓语 consist 是复数形式，且指进口的产品，选 Imports。",
            family: "Imports (n.复数，进口产品) | Importing (动名词，进口) | Importers (n.复数，进口商) | Imported (v-ed，进口的)。",
            details: "________ to the state from Europe consist of food and beverages 中空格作主语，consist 没有第三人称单数 s，说明主语是复数名词；指进口商的名词与 consist of food and beverages 语义不合，动名词作主语应与单数谓语搭配，过去分词不能作主语。",
            cn: "尽管这里的农业规模很大，但还是会从欧洲进口食品和饮料。",
            jp: "ここには大規模な農業があるにもかかわらず、ヨーロッパからの輸入品（Imports）は食品と飲料から成っています。"
        }
    }
];
