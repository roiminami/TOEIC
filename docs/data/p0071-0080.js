// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0071-0080.js)
// 题目编号 0071-0080
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "pleasure",
        pos: "名",
        ipa: "/ˈpleʒər/",
        cn: "喜悦，愉快；乐趣，娱乐",
        jp: "喜び、楽しみ；娯楽",
        family: "please / pleased / pleasant / pleasure",
        tips: "介词 for 后面需要名词作宾语。固定表达 on business or for pleasure 表示“出差或休闲娱乐”，并列连词 or 前后形式相同。注意不要与形容词 pleasant（愉快的）混淆。",
        desc: "It was a pleasure to meet you."
    },
    {
        word: "protective",
        pos: "形",
        ipa: "/prəˈtektɪv/",
        cn: "保护的，防护的",
        jp: "保護する、防御用の",
        family: "protect / protects / protective / protectively / protection",
        tips: "形容词后缀 -ive，常修饰名词。托业中常与 goggles、gloves、clothing 等防护用品搭配，如 protective goggles（防护镜）。",
        desc: "Wear protective gloves."
    },
    {
        word: "alphabetically",
        pos: "副",
        ipa: "/ˌælfəˈbetɪkli/",
        cn: "按字母顺序地",
        jp: "アルファベット順に",
        family: "alphabet / alphabets / alphabetical / alphabetically",
        tips: "副词后缀 -ly。句子要素完整时，用副词修饰动词部分，如 arranged alphabetically（按字母顺序排列）。注意不要与形容词 alphabetical 混淆。",
        desc: "List the names alphabetically."
    },
    {
        word: "creatively",
        pos: "副",
        ipa: "/kriˈeɪtɪvli/",
        cn: "有创造性地，创造性地",
        jp: "創造的に",
        family: "create / creative / creatively / creation",
        tips: "副词修饰动词，如 think creatively（创造性地思考）。think 作不及物动词时后面不接宾语，需要副词作修饰语。",
        desc: "She solves problems creatively."
    },
    {
        word: "strict",
        pos: "形",
        ipa: "/strɪkt/",
        cn: "严格的，严厉的",
        jp: "厳しい、厳格な",
        family: "strict / strictly / strictness / strictest",
        tips: "“冠词 + 空格 + 名词”结构中填修饰名词的形容词，如 a strict dress code（严格的着装规定）。最高级 strictest 前通常要用 the，不用 a。",
        desc: "Our teacher is very strict."
    },
    {
        word: "assuredly",
        pos: "副",
        ipa: "/əˈʃʊrədli/",
        cn: "无疑地，毫无疑问地；自信地",
        jp: "確かに、間違いなく；自信を持って",
        family: "assured / assuredness / more assured / assuredly",
        tips: "助动词 will 和动词原形 be 之间是副词的基本位置，即使不认识 assuredly（无疑地），也可凭词尾 -ly 和位置判断。",
        desc: "He will assuredly succeed."
    },
    {
        word: "responsible",
        pos: "形",
        ipa: "/rɪˈspɑːnsəbl/",
        cn: "有责任的，负责的；可靠的",
        jp: "責任がある、担当している；信頼できる",
        family: "responsibilities / responsibility / responsible / responsibly",
        tips: "重要表达 be responsible for X（对 X 负有责任）。be 动词后作补语且后接 for 时，选形容词 responsible，不要选名词 responsibility。",
        desc: "She is responsible for sales."
    },
    {
        word: "sharply",
        pos: "副",
        ipa: "/ˈʃɑːrpli/",
        cn: "急剧地，大幅度地；锋利地",
        jp: "急激に、大幅に；鋭く",
        family: "sharp / sharpen / sharply / sharpness",
        tips: "不及物动词后面常用副词修饰，如 rose sharply（急剧上升）。在股价、价格涨跌语境中 sharply 表示幅度大。",
        desc: "Prices fell sharply."
    },
    {
        word: "appearance",
        pos: "名",
        ipa: "/əˈpɪrəns/",
        cn: "外观，形象；出现",
        jp: "外見、見た目；出現",
        family: "appearance / appear / appeared / appears",
        tips: "“冠词 + 形容词 + 空格 + is”结构中缺少主语，需要名词。professional appearance 表示“与工作相称的形象”。",
        desc: "His appearance is neat."
    },
    {
        word: "selection",
        pos: "名",
        ipa: "/sɪˈlekʃn/",
        cn: "选择；供选择的范围，精选品",
        jp: "選択；品ぞろえ、選りすぐりのもの",
        family: "select / selection / selects / selecting",
        tips: "名词后缀 -tion。a large selection of X 表示“种类丰富的 X、广泛的 X 选择”，常作及物动词 offer 的宾语。",
        desc: "The shop has a wide selection."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0071]
    {
        id: 1,
        target: "pleasure",
        category: "練習",
        stem: "Despite the long flight, we had a ________ stay at the small hotel near the station.",
        options: ["pleasure", "pleasant", "pleased", "please"],
        correct: "pleasant",
        explanations: {
            guide: "冠词 a 与名词 stay 之间需要形容词，选 pleasant（愉快的）。",
            family: "pleasure (n.喜悦/娱乐) | pleasant (adj.愉快的) | pleased (adj.高兴的; v-ed过去式/过去分词) | please (v.使高兴)。",
            details: "a … stay 中空所须修饰 stay，需要形容词；名词作定语在此搭配不自然，动词不能接在 a 后，表示人感受的形容词也不能修饰 stay 这一事物。Despite … 的让步关系提示此处描述住宿体验的性质。",
            cn: "尽管飞行时间很长，我们在车站附近的小酒店住得很愉快。",
            jp: "長いフライトにもかかわらず、駅近くの小さなホテルで快適な（pleasant）滞在ができました。"
        }
    },
    // [0072]
    {
        id: 2,
        target: "protective",
        category: "練習",
        stem: "Thick gloves ________ workers' hands from sharp tools and hot surfaces in the factory.",
        options: ["protects", "protectively", "protective", "protect"],
        correct: "protect",
        explanations: {
            guide: "复数主语后缺少谓语时选动词原形 protect（保护）；protect A from B 表示“保护 A 免受 B 伤害”。",
            family: "protects (v.第三人称单数) | protectively (adv.保护地) | protective (adj.保护的/防护的) | protect (v.保护)。",
            details: "Thick gloves 是复数主语、空所后接宾语 workers' hands 并接 from …，需要动词原形作谓语；第三人称单数与主语不一致，副词和形容词不能作谓语。",
            cn: "厚手套在工厂里保护工人的手免受锋利工具和高温表面的伤害。",
            jp: "厚手の手袋は、工場で鋭い工具や熱い表面から作業員の手を保護します（protect）。"
        }
    },
    // [0073]
    {
        id: 3,
        target: "alphabetically",
        category: "練習",
        stem: "To make searching easier, the files are kept in ________ order rather than by the date they were created.",
        options: ["alphabetical", "alphabetically", "alphabet", "alphabets"],
        correct: "alphabetical",
        explanations: {
            guide: "介词 in 与名词 order 之间需要形容词，选 alphabetical（按字母顺序的）；in alphabetical order 为固定搭配。",
            family: "alphabetical (adj.按字母顺序的) | alphabetically (adv.按字母顺序地) | alphabet (n.字母) | alphabets (n.复数，字母)。",
            details: "in … order 中空所须修饰 order，需要形容词；名词不能作此定语，副词不能直接修饰名词。rather than by the date … 与之对照，说明的是一种排列顺序的性质。",
            cn: "为了便于查找，这些文件按字母顺序存放，而不是按创建日期存放。",
            jp: "検索しやすくするため、ファイルは作成日順ではなくアルファベット順（alphabetical order）に保管されています。"
        }
    },
    // [0074]
    {
        id: 4,
        target: "creatively",
        category: "練習",
        stem: "Rather than copying competitors, the team came up with a ________ solution to reduce delivery costs.",
        options: ["creatively", "creation", "create", "creative"],
        correct: "creative",
        explanations: {
            guide: "冠词 a 与名词 solution 之间需要形容词，选 creative（有创造力的）。",
            family: "creatively (adv.有创造性地) | creation (n.创造) | create (v.创造) | creative (adj.创造的; n.创作者)。",
            details: "a … solution to reduce … 中空所须修饰 solution，需要形容词；副词不能直接修饰名词，名词不能作定语表示“有创造力的”，动词也不能接在 a 后。Rather than copying … 的对比提示此处是性质描述。",
            cn: "该团队没有模仿竞争对手，而是想出了一个降低配送成本的创造性解决方案。",
            jp: "競合他社を真似るのではなく、そのチームは配送コストを下げる創造的な（creative）解決策を考え出しました。"
        }
    },
    // [0075]
    {
        id: 5,
        target: "strict",
        category: "練習",
        stem: "For safety reasons, visitors are ________ prohibited from entering the construction area without a helmet.",
        options: ["strictest", "strict", "strictness", "strictly"],
        correct: "strictly",
        explanations: {
            guide: "修饰过去分词 prohibited 的成分用副词，选 strictly（严格地）；strictly prohibited 表示“严格禁止”。",
            family: "strictest (adj.最高级，最严格的) | strict (adj.严格的) | strictness (n.严格) | strictly (adv.严格地)。",
            details: "are … prohibited 中谓语已完整，空所位于分词前只能作修饰语表示程度，需要副词；形容词和名词不能修饰分词，最高级也不能处在此位置。",
            cn: "出于安全原因，访客被严格禁止在不戴安全帽的情况下进入施工区域。",
            jp: "安全上の理由から、訪問者はヘルメットなしで建設区域に入ることを厳しく（strictly）禁じられています。"
        }
    },
    // [0076]
    {
        id: 6,
        target: "assuredly",
        category: "練習",
        stem: "Her calm ________ during the difficult negotiations helped the team reach an agreement.",
        options: ["more assured", "assuredly", "assuredness", "assured"],
        correct: "assuredness",
        explanations: {
            guide: "所有格与形容词之后、谓语 helped 之前缺少作主语的名词，选 assuredness（自信）。",
            family: "more assured (adj.比较级，更自信的) | assuredly (adv.无疑地) | assuredness (n.自信) | assured (adj.自信的)。",
            details: "Her calm … during … 中 calm 只能修饰名词，helped 需要主语，空所须为名词中心词；形容词和比较级不能作主语中心词，副词也不能作主语。",
            cn: "她在艰难谈判中沉着自信，帮助团队达成了协议。",
            jp: "難しい交渉の間、彼女の落ち着いた自信（assuredness）がチームの合意形成を助けました。"
        }
    },
    // [0077]
    {
        id: 7,
        target: "responsible",
        category: "練習",
        stem: "As team leader, she is ________ for checking the schedule and informing everyone of any changes.",
        options: ["responsibly", "responsible", "responsibility", "responsibilities"],
        correct: "responsible",
        explanations: {
            guide: "be responsible for X 是“对 X 负责”的固定表达，选形容词 responsible。",
            family: "responsibly (adv.可靠地) | responsible (adj.有责任的/负责的) | responsibility (n.责任) | responsibilities (n.复数，责任)。",
            details: "空所作 is 的补语且后接 for checking … and informing … 两个并列动名词，固定搭配 be responsible for 需要形容词；名词作补语语义不通，副词不能作 is 的补语。",
            cn: "作为团队负责人，她负责检查日程并将任何变更通知所有人。",
            jp: "チームリーダーとして、彼女はスケジュールを確認し、変更があれば全員に知らせる責任を負っています（responsible）。"
        }
    },
    // [0078]
    {
        id: 8,
        target: "sharply",
        category: "練習",
        stem: "The chef keeps his knives very ________ so that they can cut vegetables cleanly and safely.",
        options: ["sharp", "sharpen", "sharpness", "sharply"],
        correct: "sharp",
        explanations: {
            guide: "keep + 宾语 + 形容词表示“使保持某种状态”，very 之后选形容词 sharp（锋利的）。",
            family: "sharp (adj.锋利的) | sharpen (v.削尖) | sharpness (n.锐利) | sharply (adv.急剧地)。",
            details: "keeps his knives very … 中空所作宾语补语表示刀的状态且被 very 修饰，需要形容词；动词和名词不能被 very 修饰作补语，副词也不能作宾语补语。so that … 的目的从句与锋利的语义呼应。",
            cn: "这位厨师把刀保持得非常锋利，以便能干净利落、安全地切菜。",
            jp: "そのシェフは、野菜をきれいに安全に切れるよう、包丁をとても鋭く（sharp）保っています。"
        }
    },
    // [0079]
    {
        id: 9,
        target: "appearance",
        category: "練習",
        stem: "As the company's spokesperson, he ________ on television every Friday to explain new products.",
        options: ["appear", "appearance", "appears", "appeared"],
        correct: "appears",
        explanations: {
            guide: "第三人称单数主语的习惯性动作（every Friday）用动词第三人称单数 appears（露面、出现）。",
            family: "appear (v.出现) | appearance (n.外观/形象) | appears (v.第三人称单数) | appeared (v-ed过去式/过去分词)。",
            details: "he 后缺少谓语、空所后接 on television 和频率状语 every Friday，表示现在的习惯，需要第三人称单数动词；动词原形与主语不一致，过去式与 every Friday 的现在习惯不合，名词不能作谓语。",
            cn: "作为公司发言人，他每周五都会在电视上露面，介绍新产品。",
            jp: "会社の広報担当者として、彼は毎週金曜日にテレビに出演し（appears）、新製品を説明します。"
        }
    },
    // [0080]
    {
        id: 10,
        target: "selection",
        category: "練習",
        stem: "When choosing a venue, ________ a place near the station will make it easier for guests to attend.",
        options: ["selection", "selects", "select", "selecting"],
        correct: "selecting",
        explanations: {
            guide: "主句缺少主语时可用动名词短语作主语，选 selecting（选择）。",
            family: "selection (n.选择/供选择的范围) | selects (v.第三人称单数) | select (v.选择; adj.挑选出来的) | selecting (v-ing/动名词，选择)。",
            details: "When … 之后主句谓语是 will make，空所短语须作主语且后接宾语 a place，需要动名词；名词后不能再带宾语，动词原形和第三人称单数不能作主语。",
            cn: "选择场地时，选一个靠近车站的地方会让客人更容易出席。",
            jp: "会場を選ぶとき、駅に近い場所を選ぶこと（selecting）で、ゲストが参加しやすくなります。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0071]
    {
        id: 11,
        target: "pleasure",
        category: "本番",
        stem: "Travelpal Luggage is the perfect choice for travelers whether they are traveling on business or for ________.",
        options: ["pleased", "pleasant", "pleasure", "please"],
        correct: "pleasure",
        explanations: {
            guide: "并列连词 or 前后形式应相同，介词 for 后选名词 pleasure（娱乐）。",
            family: "pleased (adj.高兴的; v-ed过去式/过去分词) | pleasant (adj.愉快的) | pleasure (n.喜悦/娱乐) | please (v.使高兴)。",
            details: "on business or for … 前后对照，for 后需要名词与 business 对应；形容词和动词不能作 for 的宾语。",
            cn: "Travelpal Luggage 对于旅行者来说是最好的选择，不论他们是商务出行还是休闲娱乐。",
            jp: "トラベルパル・ラゲッジは、ビジネスでも娯楽（pleasure）でも、旅行者にとって最適な選択です。"
        }
    },
    // [0072]
    {
        id: 12,
        target: "protective",
        category: "本番",
        stem: "All visitors to the hotel during the construction phase must wear ________ goggles and helmets at all times.",
        options: ["protect", "protects", "protective", "protectively"],
        correct: "protective",
        explanations: {
            guide: "名词之前作定语的成分用形容词，选 protective（防护的）；防护用品前常用此词。",
            family: "protect (v.保护) | protects (v.第三人称单数) | protective (adj.保护的/防护的) | protectively (adv.保护地)。",
            details: "must wear … goggles and helmets 中空所位于名词 goggles 前作定语，需要形容词；动词形式会与 wear 冲突，副词不能修饰名词。注释：phase 意为“阶段”，protective goggles 是“防护镜”。",
            cn: "在施工期间，所有酒店参观者必须时刻佩戴防护镜和头盔。",
            jp: "建設期間中、ホテルへの来訪者は全員、常に保護用の（protective）ゴーグルとヘルメットを着用しなければなりません。"
        }
    },
    // [0073]
    {
        id: 13,
        target: "alphabetically",
        category: "本番",
        stem: "The client's files must be arranged ________ rather than by date to allow for easier searching.",
        options: ["alphabet", "alphabets", "alphabetical", "alphabetically"],
        correct: "alphabetically",
        explanations: {
            guide: "句子要素完整时，用副词修饰动词部分，选 alphabetically（按字母顺序地）。",
            family: "alphabet (n.字母) | alphabets (n.复数，字母) | alphabetical (adj.按字母顺序的) | alphabetically (adv.按字母顺序地)。",
            details: "must be arranged 已完整，空所与 rather than by date 对照表示排列方式，需要副词修饰 arranged；名词和形容词不能作方式状语。诀窍：-ly 是副词的常见标识。",
            cn: "为了搜索方便，客户档案必须按字母顺序排列而不是按日期排列。",
            jp: "検索しやすくするため、クライアントのファイルは日付順ではなくアルファベット順に（alphabetically）並べなければなりません。"
        }
    },
    // [0074]
    {
        id: 14,
        target: "creatively",
        category: "本番",
        stem: "Kaseguma Design has brightly colored meeting spaces, which are intended to help employees think ________.",
        options: ["create", "creative", "creatively", "creation"],
        correct: "creatively",
        explanations: {
            guide: "不及物动词后表示方式时用副词，选 creatively（有创造性地）。",
            family: "create (v.创造) | creative (adj.创造的; n.创作者) | creatively (adv.有创造性地) | creation (n.创造)。",
            details: "help employees think … 位于句末，think 不带宾语，空所表示思考方式，需要副词；动词会多出谓语，形容词和名词不能修饰 think（think 作及物动词通常接 that 从句）。",
            cn: "Kaseguma 设计公司的会议空间色彩明亮，旨在帮助员工进行创造性思考。",
            jp: "カセグマ・デザインには鮮やかな色の会議スペースがあり、従業員が創造的に（creatively）考える手助けをすることを目的としています。"
        }
    },
    // [0075]
    {
        id: 15,
        target: "strict",
        category: "本番",
        stem: "TAA Airlines has a ________ dress code which all staff adhere to diligently.",
        options: ["strict", "strictly", "strictness", "strictest"],
        correct: "strict",
        explanations: {
            guide: "“冠词 + 空格 + 名词”中填修饰名词的形容词，选 strict（严格的）。",
            family: "strict (adj.严格的) | strictly (adv.严格地) | strictness (n.严格) | strictest (adj.最高级，最严格的)。",
            details: "a … dress code 中空所须修饰复合名词 dress code，需要形容词；副词和名词不能作定语，最高级前应用 the 而不用 a。注释：adhere to 意为“遵守”，diligently 意为“认真地”。",
            cn: "TAA 航空全体员工认真遵守严格的着装规定。",
            jp: "TAA航空には、全スタッフが熱心に従う厳しい（strict）ドレスコードがあります。"
        }
    },
    // [0076]
    {
        id: 16,
        target: "assuredly",
        category: "本番",
        stem: "The spokesperson for Carter Robotics says its new room cleaning robot will ________ be revolutionary.",
        options: ["assured", "assuredness", "more assured", "assuredly"],
        correct: "assuredly",
        explanations: {
            guide: "助动词 will 与动词原形之间是副词的基本位置，选 assuredly（无疑地）。",
            family: "assured (adj.自信的) | assuredness (n.自信) | more assured (adj.比较级，更自信的) | assuredly (adv.无疑地)。",
            details: "will … be revolutionary 中 will 后已有 be 作谓语，空所只能修饰动词，需要副词；形容词、名词、比较级不能插入助动词与动词原形之间。注释：revolutionary 意为“划时代的”；即使不识此词，也可凭 -ly 与位置判断。",
            cn: "卡特机器人公司的发言人表示，他们的新型家居清洁机器人将毫无疑问是革命性的。",
            jp: "カーター・ロボティクスの広報担当者は、同社の新しい部屋掃除ロボットは間違いなく（assuredly）革命的なものになるだろうと述べています。"
        }
    },
    // [0077]
    {
        id: 17,
        target: "responsible",
        category: "本番",
        stem: "The office manager is ________ for regularly checking the inventory of office supplies and placing orders if needed.",
        options: ["responsibilities", "responsibility", "responsible", "responsibly"],
        correct: "responsible",
        explanations: {
            guide: "be responsible for X 是“对 X 负有责任”的重要表达，选形容词 responsible。",
            family: "responsibilities (n.复数，责任) | responsibility (n.责任) | responsible (adj.有责任的/负责的) | responsibly (adv.可靠地)。",
            details: "is … for regularly checking … and placing orders 中 for 后接动名词并列结构，固定搭配需要形容词作 is 的补语；名词作补语语义不通，副词不能作补语。",
            cn: "办公经理需要负责常规检查办公用品的库存，如有需要，还需负责订购。",
            jp: "オフィスマネージャーは、事務用品の在庫を定期的に確認し、必要に応じて発注する責任を負っています（responsible）。"
        }
    },
    // [0078]
    {
        id: 18,
        target: "sharply",
        category: "本番",
        stem: "Shares of Wellington Depot rose ________ after the retailer reported record sales in December.",
        options: ["sharp", "sharpen", "sharply", "sharpness"],
        correct: "sharply",
        explanations: {
            guide: "不及物动词后表示程度时用副词，选 sharply（急剧地）。",
            family: "sharp (adj.锋利的) | sharpen (v.削尖) | sharply (adv.急剧地) | sharpness (n.锐利)。",
            details: "Shares rose … after … 中 rose 已是谓语且不带宾语，空所表示上升幅度，需要副词；形容词和名词不能修饰 rose，动词会多出谓语。注释：share 意为“股票”，retailer 意为“零售商”。",
            cn: "Wellington Depot 公司的股票在其零售商于12月报告了最高销售纪录后急剧升值。",
            jp: "ウェリントン・デポの株価は、その小売業者が12月に記録的な売上を報告した後、急激に（sharply）上昇しました。"
        }
    },
    // [0079]
    {
        id: 19,
        target: "appearance",
        category: "本番",
        stem: "A professional ________ is one of the key elements of a successful job interview.",
        options: ["appearance", "appear", "appeared", "appears"],
        correct: "appearance",
        explanations: {
            guide: "“冠词 + 形容词 + 空格 + is”中缺少主语，选名词 appearance（外观）。",
            family: "appearance (n.外观/形象) | appear (v.出现) | appeared (v-ed过去式/过去分词) | appears (v.第三人称单数)。",
            details: "A professional … is … 中 professional 之后、is 之前缺少主语中心词，需要名词；动词形式不能作主语。professional appearance 表示“与工作相称的形象”。",
            cn: "与职业相称的形象在成功的求职面试中是一个关键要素。",
            jp: "プロフェッショナルな見た目（appearance）は、就職面接を成功させる重要な要素の一つです。"
        }
    },
    // [0080]
    {
        id: 20,
        target: "selection",
        category: "本番",
        stem: "Located in the heart of Manhattan, Gilford's café offers a large ________ of traditional and contemporary American, Japanese, and Chinese dishes.",
        options: ["select", "selection", "selects", "selecting"],
        correct: "selection",
        explanations: {
            guide: "offers 后缺少宾语时选名词 selection（供选择的范围），a large selection of ~ 表示“种类丰富的 ~”。",
            family: "select (v.选择; adj.挑选出来的) | selection (n.选择/供选择的范围) | selects (v.第三人称单数) | selecting (v-ing/动名词，选择)。",
            details: "a large … of dishes 中 large 之后、of 之前需要名词作 offers 的宾语；动词形式不能接在 large 后，动名词需带宾语，此处不合。",
            cn: "吉尔福德咖啡馆坐落于曼哈顿的中心，提供包括传统与现代美式、日式和中式菜肴的广泛选择。",
            jp: "マンハッタンの中心部にあるギルフォーズ・カフェは、伝統的で現代的なアメリカ料理、日本料理、中国料理の豊富な品ぞろえ（selection）を提供しています。"
        }
    }
];
