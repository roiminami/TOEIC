// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0391-0400.js)
// 题目编号 0391-0400
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "replace",
        pos: "动",
        ipa: "/rɪˈpleɪs/",
        cn: "更换，代替",
        jp: "交換する、置き換える",
        family: "replaced / replacing / replacement",
        tips: "manage to replace 表示设法更换，manage to do 是固定表达。replacement 是名词，不能与后面的宾语衔接。",
        desc: "We replaced the old lights."
    },
    {
        word: "sell",
        pos: "动",
        ipa: "/sel/",
        cn: "出售，卖",
        jp: "売る、販売する",
        family: "sold / selling / sells",
        tips: "coffee chains selling light meals 中 selling 是现在分词修饰 chains。句中已有谓语 is，不能再填谓语动词形式。",
        desc: "The café sells light meals."
    },
    {
        word: "honor",
        pos: "动",
        ipa: "/ˈɑːnər/",
        cn: "表彰，致敬",
        jp: "表彰する、敬意を表す",
        family: "honored / honoring / honors",
        tips: "a luncheon honoring its founding members 中 honoring 是现在分词结构补充说明 luncheon。午餐会不是被称赞的一方，所以不用过去分词。",
        desc: "They honored the founders."
    },
    {
        word: "locate",
        pos: "动",
        ipa: "/ˈloʊkeɪt/",
        cn: "位于；发现",
        jp: "位置する、見つける",
        family: "located / locating / locates",
        tips: "be located on X 表示位于 X 场所。主动语态的 locate 是发现的意思，不要误选主动语态。",
        desc: "The entrance is located on Binkley Avenue."
    },
    {
        word: "fund",
        pos: "动",
        ipa: "/fʌnd/",
        cn: "为……提供资金",
        jp: "資金を提供する",
        family: "funded / funding / funds",
        tips: "be funded through donations 表示资金来自捐赠。fund 是及物动词，空格后没有名词时用被动语态；raise funds 表示筹集资金。",
        desc: "The team is funded by donations."
    },
    {
        word: "establish",
        pos: "动",
        ipa: "/ɪˈstæblɪʃ/",
        cn: "确立，建立",
        jp: "確立する、設立する",
        family: "established / establishing / establishes",
        tips: "be successful at establishing a position 中介词 at 后用动名词。be successful at doing 表示成功地做了某事。",
        desc: "She established a new brand."
    },
    {
        word: "enhance",
        pos: "动",
        ipa: "/ɪnˈhæns/",
        cn: "提高，增强",
        jp: "高める、向上させる",
        family: "enhanced / enhancing / enhances",
        tips: "to enhance the quality 表示为了提高质量，是不定式作目的状语。enhance 是 TOEIC 中频繁出现的及物动词。",
        desc: "The upgrade will enhance quality."
    },
    {
        word: "request",
        pos: "动",
        ipa: "/rɪˈkwest/",
        cn: "要求，申请",
        jp: "要求する、申請する",
        family: "requested / requesting / requests",
        tips: "should be requested well in advance 表示应提前申请。空格后不存在 request 的宾语，这是选择被动语态的线索。",
        desc: "Vacation time should be requested early."
    },
    {
        word: "justify",
        pos: "动",
        ipa: "/ˈdʒʌstɪfaɪ/",
        cn: "使正当，证明合理",
        jp: "正当化する",
        family: "justified / justifying / justification",
        tips: "dedication justifies her promotion 中主语是第三人称单数，谓语用三单现 justifies。justification 是名词，不能作谓语。",
        desc: "Her work justifies a promotion."
    },
    {
        word: "replace",
        pos: "动",
        ipa: "/rɪˈpleɪs/",
        cn: "更换，代替",
        jp: "交換する、置き換える",
        family: "replaced / replacing / replacement",
        tips: "old computers can be replaced 表示旧电脑可以被更换。计算机是被替换的一方，over the weekend 指本周末，时态要相符。",
        desc: "Old computers can be replaced."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0391]
    {
        id: 1,
        target: "replace",
        category: "練習",
        stem: "Most of the street lights in the community were ________ with brighter ones during the renovation project last year.",
        options: ["to replace", "replacement", "replaced", "had replaced"],
        correct: "replaced",
        explanations: {
            guide: "were 后接 with 且主语是被更换的一方，选过去分词 replaced（被更换）。",
            family: "to replace (不定式更换) | replacement (n.更换/替代品) | replaced (v-ed过去式/过去分词更换) | had replaced (过去完成时更换)。",
            details: "street lights were ________ with brighter ones 中 were 后缺过去分词构成被动语态，路灯是被更换的一方；不定式和名词不能与 were 构成谓语，had replaced 是主动完成时且需要宾语，与 with 结构不合。",
            cn: "社区的大部分路灯在去年的改造工程中被换成了更亮的路灯。",
            jp: "地域の街灯のほとんどは昨年の改修工事でより明るいものに交換されました（replaced）。"
        }
    },
    // [0392]
    {
        id: 2,
        target: "sell",
        category: "練習",
        stem: "The café ________ light meals in addition to coffees and teas when its new branch opens next month.",
        options: ["selling", "sell", "are selling", "will sell"],
        correct: "will sell",
        explanations: {
            guide: "when 从句提示将来且主语单数，选 will sell（将出售）。",
            family: "selling (v-ing现在分词/动名词出售) | sell (v.出售) | are selling (现在进行时出售) | will sell (将来时出售)。",
            details: "The café ________ light meals... when its new branch opens next month 中空格需要谓语动词，next month 和 opens 提示将来安排，主语 The café 是单数；selling 不是谓语形式，sell 与单数主语不一致，are selling 主谓不一致且时态不合。",
            cn: "这家咖啡馆下个月新分店开业时，除了咖啡和茶，还将出售小吃。",
            jp: "そのカフェは来月新しい支店が開店すると、コーヒーやお茶に加えて軽食も販売します（will sell）。"
        }
    },
    // [0393]
    {
        id: 3,
        target: "honor",
        category: "練習",
        stem: "The founding members were ________ at a luncheon yesterday for their contribution to the organization over the past ten years.",
        options: ["honoring", "honored", "honor", "honors"],
        correct: "honored",
        explanations: {
            guide: "were 后接 at 且主语是被表彰的一方，选过去分词 honored（被表彰）。",
            family: "honoring (v-ing现在分词/动名词表彰) | honored (v-ed过去式/过去分词表彰) | honor (v./n.表彰/荣誉) | honors (v.第三人称单数/n.复数表彰/荣誉)。",
            details: "founding members were ________ at a luncheon yesterday 中 were 后缺过去分词构成被动语态，创始成员是被表彰的一方；现在分词构成进行时表示成员在表彰别人，与 for their contribution 的语境不合，原形和三单现不能与 were 组合。",
            cn: "创始成员昨天在午餐会上因过去十年对组织的贡献而受到表彰。",
            jp: "創立メンバーは過去10年間の組織への貢献により、昨日昼食会で表彰されました（honored）。"
        }
    },
    // [0394]
    {
        id: 4,
        target: "locate",
        category: "練習",
        stem: "The new map ________ the entrance to the visitor's parking lot on Binkley Avenue, next to the student service building.",
        options: ["is located", "locating", "locates", "was locating"],
        correct: "locates",
        explanations: {
            guide: "主语 The new map 是单数且后接宾语 the entrance，选 locates（标示位置）。",
            family: "is located (被动语态位于) | locating (v-ing现在分词/动名词定位) | locates (v.第三人称单数定位/发现) | was locating (过去进行时定位)。",
            details: "The new map ________ the entrance... on Binkley Avenue 中空格需要谓语动词且后有宾语 the entrance，地图是标示位置的一方，用主动语态第三人称单数；is located 表示位于，后面不能再带宾语，locating 不是谓语形式，was locating 时态与说明性语境不合。",
            cn: "新地图标示了访客停车场入口的位置，它在宾克利大街上，学生服务大楼旁边。",
            jp: "新しい地図は、学生サービスビルの隣、Binkley Avenueにある来客用駐車場の入口の位置を示しています（locates）。"
        }
    },
    // [0395]
    {
        id: 5,
        target: "fund",
        category: "練習",
        stem: "Local residents and businesses are ________ the football team through generous donations this season.",
        options: ["funded", "funds", "fund", "funding"],
        correct: "funding",
        explanations: {
            guide: "are 后接宾语 the football team，构成现在进行时，选 funding（提供资金）。",
            family: "funded (v-ed过去式/过去分词提供资金) | funds (v.第三人称单数/n.复数提供资金/资金) | fund (v./n.提供资金/基金) | funding (v-ing现在分词/动名词提供资金)。",
            details: "residents and businesses are ________ the football team 中 are 后缺现在分词构成进行时，空格后有宾语 the football team，说明主动语态；过去分词构成被动时不能带宾语，原形和三单现不能与 are 组合。",
            cn: "当地居民和企业本赛季正通过慷慨捐赠为足球队提供资金。",
            jp: "地元の住民と企業は今シーズン、寛大な寄付を通じてサッカーチームに資金を提供しています（funding）。"
        }
    },
    // [0396]
    {
        id: 6,
        target: "establish",
        category: "練習",
        stem: "Wealth Furniture ________ a position as a premium brand among wealthy customers many years ago.",
        options: ["establishing", "established", "establish", "establishes"],
        correct: "established",
        explanations: {
            guide: "many years ago 提示过去时且后接宾语，选 established（确立了）。",
            family: "establishing (v-ing现在分词/动名词确立) | established (v-ed过去式/过去分词确立) | establish (v.确立) | establishes (v.第三人称单数确立)。",
            details: "Wealth Furniture ________ a position... many years ago 中空格需要谓语动词，many years ago 是明确的过去时间标志，用过去式；establishing 不是谓语形式，原形和三单现与过去时间不合。",
            cn: "Wealth 家具多年前就在富裕顾客中确立了高端品牌的地位。",
            jp: "Wealth Furnitureは数年前に富裕層の顧客の間でプレミアムブランドとしての地位を確立しました（established）。"
        }
    },
    // [0397]
    {
        id: 7,
        target: "enhance",
        category: "練習",
        stem: "The upgraded system ________ the quality of service within a year, according to the bank's announcement.",
        options: ["will enhance", "to enhance", "enhance", "has enhanced"],
        correct: "will enhance",
        explanations: {
            guide: "within a year 提示将来且后接宾语，选 will enhance（将提高）。",
            family: "will enhance (将来时提高) | to enhance (不定式提高) | enhance (v.提高) | has enhanced (现在完成时提高)。",
            details: "The upgraded system ________ the quality of service within a year 中空格需要谓语动词，within a year 表示一年内将实现，用将来时；不定式不能作谓语，原形与单数主语不一致，现在完成时与 within a year 的将来期限不合。",
            cn: "根据银行的公告，升级后的系统将在一年内提高服务质量。",
            jp: "銀行の発表によると、アップグレードされたシステムは1年以内にサービスの質を高めます（will enhance）。"
        }
    },
    // [0398]
    {
        id: 8,
        target: "request",
        category: "練習",
        stem: "Each staff member ________ vacation time well in advance so that the supervisor can arrange coverage.",
        options: ["requests", "requested", "requesting", "request"],
        correct: "requests",
        explanations: {
            guide: "主语 Each staff member 是单数且叙述一般规定，选 requests（申请）。",
            family: "requests (v.第三人称单数申请) | requested (v-ed过去式/过去分词申请) | requesting (v-ing现在分词/动名词申请) | request (v./n.申请/要求)。",
            details: "Each staff member ________ vacation time well in advance 中空格需要谓语动词且后有宾语 vacation time，主语是单数，so that 从句说明一般规定，用一般现在时第三人称单数；原形主谓不一致，requesting 不是谓语形式，过去式与一般规定语境不合。",
            cn: "每位工作人员都提前申请休假，以便主管能安排替班。",
            jp: "各スタッフは上司が代替要員を手配できるよう、十分前もって休暇を申請します（requests）。"
        }
    },
    // [0399]
    {
        id: 9,
        target: "justify",
        category: "練習",
        stem: "Her dedication to the company was the main ________ for her promotion to vice president.",
        options: ["justifies", "justification", "justify", "justifying"],
        correct: "justification",
        explanations: {
            guide: "the main ________ for 中冠词与形容词后需要名词，选 justification（正当理由）。",
            family: "justifies (v.第三人称单数使正当) | justification (n.正当理由/证明) | justify (v.使正当) | justifying (v-ing现在分词/动名词使正当)。",
            details: "was the main ________ for her promotion 中空格是表语中心词，位于 the main 之后、for 之前，需要名词；动词形式不能作中心词，justifying 作动名词时应带宾语，与 for her promotion 的结构不合。",
            cn: "她对公司的贡献是她晋升为副总裁的主要理由。",
            jp: "会社への彼女の献身が、副社長への昇進の主な正当な理由（justification）でした。"
        }
    },
    // [0400]
    {
        id: 10,
        target: "replace",
        category: "練習",
        stem: "The old computers in the office ________ over the weekend once all work has been saved to an external drive.",
        options: ["can be replaced", "replace", "were replaced", "can replace"],
        correct: "can be replaced",
        explanations: {
            guide: "电脑是被更换的一方且 once 从句提示将来安排，选 can be replaced（可以被更换）。",
            family: "can be replaced (情态被动语态可以被更换) | replace (v.更换) | were replaced (过去被动语态被更换) | can replace (情态主动语态可以更换)。",
            details: "old computers ________ over the weekend once all work has been saved 中空格需要谓语动词，电脑是被更换的一方且后面没有宾语，保留被动语态；once 从句说明保存完成后才更换，是将来安排，过去被动时态不合，主动形式语态不合。",
            cn: "一旦所有工作都保存到外部驱动器上，办公室的旧电脑就可以在周末更换。",
            jp: "すべての作業が外部ドライブに保存されれば、事務所の古いコンピュータは週末に交換できます（can be replaced）。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0391]
    {
        id: 11,
        target: "replace",
        category: "本番",
        stem: "Lighting engineers have managed ________ most of the street lights in the community with brighter, longer lasting ones.",
        options: ["replaced", "replacement", "had replaced", "to replace"],
        correct: "to replace",
        explanations: {
            guide: "manage to do 是固定表达，选 to replace（更换）。",
            family: "replaced (v-ed过去式/过去分词更换) | replacement (n.更换/替代品) | had replaced (过去完成时更换) | to replace (不定式更换)。",
            details: "have managed ________ most of the street lights 中不定式与谓语 have managed 组合成 manage to do，表示设法完成；replacement 虽可作 have managed 的宾语，但与其后 most 后面的部分不能衔接，过去分词和过去完成时也不能跟在 managed 后带宾语。",
            cn: "照明工程师已经设法完成了将该地区的大部分路灯更换为更明亮、更持久的路灯的任务。",
            jp: "照明技術者は地域の街灯のほとんどをより明るく長持ちするものに交換することに成功しました（to replace）。"
        }
    },
    // [0392]
    {
        id: 12,
        target: "sell",
        category: "本番",
        stem: "Uncle Joe's Café is one of the popular coffee chains ________ light meals in addition to coffees, teas, and other beverages.",
        options: ["sell", "selling", "are selling", "will sell"],
        correct: "selling",
        explanations: {
            guide: "句中已有谓语 is，空格用现在分词 selling（出售）修饰 chains。",
            family: "sell (v.出售) | selling (v-ing现在分词/动名词出售) | are selling (现在进行时出售) | will sell (将来时出售)。",
            details: "Café is one of the popular coffee chains ________ light meals 中句子有谓语动词 is，不能再填谓语动词形式；空格后部分是 selling 的宾语，现在分词修饰 popular coffee chains。动词问题要把握句子整体结构。",
            cn: "Uncle Joe's 咖啡馆是一家很受欢迎的咖啡连锁店，除了咖啡、茶和其他饮料外，还出售小吃。",
            jp: "Uncle Joe's Caféは、コーヒーやお茶、その他の飲み物に加えて軽食も販売している（selling）人気のコーヒーチェーンの一つです。"
        }
    },
    // [0393]
    {
        id: 13,
        target: "honor",
        category: "本番",
        stem: "The TBR Health Organization yesterday marked its 10th anniversary with a luncheon ________ its founding members.",
        options: ["honor", "honors", "honored", "honoring"],
        correct: "honoring",
        explanations: {
            guide: "luncheon 后用现在分词 honoring（表彰）作修饰结构。",
            family: "honor (v./n.表彰/荣誉) | honors (v.第三人称单数/n.复数表彰/荣誉) | honored (v-ed过去式/过去分词表彰) | honoring (v-ing现在分词/动名词表彰)。",
            details: "a luncheon ________ its founding members 中现在分词把空格后的名词作为宾语，构成表彰创始成员的午餐会结构，为 luncheon 添加补充信息；午餐会不是被称赞的一方，过去分词句意不通，honor 看作名词则与后面的名词不能衔接。mark 意为庆祝，luncheon 意为午餐会，founding 意为创立时的。",
            cn: "昨天，TBR 保健组织举行午餐会，表彰其创始成员，庆祝成立10周年。",
            jp: "TBR保健機関は昨日、創立メンバーを表彰する（honoring）昼食会で設立10周年を祝いました。"
        }
    },
    // [0394]
    {
        id: 14,
        target: "locate",
        category: "本番",
        stem: "Please note that the entrance to the visitor's parking lot ________ on Binkley Avenue adjacent to the Blanton Student Service Building.",
        options: ["locates", "locating", "was locating", "is located"],
        correct: "is located",
        explanations: {
            guide: "be located on X 表示位于 X，选 is located（位于）。",
            family: "locates (v.第三人称单数定位/发现) | locating (v-ing现在分词/动名词定位) | was locating (过去进行时定位) | is located (被动语态位于)。",
            details: "the entrance ________ on Binkley Avenue 中空格需要填 Please note that 之后从句的谓语动词，被动语态 is located 构成表示场所位置的表达；主动语态中 locate 是发现的意思，句意不通，locating 不是谓语形式。adjacent 意为邻近的。",
            cn: "请注意，访客停车场的入口位于宾克利街布兰顿学生服务大楼旁边。",
            jp: "来客用駐車場の入口は、Blanton学生サービスビルの隣のBinkley Avenueにあります（is located）のでご注意ください。"
        }
    },
    // [0395]
    {
        id: 15,
        target: "fund",
        category: "本番",
        stem: "The Lewiston Football Team is ________ mostly through the generous donations of local residents and businesses.",
        options: ["fund", "funded", "funding", "funds"],
        correct: "funded",
        explanations: {
            guide: "is 后无宾语且球队是受资助的一方，选过去分词 funded（获得资金）。",
            family: "fund (v./n.提供资金/基金) | funded (v-ed过去式/过去分词提供资金) | funding (v-ing现在分词/动名词提供资金) | funds (v.第三人称单数/n.复数提供资金/资金)。",
            details: "Team is ________ mostly through donations 中 fund 是及物动词，空格后没有名词，可见宾语出现在主语位置上构成被动语态，应选过去分词；fund 作名词有资金的意思，可作为补语，但可数名词需要冠词，句意不通。raise funds 表示筹集资金。",
            cn: "刘易斯顿足球队的大部分资金来自当地居民和公司的慷慨捐赠。",
            jp: "Lewistonサッカーチームは主に地元の住民と企業の寛大な寄付によって資金を得ています（funded）。"
        }
    },
    // [0396]
    {
        id: 16,
        target: "establish",
        category: "本番",
        stem: "Unlike their competitors, Wealth Furniture has been successful at ________ a position as a premium brand among wealthy customers.",
        options: ["establish", "establishes", "establishing", "established"],
        correct: "establishing",
        explanations: {
            guide: "介词 at 后用动名词 establishing（确立）。",
            family: "establish (v.确立) | establishes (v.第三人称单数确立) | establishing (v-ing现在分词/动名词确立) | established (v-ed过去式/过去分词确立)。",
            details: "successful at ________ a position 中动词放在介词 at 后面必须变成动名词，be successful at doing 表示成功地做了某事；介词后接动名词再接冠词宾语是频繁出现的形式，原形、三单现和过去分词都不能作介词宾语带宾语。",
            cn: "与竞争对手不同的是，Wealth 家具成功地在富裕客户中树立了高端品牌的地位。",
            jp: "競合他社とは異なり、Wealth Furnitureは富裕層の顧客の間でプレミアムブランドとしての地位を確立することに成功しています（establishing）。"
        }
    },
    // [0397]
    {
        id: 17,
        target: "enhance",
        category: "本番",
        stem: "Cherry Bank plans to upgrade its core processing system within a year ________ the quality of its service.",
        options: ["enhance", "has enhanced", "will enhance", "to enhance"],
        correct: "to enhance",
        explanations: {
            guide: "空格前句子完整，用不定式 to enhance（为了提高）作目的状语。",
            family: "enhance (v.提高) | has enhanced (现在完成时提高) | will enhance (将来时提高) | to enhance (不定式提高)。",
            details: "plans to upgrade its system within a year ________ the quality 中空格前的句子是完整的，不能填谓语动词形式；不定式表示为了提高，是目的状语的用法。enhance 是频繁出现的及物动词。",
            cn: "为了提升服务质量，Cherry 银行计划在1年内升级中央处理系统。",
            jp: "Cherry Bankはサービスの質を高めるため（to enhance）、1年以内に中核処理システムをアップグレードする計画です。"
        }
    },
    // [0398]
    {
        id: 18,
        target: "request",
        category: "本番",
        stem: "All vacation time should be at a time agreeable to both the staff member and the supervisor and ________ well in advance.",
        options: ["request", "requesting", "requested", "requests"],
        correct: "requested",
        explanations: {
            guide: "and 后省略 should be，休假是被申请的一方，选过去分词 requested（被申请）。",
            family: "request (v./n.申请/要求) | requesting (v-ing现在分词/动名词申请) | requested (v-ed过去式/过去分词申请) | requests (v.第三人称单数申请)。",
            details: "should be at a time agreeable... and ________ well in advance 中 and 后省略主语和 be 动词，休假是被要求的一方，所以与省略的 be 动词构成被动语态的过去分词正确；空格后不存在 request 的宾语，这也是选择被动语态的线索。agreeable 意为一致的。",
            cn: "所有休假时间应在工作人员和主管同意的时间内，并且需要提前申请。",
            jp: "すべての休暇はスタッフと上司の双方が合意できる時期にし、十分前もって申請される（requested）べきです。"
        }
    },
    // [0399]
    {
        id: 19,
        target: "justify",
        category: "本番",
        stem: "All staff members agree that Ms. Smith's dedication to the company ________ her promotion to the position of vice president.",
        options: ["justify", "justifying", "justifies", "justification"],
        correct: "justifies",
        explanations: {
            guide: "主语 dedication 是第三人称单数，选三单现 justifies（使正当）。",
            family: "justify (v.使正当) | justifying (v-ing现在分词/动名词使正当) | justifies (v.第三人称单数使正当) | justification (n.正当理由/证明)。",
            details: "agree that Ms. Smith's dedication ________ her promotion 中 that 从句主语是 dedication，空格需要与其对应的谓语动词，主语是第三人称单数，所以有三单现 s 的形式正确；justify 主谓不符，现在分词和名词不作谓语动词。dedication 意为贡献。",
            cn: "所有成员都认为史密斯女士对公司的贡献是她晋升副总裁的正当理由。",
            jp: "全スタッフは、Smith氏の会社への献身が副社長への昇進を正当化する（justifies）ことに同意しています。"
        }
    },
    // [0400]
    {
        id: 20,
        target: "replace",
        category: "本番",
        stem: "Please save all of your work to an external drive so that old computers ________ over the weekend.",
        options: ["replace", "were replaced", "can replace", "can be replaced"],
        correct: "can be replaced",
        explanations: {
            guide: "电脑是被替换的一方且 over the weekend 指本周末，选 can be replaced（可以被更换）。",
            family: "replace (v.更换) | were replaced (过去被动语态被更换) | can replace (情态主动语态可以更换) | can be replaced (情态被动语态可以被更换)。",
            details: "so that old computers ________ over the weekend 中空格需要从句主语 old computers 的谓语动词，计算机是被替换的一方，保留被动语态；over the weekend 指本周末，所以时态相符的 can be replaced 正确，were replaced 为过去时与时态不符，主动形式语态不合。",
            cn: "将所有工作数据保存在外部驱动器上，以便在周末更换旧计算机。",
            jp: "週末に古いコンピュータを交換できるよう（can be replaced）、すべての作業を外部ドライブに保存してください。"
        }
    }
];
