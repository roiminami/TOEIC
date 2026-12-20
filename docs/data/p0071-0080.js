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
        stem: "We went to the beach for ________, not for work.",
        options: ["pleasure", "pleased", "pleasant", "please"],
        correct: "pleasure",
        explanations: {
            guide: "空格前面是介词 for，介词后面需要名词作宾语，选 pleasure（娱乐、乐趣）。",
            family: "pleasure (n.喜悦/娱乐) | pleased (adj.高兴的; v-ed过去式/过去分词) | pleasant (adj.愉快的) | please (v.使高兴)。",
            details: "pleased 和 pleasant 都是形容词，please 是动词原形，都不能作介词 for 的宾语。",
            cn: "我们去海滩是为了娱乐，不是为了工作。",
            jp: "私たちは仕事ではなく、楽しみ（pleasure）のためにビーチへ行きました。"
        }
    },
    // [0072]
    {
        id: 2,
        target: "protective",
        category: "練習",
        stem: "Please wear ________ gloves when you clean.",
        options: ["protects", "protectively", "protect", "protective"],
        correct: "protective",
        explanations: {
            guide: "空格后面是名词 gloves，空格处需要修饰名词的形容词，选 protective（防护的）。",
            family: "protects (v.第三人称单数) | protectively (adv.保护地) | protect (v.保护) | protective (adj.保护的/防护的)。",
            details: "protect 和 protects 是动词形式，protectively 是副词，都不能直接修饰名词 gloves。",
            cn: "打扫时请戴防护手套。",
            jp: "掃除をするときは、保護用の（protective）手袋を着けてください。"
        }
    },
    // [0073]
    {
        id: 3,
        target: "alphabetically",
        category: "練習",
        stem: "The names are listed ________.",
        options: ["alphabetical", "alphabetically", "alphabet", "alphabets"],
        correct: "alphabetically",
        explanations: {
            guide: "句子 The names are listed 已完整，空格处需要副词修饰动词 listed，选 alphabetically（按字母顺序地）。",
            family: "alphabetical (adj.按字母顺序的) | alphabetically (adv.按字母顺序地) | alphabet (n.字母) | alphabets (n.复数，字母)。",
            details: "alphabet 和 alphabets 是名词，alphabetical 是形容词，都不能修饰动词 listed。",
            cn: "这些名字按字母顺序列出。",
            jp: "名前はアルファベット順に（alphabetically）並んでいます。"
        }
    },
    // [0074]
    {
        id: 4,
        target: "creatively",
        category: "練習",
        stem: "Children like to think ________.",
        options: ["creatively", "creation", "create", "creative"],
        correct: "creatively",
        explanations: {
            guide: "think 在这里作不及物动词，后面不需要宾语，空格处需要副词修饰 think，选 creatively（有创造性地）。",
            family: "creatively (adv.有创造性地) | creation (n.创造) | create (v.创造) | creative (adj.创造的; n.创作者)。",
            details: "create 是动词，creative 是形容词或名词，creation 是名词，都不能修饰动词 think。",
            cn: "孩子们喜欢创造性地思考。",
            jp: "子どもたちは創造的に（creatively）考えるのが好きです。"
        }
    },
    // [0075]
    {
        id: 5,
        target: "strict",
        category: "練習",
        stem: "Our school has a ________ rule about phones.",
        options: ["strictest", "strict", "strictness", "strictly"],
        correct: "strict",
        explanations: {
            guide: "空格处于冠词 a 与名词 rule 之间，需要修饰名词的形容词，选 strict（严格的）。",
            family: "strictest (adj.最高级，最严格的) | strict (adj.严格的) | strictness (n.严格) | strictly (adv.严格地)。",
            details: "strictly 是副词，strictness 是名词；最高级 strictest 前通常要用 the，不用 a。",
            cn: "我们学校有一条关于手机的严格规定。",
            jp: "私たちの学校には、携帯電話に関する厳しい（strict）ルールがあります。"
        }
    },
    // [0076]
    {
        id: 6,
        target: "assuredly",
        category: "練習",
        stem: "The new plan will ________ help the team.",
        options: ["more assured", "assuredly", "assuredness", "assured"],
        correct: "assuredly",
        explanations: {
            guide: "空格在助动词 will 和动词原形 help 之间，需要副词修饰动词，选 assuredly（无疑地）。",
            family: "more assured (adj.比较级，更自信的) | assuredly (adv.无疑地) | assuredness (n.自信) | assured (adj.自信的)。",
            details: "assured 和 more assured 是形容词形式，assuredness 是名词，都不能放在 will 和动词原形之间作修饰语。",
            cn: "新计划无疑会帮助团队。",
            jp: "新しい計画は間違いなく（assuredly）チームの助けになるでしょう。"
        }
    },
    // [0077]
    {
        id: 7,
        target: "responsible",
        category: "練習",
        stem: "She is ________ for the keys.",
        options: ["responsibly", "responsible", "responsibility", "responsibilities"],
        correct: "responsible",
        explanations: {
            guide: "be responsible for X 是“对 X 负责”的固定表达，空格处选形容词 responsible。",
            family: "responsibly (adv.可靠地) | responsible (adj.有责任的/负责的) | responsibility (n.责任) | responsibilities (n.复数，责任)。",
            details: "responsibilities 和 responsibility 是名词，放入句中意思不通；responsibly 是副词，不能作 is 的补语。",
            cn: "她负责保管钥匙。",
            jp: "彼女は鍵の管理を担当しています（responsible）。"
        }
    },
    // [0078]
    {
        id: 8,
        target: "sharply",
        category: "練習",
        stem: "Prices rose ________ last month.",
        options: ["sharp", "sharpen", "sharpness", "sharply"],
        correct: "sharply",
        explanations: {
            guide: "rose 是不及物动词 rise 的过去式，空格处需要副词修饰 rose，选 sharply（急剧地）。",
            family: "sharp (adj.锋利的) | sharpen (v.削尖) | sharpness (n.锐利) | sharply (adv.急剧地)。",
            details: "sharp 是形容词，sharpen 是动词，sharpness 是名词，都不能修饰动词 rose。",
            cn: "上个月价格急剧上涨。",
            jp: "先月、価格は急激に（sharply）上昇しました。"
        }
    },
    // [0079]
    {
        id: 9,
        target: "appearance",
        category: "練習",
        stem: "A clean ________ is important at work.",
        options: ["appear", "appearance", "appears", "appeared"],
        correct: "appearance",
        explanations: {
            guide: "“冠词 + 形容词 + 空格 + is”结构中缺少主语，需要名词，选 appearance（外观、形象）。",
            family: "appear (v.出现) | appearance (n.外观/形象) | appears (v.第三人称单数) | appeared (v-ed过去式/过去分词)。",
            details: "appear、appeared、appears 都是动词形式，不能作 is 的主语。",
            cn: "整洁的形象在工作中很重要。",
            jp: "職場では清潔な見た目（appearance）が大切です。"
        }
    },
    // [0080]
    {
        id: 10,
        target: "selection",
        category: "練習",
        stem: "The store offers a large ________ of books.",
        options: ["selection", "selects", "select", "selecting"],
        correct: "selection",
        explanations: {
            guide: "空格处缺少及物动词 offers 的宾语，需要名词，选 selection（供选择的范围）。a large selection of books 表示“种类丰富的书籍”。",
            family: "selection (n.选择/供选择的范围) | selects (v.第三人称单数) | select (v.选择; adj.挑选出来的) | selecting (v-ing/动名词，选择)。",
            details: "select 是动词或形容词，selects 是第三人称单数，selecting 是现在分词和动名词，都不适合此处。",
            cn: "这家店提供种类丰富的书籍。",
            jp: "その店は豊富な品ぞろえ（selection）の本を提供しています。"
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
            guide: "空格处需要前面介词 for 的宾语，所以名词 pleasure（喜悦）是正确答案。pleased 是动词 please（使高兴）的过去式或形容词“高兴的”。pleasant “愉快的”是形容词。please 是动词原形。注意，像 on business or for pleasure 这样，并列连词 or 的前后应是相同的形式。",
            family: "pleased (adj.高兴的; v-ed过去式/过去分词) | pleasant (adj.愉快的) | pleasure (n.喜悦/娱乐) | please (v.使高兴)。",
            details: "介词 for 后面接名词作宾语；on business 与 for pleasure 并列，or 前后都是“介词 + 名词”的相同形式。",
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
            guide: "空格后是作为空格前谓语动词 must wear 的宾语的名词 goggles，空格处应该填修饰名词的形容词 protective（保护的）。其在 TOEIC L&R 中作为表示在研究所或工厂内穿着的防护衣物的形容词频繁出现。protect “保护”是动词。protects 是其第三人称单数现在时。protectively 是副词“保护地”。",
            family: "protect (v.保护) | protects (v.第三人称单数) | protective (adj.保护的/防护的) | protectively (adv.保护地)。",
            details: "phase 意为“阶段、时期”。protective goggles 是“防护镜”，形容词直接修饰后面的名词 goggles。",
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
            guide: "在空格前面，must be arranged 这一被动语态成立。添加在句子要素完整的句子中修饰动词部分的副词 alphabetically（按字母顺序地）是正确答案。alphabet “字母”是名词。alphabets 是其复数形式。alphabetical “按字母顺序的”是形容词。",
            family: "alphabet (n.字母) | alphabets (n.复数，字母) | alphabetical (adj.按字母顺序的) | alphabetically (adv.按字母顺序地)。",
            details: "rather than by date 与 alphabetically 并列对比，表示排列方式；修饰动词部分要用副词，不能用名词或形容词。",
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
            guide: "空格前的 think 在这里作为不及物动词使用，所以后面不需要宾语。空格中应填修饰动词的副词 creatively（有创造性地）。create “创造”是动词。creative 是形容词“创造的”或名词“创作者”。think 作及物动词时，通常采用 think that SV 的形式，不采用单独的名词 creation “创造”作宾语。",
            family: "create (v.创造) | creative (adj.创造的; n.创作者) | creatively (adv.有创造性地) | creation (n.创造)。",
            details: "help employees think creatively 表示“帮助员工创造性地思考”，副词修饰不及物动词 think。",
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
            guide: "“冠词 空格 名词”的空格处应填修饰名词的形容词。修饰空格后作为句子宾语的复合名词 dress code（着装规定）的形容词是 strict（严格的）。strictly “严格地”是副词。strictness “严格”是名词。strictest 是形容词的最高级，冠词不用 a 而要用 the。",
            family: "strict (adj.严格的) | strictly (adv.严格地) | strictness (n.严格) | strictest (adj.最高级，最严格的)。",
            details: "adhere to X 意为“遵守 X”，diligently 意为“勤勉地、卖力地”，strict 意为“严格的”。",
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
            guide: "放在空格前的助动词 will 和后面的动词原形 be 之间修饰动词的是副词，所以 assuredly（无疑地）是正确答案。assured “自信的”是形容词。assuredness “自信”是名词。more assured 是 assured 的比较级。虽然正确答案的词汇水平较高，但是助动词和动词原形之间是副词放置的一个基本位置，所以即使不知道意思也能通过形式来解答。",
            family: "assured (adj.自信的) | assuredness (n.自信) | more assured (adj.比较级，更自信的) | assuredly (adv.无疑地)。",
            details: "revolutionary 意为“划时代的、革命性的”，assuredly 意为“毫无疑问地”。will 与 be 之间填副词是基本位置考点。",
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
            guide: "空格处需要作为空格前 be 动词 is 的补语。作为补语的是形容词或名词，使句子意思通顺的是形容词 responsible（有责任的）。be responsible for X（对 X 负有责任）是重要表达。名词 responsibilities、responsibility “责任”可作补语，但句子意思不通。responsibly “可靠地”是副词。",
            family: "responsibilities (n.复数，责任) | responsibility (n.责任) | responsible (adj.有责任的/负责的) | responsibly (adv.可靠地)。",
            details: "be responsible for regularly checking ... and placing orders 表示负责定期检查并在需要时订购，for 后接动名词并列结构。",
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
            guide: "空格前的 rose 是主语 Shares（股票）的谓语动词，也是不及物动词 rise 的过去式。在这个动词后面修饰该动词的是副词 sharply（急剧地）。“不及物动词 空格”中填副词的题型也经常出现在词性问题中。sharp “锋利的”是形容词。sharpen “削尖”是动词。sharpness “锐利”是名词。",
            family: "sharp (adj.锋利的) | sharpen (v.削尖) | sharply (adv.急剧地) | sharpness (n.锐利)。",
            details: "share 意为“股票、股份”，retailer 意为“零售商、零售店”。rose sharply 表示股价急剧上升。",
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
            guide: "“冠词 + 形容词 空格 is”这一句式中缺少谓语动词 is 的主语，所以名词 appearance（外观）是正确答案。professional appearance 是“与工作相称的形象”的意思。appear “出现”是动词。appeared 是其过去式和过去分词，appears 是第三人称单数现在时。",
            family: "appearance (n.外观/形象) | appear (v.出现) | appeared (v-ed过去式/过去分词) | appears (v.第三人称单数)。",
            details: "appearance 意为“外观”。形容词 professional 修饰名词 appearance，共同作 is 的主语。",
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
            guide: "由于缺少空格前及物动词 offer 的宾语，所以空格处填名词 selection（供选择的范围）。select 是动词“选择”或形容词“挑选出来的”。selects 是动词的第三人称单数现在时。selecting 是现在分词和动名词。",
            family: "select (v.选择; adj.挑选出来的) | selection (n.选择/供选择的范围) | selects (v.第三人称单数) | selecting (v-ing/动名词，选择)。",
            details: "a large selection of dishes 表示“种类丰富的菜肴、广泛的菜肴选择”，selection 作 offers 的宾语。",
            cn: "吉尔福德咖啡馆坐落于曼哈顿的中心，提供包括传统与现代美式、日式和中式菜肴的广泛选择。",
            jp: "マンハッタンの中心部にあるギルフォーズ・カフェは、伝統的で現代的なアメリカ料理、日本料理、中国料理の豊富な品ぞろえ（selection）を提供しています。"
        }
    }
];
