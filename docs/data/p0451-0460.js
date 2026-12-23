// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0451-0460.js)
// 题目编号 0451-0460
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "in addition to",
        pos: "介",
        ipa: "/ɪn əˈdɪʃn tuː/",
        cn: "除……之外（还）",
        jp: "〜に加えて",
        family: "in case of / besides / always",
        tips: "in addition to 后接名词，表示除此之外还……。in case of rain 意为万一下雨了。",
        desc: "In addition to English, she speaks French."
    },
    {
        word: "when",
        pos: "连",
        ipa: "/wen/",
        cn: "当……的时候",
        jp: "〜のとき",
        family: "soon / without / between",
        tips: "空格前后是两个分句时填连词 when；without、between 是介词后接名词。merge 意为合并。",
        desc: "When he arrived, we started."
    },
    {
        word: "despite",
        pos: "介",
        ipa: "/dɪˈspaɪt/",
        cn: "尽管",
        jp: "〜にもかかわらず",
        family: "because / even though / now that",
        tips: "despite 后接名词，even though 后接分句，意思同为尽管。adverse 意为不利的。",
        desc: "Despite the rain, we went out."
    },
    {
        word: "so",
        pos: "连",
        ipa: "/soʊ/",
        cn: "所以，因此",
        jp: "だから、そのため",
        family: "for / or / either",
        tips: "so 表示原因到结果；for 作连词时是结果加 for 加原因，顺序相反。either 与 or 固定搭配。",
        desc: "It was late, so we left."
    },
    {
        word: "even if",
        pos: "连",
        ipa: "/ˈiːvn ɪf/",
        cn: "即使",
        jp: "たとえ〜でも",
        family: "as though / rather than / so that",
        tips: "even if 接分句表示即使；so that 表示目的，as though 表示好像。rather than 不能接分句。",
        desc: "Even if it rains, we will go."
    },
    {
        word: "even though",
        pos: "连",
        ipa: "/ˈiːvn ðoʊ/",
        cn: "即使，尽管",
        jp: "〜にもかかわらず",
        family: "if not / such as / in case",
        tips: "Even though 接分句表示转折；In case 接分句表示以防。struggle 意为努力。",
        desc: "Even though it was late, he kept working."
    },
    {
        word: "during",
        pos: "介",
        ipa: "/ˈdʊrɪŋ/",
        cn: "在……期间",
        jp: "〜の間",
        family: "when / while / also",
        tips: "during 后接名词，when、while 后接分句。coworker 意为同事。",
        desc: "During the meeting, phones are off."
    },
    {
        word: "due to",
        pos: "介",
        ipa: "/duː tuː/",
        cn: "由于，因为",
        jp: "〜のため",
        family: "while / in order to / now that",
        tips: "due to 后接名词；now that 后接分句，意思同为由于。in order to 后接动词原形。",
        desc: "Due to rain, the game was canceled."
    },
    {
        word: "if",
        pos: "连",
        ipa: "/ɪf/",
        cn: "如果",
        jp: "もし〜なら",
        family: "likewise / nevertheless / besides",
        tips: "if 接分句表示条件；likewise、nevertheless 是副词无连接功能，besides 后接名词。disposal 意为处理。",
        desc: "If you need help, call me."
    },
    {
        word: "except for",
        pos: "介",
        ipa: "/ɪkˈsept fɔːr/",
        cn: "除了",
        jp: "〜を除いて",
        family: "although / however / even if",
        tips: "Except for 后接名词；Although、Even if 后接分句。However 是副词，常在 Part 6 作正解。",
        desc: "Except for Monday, we are open daily."
    }
];

// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0451]
    {
        id: 1,
        target: "in addition to",
        category: "練習",
        stem: "________ fire, employees should leave the building through the nearest emergency exit and gather in the parking lot across the street.",
        options: ["in addition to", "next", "always", "in case of"],
        correct: "in case of",
        explanations: {
            guide: "空格后是名词 fire 且表示紧急情况，选 in case of（万一）。",
            family: "in addition to (prep.除……之外) | next (adj./adv.下一个/接下来) | always (adv.总是) | in case of (prep.万一/在……情况下)。",
            details: "句首空格后是名词 fire，逗号后是完整分句，需要介词短语；语义是发生火灾时的应对，选 in case of。in addition to 表示追加与语义不合，always 和 next 不能接名词构成条件状语。",
            cn: "万一发生火灾，员工应通过最近的紧急出口离开大楼，并在街对面的停车场集合。",
            jp: "火災の場合（in case of）、従業員は最寄りの非常口から建物を出て、通りの向かいの駐車場に集合してください。"
        }
    },
    // [0452]
    {
        id: 2,
        target: "when",
        category: "練習",
        stem: "She left the office quietly ________ saying goodbye to her colleagues, who were still discussing the proposal in the meeting room.",
        options: ["between", "soon", "without", "when"],
        correct: "without",
        explanations: {
            guide: "空格后是动名词 saying，选介词 without（没有）。",
            family: "between (prep.在……之间) | soon (adv.马上/不久) | without (prep.没有) | when (conj.当……的时候)。",
            details: "空格后 saying goodbye 是动名词短语，作伴随状语需要介词 without，表示没有道别就离开；when 是连词需要接分句，between 需要接名词并表示两者之间，soon 是副词不能接动名词短语。",
            cn: "她悄悄离开了办公室，没有向还在会议室讨论提案的同事们道别。",
            jp: "彼女は、会議室でまだ提案を議論していた同僚に別れを告げることなく（without）、静かにオフィスを出ました。"
        }
    },
    // [0453]
    {
        id: 3,
        target: "despite",
        category: "練習",
        stem: "________ the hotel was fully booked for the weekend, the receptionist managed to find a small room for the traveler who arrived late at night.",
        options: ["despite", "now that", "even though", "because"],
        correct: "even though",
        explanations: {
            guide: "空格后是完整分句且与后文转折，选 even though（即使）。",
            family: "despite (prep.尽管) | now that (conj.由于/既然) | even though (conj.即使) | because (conj.因为)。",
            details: "空格后 the hotel was fully booked 是完整分句，逗号后是转折的主句，需要连接分句的 even though；despite 是介词需要接名词，because 和 now that 表示原因，与找到房间的转折语义不合。",
            cn: "即使酒店周末已订满，前台接待员还是为深夜抵达的旅客找到了一间小房间。",
            jp: "ホテルは週末満室だったにもかかわらず（even though）、受付係は深夜に到着した旅行者のために小さな部屋を見つけました。"
        }
    },
    // [0454]
    {
        id: 4,
        target: "so",
        category: "練習",
        stem: "He decided to stay home and rest for the day, ________ he had been feeling unwell since early that morning.",
        options: ["either", "so", "or", "for"],
        correct: "for",
        explanations: {
            guide: "空格后是原因分句，选 for（因为）。",
            family: "either (conj./adv.或者/也) | so (conj.所以) | or (conj.或者) | for (conj./prep.因为/为了)。",
            details: "空格前是留在家休息的决定，空格后是身体不适的原因，结果在前、原因在后，需要表示原因的 for；so 表示结果会颠倒逻辑，or 表示选择，either 需要与 or 搭配。",
            cn: "他决定待在家里休息一天，因为他从那天清早就一直感到不舒服。",
            jp: "彼はその日の朝早くから体調が悪かったため（for）、家で休むことにしました。"
        }
    },
    // [0455]
    {
        id: 5,
        target: "even if",
        category: "練習",
        stem: "She set aside a portion of her salary every month ________ she could eventually afford to buy a small apartment near her office.",
        options: ["rather than", "so that", "even if", "as though"],
        correct: "so that",
        explanations: {
            guide: "空格后是目的分句，选 so that（以便）。",
            family: "rather than (prep./conj.而不是) | so that (conj.以便/为了) | even if (conj.即使) | as though (conj.好像)。",
            details: "空格前是每月存钱的行为，空格后是最终能买公寓的目的，需要表示目的的 so that；even if 表示让步、as though 表示好像、rather than 表示而不是，都不能引出目的分句。",
            cn: "她每月存下部分工资，以便最终能买得起办公室附近的一套小公寓。",
            jp: "彼女は、最終的にオフィスの近くに小さなアパートを買えるように（so that）、毎月給料の一部を貯金しました。"
        }
    },
    // [0456]
    {
        id: 6,
        target: "even though",
        category: "練習",
        stem: "Please take an umbrella with you ________ it starts raining while you are walking to the station this evening.",
        options: ["Such as", "Even though", "If not", "In case"],
        correct: "In case",
        explanations: {
            guide: "空格后是可能发生的分句，选 In case（以防）。",
            family: "Such as (prep.例如) | Even though (conj.即使) | If not (conj.如果不) | In case (conj.以防/万一)。",
            details: "空格前是带伞的建议，空格后是可能下雨的情况，表示预防，需要 In case；Even though 表示让步转折，Such as 用于举例，If not 需要构成 If not 的省略结构，都不合语义。",
            cn: "今晚步行去车站时请带上伞，以防开始下雨。",
            jp: "今夜駅まで歩く間に雨が降り始める場合に備えて（In case）、傘を持って行ってください。"
        }
    },
    // [0457]
    {
        id: 7,
        target: "during",
        category: "練習",
        stem: "________ she was reviewing the contract in her office, her assistant was preparing the presentation materials for the afternoon meeting.",
        options: ["also", "during", "when", "while"],
        correct: "while",
        explanations: {
            guide: "空格后是分句且两件事同时进行，选 while（当……时候）。",
            family: "also (adv.也/而且) | during (prep.在……期间) | when (conj.当……的时候) | while (conj.当……时候/而)。",
            details: "空格后 she was reviewing... 是完整分句，与主句动作同时进行，需要连词 while；during 是介词需要接名词，when 虽可接分句但不如 while 强调同时进行，also 是副词不能连接分句。",
            cn: "当她在办公室审查合同时，她的助手正在为下午的会议准备演示材料。",
            jp: "彼女がオフィスで契約書を確認している間（while）、アシスタントは午後の会議のプレゼン資料を準備していました。"
        }
    },
    // [0458]
    {
        id: 8,
        target: "due to",
        category: "練習",
        stem: "________ the new manager has taken over the department, several outdated procedures have already been revised to improve efficiency.",
        options: ["now that", "due to", "in order to", "while"],
        correct: "now that",
        explanations: {
            guide: "空格后是完整分句且表示原因，选 now that（由于）。",
            family: "now that (conj.由于/既然) | due to (prep.由于) | in order to (prep.为了) | while (conj.当……时候/而)。",
            details: "空格后 the new manager has taken over... 是完整分句，逗号后是结果，需要连接分句并表示原因的 now that；due to 是介词需要接名词，in order to 后接动词原形，while 表示时间或对比与因果语义不合。",
            cn: "由于新经理已经接管了该部门，几项过时的程序已经被修订以提高效率。",
            jp: "新しいマネージャーが部署を引き継いだため（now that）、効率を上げるためにいくつかの古い手順がすでに改訂されました。"
        }
    },
    // [0459]
    {
        id: 9,
        target: "if",
        category: "練習",
        stem: "________ you submit the application form by Friday, the admissions office will be able to process it before the end of the month.",
        options: ["nevertheless", "besides", "if", "likewise"],
        correct: "if",
        explanations: {
            guide: "空格后是条件分句，选 if（如果）。",
            family: "nevertheless (adv.尽管如此) | besides (prep./adv.除……之外/而且) | if (conj.如果) | likewise (adv.同样地)。",
            details: "空格后 you submit... 是完整分句，逗号后是条件成立的结果，需要引出条件分句的 if；nevertheless 和 likewise 是副词不能连接分句，besides 需要接名词。",
            cn: "如果你在周五之前提交申请表，招生办公室就能在月底之前处理它。",
            jp: "金曜日までに申請書を提出すれば（if）、入試事務局は月末までに処理できます。"
        }
    },
    // [0460]
    {
        id: 10,
        target: "except for",
        category: "練習",
        stem: "The new policy was unpopular with many employees. ________, the management decided to keep it in place for at least another year.",
        options: ["Even if", "Except for", "Although", "However"],
        correct: "However",
        explanations: {
            guide: "空格位于新句子句首表示转折，选副词 However（然而）。",
            family: "Even if (conj.即使) | Except for (prep.除了) | Although (conj.虽然) | However (adv.然而)。",
            details: "空格前是完整句子，空格后逗号再接完整分句，是两个独立句子之间的转折关系，需要副词 However；Although 和 Even if 是连词需要连接同一句中的分句，Except for 是介词需要接名词。",
            cn: "新政策不受许多员工欢迎。然而，管理层决定至少再保留一年。",
            jp: "新しい方針は多くの従業員に不評でした。しかし（However）、経営陣は少なくともあと1年は維持することにしました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0451]
    {
        id: 11,
        target: "in addition to",
        category: "本番",
        stem: "Smile Cable Television offers a variety of movie channels ________ local news and sports.",
        options: ["always", "in case of", "in addition to", "next"],
        correct: "in addition to",
        explanations: {
            guide: "空格后是名词且表示追加，选 in addition to（除……之外）。",
            family: "always (adv.总是) | in case of (prep.万一/在……情况下) | in addition to (prep.除……之外) | next (adj./adv.下一个/接下来)。",
            details: "连接空格前分句和空格后名词的是介词。介词 in case of 和 in addition to 中符合句意的是 in addition to；in case of 经常用于 in case of rain 这样的结构，与句意不符。always 是副词，next 是形容词、副词，都没有连接功能。",
            cn: "Smile 有线电视除了当地的新闻和体育节目之外，还提供各种电影频道。",
            jp: "Smile Cable Televisionは、地元のニュースとスポーツに加えて（in addition to）、さまざまな映画チャンネルを提供しています。"
        }
    },
    // [0452]
    {
        id: 12,
        target: "when",
        category: "本番",
        stem: "Payroll procedure changed ________ the company merged with Olsson Corporation in July.",
        options: ["when", "soon", "without", "between"],
        correct: "when",
        explanations: {
            guide: "空格前后是两个分句，选连词 when（当……的时候）。",
            family: "when (conj.当……的时候) | soon (adv.马上/不久) | without (prep.没有) | between (prep.在……之间)。",
            details: "从选项可以判断这是连词/介词类型，需要着眼于句子结构。空格前后是两个分句，因此需要填入连接分句的连词，选项中只有 when 是连词。soon 意为马上，是副词，没有连接功能；without 意为没有、between 意为在……之间，都是介词，后面需要接名词。merge 意为合并。",
            cn: "7 月，该公司与 Olsson 公司合并后，工资支付的手续发生了变更。",
            jp: "7月に会社がOlsson Corporationと合併したとき（when）、給与手続きが変更されました。"
        }
    },
    // [0453]
    {
        id: 13,
        target: "despite",
        category: "本番",
        stem: "Swallow Airways Flight 990 arrived at HwangBo International Airport on time ________ the adverse weather conditions.",
        options: ["because", "even though", "now that", "despite"],
        correct: "despite",
        explanations: {
            guide: "空格后是名词短语，选介词 despite（尽管）。",
            family: "because (conj.因为) | even though (conj.即使) | now that (conj.由于/既然) | despite (prep.尽管)。",
            details: "空格前是分句，空格后是 the adverse weather conditions 这一名词短语。连接名词的是介词，所以正确答案是 despite。because 意为因为、even though 意为尽管、now that 意为由于，都是连词，后面需要接句子。adverse 意为不利的。",
            cn: "尽管天气恶劣，Swallow 航空公司的 990 次航班还是准时抵达了黄浦国际机场。",
            jp: "悪天候にもかかわらず（despite）、Swallow Airways 990便はHwangBo国際空港に定刻に到着しました。"
        }
    },
    // [0454]
    {
        id: 14,
        target: "so",
        category: "本番",
        stem: "The workshop is expected to be well attended ________ we recommend that you make reservations in advance.",
        options: ["for", "or", "so", "either"],
        correct: "so",
        explanations: {
            guide: "空格前后是原因到结果，选 so（所以）。",
            family: "for (conj./prep.因为/为了) | or (conj.或者) | so (conj.所以) | either (conj./adv.或者/也)。",
            details: "空格前后分别是两个分句，因此需要填入连接两个分句的连词。与空格前后的原因到结果意思相符的是 so。for 也可以作连词，但意思是结果加 for 加原因，会将题目的含义颠倒；or 意为或，与句意不符；either 通常以 either X or Y 的固定形式出现。",
            cn: "这次研讨会预计会有很多人参加，所以建议提前预约。",
            jp: "ワークショップは多くの参加者が見込まれるため（so）、事前に予約することをお勧めします。"
        }
    },
    // [0455]
    {
        id: 15,
        target: "even if",
        category: "本番",
        stem: "It is a good idea to limit your cover letter to a single page ________ that is not specifically indicated in the job advertisement.",
        options: ["even if", "as though", "rather than", "so that"],
        correct: "even if",
        explanations: {
            guide: "空格前后分句构成让步关系，选 even if（即使）。",
            family: "even if (conj.即使) | as though (conj.好像) | rather than (prep./conj.而不是) | so that (conj.以便/为了)。",
            details: "连接空格前后两个分句的应当是连词，因此 even if、as though、so that 都有可能。而可以连接前半句最好将求职信限制在一页中和后半句招聘广告没有特别要求并且使意思通顺的是 even if；as though 意为好像、so that 意为以便，都与句意不符。rather than 不能接分句。",
            cn: "即使招聘广告中没有特别要求，但把求职信限制在一页里也是个好主意。",
            jp: "求人広告に特別な指示がなくても（even if）、カバーレターを1ページに収めるのは良い考えです。"
        }
    },
    // [0456]
    {
        id: 16,
        target: "even though",
        category: "本番",
        stem: "________ sales have been rising, Western Chemicals has been struggling to maintain a profit.",
        options: ["If not", "Such as", "Even though", "In case"],
        correct: "Even though",
        explanations: {
            guide: "逗号前后分句转折，选 Even though（即使）。",
            family: "If not (conj.如果不) | Such as (prep.例如) | Even though (conj.即使) | In case (conj.以防/万一)。",
            details: "空格中需要填入连接逗号前后两个分句的连词。由于逗号前后的内容是转折关系，营业额增加却努力维持利润，所以正确答案是表示转折的连词 Even though。If not 需要用在 If not, S V. 中；In case 虽然是连词但意为以防，与句意不符；Such as 不能接分句。struggle 意为努力。",
            cn: "尽管营业额一直在增长，但西部化工制品公司仍在努力维持利润。",
            jp: "売上が伸び続けているにもかかわらず（Even though）、Western Chemicalsは利益の維持に苦労しています。"
        }
    },
    // [0457]
    {
        id: 17,
        target: "during",
        category: "本番",
        stem: "Mr. Ikeda had no time to purchase gifts for coworkers ________ his stay in Tokyo.",
        options: ["when", "also", "during", "while"],
        correct: "during",
        explanations: {
            guide: "空格后是名词 his stay，选介词 during（在……期间）。",
            family: "when (conj.当……的时候) | also (adv.也/而且) | during (prep.在……期间) | while (conj.当……时候/而)。",
            details: "空格前是分句，后面是名词 his stay，因此空格中需要填入介词。选项中只有 during 是介词，表示在他停留的期间，意思也通顺。when 意为当……的时候、while 意为当……的时候、然而，是连词，需要接分句；also 意为而且，是副词。coworker 意为同事。",
            cn: "池田先生在东京期间没有时间给同事买礼物。",
            jp: "Ikeda氏は東京滞在中（during）、同僚への贈り物を買う時間がありませんでした。"
        }
    },
    // [0458]
    {
        id: 18,
        target: "due to",
        category: "本番",
        stem: "Eastbound Highway 66 was shut down Monday morning ________ icy road conditions.",
        options: ["while", "in order to", "now that", "due to"],
        correct: "due to",
        explanations: {
            guide: "空格后是名词短语，选介词 due to（由于）。",
            family: "while (conj.当……时候/而) | in order to (prep.为了) | now that (conj.由于/既然) | due to (prep.由于)。",
            details: "空格前是分句，后面是名词 icy road conditions，因此空格中应当填入介词，选项中只有 due to 是介词，表示由于道路结冰，意思也通顺。while 意为在……期间、now that 意为由于，都是需要接分句的连词；in order to 是不定式，后面要接动词原形。",
            cn: "由于路面结冰，东行的 66 号高速公路周一上午被封闭了。",
            jp: "路面の凍結のため（due to）、東行きの66号線は月曜日の朝に閉鎖されました。"
        }
    },
    // [0459]
    {
        id: 19,
        target: "if",
        category: "本番",
        stem: "Under the new recycling regulations, manufacturers are required to accept old equipment for disposal ________ a customer is purchasing a new item.",
        options: ["if", "likewise", "nevertheless", "besides"],
        correct: "if",
        explanations: {
            guide: "空格前后分句构成条件关系，选 if（如果）。",
            family: "if (conj.如果) | likewise (adv.同样地) | nevertheless (adv.尽管如此) | besides (prep./adv.除……之外/而且)。",
            details: "从选项来看，这是介词/连词类型，需要确认句子结构。空格中需要填入连接前后分句的连词，所以正确答案是 if。likewise 意为同样地、nevertheless 意为尽管如此，都是不具备连接功能的副词；besides 意为除……之外，是需要接名词的介词、副词。disposal 意为处理。",
            cn: "根据新的回收规定，当顾客购买新商品时，制造商应当回收旧设备进行处理。",
            jp: "新しいリサイクル規制のもとでは、顧客が新しい商品を購入する場合（if）、製造業者は古い機器を廃棄のために受け取ることが求められます。"
        }
    },
    // [0460]
    {
        id: 20,
        target: "except for",
        category: "本番",
        stem: "________ a short rainy period from March to May, the climate in Red Desert is mostly hot and dry.",
        options: ["Although", "However", "Except for", "Even if"],
        correct: "Except for",
        explanations: {
            guide: "空格后是名词短语，选介词 Except for（除了）。",
            family: "Although (conj.虽然) | However (adv.然而) | Except for (prep.除了) | Even if (conj.即使)。",
            details: "空格后到逗号前是名词短语，逗号后是一个分句，因此空格中需要填入连接名词的介词，选项中只有 Except for 是介词。Although 意为尽管、Even if 意为即使，都是连接两个分句的连词；However 意为然而，是副词，经常在 Part 6 而不是 Part 5 中作为正确答案出现。",
            cn: "除了 3 月至 5 月短暂的雨季之外，红色沙漠的气候主要是炎热且干燥的。",
            jp: "3月から5月の短い雨季を除き（Except for）、Red Desertの気候はほとんど暑く乾燥しています。"
        }
    }
];
