// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0031-0040.js)
// 题目编号 0031-0040
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "regrettably",
        pos: "副",
        ipa: "/rɪˈɡretəbli/",
        cn: "遗憾地，不幸地",
        jp: "残念ながら、遺憾ながら",
        family: "regret / regretful / regrettable / regrettably",
        tips: "副词后缀 -ly。常见于“be 动词 + 副词 + 形容词”结构中，修饰后面的形容词；也可置于句首修饰全句，表示“遗憾的是”。注意与形容词 regrettable（遗憾的）和 regretful（悲伤的、后悔的）区分。",
        desc: "Regrettably, I cannot come today."
    },
    {
        word: "occasion",
        pos: "名",
        ipa: "/əˈkeɪʒn/",
        cn: "时刻，场合；机会；事情，活动",
        jp: "時、場合；機会；出来事、行事",
        family: "occasions / occasional / occasionally",
        tips: "托业高频词汇。on many occasions 意为“多次、屡次”，on several occasions 意为“有几次”。many 后面必须接复数名词，故用 occasions。",
        desc: "We met on one occasion."
    },
    {
        word: "advertising",
        pos: "名",
        ipa: "/ˈædvərtaɪzɪŋ/",
        cn: "宣传，广告；广告业",
        jp: "広告、宣伝；広告業",
        family: "advertise / advertised / advertisement / advertisements / advertiser",
        tips: "advertising 作名词时为不可数名词，视为单数，谓语用 is。注意与可数名词 advertisement（一条广告，复数 advertisements）区分；advertising 也可作动词 advertise 的现在分词或动名词。",
        desc: "Advertising helps sell products."
    },
    {
        word: "comfortable",
        pos: "形",
        ipa: "/ˈkʌmftərbl/",
        cn: "舒适的，舒服的",
        jp: "快適な、気持ちのよい",
        family: "comfort / comfortably / comforting",
        tips: "形容词后缀 -able。feel comfortable 意为“感到舒适”，feel 在 SVC 句式中接形容词作补语。注意不要与副词 comfortably（舒适地）和名词 comfort（舒适）混淆。",
        desc: "This bed is comfortable."
    },
    {
        word: "defective",
        pos: "形",
        ipa: "/dɪˈfektɪv/",
        cn: "有欠缺的，有缺陷的，不完整的",
        jp: "欠陥のある、不完全な",
        family: "defect / defectively / defection",
        tips: "形容词后缀 -ive，常置于“冠词 + 空格 + 名词”结构中修饰名词，如 defective merchandise（瑕疵商品）。词尾 -ly 的 defectively 是副词，去掉 -ly 即为形容词。",
        desc: "The phone is defective."
    },
    {
        word: "valuable",
        pos: "形",
        ipa: "/ˈvæljuəbl/",
        cn: "有价值的；宝贵的",
        jp: "価値のある、貴重な",
        family: "value / valuing / valuation",
        tips: "形容词后缀 -able，常出现在“冠词 + 空格 + 名词”结构中，如 a valuable employee（有价值的员工）。注意不要与名词 value（价值）和 valuation（估价）混淆。",
        desc: "This is a valuable book."
    },
    {
        word: "response",
        pos: "名",
        ipa: "/rɪˈspɑːns/",
        cn: "回复，回应，答复",
        jp: "返答、応答",
        family: "respond / responded / responding",
        tips: "名词后缀 -se/-sponse。receive a response 意为“收到回复”，空格前有冠词 a 时需要可数名词。动名词 responding 表示行为时不可数，通常不加冠词 a。",
        desc: "Thank you for your response."
    },
    {
        word: "service",
        pos: "名",
        ipa: "/ˈsɜːrvɪs/",
        cn: "服务；贡献，任职",
        jp: "サービス；奉仕、勤務",
        family: "serve / served / serves",
        tips: "“介词 + 空格 + 介词”中间填名词是词性题常见类型，如 years of service to a city（为一座城市服务多年）。注意不要与动词 serve（服务、端上食物）混淆。",
        desc: "Thank you for your service."
    },
    {
        word: "exceptional",
        pos: "形",
        ipa: "/ɪkˈsepʃənl/",
        cn: "杰出的，优秀的；异常的",
        jp: "卓越した、優秀な；例外的な",
        family: "except / exceptionally / exceptions",
        tips: "形容词后缀 -al，常置于“所有格 + 空格 + 名词”结构中修饰名词，如 his exceptional service。不能只看空格前的所有格就选名词 exceptions。",
        desc: "She is an exceptional student."
    },
    {
        word: "reminder",
        pos: "名",
        ipa: "/rɪˈmaɪndər/",
        cn: "提示，提醒；使人想起之物",
        jp: "思い出させるもの、リマインダー",
        family: "remind / reminded / reminding",
        tips: "名词后缀 -er。空格前有冠词 a 且作 be 动词的补语时，需要名词，如 be a reminder that...（提醒人们……）。注意不要与动词 remind（使回想起）混淆。",
        desc: "This is a friendly reminder."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0031]
    {
        id: 1,
        target: "regrettably",
        category: "練習",
        stem: "________, the shop near the station is closed today because of repairs to the roof.",
        options: ["regrettably", "regretful", "regret", "regrettable"],
        correct: "regrettably",
        explanations: {
            guide: "句首副词修饰全句，表示遗憾的是；逗号后是完整句子。-ly 结尾多为副词。",
            family: "regrettably (adv.遗憾地) | regretful (adj.悲伤的/后悔的) | regret (v./n.后悔) | regrettable (adj.遗憾的)。",
            details: "逗号后 the shop ... is closed today 已完整，句首空格只能是修饰全句的状语；形容词不能单独置于句首修饰整句，动词/名词形式也无处安放，故选 regrettably（遗憾的是）。",
            cn: "遗憾的是，车站附近的那家店今天因屋顶维修而关门。",
            jp: "残念ながら（regrettably）、駅の近くの店は屋根の修理のため今日閉まっています。"
        }
    },
    // [0032]
    {
        id: 2,
        target: "occasion",
        category: "練習",
        stem: "Although they work in different offices, they have ________ meetings to share information.",
        options: ["occasional", "occasionally", "occasions", "occasion"],
        correct: "occasional",
        explanations: {
            guide: "空格在动词 have 与名词 meetings 之间，修饰名词用形容词；-al 结尾多为形容词。",
            family: "occasional (adj.偶尔的/有时的) | occasionally (adv.偶尔/有时) | occasions (n.复数，时刻/场合) | occasion (n.单数，时刻/机会)。",
            details: "have ___ meetings 中 meetings 已是宾语中心词，空格只能作定语修饰它；副词不能直接修饰名词，名词形式填入并列别扭且单复数不合，故选 occasional（偶尔的）。",
            cn: "尽管他们在不同的办公室工作，他们偶尔开会分享信息。",
            jp: "異なるオフィスで働いていますが、情報共有のために時折の（occasional）会議を開いています。"
        }
    },
    // [0033]
    {
        id: 3,
        target: "advertising",
        category: "練習",
        stem: "The colorful ________ on the station walls were designed to attract the attention of passengers.",
        options: ["advertising", "advertisements", "advertised", "advertise"],
        correct: "advertisements",
        explanations: {
            guide: "空格是主语中心词，谓语 were 为复数，须用复数可数名词；colorful 作定语。",
            family: "advertising (n.宣传/广告业) | advertisements (n.复数，广告) | advertised (v-ed过去式/过去分词) | advertise (v.宣传/做广告)。",
            details: "The colorful ___ ... were designed 中 were 表明主语为复数，空格须为复数名词；不可数名词与 were 不合，动词原形和过去分词不能作主语，故选 advertisements（广告）。",
            cn: "车站墙上色彩鲜艳的广告旨在吸引乘客的注意。",
            jp: "駅の壁にあるカラフルな広告（advertisements）は、乗客の注意を引くよう設計されていました。"
        }
    },
    // [0034]
    {
        id: 4,
        target: "comfortable",
        category: "練習",
        stem: "After the long flight, she sat ________ in the hotel lobby and waited for her room key.",
        options: ["comfort", "comfortable", "comforting", "comfortably"],
        correct: "comfortably",
        explanations: {
            guide: "修饰动词 sat 用副词；-ly 结尾的 comfortably 是副词。and 连接两个谓语。",
            family: "comfort (n.舒适) | comfortable (adj.舒适的) | comforting (adj.令人欣慰的) | comfortably (adv.舒适地)。",
            details: "she sat ___ in the lobby 中 sat 是完整谓语，空格只能作方式状语修饰 sat；形容词和名词不能修饰动词，另一个形容词指令人欣慰的、语义也不合，故选 comfortably（舒适地）。",
            cn: "长途飞行后，她舒适地坐在酒店大堂里，等待房间钥匙。",
            jp: "長距離フライトの後、彼女はホテルのロビーに快適に（comfortably）座って部屋の鍵を待ちました。"
        }
    },
    // [0035]
    {
        id: 5,
        target: "defective",
        category: "練習",
        stem: "Because this phone has a serious ________, the store agreed to replace it free of charge.",
        options: ["defectively", "defection", "defect", "defective"],
        correct: "defect",
        explanations: {
            guide: "冠词 a + 形容词 serious + 空格，需要单数可数名词作 has 的宾语。",
            family: "defectively (adv.不完全地) | defection (n.背叛/叛逃) | defect (n.欠缺/缺陷) | defective (adj.有欠缺的)。",
            details: "has a serious ___ 中 a 限定单数，serious 后必须有名词中心词；副词和形容词不能作宾语，另一个名词指叛逃、与手机语境不合，故选 defect（缺陷）。",
            cn: "因为这部手机有严重缺陷，商店同意免费更换。",
            jp: "この電話には深刻な欠陥（defect）があるため、店は無料で交換することに同意しました。"
        }
    },
    // [0036]
    {
        id: 6,
        target: "valuable",
        category: "練習",
        stem: "The experience she gained abroad will be of great ________ when she applies for a new job.",
        options: ["value", "valuation", "valuing", "valuable"],
        correct: "value",
        explanations: {
            guide: "be of great value 是固定表达，意为很有价值；of 后接名词，great 作定语。",
            family: "value (n.价值; v.珍视) | valuation (n.估价) | valuing (v-ing现在分词/动名词) | valuable (adj.有价值的)。",
            details: "will be of great ___ 中 of 后需要名词，great 修饰它；形容词和 -ing 形式不能作 of 的宾语，另一个名词指估价、与 of great 搭配不通，故选 value（价值）。",
            cn: "她在国外获得的经验在她申请新工作时将很有价值。",
            jp: "彼女が海外で得た経験は、新しい仕事に応募する際に大きな価値（value）を持つでしょう。"
        }
    },
    // [0037]
    {
        id: 7,
        target: "response",
        category: "練習",
        stem: "Please ________ to my email by Friday so that we can finalize the schedule for next week.",
        options: ["responded", "response", "respond", "responding"],
        correct: "respond",
        explanations: {
            guide: "祈使句 Please 后接动词原形；respond to 是固定搭配。so that 引导目的状语从句。",
            family: "responded (v-ed过去式/过去分词) | response (n.回复) | respond (v.回答) | responding (v-ing现在分词/动名词)。",
            details: "Please ___ to my email 中 Please 后空缺祈使句的谓语动词原形，to 提示 respond to；名词不能作谓语，过去式和 -ing 形式也不能用于祈使句，故选 respond（回复）。",
            cn: "请在周五前回复我的邮件，以便我们确定下周的日程。",
            jp: "来週の予定を確定できるよう、金曜日までに私のメールに返信してください（respond）。"
        }
    },
    // [0038]
    {
        id: 8,
        target: "service",
        category: "練習",
        stem: "He ________ as mayor for ten years before he finally retired last spring.",
        options: ["serves", "service", "served", "serve"],
        correct: "served",
        explanations: {
            guide: "serve as 意为担任；before 从句为过去时，主句动作也发生在过去，用过去式。",
            family: "serves (v.第三人称单数现在时) | service (n.服务) | served (v-ed过去式/过去分词) | serve (v.服务/端上食物)。",
            details: "He ___ as mayor for ten years before... 中空格是谓语，retired 和 last spring 表明过去时；原形和第三人称单数是现在时、与时间不合，名词不能作谓语，故选 served（任职）。",
            cn: "他在去年春天最终退休前，担任了十年市长。",
            jp: "彼は昨年の春に引退するまで、10年間市長を務めました（served）。"
        }
    },
    // [0039]
    {
        id: 9,
        target: "exceptional",
        category: "練習",
        stem: "Although she started singing only last year, she already sings ________ well in front of large audiences.",
        options: ["exceptions", "except", "exceptionally", "exceptional"],
        correct: "exceptionally",
        explanations: {
            guide: "修饰副词 well 用副词；-ly 结尾的 exceptionally 是副词。让步状语只提供语境。",
            family: "exceptions (n.复数，例外) | except (prep.除……外; v.除外) | exceptionally (adv.非常) | exceptional (adj.杰出的)。",
            details: "sings ___ well 中句子已完整，空格只能修饰 well 表示程度；形容词、名词和介词都不能修饰副词，故选 exceptionally（非常）。",
            cn: "尽管她去年才开始唱歌，她在众多观众面前已经唱得非常好了。",
            jp: "昨年歌い始めたばかりですが、彼女は大勢の観客の前でとても（exceptionally）上手に歌います。"
        }
    },
    // [0040]
    {
        id: 10,
        target: "reminder",
        category: "練習",
        stem: "Could you ________ me about tomorrow's meeting before you leave the office today?",
        options: ["reminding", "remind", "reminded", "reminder"],
        correct: "remind",
        explanations: {
            guide: "Could you 后接动词原形；remind 人 about 事是固定搭配，意为提醒某人某事。",
            family: "reminding (v-ing现在分词/动名词) | remind (v.使回想起) | reminded (v-ed过去式/过去分词) | reminder (n.提示/提醒)。",
            details: "Could you ___ me about... 中 Could 后空缺动词原形，me 是宾语、about 引出事项；名词不能作谓语，过去式和 -ing 形式也不能跟在 Could 后，故选 remind（提醒）。",
            cn: "你今天离开办公室前，能提醒我一下明天的会议吗？",
            jp: "今日オフィスを出る前に、明日の会議について私に思い出させて（remind）もらえますか。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0031]
    {
        id: 11,
        target: "regrettably",
        category: "本番",
        stem: "Restoration work on the Marysville Museum is ________ much slower than residents had hoped.",
        options: ["regret", "regretful", "regrettable", "regrettably"],
        correct: "regrettably",
        explanations: {
            guide: "排除空格，S is much slower than ... 这句话成立，所以空格处应填修饰语。空格后的 slower 是形容词 slow 的比较级，也是 is 的补语（much 是加强语气的副词）。在 be 动词和形容词之间，修饰紧跟其后形容词的是副词，所以正确答案是 regrettably（遗憾地）。",
            family: "regret (v./n.后悔) | regretful (adj.悲伤的/后悔的) | regrettable (adj.遗憾的) | regrettably (adv.遗憾地)。",
            details: "is much slower 已完整，空格在 be 动词与比较级 slower 之间，只能修饰 slower；修饰形容词要用副词，另一个形容词和动词/名词形式都不能放在此处，故选 regrettably。注释：restoration 为修复。",
            cn: "非常遗憾，Marysville 博物馆的修复工作要远远慢于居民们的设想。",
            jp: "残念ながら（regrettably）、メリービル博物館の修復作業は住民が望んでいたよりもはるかに遅れています。"
        }
    },
    // [0032]
    {
        id: 12,
        target: "occasion",
        category: "本番",
        stem: "On many ________ Ms. Humphrey sketched and painted until after midnight, when the only sound was the cooing of pigeons on the roof.",
        options: ["occasionally", "occasions", "occasional", "occasion"],
        correct: "occasions",
        explanations: {
            guide: "空格前面的 many 修饰复数形式的名词，所以空格处应填 occasions。",
            family: "occasionally (adv.偶尔/有时) | occasions (n.复数，时刻/场合) | occasional (adj.偶尔的/有时的) | occasion (n.单数，时刻/机会)。",
            details: "many 后必须接复数名词，On many ... 作时间状语；副词和形容词不能跟在 many 后作中心词，单数名词与 many 数量不合，故选 occasions。on many occasions 为多次，类似 on several occasions 为有几次。",
            cn: "汉弗莱女士经常画画或素描直到午夜以后，那时唯一的声响就是屋顶上鸽子的咕咕叫声。",
            jp: "ハンフリーさんは何度も（on many occasions）、真夜中過ぎまでスケッチや絵を描いていました。そのとき聞こえる唯一の音は、屋根の上のハトの鳴き声でした。"
        }
    },
    // [0033]
    {
        id: 13,
        target: "advertising",
        category: "本番",
        stem: "Word-of-mouth ________ is considered highly effective, but remains a rarely studied phenomenon.",
        options: ["advertise", "advertised", "advertising", "advertisements"],
        correct: "advertising",
        explanations: {
            guide: "空格处需要一个受句子开头的 Word-of-mouth（口头传达的）的修饰，同时又作为句子主语的名词。由于紧跟在后面的谓语动词是 is，所以正确答案是视为单数的不可数名词 advertising（宣传，广告，广告业）。",
            family: "advertise (v.宣传/做广告) | advertised (v-ed过去式/过去分词) | advertising (n.宣传/广告业) | advertisements (n.复数，广告)。",
            details: "Word-of-mouth 作定语，空格是主语中心词，谓语 is 为单数；复数名词与 is 不合，动词原形和过去分词不能作主语，故选不可数名词 advertising。注意它也可作动词的现在分词/动名词。注释：rarely 为极少，phenomenon 为现象。",
            cn: "口碑宣传虽然被认为是非常有效的，但基本上依旧是一种很少被研究的现象。",
            jp: "口コミによる宣伝（advertising）は非常に効果的だと考えられていますが、ほとんど研究されていない現象のままです。"
        }
    },
    // [0034]
    {
        id: 14,
        target: "comfortable",
        category: "本番",
        stem: "It is the job of flight attendants to make passengers feel as ________ as possible during the flight.",
        options: ["comfortable", "comfortably", "comfort", "comforting"],
        correct: "comfortable",
        explanations: {
            guide: "原级比较 “as ___ as” 中间应填形容词或副词，所以正确答案应该在 comfortable、comfortably、comforting 中。去掉空格前的副词 as，...make passengers feel ___ 是原来的形式，动词 feel 在 SVC 句式中要接补语。因此，只剩下形容词 comfortable、comforting，根据句子意思选择 comfortable（舒适的）。",
            family: "comfortable (adj.舒适的) | comfortably (adv.舒适地) | comfort (n.舒适) | comforting (adj.令人欣慰的)。",
            details: "as ... as 之间可填形容词或副词，但去掉 as 后 feel 后需要补语，feel 在 SVC 句式中接形容词；副词和名词不能作补语，另一个形容词指令人欣慰的、与乘客感受不合，故选 comfortable。",
            cn: "确保乘客在飞行过程中尽可能感到舒适是乘务员的工作。",
            jp: "飛行中、乗客にできるだけ快適（comfortable）に感じてもらうことが客室乗務員の仕事です。"
        }
    },
    // [0035]
    {
        id: 15,
        target: "defective",
        category: "本番",
        stem: "Mr. Tomiyasu returned the ________ merchandise to the manufacturer at his own expense.",
        options: ["defect", "defective", "defectively", "defection"],
        correct: "defective",
        explanations: {
            guide: "定冠词 the 和名词 merchandise（商品）中间应该填修饰紧跟其后名词的形容词 defective（有欠缺的）。",
            family: "defect (n.欠缺/缺陷) | defective (adj.有欠缺的) | defectively (adv.不完全地) | defection (n.背叛/叛逃)。",
            details: "the 与 merchandise 之间需要定语修饰 merchandise；名词和副词不能直接修饰名词，故选形容词 defective。诀窍：词尾 -ly 多为副词，去掉 -ly 往往得到形容词，不认识词时也可借此判断。",
            cn: "富安先生自己掏腰包把瑕疵品退还给了厂家。",
            jp: "富安さんは自費で、欠陥のある（defective）商品をメーカーに返品しました。"
        }
    },
    // [0036]
    {
        id: 16,
        target: "valuable",
        category: "本番",
        stem: "Mr. Santos, who joined Wood Eco Institute just three months ago, has already proved himself to be a ________ employee.",
        options: ["value", "valuable", "valuing", "valuation"],
        correct: "valuable",
        explanations: {
            guide: "“冠词 ___ 名词”的空格中应该填修饰紧跟其后名词 employee（职员）的形容词 valuable（有价值的）。",
            family: "value (n.价值; v.珍视) | valuable (adj.有价值的) | valuing (v-ing现在分词/动名词) | valuation (n.估价)。",
            details: "a 与 employee 之间需要定语；名词填入构成不通的复合结构，-ing 形式作定语语义不合，故选形容词 valuable。",
            cn: "三个月前刚加入伍德生态研究所的桑托斯先生已经证明自己是一名有价值的员工了。",
            jp: "わずか3か月前にウッド・エコ研究所に入ったサントスさんは、すでに価値のある（valuable）従業員であることを証明しています。"
        }
    },
    // [0037]
    {
        id: 17,
        target: "response",
        category: "本番",
        stem: "A customer placing an order through our Web site should receive a ________ within 24 hours.",
        options: ["response", "respond", "responded", "responding"],
        correct: "response",
        explanations: {
            guide: "空格处需要的是作为前面谓语动词 receive 的宾语的名词，所以 response（回复）是正确答案。",
            family: "response (n.回复) | respond (v.回答) | responded (v-ed过去式/过去分词) | responding (v-ing现在分词/动名词)。",
            details: "receive 后需要宾语，a 限定单数可数名词；动词原形和过去式不能作宾语，表示行为的动名词不可数、通常不加 a，故选 response。",
            cn: "通过我们的网站下单的顾客，都应在 24 小时内收到回复。",
            jp: "当社のウェブサイトで注文した顧客は、24時間以内に返答（response）を受け取るはずです。"
        }
    },
    // [0038]
    {
        id: 18,
        target: "service",
        category: "本番",
        stem: "After 30 years of ________ to Johnson City, Donna Stover stepped down as mayor and council secretary.",
        options: ["serve", "served", "serves", "service"],
        correct: "service",
        explanations: {
            guide: "空格处需要作为前面介词 of 的宾语的名词，所以 service（服务）是正确答案。“介词 ___ 介词”中填入名词的类型也经常出现在词性问题中。",
            family: "serve (v.服务/端上食物) | served (v-ed过去式/过去分词) | serves (v.第三人称单数现在时) | service (n.服务)。",
            details: "of 与 to Johnson City 两个介词之间是介词宾语，须为名词；动词的各种形式都不能作介词宾语，故选 service。注释：secretary 为秘书、长官。",
            cn: "在约翰逊市服务了 30 年之后，唐娜·斯托弗辞去了市长和市议会秘书的职务。",
            jp: "ジョンソン市への30年間の奉仕（service）の後、ドナ・ストーバーさんは市長と市議会書記の職を辞しました。"
        }
    },
    // [0039]
    {
        id: 19,
        target: "exceptional",
        category: "本番",
        stem: "Mr. Sanders won this quarter's Best Employee award for his ________ service to clients and early achievement of his yearly sales target.",
        options: ["except", "exceptional", "exceptionally", "exceptions"],
        correct: "exceptional",
        explanations: {
            guide: "“所有格 ___ 名词”的空格处应填修饰紧跟其后名词 service 的形容词 exceptional（杰出的）。",
            family: "except (prep.除……外; v.除外) | exceptional (adj.杰出的) | exceptionally (adv.非常) | exceptions (n.复数，例外)。",
            details: "his 与 service 之间需要定语修饰 service，不能只看所有格就选名词；介词、副词和复数名词都不能作此定语，故选形容词 exceptional。",
            cn: "桑德斯先生因其对顾客的优质服务和提前完成今年的销售目标而获得了本季度最佳员工奖。",
            jp: "サンダースさんは、顧客への卓越した（exceptional）サービスと年間売上目標の早期達成により、今期のベスト従業員賞を受賞しました。"
        }
    },
    // [0040]
    {
        id: 20,
        target: "reminder",
        category: "本番",
        stem: "The appearance of the CEO at the Beijing Motor Show was a ________ that his company is eager to expand into China.",
        options: ["reminder", "remind", "reminded", "reminding"],
        correct: "reminder",
        explanations: {
            guide: "空格处需要的是作为空格前谓语动词 was 的补语。作为补语的是形容词或名词，空格前有冠词 a，所以名词 reminder（提示）是正确答案。",
            family: "reminder (n.提示/提醒) | remind (v.使回想起) | reminded (v-ed过去式/过去分词) | reminding (v-ing现在分词/动名词)。",
            details: "was 后需要表语，a 表明须为单数可数名词；分词虽可紧跟 be 动词，但前面有 a 时不成立，动词原形更不能作表语，故选 reminder。",
            cn: "北京车展上，那位首席执行官的出现提醒了人们，他的公司对于进军中国的渴望。",
            jp: "北京モーターショーへのCEOの登場は、同社が中国への進出を強く望んでいることを思い出させるもの（reminder）でした。"
        }
    }
];
