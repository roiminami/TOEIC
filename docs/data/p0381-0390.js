// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0381-0390.js)
// 题目编号 0381-0390
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "request",
        pos: "动",
        ipa: "/rɪˈkwest/",
        cn: "要求，请求",
        jp: "要求する、要請する",
        family: "requested / requesting / requests",
        tips: "an option to request higher quality prints（要求更高质量打印的选项）中不定式作 option 的后置定语。requesting 表示主动进行要求，与 option 之间不存在主动关系。",
        desc: "Please request a copy from the office."
    },
    {
        word: "purchase",
        pos: "动",
        ipa: "/ˈpɜːrtʃəs/",
        cn: "购买",
        jp: "購入する",
        family: "purchased / purchases / purchasing",
        tips: "It is recommended that customers purchase... 中表示建议的 that 从句用动词原形，与主语单复数和时态无关。purchases 带三单现 s，不符合虚拟语气。",
        desc: "Customers can purchase tickets online."
    },
    {
        word: "perform",
        pos: "动",
        ipa: "/pərˈfɔːrm/",
        cn: "执行；运营（航班）",
        jp: "行う、運航する",
        family: "performed / performing / performance",
        tips: "approval to perform daily flights（运营每日航班的许可）中不定式作 approval 的后置定语。performance 是名词，不能直接带宾语 daily flights。",
        desc: "The airline will perform daily flights."
    },
    {
        word: "conduct",
        pos: "动",
        ipa: "/kənˈdʌkt/",
        cn: "进行（研究、调查）",
        jp: "実施する、行う",
        family: "conducted / conducting / conducts",
        tips: "conduct extensive research 表示进行广泛研究。主语 Sophie Reid 是第三人称单数且后接宾语，用现在完成时 has conducted。",
        desc: "They conducted a survey last year."
    },
    {
        word: "equip",
        pos: "动",
        ipa: "/ɪˈkwɪp/",
        cn: "装备，配备",
        jp: "装備する、備える",
        family: "equipped / equipping / equips",
        tips: "be equipped with X 表示配备 X，是高频表达。空格后没有 equip 的宾语，所以用被动语态的过去分词 equipped。",
        desc: "The car is equipped with air bags."
    },
    {
        word: "publish",
        pos: "动",
        ipa: "/ˈpʌblɪʃ/",
        cn: "发表，出版",
        jp: "発表する、出版する",
        family: "published / publishing / publishes",
        tips: "Study results published earlier this year 中 published 是过去分词作后置定语，results 是被发表的一方。publishing 表示主动发表，句意不通。",
        desc: "The results were published in May."
    },
    {
        word: "create",
        pos: "动",
        ipa: "/kriˈeɪt/",
        cn: "创造，制作",
        jp: "作る、創造する",
        family: "created / creating / creation",
        tips: "be known for creating shoes 中介词 for 后用动名词 creating 并带宾语 shoes。creation 是名词，不能直接与 shoes 相连。",
        desc: "She creates shoes for athletes."
    },
    {
        word: "distribute",
        pos: "动",
        ipa: "/dɪˈstrɪbjuːt/",
        cn: "分发，分配",
        jp: "配布する、分配する",
        family: "distributed / distributing / distribution",
        tips: "Copies will be distributed 表示复印件将被分发。主语 Copies 是被分发的一方，句末 by the end of this week 提示将来时。",
        desc: "Copies will be distributed tomorrow."
    },
    {
        word: "modify",
        pos: "动",
        ipa: "/ˈmɑːdɪfaɪ/",
        cn: "修改",
        jp: "修正する、変更する",
        family: "modified / modifying / modification",
        tips: "suggest that the design be modified 中表示提议的 that 从句用动词原形，被动形式是 be modified，可理解为省略了 should。",
        desc: "Please modify the design."
    },
    {
        word: "halt",
        pos: "动",
        ipa: "/hɔːlt/",
        cn: "使停止，暂停",
        jp: "止める、停止する",
        family: "halted / halting / halts",
        tips: "production will be halted 表示生产将被暂停。halt 既可作及物动词也可作不及物动词；主语 production 是单数，谓语要用单数形式。",
        desc: "Production will be halted next week."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0381]
    {
        id: 1,
        target: "request",
        category: "練習",
        stem: "________ higher quality prints from the supplier, the manager explained that the current samples were too blurry for the catalog.",
        options: ["requesting", "request", "requested", "to request"],
        correct: "requesting",
        explanations: {
            guide: "句首分词结构说明经理的动作并带宾语，选现在分词 requesting（要求）。",
            family: "requesting (v-ing现在分词/动名词要求) | request (v./n.要求/请求) | requested (v-ed过去式/过去分词要求) | to request (不定式要求)。",
            details: "空格位于句首并以逗号与主句隔开，后接宾语 higher quality prints，逻辑主语是主句主语 the manager，主动关系用现在分词；动词原形和不定式不能作分词结构，过去分词表示被动，与经理主动提出要求不合。",
            cn: "经理向供应商要求更高质量的印刷品，并解释说目前的样品太模糊，不能用于目录。",
            jp: "マネージャーは仕入先により高品質な印刷物を求め（requesting）、現在の見本はカタログにはぼやけすぎていると説明しました。"
        }
    },
    // [0382]
    {
        id: 2,
        target: "purchase",
        category: "練習",
        stem: "Each customer who ________ snow tires in November will receive a free inspection before the winter season begins.",
        options: ["purchased", "purchases", "purchase", "had purchased"],
        correct: "purchases",
        explanations: {
            guide: "who 指代单数主语 Each customer 且叙述一般情况，选三单现 purchases（购买）。",
            family: "purchased (v-ed过去式/过去分词购买) | purchases (v.第三人称单数购买) | purchase (v./n.购买) | had purchased (过去完成时购买)。",
            details: "Each customer who ________ snow tires 中 who 从句缺谓语，先行词是单数 Each customer，主句 will receive 表示将来安排，从句叙述一般条件，用一般现在时第三人称单数；原形与单数主语不一致，过去时和过去完成时与时间关系不合。",
            cn: "每位在11月购买雪地轮胎的顾客都将在冬季开始前获得一次免费检查。",
            jp: "11月にスタッドレスタイヤを購入する（purchases）顧客は全員、冬が始まる前に無料点検を受けられます。"
        }
    },
    // [0383]
    {
        id: 3,
        target: "perform",
        category: "練習",
        stem: "Swan Air, ________ daily flights between the two cities since May, plans to add a weekend route next spring.",
        options: ["performance", "perform", "performing", "to perform"],
        correct: "performing",
        explanations: {
            guide: "主句谓语是 plans，空格作插入的分词结构说明航空公司，选 performing（运营）。",
            family: "performance (n.表现/演出) | perform (v.执行/运营) | performing (v-ing现在分词/动名词运营) | to perform (不定式运营)。",
            details: "Swan Air, ________ daily flights..., plans to add... 中主句成分已完整，空格部分是补充说明主语的插入结构并带宾语 daily flights，主动关系用现在分词；名词不能带宾语，动词原形和不定式会使结构不完整。",
            cn: "Swan 航空自5月起运营两座城市之间的每日航班，计划明年春天增加一条周末航线。",
            jp: "5月から両都市間で毎日運航している（performing）Swan航空は、来春に週末路線を追加する計画です。"
        }
    },
    // [0384]
    {
        id: 4,
        target: "conduct",
        category: "練習",
        stem: "Sophie Reid, ________ extensive research on historical sites, will present her findings at the conference next month.",
        options: ["has conducted", "conducting", "have conducted", "will be conducted"],
        correct: "conducting",
        explanations: {
            guide: "主句谓语是 will present，空格作分词结构补充说明主语，选 conducting（进行）。",
            family: "has conducted (现在完成时进行) | conducting (v-ing现在分词/动名词进行) | have conducted (现在完成时进行) | will be conducted (将来被动语态被进行)。",
            details: "Sophie Reid, ________ extensive research..., will present... 中空格部分位于主语与谓语之间作插入修饰并带宾语 extensive research，主动关系用现在分词；完成时和将来被动形式都是谓语形式，会与 will present 冲突。",
            cn: "索菲·里德正在对历史遗迹进行广泛研究，下个月将在会议上发表她的研究结果。",
            jp: "史跡について広範な研究を行っている（conducting）Sophie Reid氏は、来月会議で研究結果を発表します。"
        }
    },
    // [0385]
    {
        id: 5,
        target: "equip",
        category: "練習",
        stem: "The company is ________ its new sports cars with safety technologies that were developed over the past three years.",
        options: ["equipped", "equips", "equip", "equipping"],
        correct: "equipping",
        explanations: {
            guide: "is 后接宾语 its new sports cars，构成现在进行时，选 equipping（配备）。",
            family: "equipped (v-ed过去式/过去分词配备) | equips (v.第三人称单数配备) | equip (v.配备) | equipping (v-ing现在分词/动名词配备)。",
            details: "The company is ________ its new sports cars with... 中 is 后缺现在分词构成进行时，空格后有宾语 its new sports cars，说明是主动语态；过去分词构成被动时不能再带宾语，原形和三单现不能与 is 组合。",
            cn: "该公司正在为其新款跑车配备过去三年开发的安全技术。",
            jp: "その会社は過去3年間に開発された安全技術を新しいスポーツカーに装備しています（equipping）。"
        }
    },
    // [0386]
    {
        id: 6,
        target: "publish",
        category: "練習",
        stem: "The journal, ________ study results every month, is read by managers in many industries.",
        options: ["published", "publishing", "were published", "will be published"],
        correct: "publishing",
        explanations: {
            guide: "主句谓语是 is read，空格作分词结构说明期刊，选 publishing（发表）。",
            family: "published (v-ed过去式/过去分词发表) | publishing (v-ing现在分词/动名词发表) | were published (过去被动语态被发表) | will be published (将来被动语态被发表)。",
            details: "The journal, ________ study results every month, is read... 中空格部分是插入的分词结构并带宾语 study results，期刊是发表的一方，主动关系用现在分词；过去分词表示被动且不能带宾语，被动谓语形式会与 is read 冲突。",
            cn: "这本每月发表研究结果的期刊被许多行业的管理者阅读。",
            jp: "毎月研究結果を発表している（publishing）その雑誌は、多くの業界の管理職に読まれています。"
        }
    },
    // [0387]
    {
        id: 7,
        target: "create",
        category: "練習",
        stem: "The ________ of shoes for professional athletes requires materials that are both light and durable.",
        options: ["creating", "creates", "creation", "create"],
        correct: "creation",
        explanations: {
            guide: "The ________ of shoes 中冠词后需要名词作主语，选 creation（制作）。",
            family: "creating (v-ing现在分词/动名词制作) | creates (v.第三人称单数制作) | creation (n.创造/制作) | create (v.制作)。",
            details: "The ________ of shoes... requires materials 中空格是主语中心词，后接 of 说明对象，需要名词；动词形式不能作主语中心词，creating 作动名词时应直接带宾语 shoes 而不是接 of shoes 的结构在此不如名词自然。",
            cn: "为职业运动员制作鞋子需要既轻便又耐用的材料。",
            jp: "プロ選手向けの靴の制作（creation）には、軽くて丈夫な素材が必要です。"
        }
    },
    // [0388]
    {
        id: 8,
        target: "distribute",
        category: "練習",
        stem: "Staff members ________ copies of the presentation materials to all departments this morning so that everyone can review them before lunch.",
        options: ["will be distributed", "have been distributed", "are distributing", "will distribute"],
        correct: "are distributing",
        explanations: {
            guide: "主语 Staff members 是复数且时间是 this morning 正在进行，选 are distributing（正在分发）。",
            family: "will be distributed (将来被动语态被分发) | have been distributed (现在完成被动语态已被分发) | are distributing (现在进行时分发) | will distribute (将来时分发)。",
            details: "Staff members ________ copies... this morning 中空格后有宾语 copies，说明主语是分发的一方，主动语态；this morning 与 so that 目的从句提示正在进行，用现在进行时；被动形式不能带宾语，将来时与正在进行的语境不合。",
            cn: "工作人员今天上午正在向所有部门分发演示材料复印件，以便每个人能在午餐前查看。",
            jp: "スタッフは今朝、全員が昼食前に確認できるよう、プレゼン資料のコピーを全部門に配布しています（are distributing）。"
        }
    },
    // [0389]
    {
        id: 9,
        target: "modify",
        category: "練習",
        stem: "The design team ________ the packaging design this week in order to improve the product image before the launch.",
        options: ["be modified", "were modified", "will modify", "is modifying"],
        correct: "is modifying",
        explanations: {
            guide: "this week 提示正在进行且空格后有宾语，选 is modifying（正在修改）。",
            family: "be modified (被动原形被修改) | were modified (过去被动语态被修改) | will modify (将来时修改) | is modifying (现在进行时修改)。",
            details: "The design team ________ the packaging design this week 中主语是单数集合名词 team，空格后有宾语 the packaging design，说明主动语态；this week 表示本周正在进行，用现在进行时；被动形式不能带宾语，将来时与 this week 的进行语境不合。",
            cn: "设计团队本周正在修改包装设计，以便在上市前改善产品形象。",
            jp: "デザインチームは発売前に製品イメージを改善するため、今週パッケージデザインを修正しています（is modifying）。"
        }
    },
    // [0390]
    {
        id: 10,
        target: "halt",
        category: "練習",
        stem: "The manager requested that production ________ from March 31 to April 7 while routine maintenance is carried out.",
        options: ["halt", "to halt", "will be halted", "have been halted"],
        correct: "halt",
        explanations: {
            guide: "requested that 从句中用动词原形，选 halt（暂停）。",
            family: "halt (v.使停止/停止) | to halt (不定式暂停) | will be halted (将来被动语态被暂停) | have been halted (现在完成被动语态已被暂停)。",
            details: "requested that production ________ from March 31... 中表示要求的 that 从句谓语用动词原形，与主语单复数和时态无关；不定式不能作从句谓语，将来被动和现在完成被动不符合虚拟语气规则。",
            cn: "经理要求在进行例行维护期间，3月31日至4月7日暂停生产。",
            jp: "マネージャーは定期メンテナンスの間、3月31日から4月7日まで生産を停止するよう（halt）求めました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0381]
    {
        id: 11,
        target: "request",
        category: "本番",
        stem: "The new software provides users with an option ________ higher quality prints although it takes substantially longer.",
        options: ["request", "to request", "requested", "requesting"],
        correct: "to request",
        explanations: {
            guide: "option 后用不定式作后置定语，选 to request（要求）。",
            family: "request (v./n.要求/请求) | to request (不定式要求) | requested (v-ed过去式/过去分词要求) | requesting (v-ing现在分词/动名词要求)。",
            details: "an option ________ higher quality prints 中空格后有名词宾语，不定式作 option 的后置定语，构成追求更高质量印刷的选项；现在分词表示选项与要求存在主动关系，句意不通，原形和过去分词也不能作后置定语带宾语。",
            cn: "新软件为用户提供了一种选项，虽然需要大量的时间，但能获得更高的印刷质量。",
            jp: "新しいソフトウェアは、かなり時間がかかるものの、より高品質な印刷を要求できる（to request）オプションをユーザーに提供します。"
        }
    },
    // [0382]
    {
        id: 12,
        target: "purchase",
        category: "本番",
        stem: "It is recommended that customers ________ snow tires in November as stock is often quite limited by early December.",
        options: ["purchase", "purchased", "purchases", "had purchased"],
        correct: "purchase",
        explanations: {
            guide: "recommended that 从句用动词原形，选 purchase（购买）。与第31题相同，表示重要性和愿望的形容词后的 that 从句用虚拟语气现在时。",
            family: "purchase (v./n.购买) | purchased (v-ed过去式/过去分词购买) | purchases (v.第三人称单数购买) | had purchased (过去完成时购买)。",
            details: "It is recommended that customers ________ snow tires 中 that 从句谓语与主语单复数和时态无关，用动词原形；purchases 带三单现 s，主谓不一致，过去时和过去完成时填入后句意不通。表示重要性的形容词还有 important、essential 等。",
            cn: "12月上旬往往库存非常有限，建议在11月中购买雪地轮胎。",
            jp: "12月初めには在庫がかなり限られることが多いため、11月にスタッドレスタイヤを購入することが（purchase）推奨されます。"
        }
    },
    // [0383]
    {
        id: 13,
        target: "perform",
        category: "本番",
        stem: "Swan Air has received approval ________ daily flights between St. Petersburg and Brussels starting in May.",
        options: ["perform", "to perform", "performing", "performance"],
        correct: "to perform",
        explanations: {
            guide: "approval 后用不定式作后置定语，选 to perform（运营）。",
            family: "perform (v.执行/运营) | to perform (不定式运营) | performing (v-ing现在分词/动名词运营) | performance (n.表现/演出)。",
            details: "approval ________ daily flights 中不定式带宾语 daily flights 作 approval 的后置定语，构成为了每天运营的许可；现在分词会表示许可使航班每天运营，许可成为分词的逻辑主语，句意不通，名词和原形也不能作后置定语带宾语。",
            cn: "Swan 航空公司已获得许可，从5月开始在圣彼得堡和布鲁塞尔之间运营每日航班。",
            jp: "Swan航空は5月からサンクトペテルブルクとブリュッセル間で毎日運航する（to perform）許可を受けました。"
        }
    },
    // [0384]
    {
        id: 14,
        target: "conduct",
        category: "本番",
        stem: "Sophie Reid, one of the professors at Glasgow College, ________ extensive research of historical sites in Scotland.",
        options: ["have conducted", "conducting", "will be conducted", "has conducted"],
        correct: "has conducted",
        explanations: {
            guide: "主语 Sophie Reid 是第三人称单数且后接宾语，选现在完成时 has conducted（进行了）。",
            family: "have conducted (现在完成时进行) | conducting (v-ing现在分词/动名词进行) | will be conducted (将来被动语态被进行) | has conducted (现在完成时进行)。",
            details: "Sophie Reid, one of the professors..., ________ extensive research 中空格需要与第三人称单数主语对应的谓语动词，空格后有宾语 extensive research，说明主动语态；have conducted 主谓不一致，conducting 不是谓语形式，将来被动语态与后接宾语矛盾。",
            cn: "格拉斯哥学院的一位教授索菲·里德对苏格兰的历史遗迹进行了广泛的研究。",
            jp: "グラスゴーカレッジの教授の一人であるSophie Reid氏は、スコットランドの史跡について広範な研究を行いました（has conducted）。"
        }
    },
    // [0385]
    {
        id: 15,
        target: "equip",
        category: "本番",
        stem: "Legrand Auto's new sports car is ________ with technologies designed to keep its occupants comfortable and safe.",
        options: ["equip", "equipped", "equipping", "equips"],
        correct: "equipped",
        explanations: {
            guide: "is 后接 with 且无宾语，用被动语态过去分词 equipped（配备）。be equipped with X 是重要表达。",
            family: "equip (v.配备) | equipped (v-ed过去式/过去分词配备) | equipping (v-ing现在分词/动名词配备) | equips (v.第三人称单数配备)。",
            details: "sports car is ________ with technologies 中与 is 组合的是过去分词或现在分词，空格后没有及物动词 equip 的名词宾语，所以构成被动语态的过去分词正确；原形和三单现不能与 is 组合成谓语。occupant 意为乘客。",
            cn: "罗格朗汽车公司的新跑车搭载了保证乘坐者舒适安全的技术。",
            jp: "Legrand Autoの新しいスポーツカーには、乗員を快適で安全に保つよう設計された技術が装備されています（equipped）。"
        }
    },
    // [0386]
    {
        id: 16,
        target: "publish",
        category: "本番",
        stem: "Study results ________ earlier this year indicated that candidates with lower-pitched voices may have an edge in a job interview.",
        options: ["will be published", "were published", "published", "publishing"],
        correct: "published",
        explanations: {
            guide: "主句谓语是 indicated，空格用过去分词 published（发表的）修饰 results。",
            family: "will be published (将来被动语态被发表) | were published (过去被动语态被发表) | published (v-ed过去式/过去分词发表) | publishing (v-ing现在分词/动名词发表)。",
            details: "Study results ________ earlier this year indicated that... 中与主语对应的谓语动词 indicated 已经存在，空格填修饰主语的分词；调查结果是被发表的一方，所以表示被动的过去分词正确，publishing 表示结果是发表的主动方，句意不通。edge 意为优势。",
            cn: "今年早些时候公布的调查结果显示，声音较低沉的应聘者在求职面试中更有优势。",
            jp: "今年初めに発表された（published）調査結果は、声の低い候補者が就職面接で有利になる可能性を示しました。"
        }
    },
    // [0387]
    {
        id: 17,
        target: "create",
        category: "本番",
        stem: "Diego Garcia is a fashion entrepreneur whose firm is known for ________ shoes well-suited to professional athletes.",
        options: ["create", "creation", "creates", "creating"],
        correct: "creating",
        explanations: {
            guide: "介词 for 后用动名词 creating（制作）并带宾语 shoes。",
            family: "create (v.制作) | creation (n.创造/制作) | creates (v.第三人称单数制作) | creating (v-ing现在分词/动名词制作)。",
            details: "known for ________ shoes 中空格前有介词 for，空格处需要作其宾语的名词或动名词，把 shoes 作为宾语的动名词填入句意通顺；creation 不直接与 shoes 相连，需要介词在中间，动词原形和三单现不能作介词宾语。well-suited 意为合适的。",
            cn: "迭戈·加西亚是一位时尚界的企业家，他的公司以制作最适合职业运动员的鞋子而闻名。",
            jp: "Diego Garcia氏はファッション起業家で、その会社はプロ選手に適した靴を作ること（creating）で知られています。"
        }
    },
    // [0388]
    {
        id: 18,
        target: "distribute",
        category: "本番",
        stem: "Copies of Mr. Sato's presentation materials ________ to all department staff by the end of this week.",
        options: ["have been distributed", "will distribute", "are distributing", "will be distributed"],
        correct: "will be distributed",
        explanations: {
            guide: "Copies 是被分发的一方且 by the end of this week 提示将来，选 will be distributed（将被分发）。",
            family: "have been distributed (现在完成被动语态已被分发) | will distribute (将来时分发) | are distributing (现在进行时分发) | will be distributed (将来被动语态被分发)。",
            details: "Copies of materials ________ to all staff by the end of this week 中空格处必须有主语 Copies 的谓语动词，复印件是被分发的一方，保留被动语态；句末 by the end of this week 表示本周末之前，所以将来时正确，现在完成被动时态不符，主动语态语态不符。",
            cn: "佐藤先生的报告复印件将在本周末前分发给所有部门成员。",
            jp: "佐藤氏のプレゼン資料のコピーは今週末までに全部門のスタッフに配布されます（will be distributed）。"
        }
    },
    // [0389]
    {
        id: 19,
        target: "modify",
        category: "本番",
        stem: "The advertising agency suggested that the packaging design ________ in order to improve the product image.",
        options: ["be modified", "is modifying", "were modified", "will modify"],
        correct: "be modified",
        explanations: {
            guide: "suggested that 从句用动词原形，被动形式选 be modified（被修改）。",
            family: "be modified (被动原形被修改) | is modifying (现在进行时修改) | were modified (过去被动语态被修改) | will modify (将来时修改)。",
            details: "suggested that the packaging design ________ in order to improve... 中表示提议的动词 suggest 之后的 that 从句要用动词原形，设计是被修改的一方，所以 be modified 正确，可看作省略了 should；主动形式语态不合，were modified 主谓不一致。modify 意为修改。",
            cn: "广告代理商提议修改包装设计以提升产品形象。",
            jp: "広告代理店は製品イメージを改善するためにパッケージデザインを変更するよう（be modified）提案しました。"
        }
    },
    // [0390]
    {
        id: 20,
        target: "halt",
        category: "本番",
        stem: "Due to routine maintenance of the equipment, production ________ from March 31 to April 7.",
        options: ["halt", "will be halted", "to halt", "have been halted"],
        correct: "will be halted",
        explanations: {
            guide: "主语 production 是单数且为被暂停的一方，选 will be halted（将被暂停）。",
            family: "halt (v.使停止/停止) | will be halted (将来被动语态被暂停) | to halt (不定式暂停) | have been halted (现在完成被动语态已被暂停)。",
            details: "production ________ from March 31 to April 7 中空格需要与单数主语 production 对应的谓语动词，将来被动形式主谓一致；halt 作谓语应为 halts，have been halted 应为 has been halted，不定式不能作谓语。halt 有及物和不及物两种用法。",
            cn: "由于设备的定期维护，3月31日至4月7日将暂停生产。",
            jp: "設備の定期メンテナンスのため、3月31日から4月7日まで生産が停止されます（will be halted）。"
        }
    }
];
