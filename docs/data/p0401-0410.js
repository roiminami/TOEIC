// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0401-0410.js)
// 题目编号 0401-0410
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "sell",
        pos: "动",
        ipa: "/sel/",
        cn: "出售，销售",
        jp: "売る、販売する",
        family: "be sold / have been sold / selling / have been selling",
        tips: "will be sold 是将来时被动语态，表示“将被出售”；have been sold 是现在完成时被动语态，表示“已经被出售”。collectible 意为“有收藏价值的”。",
        desc: "They sell fresh bread every morning."
    },
    {
        word: "allow",
        pos: "动",
        ipa: "/əˈlaʊ/",
        cn: "允许，使可能",
        jp: "許す、可能にする",
        family: "allow / allows / allowed / allowing",
        tips: "If time allows 表示“如果时间允许”，time 是第三人称单数，动词加 -s。allow 作及物动词时常用 allow somebody to do something。",
        desc: "Please allow me to explain."
    },
    {
        word: "merge",
        pos: "动",
        ipa: "/mɜːrdʒ/",
        cn: "合并",
        jp: "合併する",
        family: "has merged / was merging / will have merged / had been merging",
        tips: "by the end of the month 表示将来期限，常与 will have + 过去分词的将来完成时连用。merge with 表示“与……合并”。",
        desc: "The two companies will merge next year."
    },
    {
        word: "install",
        pos: "动",
        ipa: "/ɪnˈstɔːl/",
        cn: "安装",
        jp: "設置する、取り付ける",
        family: "install / installing / installation / installed",
        tips: "needs to be installed 是被动语态，表示“需要被安装”。installation 是名词，意为“安装”；installing 是现在分词。",
        desc: "We will install the new software tomorrow."
    },
    {
        word: "demonstrate",
        pos: "动",
        ipa: "/ˈdemənstreɪt/",
        cn: "演示，示范",
        jp: "実演する、示す",
        family: "demonstrating / demonstrated / demonstrate / demonstrates",
        tips: "as 引导时间状语从句时，表示将来的内容也用现在时。主语 she 是第三人称单数，动词用 demonstrates。",
        desc: "She will demonstrate how to use the machine."
    },
    {
        word: "include",
        pos: "动",
        ipa: "/ɪnˈkluːd/",
        cn: "包括，包含",
        jp: "含む",
        family: "include / is included / including / includes",
        tips: "主语 his schedule 是单数名词，后面有宾语，所以用主动语态 includes。including 是现在分词/介词，意为“包括”。",
        desc: "The price includes breakfast."
    },
    {
        word: "evaluate",
        pos: "动",
        ipa: "/ɪˈvæljueɪt/",
        cn: "评估，评价",
        jp: "評価する",
        family: "evaluates / evaluated / has evaluated / will evaluate",
        tips: "Earlier this year 是过去的时间点，用过去式 evaluated；现在完成时不能与明确的过去时间连用。conservation 意为“自然保护”。",
        desc: "We need to evaluate the results carefully."
    },
    {
        word: "surpass",
        pos: "动",
        ipa: "/sərˈpɑːs/",
        cn: "超过，胜过",
        jp: "上回る、超える",
        family: "has surpassed / will surpass / surpass / surpassing",
        tips: "predict 表示对将来的预测，从句用将来时 will surpass。主语 the construction cost 是单数，现在时需要加 -s。",
        desc: "Sales surpassed our expectations."
    },
    {
        word: "allow",
        pos: "动",
        ipa: "/əˈlaʊ/",
        cn: "允许",
        jp: "許す、認める",
        family: "allow / allowable / allowing / allowed",
        tips: "allow somebody to do something 表示“允许某人做某事”。allowable 是形容词，意为“可允许的”；reach an agreement 表示“达成协议”。",
        desc: "The new rules allow us to work from home."
    },
    {
        word: "choose",
        pos: "动",
        ipa: "/tʃuːz/",
        cn: "选择，选出",
        jp: "選ぶ",
        family: "choose / has chosen / was choosing / will choose",
        tips: "Once 引导时间状语从句，用现在完成时表示将来的条件，主句用将来时 will choose。slogan 意为“宣传标语”。",
        desc: "Please choose one of the two plans."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0401]
    {
        id: 1,
        target: "sell",
        category: "練習",
        stem: "Most of the tickets for the charity concert ________ since sales opened on Monday morning, so only a few seats near the back remain available.",
        options: ["selling", "have been sold", "be sold", "have been selling"],
        correct: "have been sold",
        explanations: {
            guide: "since sales opened 表示从过去持续到现在，主语 tickets 是被出售的一方，选现在完成时被动语态 have been sold（已经被出售）。",
            family: "selling (v-ing出售) | have been sold (现在完成时被动已经被出售) | be sold (被动原形被出售) | have been selling (现在完成进行时一直在出售)。",
            details: "Most of the tickets ________ since sales opened 中 since 提示动作从过去持续到现在，tickets 与 sell 是被动关系，需要现在完成时被动语态；selling 和 have been selling 是主动语态，be sold 前面缺少助动词，不能单独作谓语。",
            cn: "自周一上午开始售票以来，慈善音乐会的大部分门票已经被出售，所以只剩下后面几排的少数座位。",
            jp: "月曜日の朝に販売が始まって以来、チャリティーコンサートのチケットのほとんどはすでに販売された（have been sold）ため、後方の席が少しだけ残っています。"
        }
    },
    // [0402]
    {
        id: 2,
        target: "allow",
        category: "練習",
        stem: "If the new safety rules ________ visitors to enter the factory without a guide, the company will need to put up clearer signs along the walkway.",
        options: ["allows", "allowed", "allow", "allowing"],
        correct: "allow",
        explanations: {
            guide: "主语 the new safety rules 是复数，if 从句表示现实条件用现在时，选动词原形 allow（允许）。",
            family: "allows (v.第三人称单数允许) | allowed (v-ed过去式/过去分词允许) | allow (v.原形允许) | allowing (v-ing允许)。",
            details: "If the new safety rules ________ visitors to enter 中主语 rules 是复数名词，谓语需要动词原形与之对应；allows 是第三人称单数形式，allowed 是过去式，与主句 will need 的将来时不符，allowing 不能作谓语。",
            cn: "如果新的安全规定允许访客在没有向导的情况下进入工厂，公司就需要在通道沿线设置更清晰的标识。",
            jp: "新しい安全規則が訪問者にガイドなしで工場に入ることを許可する（allow）場合、会社は通路沿いにより分かりやすい標識を設置する必要があります。"
        }
    },
    // [0403]
    {
        id: 3,
        target: "merge",
        category: "練習",
        stem: "The local bank ________ with a larger financial group last spring, and its branches now operate under a new name.",
        options: ["was merging", "will have merged", "had been merging", "has merged"],
        correct: "has merged",
        explanations: {
            guide: "last spring 是过去的时间点但强调现在的结果，branches now operate 提示合并已完成，选现在完成时 has merged（已经合并）。",
            family: "was merging (过去进行时当时正在合并) | will have merged (将来完成时将已经合并) | had been merging (过去完成进行时此前一直在合并) | has merged (现在完成时已经合并)。",
            details: "The local bank ________ with a larger financial group 中主语是单数，后文 now operate under a new name 说明合并已经完成并影响现在；was merging 和 had been merging 表示过去正在进行，will have merged 表示将来完成，都与后文的现在状态不符。",
            cn: "这家本地银行去年春天已经与一家更大的金融集团合并，其分行现在以新名称运营。",
            jp: "地元の銀行は昨春、より大きな金融グループと合併し（has merged）、支店は現在新しい名前で営業しています。"
        }
    },
    // [0404]
    {
        id: 4,
        target: "install",
        category: "練習",
        stem: "While the technicians ________ the new heating system on the second floor, office staff were asked to work from home for the day.",
        options: ["installation", "installed", "installing", "install"],
        correct: "installing",
        explanations: {
            guide: "While the technicians ________ 中 were 构成过去进行时，主语 technicians 是复数，选现在分词 installing（正在安装）。",
            family: "installation (n.安装) | installed (v-ed过去式/过去分词安装) | installing (v-ing正在安装) | install (v.原形安装)。",
            details: "While the technicians ________ the new heating system 中从句缺少谓语，were asked 提示过去的时间背景，technicians 是动作的执行者，需要 were + 现在分词构成过去进行时；名词和动词原形不能作谓语，installed 与 were 构成被动语态，后面不能直接接宾语 the new heating system。",
            cn: "当技术人员在二楼安装新的供暖系统时，办公室员工被要求当天在家工作。",
            jp: "技術者が2階に新しい暖房システムを設置している（installing）間、事務職員はその日在宅勤務するよう求められました。"
        }
    },
    // [0405]
    {
        id: 5,
        target: "demonstrate",
        category: "練習",
        stem: "Visitors can watch a local chef as she ________ how to prepare traditional noodle dishes during the food festival this weekend.",
        options: ["demonstrates", "demonstrated", "demonstrate", "demonstrating"],
        correct: "demonstrates",
        explanations: {
            guide: "as 引导时间状语从句，表示将来的内容用现在时，主语 she 是第三人称单数，选 demonstrates（演示）。",
            family: "demonstrates (v.第三人称单数演示) | demonstrated (v-ed过去式演示) | demonstrate (v.原形演示) | demonstrating (v-ing演示)。",
            details: "as she ________ how to prepare 中从句主语 she 是第三人称单数，需要带 -s 的谓语动词；demonstrate 是原形，主谓不一致，demonstrated 是过去式，与 this weekend 的将来时间不符，demonstrating 不能单独作谓语。",
            cn: "在本周末的美食节期间，游客可以观看一位本地厨师演示如何制作传统面条菜肴。",
            jp: "今週末のフードフェスティバルでは、地元のシェフが伝統的な麺料理の作り方を実演する（demonstrates）のを見ることができます。"
        }
    },
    // [0406]
    {
        id: 6,
        target: "include",
        category: "練習",
        stem: "The tour packages offered by the agency ________ hotel accommodation, airport transfers, and a guided visit to the old town.",
        options: ["includes", "include", "is included", "including"],
        correct: "include",
        explanations: {
            guide: "主语 The tour packages 是复数，后面有宾语，选动词原形 include（包括）。",
            family: "includes (v.第三人称单数包括) | include (v.原形包括) | is included (被动语态被包括) | including (v-ing/介词包括)。",
            details: "The tour packages ________ hotel accommodation 中主语 packages 是复数名词，谓语需要动词原形；includes 是第三人称单数形式，is included 是被动语态，后面不能直接接宾语，including 不能作谓语。",
            cn: "该旅行社提供的旅游套餐包括酒店住宿、机场接送以及老城区的导览参观。",
            jp: "その旅行会社が提供するツアーパッケージには、ホテル宿泊、空港送迎、旧市街のガイド付き見学が含まれています（include）。"
        }
    },
    // [0407]
    {
        id: 7,
        target: "evaluate",
        category: "練習",
        stem: "Every spring, the committee ________ applications from local schools and selects three projects to receive funding for the following year.",
        options: ["evaluated", "will evaluate", "evaluates", "has evaluated"],
        correct: "evaluates",
        explanations: {
            guide: "Every spring 表示习惯性动作，用一般现在时，主语 the committee 是单数，选 evaluates（评估）。",
            family: "evaluated (v-ed过去式评估) | will evaluate (将来时将评估) | evaluates (v.第三人称单数评估) | has evaluated (现在完成时已经评估)。",
            details: "Every spring, the committee ________ applications 中 every spring 提示每年重复的习惯，主语 committee 是单数，需要带 -s 的现在时；evaluated 是过去式，will evaluate 和 has evaluated 都不能表示每年重复的习惯动作。",
            cn: "每年春天，委员会都会评估当地学校提交的申请，并选出三个项目在下一年获得资助。",
            jp: "毎年春、委員会は地元の学校からの申請を評価し（evaluates）、翌年に資金を受ける3つのプロジェクトを選びます。"
        }
    },
    // [0408]
    {
        id: 8,
        target: "surpass",
        category: "練習",
        stem: "The cost of repairing the bridge ________ the original estimate by more than 20 percent, according to the report released yesterday.",
        options: ["will surpass", "surpassing", "has surpassed", "surpass"],
        correct: "has surpassed",
        explanations: {
            guide: "according to the report released yesterday 提示费用已经超过估算，选现在完成时 has surpassed（已经超过）。",
            family: "will surpass (将来时将超过) | surpassing (v-ing超过) | has surpassed (现在完成时已经超过) | surpass (v.原形超过)。",
            details: "The cost ________ the original estimate 中主语 cost 是单数，后面有宾语，需要主动语态谓语；surpass 是原形，主谓不一致，surpassing 不能作谓语，will surpass 表示将来，与 released yesterday 报告的已发生事实不符。",
            cn: "根据昨天发布的报告，修复这座桥的费用已经超过原估算的20%以上。",
            jp: "昨日発表された報告書によると、橋の修理費用は当初の見積もりを20パーセント以上上回っています（has surpassed）。"
        }
    },
    // [0409]
    {
        id: 9,
        target: "allow",
        category: "練習",
        stem: "The two companies signed a licensing agreement, ________ the smaller firm to use the patented technology in its new products.",
        options: ["allowable", "allowing", "allowed", "allow"],
        correct: "allowing",
        explanations: {
            guide: "逗号后补充说明协议的作用，主语是 agreement，选现在分词 allowing（允许）构成状语。",
            family: "allowable (adj.可允许的) | allowing (v-ing允许) | allowed (v-ed过去式/过去分词允许) | allow (v.原形允许)。",
            details: "signed a licensing agreement, ________ the smaller firm to use 中主句已经完整，空格部分是补充说明的状语，后面接宾语和不定式，需要现在分词；形容词和动词原形不能构成状语，allowed 是过去分词，表示被动，与 agreement 允许小公司的语义不符。",
            cn: "两家公司签署了许可协议，允许这家较小的公司在其新产品中使用这项专利技术。",
            jp: "2社はライセンス契約を結び、小さい方の会社が新製品に特許技術を使用することを許可しました（allowing）。"
        }
    },
    // [0410]
    {
        id: 10,
        target: "choose",
        category: "練習",
        stem: "The panel of judges ________ the winner of the design competition, and the result will be announced at a ceremony next Friday.",
        options: ["will choose", "choose", "has chosen", "was choosing"],
        correct: "has chosen",
        explanations: {
            guide: "后文 will be announced 提示获胜者已经选出、只是尚未公布，选现在完成时 has chosen（已经选出）。",
            family: "will choose (将来时将选出) | choose (v.原形选择) | has chosen (现在完成时已经选出) | was choosing (过去进行时当时正在选择)。",
            details: "The panel of judges ________ the winner 中主语 panel 是单数，后面有宾语，the result will be announced 说明选择已经完成、公布在将来，需要现在完成时；will choose 表示尚未选择，与后文矛盾，choose 是原形，主谓不一致，was choosing 表示过去正在进行。",
            cn: "评审团已经选出了设计比赛的获胜者，结果将在下周五的仪式上公布。",
            jp: "審査員団はデザインコンペの優勝者をすでに選び（has chosen）、結果は来週金曜日の式典で発表されます。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0401]
    {
        id: 11,
        target: "sell",
        category: "本番",
        stem: "Collectible items from the old stadium, including seats, signage, and benches will ________ online from 6 P.M. next Wednesday.",
        options: ["be sold", "have been sold", "selling", "have been selling"],
        correct: "be sold",
        explanations: {
            guide: "助动词 will 后面要加动词原形，句末 from 6 P.M. next Wednesday 是将来起点，选将来时被动语态 be sold（将被出售）。",
            family: "be sold (被动原形被出售) | have been sold (现在完成时被动已经被出售) | selling (v-ing出售) | have been selling (现在完成进行时一直在出售)。",
            details: "will ________ online 中 will 后需要动词原形，主语 items 是被出售的一方，所以用被动语态原形；have been sold 和 have been selling 表示到将来终点为止的持续或完成，与 from 表示的将来起点不合，selling 是主动语态且不能跟在 will 后。",
            cn: "旧体育场的座椅、标牌、长凳等收藏品将于下周三下午6点在网上销售。",
            jp: "旧スタジアムの座席、看板、ベンチなどのコレクターズアイテムは、来週水曜日の午後6時からオンラインで販売されます（be sold）。"
        }
    },
    // [0402]
    {
        id: 12,
        target: "allow",
        category: "本番",
        stem: "If time ________, visit the local train museum, where railway enthusiasts have constructed a model of the famous Japanese Bullet Train.",
        options: ["allow", "allows", "allowed", "allowing"],
        correct: "allows",
        explanations: {
            guide: "if 从句表示现实中可能发生的条件，用现在时；主语 time 是第三人称单数，选 allows（允许）。",
            family: "allow (v.原形允许) | allows (v.第三人称单数允许) | allowed (v-ed过去式/过去分词允许) | allowing (v-ing允许)。",
            details: "If time ________ 中主语 time 是第三人称单数，谓语需要带 -s；allow 是原形，主谓不一致，allowed 表示与现实不同的虚拟语气过去时，与主句 visit 的祈使形式不符，allowing 不能作谓语。",
            cn: "如果时间允许，可以参观当地的火车博物馆，在那里铁路爱好者建造了日本著名的子弹头列车模型。",
            jp: "時間が許せば（allows）、鉄道愛好家が有名な日本の新幹線の模型を作った地元の鉄道博物館を訪れてください。"
        }
    },
    // [0403]
    {
        id: 13,
        target: "merge",
        category: "本番",
        stem: "Arnold Insurance is pleased to announce that the firm ________ with Drakes Ltd. by the end of the month.",
        options: ["has merged", "was merging", "will have merged", "had been merging"],
        correct: "will have merged",
        explanations: {
            guide: "句末 by the end of the month 表示将来期限，选将来完成时 will have merged（将已经合并）。",
            family: "has merged (现在完成时已经合并) | was merging (过去进行时当时正在合并) | will have merged (将来完成时将已经合并) | had been merging (过去完成进行时此前一直在合并)。",
            details: "the firm ________ with Drakes Ltd. by the end of the month 中 by the end of the month 是表示将来期限的表达，提示到将来某时间点为止完成，需要 will have + 过去分词；has merged、was merging 和 had been merging 的时态都与将来期限不符。",
            cn: "阿诺德保险公司高兴地宣布，与德雷克斯有限公司的合并预计将于月底完成。",
            jp: "Arnold Insuranceは、月末までにDrakes Ltd.と合併する（will have merged）ことを発表できてうれしく思います。"
        }
    },
    // [0404]
    {
        id: 14,
        target: "install",
        category: "本番",
        stem: "No matter what type of heating system you choose, it needs to be professionally ________ for optimal performance.",
        options: ["install", "installing", "installation", "installed"],
        correct: "installed",
        explanations: {
            guide: "主语 it 指 heating system，是被安装的一方，选与 be 一起构成被动语态的过去分词 installed（被安装）。",
            family: "install (v.原形安装) | installing (v-ing安装) | installation (n.安装) | installed (v-ed过去分词被安装)。",
            details: "it needs to be professionally ________ 中 be 后面需要过去分词构成被动语态，供暖系统是被安装的一方；installing 是主动形式且需要宾语，installation 是名词，install 是动词原形，都不能跟在 be 后构成被动语态。",
            cn: "不管选择什么类型的供暖系统，为了让性能发挥到极致，都需要请专业人员来安装。",
            jp: "どのような暖房システムを選んでも、最適な性能のためには専門的に設置される（installed）必要があります。"
        }
    },
    // [0405]
    {
        id: 15,
        target: "demonstrate",
        category: "本番",
        stem: "Join the workshop and learn from master painter Claudia Morales as she ________ acrylic landscape painting on November 12.",
        options: ["demonstrating", "demonstrated", "demonstrate", "demonstrates"],
        correct: "demonstrates",
        explanations: {
            guide: "as 引导时间状语从句，表示将来的内容也用现在时，主语 she 是第三人称单数，选 demonstrates（演示）。",
            family: "demonstrating (v-ing演示) | demonstrated (v-ed过去式演示) | demonstrate (v.原形演示) | demonstrates (v.第三人称单数演示)。",
            details: "as she ________ acrylic landscape painting 中 as 表示两个分句内容同时进行，前半部分是呼吁参加研讨会，as 从句也是将来的事情，时间状语从句中用现在时表示将来；demonstrate 是原形，主谓不一致，demonstrated 是过去式，demonstrating 不能作谓语。构成时间状语从句的连词还有 when、before、after、once、until、by the time、as soon as 等。",
            cn: "请参加11月12日的研讨会，观看并学习大师级画家克劳迪亚·莫拉莱斯演示的丙烯风景画。",
            jp: "11月12日に巨匠画家Claudia Moralesがアクリル風景画を実演する（demonstrates）ワークショップに参加して学んでください。"
        }
    },
    // [0406]
    {
        id: 16,
        target: "include",
        category: "本番",
        stem: "Later this month, Mr. Schmidt will travel to Hamburg, where his schedule ________ a client meeting, a news conference, and dinner with the mayor.",
        options: ["include", "is included", "including", "includes"],
        correct: "includes",
        explanations: {
            guide: "where 从句主语 his schedule 是单数，后面有宾语，选主动语态 includes（包括）。",
            family: "include (v.原形包括) | is included (被动语态被包括) | including (v-ing/介词包括) | includes (v.第三人称单数包括)。",
            details: "where his schedule ________ a client meeting 中空格处需要与单数主语 schedule 对应的谓语动词，后面列举了作宾语的名词，所以需要带 -s 且为主动语态；include 主谓不一致，被动语态 is included 不接宾语，including 不能作谓语。",
            cn: "本月晚些时候，施密特先生将前往汉堡，在那里与客户会面、举行新闻发布会，并与市长共进晚餐。",
            jp: "今月後半、Schmidt氏はハンブルクへ出張し、そこでスケジュールには顧客との会議、記者会見、市長との夕食が含まれています（includes）。"
        }
    },
    // [0407]
    {
        id: 17,
        target: "evaluate",
        category: "本番",
        stem: "Earlier this year, the International Wilderness Conservation Society ________ over 10,000 species for their ability to survive climate change.",
        options: ["evaluates", "evaluated", "has evaluated", "will evaluate"],
        correct: "evaluated",
        explanations: {
            guide: "句首 Earlier this year 是过去的时间点，选过去式 evaluated（评估了）。",
            family: "evaluates (v.第三人称单数评估) | evaluated (v-ed过去式评估) | has evaluated (现在完成时已经评估) | will evaluate (将来时将评估)。",
            details: "Earlier this year, the Society ________ over 10,000 species 中 earlier this year 是过去的时间点，空格中应填入过去式；现在完成时表示从过去持续到现在，不能与表示过去的时间一起使用，evaluates 和 will evaluate 的时态也与过去时间点不符。",
            cn: "今年早些时候，国际自然保护协会评估了1万多个物种是否可能有能力在气候变化中生存下来。",
            jp: "今年初め、International Wilderness Conservation Societyは、気候変動の中で生き残る能力について10,000種以上を評価しました（evaluated）。"
        }
    },
    // [0408]
    {
        id: 18,
        target: "surpass",
        category: "本番",
        stem: "Mr. Wood predicts the construction cost for the new city library ________ the budget approved by the city.",
        options: ["has surpassed", "will surpass", "surpass", "surpassing"],
        correct: "will surpass",
        explanations: {
            guide: "predict 表示对将来的预测，从句用将来时，选 will surpass（将超过）。",
            family: "has surpassed (现在完成时已经超过) | will surpass (将来时将超过) | surpass (v.原形超过) | surpassing (v-ing超过)。",
            details: "Mr. Wood predicts the construction cost ________ the budget 中省略了关系代词 that，空格处需要 that 从句的谓语动词；predict 表示对将来的预测，所以用将来时。has surpassed 时态不符，主语 cost 是单数，现在时 surpass 需要加 -s，surpassing 不能作谓语。",
            cn: "伍德先生预测，新市立图书馆的建设费用将超过市政府批准的预算。",
            jp: "Wood氏は、新しい市立図書館の建設費が市によって承認された予算を上回る（will surpass）と予測しています。"
        }
    },
    // [0409]
    {
        id: 19,
        target: "allow",
        category: "本番",
        stem: "The agreement that was reached ________ the company to continue selling products featuring the characters from a popular cartoon.",
        options: ["allow", "allowable", "allowing", "allowed"],
        correct: "allowed",
        explanations: {
            guide: "主语 The agreement 是第三人称单数，空格处需要谓语动词，选过去式 allowed（允许了）。",
            family: "allow (v.原形允许) | allowable (adj.可允许的) | allowing (v-ing允许) | allowed (v-ed过去式允许)。",
            details: "The agreement that was reached ________ the company to continue 中定语从句 that was reached 修饰主语 agreement，空格处需要谓语动词；allow 需要加 -s 才能与单数主语一致，形容词和现在分词不能作谓语，所以用过去式。",
            cn: "达成的协议允许该公司继续销售以这部流行动画片中的角色为主题的产品。",
            jp: "到達した合意により、その会社は人気アニメのキャラクターを特徴とする製品の販売を続けることが許可されました（allowed）。"
        }
    },
    // [0410]
    {
        id: 20,
        target: "choose",
        category: "本番",
        stem: "Once all entries have been submitted, Daniel Miller, the advertising director, ________ the winning slogan.",
        options: ["choose", "has chosen", "was choosing", "will choose"],
        correct: "will choose",
        explanations: {
            guide: "Once 引导时间状语从句，用现在完成时表示将来的条件，主句用将来时，选 will choose（将选出）。",
            family: "choose (v.原形选择) | has chosen (现在完成时已经选出) | was choosing (过去进行时当时正在选择) | will choose (将来时将选出)。",
            details: "Once all entries have been submitted, Daniel Miller ________ the winning slogan 中 once 从句是表示时间的状语从句，现在完成时表示将来的条件，主句动词应为将来时；choose 需要加 -s 才能与单数主语一致，has chosen 和 was choosing 时态不符。",
            cn: "一旦所有参赛作品提交完毕，广告总监丹尼尔·米勒将选出获奖标语。",
            jp: "すべての応募作品が提出されたら、広告部長のDaniel Millerが優勝スローガンを選びます（will choose）。"
        }
    }
];
