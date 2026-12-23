// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0271-0280.js)
// 题目编号 0271-0280
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "employee",
        pos: "名",
        ipa: "/ɪmˈplɔɪiː/",
        cn: "员工，雇员",
        jp: "従業員",
        family: "employ / employed / employs",
        tips: "employee morale 表示“员工士气”，名词作定语构成复合名词。employ 是动词“雇用”，employed 是过去分词。",
        desc: "Every employee received a bonus."
    },
    {
        word: "characteristic",
        pos: "名/形",
        ipa: "/ˌkærəktəˈrɪstɪk/",
        cn: "特征；具有特色的",
        jp: "特徴；特有の",
        family: "characterize / characters / characterization",
        tips: "characteristic 既可作名词“特征”，也可作形容词“特有的”。characterization 指“人物描写的刻画”，characters 指“人物、角色”。",
        desc: "Patience is a characteristic of a good teacher."
    },
    {
        word: "optimistic",
        pos: "形",
        ipa: "/ˌɑːptɪˈmɪstɪk/",
        cn: "乐观的",
        jp: "楽観的な",
        family: "optimize / optimistically / optimism",
        tips: "remain cautiously optimistic 表示“保持谨慎乐观”，副词修饰形容词作表语。optimism 是名词“乐观主义”，optimistically 是副词。",
        desc: "She is optimistic about the future."
    },
    {
        word: "advertisement",
        pos: "名",
        ipa: "/ˌædvərˈtaɪzmənt/",
        cn: "广告",
        jp: "広告",
        family: "advertisements / advertised / advertising / advertises",
        tips: "advertisements targeting specific audiences 中复数名词作主语与 are 一致。advertising 作名词时是不可数名词，不能与 are 搭配。",
        desc: "The advertisement appeared in a magazine."
    },
    {
        word: "planning",
        pos: "名",
        ipa: "/ˈplænɪŋ/",
        cn: "计划，规划",
        jp: "計画、企画",
        family: "plan / planned / planner",
        tips: "careful planning 表示“周密的计划”，planning 是不可数名词，可无冠词使用。plan 与 planner 都是可数名词，单数需加冠词。",
        desc: "Careful planning saved us time."
    },
    {
        word: "potential",
        pos: "名/形",
        ipa: "/pəˈtenʃl/",
        cn: "潜力；潜在的",
        jp: "可能性、潜在能力；潜在的な",
        family: "potent / potentially / potentiality",
        tips: "has extraordinary potential 表示“具有非凡潜力”，potential 作名词不可数。potent 意为“强有力的”，potentially 是副词。",
        desc: "The product has great potential."
    },
    {
        word: "productivity",
        pos: "名",
        ipa: "/ˌprɑːdʌkˈtɪvəti/",
        cn: "生产力，生产效率",
        jp: "生産性",
        family: "produces / to produce / productively",
        tips: "worker productivity 表示“员工生产力”，名词构成复合名词。productively 是副词“有成果地”，produce 是动词“生产”。",
        desc: "Productivity rose last year."
    },
    {
        word: "establishment",
        pos: "名",
        ipa: "/ɪˈstæblɪʃmənt/",
        cn: "设立；机构，设施",
        jp: "設立；施設、機関",
        family: "establish / establishments / established",
        tips: "since its establishment 表示“自设立以来”，所有格 its 后接名词。establishments 指“设施、店铺”等被设立的东西。",
        desc: "Since its establishment, the school has grown."
    },
    {
        word: "discount",
        pos: "名",
        ipa: "/ˈdɪskaʊnt/",
        cn: "折扣",
        jp: "割引",
        family: "discounts / discounter / discounting",
        tips: "offer discounts of up to 40 percent 中 offer 后无冠词时用复数名词。discounter 指“折扣商店”，discounting 是动名词。",
        desc: "We offer a ten percent discount."
    },
    {
        word: "objectionable",
        pos: "形",
        ipa: "/əbˈdʒekʃənəbl/",
        cn: "令人不快的，讨厌的",
        jp: "不快な、好ましくない",
        family: "object / objected / objecting",
        tips: "find something objectionable 表示“觉得某事令人不快”，find 后接宾语加形容词补语。object 作动词意为“反对”。",
        desc: "The noise was objectionable."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0271]
    {
        id: 1,
        target: "employee",
        category: "練習",
        stem: "The logistics company plans to ________ fifty additional workers at its new distribution center before the busy holiday season begins in November.",
        options: ["employed", "employs", "employ", "employee"],
        correct: "employ",
        explanations: {
            guide: "plans to 后接动词原形并带宾语 fifty workers，选 employ（雇用）。",
            family: "employed (v-ed过去式/过去分词) | employs (v.第三人称单数，雇用) | employ (v.雇用) | employee (n.员工)。",
            details: "plans to ________ fifty additional workers 中不定式 to 后缺动词原形作谓语；名词不能带宾语，过去式和第三人称单数不能跟在 to 后。",
            cn: "这家物流公司计划在11月繁忙的假日季开始前，在其新配送中心再雇用50名工人。",
            jp: "その物流会社は、11月に始まる繁忙なホリデーシーズンの前に、新しい配送センターでさらに50人の労働者を雇用（employ）する計画です。"
        }
    },
    // [0272]
    {
        id: 2,
        target: "characteristic",
        category: "練習",
        stem: "Her ________ of the delay as a minor problem surprised the board, because customers had already begun canceling orders in large numbers.",
        options: ["characterization", "characters", "characteristic", "characterize"],
        correct: "characterization",
        explanations: {
            guide: "Her ________ of the delay as... 表示“她把延误描述为……”，选 characterization（描述、刻画）。",
            family: "characterization (n.描述/刻画) | characters (n.复数，人物/角色) | characteristic (n./adj.特征/特有的) | characterize (v.描述/以……为特征)。",
            details: "Her ________ of the delay as a minor problem surprised the board 中所有格后缺名词主语，of 与 as 说明描述对象和方式；表示特征的名词不能与 as 这样搭配，复数名词语义不合，动词不能作主语。",
            cn: "她把延误描述为一个小问题，这让董事会感到惊讶，因为客户已经开始大量取消订单了。",
            jp: "遅延を小さな問題と表現した（characterization）彼女の言い方は、顧客がすでに大量に注文をキャンセルし始めていたため、取締役会を驚かせました。"
        }
    },
    // [0273]
    {
        id: 3,
        target: "optimistic",
        category: "練習",
        stem: "Investors remained ________ about the company's future after it announced higher profits and a plan to open stores in three new countries.",
        options: ["optimism", "optimistically", "optimize", "optimistic"],
        correct: "optimistic",
        explanations: {
            guide: "remained ________ about... 中空格作表语，选形容词 optimistic（乐观的）。",
            family: "optimism (n.乐观主义) | optimistically (adv.乐观地) | optimize (v.使最优化) | optimistic (adj.乐观的)。",
            details: "Investors remained ________ about the company's future 中 remain 是系动词，后缺形容词表语；名词不能进入 remained ________ about 结构，副词不能作表语，动词原形也不能跟在 remained 后。",
            cn: "在公司宣布利润增长并计划在三个新国家开店后，投资者对其未来仍然保持乐观。",
            jp: "その会社が利益の増加と3つの新しい国への出店計画を発表した後も、投資家は会社の将来について楽観的（optimistic）であり続けました。"
        }
    },
    // [0274]
    {
        id: 4,
        target: "advertisement",
        category: "練習",
        stem: "________ on social media has become an essential part of the campaign, especially for reaching younger customers who rarely watch television.",
        options: ["advertisements", "advertised", "advertising", "advertises"],
        correct: "advertising",
        explanations: {
            guide: "空格作主语且谓语是 has，选不可数名词 advertising（广告宣传）。",
            family: "advertisements (n.复数，广告) | advertised (v-ed过去式/过去分词) | advertising (n.广告业/广告宣传) | advertises (v.第三人称单数，做广告)。",
            details: "________ on social media has become an essential part 中空格是主语，谓语 has 表明主语为单数或不可数；复数名词与 has 不一致，动词形式不能作主语。",
            cn: "社交媒体广告已成为该宣传活动的重要组成部分，尤其是在接触很少看电视的年轻顾客方面。",
            jp: "ソーシャルメディアでの広告（advertising）は、特にテレビをあまり見ない若い顧客に届くためのキャンペーンの不可欠な部分となっています。"
        }
    },
    // [0275]
    {
        id: 5,
        target: "planning",
        category: "練習",
        stem: "The city hired an experienced ________ to design a new park that would include walking paths, sports fields, and a small lake for boating.",
        options: ["planned", "planner", "planning", "plan"],
        correct: "planner",
        explanations: {
            guide: "an experienced ________ to design... 中空格指做设计的人，选 planner（规划者）。",
            family: "planned (v-ed过去式/过去分词) | planner (n.规划者/策划人) | planning (n.计划/规划) | plan (n./v.计划)。",
            details: "hired an experienced ________ to design a new park 中 an experienced 后缺名词宾语，且不定式 to design 的动作发出者必须是人；表示计划工作的名词不能被雇用，动词形式也不能作宾语。",
            cn: "该市聘请了一位经验丰富的规划师来设计一座新公园，公园将包括步道、运动场和一个可划船的小湖。",
            jp: "その市は、遊歩道、スポーツフィールド、ボート用の小さな湖を含む新しい公園を設計するために、経験豊富なプランナー（planner）を雇いました。"
        }
    },
    // [0276]
    {
        id: 6,
        target: "potential",
        category: "練習",
        stem: "The new treatment could ________ help patients who have not responded well to existing medicines, although further tests are still needed.",
        options: ["potentially", "potential", "potent", "potentiality"],
        correct: "potentially",
        explanations: {
            guide: "could ________ help 中空格修饰动词 help，选副词 potentially（潜在地）。",
            family: "potentially (adv.潜在地) | potential (n./adj.潜力/潜在的) | potent (adj.强有力的) | potentiality (n.潜力)。",
            details: "could ________ help patients 中 could 与 help 之间缺修饰动词的副词；形容词和名词都不能修饰 help，且会破坏 could help 的谓语结构。",
            cn: "这种新疗法可能有助于对现有药物反应不佳的患者，尽管仍需要进一步测试。",
            jp: "その新しい治療法は、既存の薬にうまく反応していない患者を助ける可能性（potentially）がありますが、さらなる試験がまだ必要です。"
        }
    },
    // [0277]
    {
        id: 7,
        target: "productivity",
        category: "練習",
        stem: "By organizing files in a shared system, the small team was able to work more ________ and finish reports well before their deadlines.",
        options: ["produces", "productively", "productivity", "to produce"],
        correct: "productively",
        explanations: {
            guide: "work more ________ 中 more 后需要副词修饰 work，选 productively（有成果地）。",
            family: "produces (v.第三人称单数，生产) | productively (adv.有成果地) | productivity (n.生产力) | to produce (v.不定式，生产)。",
            details: "was able to work more ________ and finish reports 中 more 修饰空格，空格又修饰 work，需要副词；名词不能修饰 work，动词形式会破坏 to work 的结构。",
            cn: "通过在共享系统中整理文件，这个小团队能够更高效地工作，并在截止日期前很久完成报告。",
            jp: "共有システムでファイルを整理することで、その小さなチームはより生産的に（productively）働き、締め切りのかなり前に報告書を仕上げることができました。"
        }
    },
    // [0278]
    {
        id: 8,
        target: "establishment",
        category: "練習",
        stem: "The restaurant is a well-________ business that has served the same neighborhood for more than forty years without changing its menu.",
        options: ["established", "establishments", "establish", "establishment"],
        correct: "established",
        explanations: {
            guide: "well-established 是固定搭配，表示“久负盛名的、根基稳固的”，选 established。",
            family: "established (adj.已确立的) | establishments (n.复数，机构/设施) | establish (v.设立) | establishment (n.设立/机构)。",
            details: "is a well-________ business 中 well- 与空格构成复合形容词修饰 business，需要过去分词形容词；名词和动词原形都不能与 well- 构成这种修饰语。",
            cn: "这家餐厅是一家根基稳固的企业，四十多年来一直服务于同一社区，菜单从未改变。",
            jp: "そのレストランは、メニューを変えることなく40年以上同じ地域にサービスを提供してきた、定評のある（established）店です。"
        }
    },
    // [0279]
    {
        id: 9,
        target: "discount",
        category: "練習",
        stem: "Members who book rooms directly through the hotel Web site receive a ten percent ________ on the regular price of their stay.",
        options: ["discounts", "discounter", "discount", "discounting"],
        correct: "discount",
        explanations: {
            guide: "a ten percent ________ 中冠词后需要单数名词，选 discount（折扣）。",
            family: "discounts (n.复数，折扣) | discounter (n.折扣商店) | discount (n.折扣) | discounting (v-ing/动名词，打折)。",
            details: "receive a ten percent ________ on the regular price 中 a 后缺单数名词作宾语；复数形式与 a 不合，表示折扣商店的名词语义不通，动名词不能作 receive 的宾语中心词。",
            cn: "通过酒店网站直接预订房间的会员可享受住宿常规价格九折优惠。",
            jp: "ホテルのウェブサイトから直接部屋を予約する会員は、通常価格から10パーセントの割引（discount）を受けられます。"
        }
    },
    // [0280]
    {
        id: 10,
        target: "objectionable",
        category: "練習",
        stem: "Several residents may ________ to the proposed parking fees at tonight's meeting, so the mayor has prepared answers to common questions.",
        options: ["objected", "object", "objectionable", "objecting"],
        correct: "object",
        explanations: {
            guide: "may ________ to... 中情态动词后接动词原形，object to 表示“反对”，选 object。",
            family: "objected (v-ed过去式/过去分词) | object (v./n.反对/物体) | objectionable (adj.令人不快的) | objecting (v-ing/动名词，反对)。",
            details: "residents may ________ to the proposed parking fees 中 may 后缺动词原形作谓语，并与 to 构成固定搭配；形容词不能作谓语，过去式和 -ing 形式不能跟在 may 后。",
            cn: "几位居民可能会在今晚的会议上反对拟议的停车费，因此市长已经准备好了常见问题的答复。",
            jp: "何人かの住民が今夜の会議で提案された駐車料金に反対（object）する可能性があるため、市長はよくある質問への回答を用意しています。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0271]
    {
        id: 11,
        target: "employee",
        category: "本番",
        stem: "This book contains 15 tips to help improve ________ morale and boost productivity within an organization.",
        options: ["employ", "employed", "employs", "employee"],
        correct: "employee",
        explanations: {
            guide: "employee morale 表示“员工士气”，复合名词作 improve 的宾语，选 employee。",
            family: "employ (v.雇用) | employed (v-ed过去式/过去分词) | employs (v.第三人称单数，雇用) | employee (n.员工)。",
            details: "help improve ________ morale and boost productivity 中 improve 后缺宾语，空格与 morale 构成复合名词；把过去分词看作修饰 morale 时意思变为被雇用的士气，不通，动词形式也不能作定语。",
            cn: "这本书包含 15 个技巧，可以帮助提高组织内部员工的士气和工作效率。",
            jp: "この本には、組織内の従業員（employee）の士気と生産性を高めるのに役立つ15のヒントが含まれています。"
        }
    },
    // [0272]
    {
        id: 12,
        target: "characteristic",
        category: "本番",
        stem: "Now the owner of a large restaurant chain, Mr. Lim believes that persistence is a ________ of a successful entrepreneur.",
        options: ["characterize", "characters", "characteristic", "characterization"],
        correct: "characteristic",
        explanations: {
            guide: "persistence is a ________ of... 中空格作表语，选 characteristic（特征）。",
            family: "characterize (v.描述/以……为特征) | characters (n.复数，人物/角色) | characteristic (n.特征) | characterization (n.人物描写/刻画)。",
            details: "persistence is a ________ of a successful entrepreneur 中空格需要单数名词作 be 动词的补语；主语是锲而不舍，是一种特征，所以表示人物描写的名词意思不通，复数名词与 a 不合，动词不能作补语。characteristic 还可作形容词，意为具有特色的、独特的。persistence 意为锲而不舍。",
            cn: "作为一家大型连锁餐厅的老板，林先生认为坚持是一个成功企业家的特征。",
            jp: "大手レストランチェーンの経営者であるリム氏は、忍耐力が成功する起業家の特徴（characteristic）であると信じています。"
        }
    },
    // [0273]
    {
        id: 13,
        target: "optimistic",
        category: "本番",
        stem: "According to a recent survey, real estate agencies remain cautiously ________ about the housing market in Miami.",
        options: ["optimistic", "optimize", "optimistically", "optimism"],
        correct: "optimistic",
        explanations: {
            guide: "remain cautiously ________ 中副词 cautiously 修饰形容词表语，选 optimistic（乐观的）。",
            family: "optimistic (adj.乐观的) | optimize (v.使最优化) | optimistically (adv.乐观地) | optimism (n.乐观主义)。",
            details: "agencies remain cautiously ________ about the housing market 中 remain 用于 SVC 句型，空格应填作补语的形容词；名词虽也可作补语，但前面的副词 cautiously 无法修饰它，副词和动词也不能作表语。",
            cn: "最近的一项调查显示，房地产中介机构依然对迈阿密的房地产市场保持谨慎乐观的态度。",
            jp: "最近の調査によると、不動産会社はマイアミの住宅市場について慎重ながら楽観的（optimistic）であり続けています。"
        }
    },
    // [0274]
    {
        id: 14,
        target: "advertisement",
        category: "本番",
        stem: "In her recent book, Marketing Success, the author claims that ________ targeting specific audiences are often the most successful.",
        options: ["advertisements", "advertised", "advertising", "advertises"],
        correct: "advertisements",
        explanations: {
            guide: "谓语 are 表明主语是复数名词，选 advertisements（广告）。",
            family: "advertisements (n.复数，广告) | advertised (v-ed过去式/过去分词) | advertising (n.广告业) | advertises (v.第三人称单数，做广告)。",
            details: "claims that ________ targeting specific audiences are often the most successful 中 that 从句的谓语是 are，所以主语应选复数名词；advertising 作名词时只能用作单数名词，数量和 are 不匹配，动词形式不能作主语。",
            cn: "在她最近出版的《营销成功》一书中，作者声称针对特定受众的广告往往是最成功的。",
            jp: "彼女の最近の著書『マーケティング・サクセス』の中で、著者は特定の読者を対象とした広告（advertisements）が最も成功することが多いと主張しています。"
        }
    },
    // [0275]
    {
        id: 15,
        target: "planning",
        category: "本番",
        stem: "Thanks to clear skies and careful ________, the seventh annual Greenfield Road Race saw its biggest turnout yet, with approximately 500 runners.",
        options: ["plan", "planned", "planning", "planner"],
        correct: "planning",
        explanations: {
            guide: "Thanks to ... careful ________ 中介词 to 后需要名词，无冠词时选不可数名词 planning（计划）。",
            family: "plan (n.计划) | planned (v-ed过去式/过去分词) | planning (n.计划/规划) | planner (n.策划人)。",
            details: "Thanks to clear skies and careful ________ 中句首介词 to 需要名词作宾语，空格前没有冠词，所以不可数名词 planning 符合；表示计划和策划人的可数名词以单数形式使用时前面必须加冠词，过去分词不能作宾语。turnout 意为出席人数。",
            cn: "多亏了晴朗的天气和周密的计划，每年一次的格林菲尔德公路赛在今年第 7 届比赛中迎来了大约 500 位选手，是迄今为止参赛人员最多的一届。",
            jp: "晴天と入念な計画（planning）のおかげで、第7回グリーンフィールド・ロードレースは約500人のランナーを集め、これまでで最大の参加者数となりました。"
        }
    },
    // [0276]
    {
        id: 16,
        target: "potential",
        category: "本番",
        stem: "The Axis 3000, a new energy-efficient hybrid car, has extraordinary ________ for global sales, said automotive writer, Alex Tokudaiji.",
        options: ["potent", "potential", "potentially", "potentiality"],
        correct: "potential",
        explanations: {
            guide: "has extraordinary ________ 中 has 缺宾语，无冠词时选不可数名词 potential（潜力）。",
            family: "potent (adj.强有力的) | potential (n.潜力) | potentially (adv.潜在地) | potentiality (n.潜力)。",
            details: "has extraordinary ________ for global sales 中谓语动词 has 缺少宾语，空格应从名词中选择；空格前没有冠词，所以不可数名词 potential 符合，表示潜力的可数名词以单数形式使用时需加冠词，形容词和副词不能作宾语。extraordinary 意为特别的、意想不到的。",
            cn: "汽车作家亚历克斯·德大寺表示，Axis 3000 是一款新型节能混合动力汽车，在国际市场上具备非凡的商业潜力。",
            jp: "自動車ライターのアレックス・トクダイジ氏は、新しい省エネ型ハイブリッド車Axis 3000は世界販売において並外れた可能性（potential）を持っていると述べました。"
        }
    },
    // [0277]
    {
        id: 17,
        target: "productivity",
        category: "本番",
        stem: "Mr. Hoffman, a company spokesperson, said on TV that Nile Electronics Ltd. has raised worker ________ through consistent training programs.",
        options: ["productivity", "produces", "to produce", "productively"],
        correct: "productivity",
        explanations: {
            guide: "worker productivity 表示“员工生产力”，复合名词作 raised 的宾语，选 productivity。",
            family: "productivity (n.生产力) | produces (v.第三人称单数，生产) | to produce (v.不定式，生产) | productively (adv.有成果地)。",
            details: "has raised worker ________ through consistent training programs 中空格与 worker 构成复合名词作宾语；worker 是可数名词，单独作宾语时必须加冠词且意思不通，动词形式和副词不能作宾语。consistent 意为始终如一的。",
            cn: "公司发言人霍夫曼先生在电视上表示，尼罗电子有限公司通过持续不断的培训项目提高了员工的生产能力。",
            jp: "会社の広報担当者であるホフマン氏はテレビで、ナイル・エレクトロニクス社が一貫した研修プログラムを通じて労働者の生産性（productivity）を高めたと述べました。"
        }
    },
    // [0278]
    {
        id: 18,
        target: "establishment",
        category: "本番",
        stem: "Since its ________ 50 years ago, the Richmond Chamber of Commerce has worked tirelessly to build the local economy.",
        options: ["establish", "establishment", "establishments", "established"],
        correct: "establishment",
        explanations: {
            guide: "its ________ 后接时间状语，所有格后需要名词，选 establishment（设立）。",
            family: "establish (v.设立) | establishment (n.设立) | establishments (n.复数，机构/设施) | established (adj.已确立的)。",
            details: "Since its ________ 50 years ago 中所有格 its 后面缺少名词，空格应从名词中选择；establishment 表示设立时为不可数名词，符合题意，复数形式指设施、店铺、机构等被设立的东西，不合题意，动词和形容词不能作所有格后的中心词。Chamber of Commerce 意为商会，tirelessly 意为不辞辛劳地。",
            cn: "自 50 年前成立以来，里士满商会一直不辞辛劳地发展当地经济。",
            jp: "50年前の設立（establishment）以来、リッチモンド商工会議所は地元経済の発展のためにたゆまず働いてきました。"
        }
    },
    // [0279]
    {
        id: 19,
        target: "discount",
        category: "本番",
        stem: "Seaside Resort Hotel is offering ________ of up to 40 percent on all stays until September 30 as long as they are booked by July 1.",
        options: ["discounts", "discount", "discounter", "discounting"],
        correct: "discounts",
        explanations: {
            guide: "offering ________ of up to 40 percent 中无冠词，选复数名词 discounts（折扣）。",
            family: "discounts (n.复数，折扣) | discount (n.折扣) | discounter (n.折扣商店) | discounting (v-ing/动名词，打折)。",
            details: "is offering ________ of up to 40 percent 中动词 offer 后面缺少名词作宾语，空格前面没有冠词，所以答案为复数形式；表示折扣和折扣商店的可数名词以单数形式使用时必须加冠词，动名词不能作宾语中心词。",
            cn: "只要在 7 月 1 日前预订海滨度假酒店，酒店将对 9 月 30 日前入住的顾客提供最高 40% 的折扣。",
            jp: "シーサイド・リゾート・ホテルは、7月1日までに予約すれば、9月30日までのすべての宿泊に対して最大40パーセントの割引（discounts）を提供しています。"
        }
    },
    // [0280]
    {
        id: 20,
        target: "objectionable",
        category: "本番",
        stem: "If guests find noise from the renovation work ________, they may transfer to another local hotel after the first day.",
        options: ["object", "objected", "objecting", "objectionable"],
        correct: "objectionable",
        explanations: {
            guide: "find noise ________ 中 find 后接宾语加补语，选形容词 objectionable（令人不快的）。",
            family: "object (v./n.反对/物体) | objected (v-ed过去式/过去分词) | objecting (v-ing/动名词，反对) | objectionable (adj.令人不快的)。",
            details: "If guests find noise from the renovation work ________ 中 find 用于宾语加补语的句型，noise 为宾语，空格处应填补语；从常识角度出发，最符合题意的是形容词选项，如果填入不及物动词的分词形式，意思就变成噪音反对或正在反对，不符合题意。",
            cn: "如果客人因为装修工程产生的噪音而感到不快，他们可能第二天就会转到当地的其他酒店。",
            jp: "改装工事の騒音が不快（objectionable）だと客が感じれば、初日の後に地元の別のホテルへ移るかもしれません。"
        }
    }
];
