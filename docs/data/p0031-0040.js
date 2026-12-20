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
        stem: "________, the shop is closed today.",
        options: ["regrettably", "regretful", "regret", "regrettable"],
        correct: "regrettably",
        explanations: {
            guide: "空格位于句首，后面是完整句子 the shop is closed today，需要副词修饰全句，表示“遗憾的是”，选 regrettably。",
            family: "regrettably (adv.遗憾地) | regretful (adj.悲伤的/后悔的) | regret (v./n.后悔) | regrettable (adj.遗憾的)。",
            details: "regretful 和 regrettable 都是形容词，不能单独置于句首修饰整个句子；regret 是动词或名词，同样不合适。",
            cn: "遗憾的是，这家店今天关门了。",
            jp: "残念ながら（regrettably）、その店は今日閉まっています。"
        }
    },
    // [0032]
    {
        id: 2,
        target: "occasion",
        category: "練習",
        stem: "We met on many ________ last year.",
        options: ["occasional", "occasionally", "occasions", "occasion"],
        correct: "occasions",
        explanations: {
            guide: "空格前面的 many 修饰复数形式的名词，所以空格处应填复数名词 occasions。on many occasions 意为“多次、屡次”。",
            family: "occasional (adj.偶尔的/有时的) | occasionally (adv.偶尔/有时) | occasions (n.复数，时刻/场合) | occasion (n.单数，时刻/机会)。",
            details: "occasionally 是副词，occasional 是形容词；occasion 虽然是名词，但为单数形式，与 many 数量不相符。",
            cn: "我们去年见过很多次面。",
            jp: "私たちは昨年、何度も（on many occasions）会いました。"
        }
    },
    // [0033]
    {
        id: 3,
        target: "advertising",
        category: "練習",
        stem: "Online ________ is very effective.",
        options: ["advertising", "advertisements", "advertised", "advertise"],
        correct: "advertising",
        explanations: {
            guide: "空格处是句子主语，谓语动词是 is，需要视为单数的不可数名词，选 advertising（宣传、广告）。",
            family: "advertising (n.宣传/广告业) | advertisements (n.复数，广告) | advertised (v-ed过去式/过去分词) | advertise (v.宣传/做广告)。",
            details: "advertisements 是复数名词，与谓语 is 数量不相符；advertise 是动词原形，advertised 是过去式和过去分词，都不能作主语。",
            cn: "网络宣传非常有效。",
            jp: "オンライン広告（advertising）はとても効果的です。"
        }
    },
    // [0034]
    {
        id: 4,
        target: "comfortable",
        category: "練習",
        stem: "This chair is very ________.",
        options: ["comfort", "comfortable", "comforting", "comfortably"],
        correct: "comfortable",
        explanations: {
            guide: "“be 动词 + very + 空格”结构需要形容词作补语，选 comfortable（舒适的）。",
            family: "comfort (n.舒适) | comfortable (adj.舒适的) | comforting (adj.令人欣慰的) | comfortably (adv.舒适地)。",
            details: "comfortably 是副词，comfort 是名词，都不能作 very 后面的补语；comforting 意为“令人欣慰的”，与椅子的语境不符。",
            cn: "这把椅子非常舒服。",
            jp: "この椅子はとても快適（comfortable）です。"
        }
    },
    // [0035]
    {
        id: 5,
        target: "defective",
        category: "練習",
        stem: "Please return the ________ product to the store.",
        options: ["defectively", "defection", "defect", "defective"],
        correct: "defective",
        explanations: {
            guide: "定冠词 the 和名词 product 中间应填修饰紧跟其后名词的形容词，选 defective（有缺陷的）。",
            family: "defectively (adv.不完全地) | defection (n.背叛/叛逃) | defect (n.欠缺/缺陷) | defective (adj.有欠缺的)。",
            details: "defect 和 defection 是名词，defectively 是副词，都不能直接修饰名词 product。",
            cn: "请把这件有缺陷的产品退回商店。",
            jp: "欠陥のある（defective）製品を店に返品してください。"
        }
    },
    // [0036]
    {
        id: 6,
        target: "valuable",
        category: "練習",
        stem: "She is a ________ member of our team.",
        options: ["value", "valuation", "valuing", "valuable"],
        correct: "valuable",
        explanations: {
            guide: "“冠词 ___ 名词”的空格中应填修饰紧跟其后名词 member 的形容词，选 valuable（有价值的）。",
            family: "value (n.价值; v.珍视) | valuation (n.估价) | valuing (v-ing现在分词/动名词) | valuable (adj.有价值的)。",
            details: "value 和 valuation 是名词，valuing 是动词的现在分词和动名词，填入空格意思都不通。",
            cn: "她是我们团队中一名有价值的成员。",
            jp: "彼女は私たちのチームの貴重な（valuable）メンバーです。"
        }
    },
    // [0037]
    {
        id: 7,
        target: "response",
        category: "練習",
        stem: "We need a ________ by tomorrow.",
        options: ["responded", "response", "respond", "responding"],
        correct: "response",
        explanations: {
            guide: "空格处需要的是作为动词 need 的宾语、且前面有冠词 a 的名词，所以 response（回复）是正确答案。",
            family: "responded (v-ed过去式/过去分词) | response (n.回复) | respond (v.回答) | responding (v-ing现在分词/动名词)。",
            details: "respond 是动词，responded 是其过去式和过去分词；responding 是现在分词和动名词，表示行为的动名词不可数，通常不加冠词 a。",
            cn: "我们需要在明天之前收到回复。",
            jp: "明日までに返答（response）が必要です。"
        }
    },
    // [0038]
    {
        id: 8,
        target: "service",
        category: "練習",
        stem: "After ten years of ________, he retired.",
        options: ["serves", "service", "served", "serve"],
        correct: "service",
        explanations: {
            guide: "空格处需要作为前面介词 of 的宾语的名词，所以 service（服务、任职）是正确答案。",
            family: "serves (v.第三人称单数现在时) | service (n.服务) | served (v-ed过去式/过去分词) | serve (v.服务/端上食物)。",
            details: "serve 是动词，served 是其过去式和过去分词，serves 是第三人称单数现在时，都不能作介词 of 的宾语。",
            cn: "在工作了十年之后，他退休了。",
            jp: "10年間の勤務（service）の後、彼は引退しました。"
        }
    },
    // [0039]
    {
        id: 9,
        target: "exceptional",
        category: "練習",
        stem: "She received a prize for her ________ work.",
        options: ["exceptions", "except", "exceptionally", "exceptional"],
        correct: "exceptional",
        explanations: {
            guide: "“所有格 ___ 名词”的空格处应填修饰紧跟其后名词 work 的形容词，选 exceptional（杰出的）。",
            family: "exceptions (n.复数，例外) | except (prep.除……外; v.除外) | exceptionally (adv.非常) | exceptional (adj.杰出的)。",
            details: "except 是介词或动词，exceptionally 是副词，exceptions 是名词的复数形式。不能只看空格前的所有格就选择名词。",
            cn: "她因杰出的工作而获奖。",
            jp: "彼女は卓越した（exceptional）仕事で賞を受けました。"
        }
    },
    // [0040]
    {
        id: 10,
        target: "reminder",
        category: "練習",
        stem: "This email is a ________ about tomorrow's meeting.",
        options: ["reminding", "remind", "reminded", "reminder"],
        correct: "reminder",
        explanations: {
            guide: "空格处需要的是作为谓语动词 is 的补语的名词，空格前有冠词 a，所以 reminder（提示）是正确答案。",
            family: "reminding (v-ing现在分词/动名词) | remind (v.使回想起) | reminded (v-ed过去式/过去分词) | reminder (n.提示/提醒)。",
            details: "remind 是动词，reminded 是其过去式和过去分词，reminding 是现在分词和动名词。分词可以紧跟在 be 动词后面，但这里有冠词 a，所以不合适。",
            cn: "这封邮件是关于明天会议的提醒。",
            jp: "このメールは明日の会議についてのリマインダー（reminder）です。"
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
            details: "regret 是动词“后悔”或名词“后悔”。regretful “悲伤的”和 regrettable “遗憾的”是形容词。注释：restoration: 修复，修补；regrettably: 遗憾地。",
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
            details: "occasionally “偶尔，有时”是副词，occasional “偶尔的，有时的”是形容词。occasion 虽然是名词，但由于是单数形式，和 many 数量不相符。occasion（时刻，事情，活动）是 TOEIC L&R 中的高频词汇，on many occasions 是“多次，屡次”的意思。类似的表达如 on several occasions（有几次）也希望大家掌握。注释：occasion: 时刻，机会，事情。",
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
            details: "advertising 也经常作为动词 advertise（宣传）的现在分词或动名词出现。复数形式的名词 advertisements “宣传，广告”在意思上没有问题，但是和谓语动词数量不相符。advertised 是动词的过去式和过去分词。注释：word-of-mouth: 口头传达的；rarely: 极少；phenomenon: 现象。",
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
            details: "comforting “令人欣慰的”与句子意思不符。comfortably “舒适地”是副词。comfort “舒适”是名词。",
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
            details: "defect “欠缺”是名词。defectively “不完全地”是副词。defection “背叛”是名词。即使不知道意思，词尾是 -ly 的单词（这里是 defectively）也可以判断是副词。这个单词去掉 -ly 后是形容词（defective）。使用这个诀窍，即使不认识选项中的单词，有时也能正确解答。这点要记住。注释：defective: 有欠缺的，不完整的。",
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
            details: "value 是名词“价值”或动词“珍视”。valuing 是动词的现在分词和动名词，即使作为动名词填入空格，意思也不通。valuation “估价”是名词。",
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
            details: "respond 是动词“回答”。responded 是其过去式和过去分词。responding 是现在分词和动名词。另外，由于表示行为的动名词不可数，所以通常不加冠词 a。在这类问题中注意不要选错。",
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
            details: "serve “端上食物，服务”是动词。served 是动词的过去式和过去分词。serves 是动词的第三人称单数现在时。注释：secretary: 长官，秘书。",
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
            details: "except 是介词“除……外”或动词“除外”。exceptionally 是副词“非常”。exceptions “例外”是名词的复数形式。不能只看空格前的所有格就选择名词 exceptions。注释：exceptional: 杰出的，优秀的。",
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
            details: "remind “使回想起”是动词。reminded 是其过去式和过去分词。reminding 是现在分词和动名词。分词可以紧跟在 be 动词后面，但这里有冠词，所以不合适。",
            cn: "北京车展上，那位首席执行官的出现提醒了人们，他的公司对于进军中国的渴望。",
            jp: "北京モーターショーへのCEOの登場は、同社が中国への進出を強く望んでいることを思い出させるもの（reminder）でした。"
        }
    }
];
