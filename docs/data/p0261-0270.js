// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0261-0270.js)
// 题目编号 0261-0270
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "broad",
        pos: "形",
        ipa: "/brɔːd/",
        cn: "宽广的；广泛的",
        jp: "幅広い、広範な",
        family: "broadest / broadly / broaden",
        tips: "the broadest possible audience 表示“尽可能广泛的受众”，possible 放在最高级后起强调作用。broadly 是副词，broaden 是动词“变宽、扩大”。",
        desc: "The river is very broad here."
    },
    {
        word: "readily",
        pos: "副",
        ipa: "/ˈredɪli/",
        cn: "容易地；乐意地",
        jp: "容易に、快く",
        family: "ready / readiness / readying",
        tips: "readily accessible 表示“容易获取的”，副词修饰形容词 accessible。ready 是形容词，readiness 是名词“准备状态”。",
        desc: "The information is readily available."
    },
    {
        word: "surrounding",
        pos: "形",
        ipa: "/səˈraʊndɪŋ/",
        cn: "周围的",
        jp: "周囲の",
        family: "surround / surrounded / surrounds",
        tips: "surrounding areas 表示“周边地区”，现在分词作形容词表主动。surrounded 表被动“被包围的”，surround 是动词。",
        desc: "We visited the surrounding towns."
    },
    {
        word: "challenging",
        pos: "形",
        ipa: "/ˈtʃælɪndʒɪŋ/",
        cn: "有挑战性的",
        jp: "やりがいのある、困難な",
        family: "challenge / challenged / challengingly",
        tips: "a challenging and costly project 中 and 前后都是形容词修饰 project。challenged 表示“有障碍的”，语义不同；costly 是形容词不是副词。",
        desc: "It was a challenging task."
    },
    {
        word: "newly",
        pos: "副",
        ipa: "/ˈnjuːli/",
        cn: "最近；新近",
        jp: "新たに、最近",
        family: "new / newest / newness",
        tips: "newly housed 表示“最近被安置”，副词修饰过去分词 housed。new 是形容词，newness 是名词；house 在此作动词，意为“安置、收容”。",
        desc: "The office is newly opened."
    },
    {
        word: "section",
        pos: "名",
        ipa: "/ˈsekʃn/",
        cn: "部分；章节；部门",
        jp: "部分、セクション、部門",
        family: "sections / sectioning / sectioned",
        tips: "be divided into sections 表示“被分成几个部分”，into 后无冠词时用复数。可数名词单数不能无冠词使用。",
        desc: "This section is about sales."
    },
    {
        word: "refreshing",
        pos: "形",
        ipa: "/rɪˈfreʃɪŋ/",
        cn: "令人耳目一新的；使人精力充沛的",
        jp: "爽やかな、気分を新たにする",
        family: "refresh / refreshed / refreshments",
        tips: "a refreshing stay 中住宿是使人恢复精力的一方，用现在分词形容词。refreshed 表示人感到神清气爽；refreshments 指饮料小吃。",
        desc: "We had a refreshing drink."
    },
    {
        word: "tasting",
        pos: "名",
        ipa: "/ˈteɪstɪŋ/",
        cn: "品尝会；品鉴",
        jp: "試食会、試飲会",
        family: "tasty / tasted / taste",
        tips: "a free tasting 表示“免费品尝会”，冠词与形容词后需要名词。taste 作名词多指“味道”，tasty 是形容词“美味的”。",
        desc: "They held a wine tasting."
    },
    {
        word: "unlikely",
        pos: "形",
        ipa: "/ʌnˈlaɪkli/",
        cn: "不太可能的",
        jp: "ありそうもない",
        family: "unlike / unlikable / unlikeness",
        tips: "be unlikely to do 表示“不太可能做……”，以 -ly 结尾却是形容词。unlike 是介词“与……不同”，unlikeness 是名词。",
        desc: "Rain is unlikely today."
    },
    {
        word: "stimulating",
        pos: "形",
        ipa: "/ˈstɪmjuleɪtɪŋ/",
        cn: "刺激性的；令人兴奋的",
        jp: "刺激的な、活気のある",
        family: "stimulate / stimulated / stimulates",
        tips: "a more stimulating city 中城市是给人刺激的一方，用现在分词形容词。stimulated 表被动，多形容人的感受。",
        desc: "It was a stimulating lecture."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0261]
    {
        id: 1,
        target: "broad",
        category: "練習",
        stem: "As more residents move into the new district over the next few years, local shops hope the market will ________ enough to support a wider variety of stores and services.",
        options: ["broadly", "broaden", "broad", "broadest"],
        correct: "broaden",
        explanations: {
            guide: "will 后接动词原形，market will broaden 表示“市场将扩大”，选 broaden。",
            family: "broadly (adv.广泛地) | broaden (v.变宽/扩大) | broad (adj.宽广的) | broadest (adj.最高级，最广泛的)。",
            details: "the market will ________ enough to support... 中 will 后缺动词原形作谓语；形容词和最高级不能作谓语，副词也不能单独充当谓语核心。",
            cn: "随着未来几年更多居民搬入新城区，当地商店希望市场能扩大到足以支撑更多种类的商店和服务。",
            jp: "今後数年でより多くの住民が新しい地区に移り住むにつれて、地元の店は、市場がより多様な店やサービスを支えられるほど拡大（broaden）することを期待しています。"
        }
    },
    // [0262]
    {
        id: 2,
        target: "readily",
        category: "練習",
        stem: "When the new community library opens next spring, trained staff will be ________ to help visitors find books, use computers, and register for classes.",
        options: ["readying", "readiness", "ready", "readily"],
        correct: "ready",
        explanations: {
            guide: "be ready to do 表示“准备好做……”，空格作表语，选 ready。",
            family: "readying (v-ing/动名词，准备) | readiness (n.准备状态) | ready (adj.准备好的) | readily (adv.容易地/乐意地)。",
            details: "staff will be ________ to help visitors 中 be 后缺表语并接不定式，只有 ready 能进入 be ready to do 结构；副词不能作表语，名词与 -ing 形式语义和结构都不合。",
            cn: "新社区图书馆明年春天开馆时，受过培训的工作人员将准备好帮助访客找书、使用电脑和报名课程。",
            jp: "新しい地域図書館が来春開館すると、訓練を受けたスタッフが、来館者の本探しやコンピューターの利用、講座の申し込みを手伝う準備（ready）ができているでしょう。"
        }
    },
    // [0263]
    {
        id: 3,
        target: "surrounding",
        category: "練習",
        stem: "The small hotel, ________ by tall pine trees on three sides, offers guests a quiet place to rest after long walks along the lake.",
        options: ["surrounded", "surrounds", "surround", "surrounding"],
        correct: "surrounded",
        explanations: {
            guide: "be surrounded by 表示“被……包围”，空格后有 by，选过去分词 surrounded。",
            family: "surrounded (v-ed过去式/过去分词，被包围的) | surrounds (v.第三人称单数，环绕) | surround (v.环绕) | surrounding (adj.周围的)。",
            details: "The small hotel, ________ by tall pine trees on three sides, offers... 中插入语修饰 hotel，hotel 是被树木环绕的一方，且后接 by，需要过去分词；现在分词表主动且不能与 by 这样搭配，动词原形和第三人称单数会使句子多出谓语。",
            cn: "这家小旅馆三面被高大的松树环绕，为客人在湖边长途散步后提供了一个安静的休息场所。",
            jp: "三方を高い松の木に囲まれた（surrounded）その小さなホテルは、湖沿いの長い散歩の後、客に静かな休息の場を提供します。"
        }
    },
    // [0264]
    {
        id: 4,
        target: "challenging",
        category: "練習",
        stem: "Moving the entire office to a new building in a single weekend will be a real ________ for the managers who must keep every department running on Monday morning.",
        options: ["challenged", "challenge", "challengingly", "challenging"],
        correct: "challenge",
        explanations: {
            guide: "a real ________ for... 中冠词与形容词后需要名词中心词，选 challenge（挑战）。",
            family: "challenged (adj.有障碍的) | challenge (n.挑战) | challengingly (adv.挑衅地) | challenging (adj.有挑战性的)。",
            details: "will be a real ________ for the managers 中 a real 后缺名词作表语中心词；两个形容词后都缺少被修饰的名词，副词不能作表语中心词。",
            cn: "在一个周末内把整个办公室搬到新大楼，对必须让每个部门在周一上午正常运转的经理们来说将是一个真正的挑战。",
            jp: "週末の間にオフィス全体を新しい建物へ移転することは、月曜の朝にすべての部門を稼働させなければならないマネージャーにとって本当の挑戦（challenge）となるでしょう。"
        }
    },
    // [0265]
    {
        id: 5,
        target: "newly",
        category: "練習",
        stem: "The ________ of the museum building attracted many visitors during its first month, although some residents preferred the older and more familiar design.",
        options: ["Newly", "New", "Newness", "Newest"],
        correct: "Newness",
        explanations: {
            guide: "The ________ of... 中冠词与 of 之间需要名词，选 Newness（新颖）。",
            family: "Newly (adv.最近) | New (adj.新的) | Newness (n.新颖) | Newest (adj.最高级，最新的)。",
            details: "The ________ of the museum building attracted many visitors 中空格是主语中心词，of 说明其所属；形容词和最高级后缺少名词，副词不能作主语。",
            cn: "博物馆建筑的新颖之处在第一个月吸引了许多游客，尽管一些居民更喜欢旧的、更熟悉的设计。",
            jp: "博物館の建物の新しさ（Newness）は最初の1か月間に多くの来館者を惹きつけましたが、古くて馴染みのあるデザインを好む住民もいました。"
        }
    },
    // [0266]
    {
        id: 6,
        target: "section",
        category: "練習",
        stem: "Warehouse workers are ________ the storage area into smaller zones so that seasonal products can be found more quickly during the busiest weeks of the year.",
        options: ["sectioned", "section", "sectioning", "sections"],
        correct: "sectioning",
        explanations: {
            guide: "are ________ ... into... 表示正在进行的动作，选现在分词 sectioning（划分）。",
            family: "sectioned (v-ed过去式/过去分词) | section (n./v.部分/划分) | sectioning (v-ing/动名词，划分) | sections (n.复数，部分)。",
            details: "workers are ________ the storage area into smaller zones 中 are 后缺现在分词构成进行时并带宾语；动词原形和过去分词不能跟在 are 后表示主动进行，复数名词也不能作谓语。",
            cn: "仓库工人正在把仓储区划分成更小的区域，以便在一年中最忙的几周里能更快地找到季节性产品。",
            jp: "倉庫の作業員は、一年で最も忙しい時期に季節商品をより速く見つけられるよう、保管エリアをより小さな区画に分割（sectioning）しています。"
        }
    },
    // [0267]
    {
        id: 7,
        target: "refreshing",
        category: "練習",
        stem: "Light ________ and hot drinks will be served during the afternoon break so that participants can relax before the final session of the conference begins.",
        options: ["refreshing", "refreshments", "refresh", "refreshed"],
        correct: "refreshments",
        explanations: {
            guide: "Light ________ will be served 中空格作主语且与 drinks 并列，选 refreshments（饮料小吃）。",
            family: "refreshing (adj.令人耳目一新的) | refreshments (n.复数，饮料小吃) | refresh (v.使恢复精力) | refreshed (adj.神清气爽的)。",
            details: "Light ________ and hot drinks will be served 中空格与 hot drinks 并列作主语，需要名词；形容词后缺少名词中心词，动词原形不能作主语。",
            cn: "下午休息期间将提供简便的茶点和热饮，以便与会者在会议最后一场开始前放松一下。",
            jp: "会議の最後のセッションが始まる前に参加者がくつろげるよう、午後の休憩時間には軽い茶菓（refreshments）と温かい飲み物が出されます。"
        }
    },
    // [0268]
    {
        id: 8,
        target: "tasting",
        category: "練習",
        stem: "The soup was so ________ that several customers asked the chef whether the recipe would be included in the restaurant's new cookbook.",
        options: ["taste", "tasted", "tasting", "tasty"],
        correct: "tasty",
        explanations: {
            guide: "so ________ that... 中空格作表语形容汤的味道，选 tasty（美味的）。",
            family: "taste (n./v.味道/品尝) | tasted (v-ed过去式/过去分词) | tasting (n.品尝会) | tasty (adj.美味的)。",
            details: "The soup was so ________ that several customers asked... 中 so 后需要形容词作表语并引出结果从句；名词不能进入 so ________ that 结构，动词形式也不能作表语。",
            cn: "这道汤非常美味，几位顾客问厨师这个食谱是否会收录进餐厅的新食谱书中。",
            jp: "そのスープはとても美味しかった（tasty）ので、何人かの客が、そのレシピがレストランの新しい料理本に掲載されるかどうかシェフに尋ねました。"
        }
    },
    // [0269]
    {
        id: 9,
        target: "unlikely",
        category: "練習",
        stem: "________ her predecessor, who preferred to make decisions alone, the new director asks department heads for their opinions before announcing major changes.",
        options: ["unlikeness", "unlike", "unlikely", "unlikable"],
        correct: "unlike",
        explanations: {
            guide: "句首 ________ her predecessor 是介词短语作状语，选 unlike（与……不同）。",
            family: "unlikeness (n.不相似) | unlike (prep.与……不同) | unlikely (adj.不太可能的) | unlikable (adj.不讨人喜欢的)。",
            details: "________ her predecessor, who preferred..., the new director asks... 中逗号前是介词短语，空格后直接接名词 her predecessor，需要介词；形容词和名词都不能带名词宾语构成这种状语。",
            cn: "与喜欢独自做决定的前任不同，新主任在宣布重大变更前会征求各部门负责人的意见。",
            jp: "一人で決定することを好んだ前任者とは異なり（unlike）、新しい責任者は大きな変更を発表する前に部門長の意見を聞きます。"
        }
    },
    // [0270]
    {
        id: 10,
        target: "stimulating",
        category: "練習",
        stem: "The guest speaker gave a ________ talk about ocean research, and many students stayed afterward to ask questions about careers in marine science.",
        options: ["stimulating", "stimulated", "stimulate", "stimulates"],
        correct: "stimulating",
        explanations: {
            guide: "a ________ talk 中演讲是给人启发的一方，用现在分词形容词 stimulating。",
            family: "stimulating (adj.令人兴奋的) | stimulated (adj./v-ed，受到刺激的) | stimulate (v.刺激) | stimulates (v.第三人称单数，刺激)。",
            details: "gave a ________ talk about ocean research 中冠词与名词之间需要形容词，且 talk 是激发听众兴趣的一方；过去分词表被动，语义不合，动词形式不能修饰名词。",
            cn: "客座演讲者做了一场关于海洋研究的精彩演讲，许多学生会后留下来询问海洋科学职业方面的问题。",
            jp: "ゲスト講演者は海洋研究について刺激的な（stimulating）講演を行い、多くの学生が海洋科学のキャリアについて質問するために残りました。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0261]
    {
        id: 11,
        target: "broad",
        category: "本番",
        stem: "It was decided to post the important safety video on the Internet to ensure that it reached the ________ possible audience.",
        options: ["broadest", "broad", "broadly", "broaden"],
        correct: "broadest",
        explanations: {
            guide: "the ________ possible audience 中 possible 强调最高级，选 broadest（尽可能广泛的）。",
            family: "broadest (adj.最高级，最广泛的) | broad (adj.宽广的) | broadly (adv.广泛地) | broaden (v.变宽/扩大)。",
            details: "reached the ________ possible audience 中 possible 有强调最高级的用法，填入最高级表示范围尽可能广的受众；原级形容词与 possible 搭配意思不通，副词不能修饰 possible，动词不能修饰名词。",
            cn: "为确保让更多的观众看到，这段有关安全说明的重要视频将被公布在互联网上。",
            jp: "より多くの視聴者に届くよう、その重要な安全説明の動画をインターネット上に公開することが決定されました（broadest）。"
        }
    },
    // [0262]
    {
        id: 12,
        target: "readily",
        category: "本番",
        stem: "The parks department has plans for three new inner city parks and has made the information ________ accessible from its Web site.",
        options: ["readily", "ready", "readying", "readiness"],
        correct: "readily",
        explanations: {
            guide: "made the information ________ accessible 中空格修饰形容词 accessible，选副词 readily（容易地）。",
            family: "readily (adv.容易地) | ready (adj.准备好的) | readying (v-ing/动名词，准备) | readiness (n.准备状态)。",
            details: "has made the information ________ accessible 中即使去掉空格，has made the information accessible 的结构也成立，所以空格应填修饰语；能修饰形容词 accessible 的只有副词。ready 作形容词，readiness 作名词，都不能修饰 accessible。",
            cn: "公园署计划兴建三个新的市内公园，并已在官网上公布了相关资料，人们可以从上面轻松获取相关信息。",
            jp: "公園局は3つの新しい市内公園の計画を持ち、その情報をウェブサイトから容易に（readily）入手できるようにしました。"
        }
    },
    // [0263]
    {
        id: 13,
        target: "surrounding",
        category: "本番",
        stem: "Eagle Joe's Pizza delivers to Mermaid Waters and ________ areas at no extra cost.",
        options: ["surround", "surrounding", "surrounded", "surrounds"],
        correct: "surrounding",
        explanations: {
            guide: "空格修饰名词 areas，周边地区是环绕的主动方，选 surrounding（周围的）。",
            family: "surround (v./n.环绕/饰边) | surrounding (adj.周围的) | surrounded (v-ed过去式/过去分词，被包围的) | surrounds (v.第三人称单数/名词复数)。",
            details: "delivers to Mermaid Waters and ________ areas 中空格需要修饰 areas 的形容词；周边地区是环绕 Mermaid Waters 的主动方，所以表被动的过去分词不合题意，动词形式也不能修饰名词。",
            cn: "Eagle Joe's Pizza 可以不收取任何额外的费用配送到美人鱼水域和周围地区。",
            jp: "イーグル・ジョーズ・ピザは、マーメイド・ウォーターズとその周辺（surrounding）地域へ追加料金なしで配達します。"
        }
    },
    // [0264]
    {
        id: 14,
        target: "challenging",
        category: "本番",
        stem: "Alan Chan was entrusted with a ________ and costly project due to the high degree of success he had been enjoying.",
        options: ["challenge", "challenged", "challenging", "challengingly"],
        correct: "challenging",
        explanations: {
            guide: "a ________ and costly project 中 and 前后并列修饰 project，选形容词 challenging（有挑战性的）。",
            family: "challenge (n./v.挑战/提出质疑) | challenged (adj.有障碍的) | challenging (adj.有挑战性的) | challengingly (adv.挑衅地)。",
            details: "entrusted with a ________ and costly project 中并列连词 and 连接两个修饰 project 的成分，costly 是形容词不是副词，所以空格也应填形容词；表示有障碍的形容词语义不合，名词和副词不能与 costly 并列修饰 project。",
            cn: "由于艾伦·陈一直享有高度的成功，所以被委任了一项具有挑战性且耗资不菲的工程。",
            jp: "アラン・チャンは高い成功を収めていたため、やりがいがあり費用のかかる（challenging）プロジェクトを任されました。"
        }
    },
    // [0265]
    {
        id: 15,
        target: "newly",
        category: "本番",
        stem: "________ housed in a facility designed by a Swiss architecture firm, the Nagano Youth Museum reopened in October 2012.",
        options: ["New", "Newest", "Newness", "Newly"],
        correct: "Newly",
        explanations: {
            guide: "空格修饰过去分词 housed，需要副词，选 Newly（最近）。",
            family: "New (adj.新的) | Newest (adj.最高级，最新的) | Newness (n.新颖) | Newly (adv.最近)。",
            details: "________ housed in a facility..., the Nagano Youth Museum reopened... 中即使去掉空格，过去分词短语加主谓的结构也成立，所以空格应填修饰语；能修饰过去分词 housed 的只有副词。house 本身还可作动词，意为安置、收容。",
            cn: "于 2012 年 10 月重新开放的长野青年博物馆最近被安置到由一家瑞士建筑公司设计的设施里。",
            jp: "スイスの建築会社が設計した施設に新たに（Newly）入った長野青年博物館は、2012年10月に再開館しました。"
        }
    },
    // [0266]
    {
        id: 16,
        target: "section",
        category: "本番",
        stem: "The apparel catalog is divided into ________ by clothing type so that customers can easily locate the items they wish to purchase.",
        options: ["section", "sections", "sectioning", "sectioned"],
        correct: "sections",
        explanations: {
            guide: "divided into ________ 中 into 后无冠词，选复数名词 sections（几个部分）。",
            family: "section (n.部分) | sections (n.复数，部分) | sectioning (v-ing/动名词，划分) | sectioned (v-ed过去式/过去分词)。",
            details: "is divided into ________ by clothing type 中空格位于介词 into 之后，需要名词作宾语；可数名词单数必须加冠词才能使用，同时题意是被分成几个部分，所以选复数形式。动词形式不能作介词宾语。",
            cn: "根据服装类型，服装目录被分成了几个部分，以便顾客能轻而易举地找到他们想要购买的商品。",
            jp: "衣料品カタログは、顧客が購入したい商品を容易に見つけられるよう、衣類の種類ごとにいくつかのセクション（sections）に分けられています。"
        }
    },
    // [0267]
    {
        id: 17,
        target: "refreshing",
        category: "本番",
        stem: "With its spas, saunas, massage rooms, and fitness center, Stallard Towers Hotel provides a ________ stay for business and leisure travelers alike.",
        options: ["refresh", "refreshed", "refreshing", "refreshments"],
        correct: "refreshing",
        explanations: {
            guide: "a ________ stay 中住宿是使旅客恢复精力的一方，选 refreshing（令人耳目一新的）。",
            family: "refresh (v.使恢复精力) | refreshed (adj.神清气爽的) | refreshing (adj.令人耳目一新的) | refreshments (n.复数，饮料小吃)。",
            details: "provides a ________ stay for business and leisure travelers 中空格位于冠词和名词之间，需要形容词；stay 是让旅客恢复精力的主动方，所以表被动的过去分词不合题意，动词和名词也不能修饰 stay。alike 意为同样地。",
            cn: "史泰勒德塔楼酒店内部配有温泉、桑拿、按摩室和健身中心，为商务人士和休闲的观光游客提供了一个可以消除疲劳的好去处。",
            jp: "スパ、サウナ、マッサージ室、フィットネスセンターを備えたスタラード・タワーズ・ホテルは、出張者にも観光客にも爽やかな（refreshing）滞在を提供します。"
        }
    },
    // [0268]
    {
        id: 18,
        target: "tasting",
        category: "本番",
        stem: "Colorado Café will introduce a new line of coffee with a free ________ at Braxton Supermarket on Thursday, June 16, from 2 P. M.",
        options: ["tasting", "tasty", "tasted", "taste"],
        correct: "tasting",
        explanations: {
            guide: "a free ________ at... 中冠词与形容词后需要名词，选 tasting（品尝会）。",
            family: "tasting (n.品尝会) | tasty (adj.美味的) | tasted (v-ed过去式/过去分词) | taste (n./v.味道/品尝)。",
            details: "with a free ________ at Braxton Supermarket 中结构为冠词加形容词再加空格再加介词，空格应填名词；题意为在超市的免费品尝会，表示味道的名词语义不通，形容词和动词形式不能作中心词。",
            cn: "科罗拉多咖啡馆将在 6 月 16 日星期四下午 2 点于布拉克斯顿超市举办一场免费的品尝会，届时将推出新的咖啡系列。",
            jp: "コロラド・カフェは6月16日木曜日午後2時から、ブラクストン・スーパーマーケットで無料の試飲会（tasting）を開き、新しいコーヒーシリーズを紹介します。"
        }
    },
    // [0269]
    {
        id: 19,
        target: "unlikely",
        category: "本番",
        stem: "A recent survey found that more than a quarter of Japanese mobile broadband subscribers are ________ to renew their contracts.",
        options: ["unlike", "unlikable", "unlikely", "unlikeness"],
        correct: "unlikely",
        explanations: {
            guide: "be unlikely to do 表示“不太可能做……”，选 unlikely。",
            family: "unlike (prep./adj.与……不同/不像) | unlikable (adj.不讨人喜欢的) | unlikely (adj.不太可能的) | unlikeness (n.不相似)。",
            details: "subscribers are ________ to renew their contracts 中空格作表语并接不定式，只有 unlikely 能进入 be unlikely to do 结构；其他形容词不接动词不定式且句意不通，名词不能作此结构表语。",
            cn: "最近的一项调查发现，超过四分之一的日本移动宽带用户都不太可能更新合同。",
            jp: "最近の調査で、日本のモバイルブロードバンド加入者の4分の1以上が契約を更新する可能性が低い（unlikely）ことが分かりました。"
        }
    },
    // [0270]
    {
        id: 20,
        target: "stimulating",
        category: "本番",
        stem: "After having lived in a small town in Ohio for ten years, Ms. Wright wants to move to a more ________ city like New York.",
        options: ["stimulate", "stimulated", "stimulates", "stimulating"],
        correct: "stimulating",
        explanations: {
            guide: "a more ________ city 中 more 后需要形容词，城市是给人刺激的一方，选 stimulating。",
            family: "stimulate (v.刺激) | stimulated (adj./v-ed，受到刺激的) | stimulates (v.第三人称单数，刺激) | stimulating (adj.刺激性的)。",
            details: "move to a more ________ city like New York 中结构为冠词加副词 more 再加空格再加名词，空格应填修饰 city 的形容词；城市是给 Ms. Wright 刺激的主动方，所以表被动的过去分词不合题意，动词形式不能修饰名词。",
            cn: "在俄亥俄州的一个小镇住了 10 年后，赖特女士想搬到一个像纽约一样更有刺激性的城市去住。",
            jp: "オハイオ州の小さな町に10年間住んだ後、ライトさんはニューヨークのようなより刺激的な（stimulating）都市へ引っ越したいと考えています。"
        }
    }
];
