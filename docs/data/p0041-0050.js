// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0041-0050.js)
// 题目编号 0041-0050
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "regularly",
        pos: "副",
        ipa: "/ˈreɡjələrli/",
        cn: "定期地，有规律地；经常地",
        jp: "定期的に、規則正しく；頻繁に",
        family: "regular / regulate / regulation / regularity",
        tips: "副词常修饰动词，表示动作定期或经常发生。注意区分形容词 regular（定期的）、动词 regulate（制约/监管）和名词 regularity（规则性）。",
        desc: "We exercise regularly."
    },
    {
        word: "essential",
        pos: "形",
        ipa: "/ɪˈsenʃl/",
        cn: "不可欠缺的，必不可少的；本质的",
        jp: "不可欠な、必須の；本質的な",
        family: "essence / essential / essentially / essentiality",
        tips: "形容词 essential 常修饰名词，如 the most essential part（最重要的部分），其中 most essential 为最高级形式。注意区分名词 essence（本质）和副词 essentially（本质上）。",
        desc: "Sleep is essential for health."
    },
    {
        word: "electricity",
        pos: "名",
        ipa: "/ɪˌlekˈtrɪsəti/",
        cn: "电，电力",
        jp: "電気、電力",
        family: "electric / electrical / electrically / electrify",
        tips: "词尾 -ty 的单词基本上是名词；-fy 多为动词，-cal 多为形容词，-ly 多为副词。介词 of 后面需要名词作宾语。",
        desc: "This house uses solar electricity."
    },
    {
        word: "carefully",
        pos: "副",
        ipa: "/ˈkerfəli/",
        cn: "慎重地，小心地；认真地",
        jp: "慎重に、注意深く；丁寧に",
        family: "care / careful / carefully / carefulness",
        tips: "句子要素已经完整时，空格处常填修饰动词的副词。注意区分形容词 careful（慎重的）、其比较级 more careful 和名词 carefulness（慎重）。",
        desc: "Please listen carefully."
    },
    {
        word: "free",
        pos: "形/動",
        ipa: "/friː/",
        cn: "免费的；自由的；使自由",
        jp: "無料の；自由な；解放する",
        family: "free / freely / freeing / freedom",
        tips: "free 作形容词时可表示“免费的”，直接修饰后面的名词。注意区分副词 freely（自由地）、现在分词/动名词 freeing 和名词 freedom（自由）。",
        desc: "The tickets are free."
    },
    {
        word: "exclusively",
        pos: "副",
        ipa: "/ɪkˈskluːsɪvli/",
        cn: "只，仅仅；专有地，排他地",
        jp: "もっぱら、〜だけに；独占的に",
        family: "exclusive / exclusively / exclusivity / exclusiveness",
        tips: "exclusively 相当于 only，常修饰动词。注意区分形容词 exclusive（独有的；也可作名词表示独家新闻）和名词 exclusivity、exclusiveness（独占）。",
        desc: "This shop sells books exclusively."
    },
    {
        word: "discussion",
        pos: "名",
        ipa: "/dɪˈskʌʃn/",
        cn: "讨论，商议",
        jp: "議論、話し合い、討議",
        family: "discuss / discussed / discusses / discussions",
        tips: "“冠词 + 空格 + 介词”的空格中填名词是词性题的常见题型。注意区分动词 discuss 及其过去式/过去分词 discussed、第三人称单数 discusses。",
        desc: "We had a long discussion."
    },
    {
        word: "dependence",
        pos: "名",
        ipa: "/dɪˈpendəns/",
        cn: "依存，依赖",
        jp: "依存、頼ること",
        family: "depend / dependent / dependently / dependable / dependence",
        tips: "所有格 their 后面需要表示所有物的名词。常见搭配为 dependence on（对……的依赖）。注意区分形容词 dependent（依靠的）、dependable（可信赖的）和副词 dependently（依赖地）。",
        desc: "His dependence on coffee is strong."
    },
    {
        word: "suitable",
        pos: "形",
        ipa: "/ˈsuːtəbl/",
        cn: "合适的，适宜的",
        jp: "適した、ふさわしい",
        family: "suit / suitable / suitably / suitability",
        tips: "形容词后缀 -able。be suitable for 表示“适合……”。注意区分动词 suit（符合；也可作名词表示西服）、副词 suitably（恰当地）和名词 suitability（合适性）。",
        desc: "This dress is suitable for work."
    },
    {
        word: "comfort",
        pos: "名/動",
        ipa: "/ˈkʌmfərt/",
        cn: "舒适，安逸；安慰",
        jp: "快適さ、安らぎ；慰める",
        family: "comfort / comfortable / comfortably / comforted",
        tips: "所有格 passengers' 后面需要名词。注意区分形容词 comfortable（舒服的，词尾 -ble）、过去式/过去分词 comforted（词尾 -ed）和副词 comfortably（舒适地，词尾 -ly）。",
        desc: "I travel in comfort."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0041]
    {
        id: 1,
        target: "regularly",
        category: "練習",
        stem: "We check the machines ________ every week.",
        options: ["regulate", "regularly", "regular", "regularity"],
        correct: "regularly",
        explanations: {
            guide: "主语 We、谓语 check 和宾语 the machines 已构成完整句子，空格处需要修饰动词 check 的副词，选 regularly（定期地）。",
            family: "regulate (v.制约/监管) | regularly (adv.定期地) | regular (adj.定期的) | regularity (n.规则性)。",
            details: "形容词 regular 不能修饰动词 check；动词 regulate 会使句子出现两个谓语；名词 regularity 在此处没有合适的语法位置。",
            cn: "我们每周定期检查这些机器。",
            jp: "私たちは毎週定期的に（regularly）機械を点検します。"
        }
    },
    // [0042]
    {
        id: 2,
        target: "essential",
        category: "練習",
        stem: "Water is ________ for life.",
        options: ["essence", "essentially", "essentiality", "essential"],
        correct: "essential",
        explanations: {
            guide: "空格位于 be 动词 is 之后，需要形容词作补语，说明主语 Water 的性质，选 essential（必不可少的）。",
            family: "essence (n.本质) | essentially (adv.本质地) | essentiality (n.必要性) | essential (adj.不可欠缺的)。",
            details: "名词 essence 和 essentiality 与句意不符；副词 essentially 不能单独作 is 的补语。",
            cn: "水是生命必不可少的。",
            jp: "水は生命にとって不可欠（essential）です。"
        }
    },
    // [0043]
    {
        id: 3,
        target: "electricity",
        category: "練習",
        stem: "The price of ________ went up last month.",
        options: ["electricity", "electrically", "electrify", "electrical"],
        correct: "electricity",
        explanations: {
            guide: "空格处是介词 of 的宾语，需要名词。词尾为 -ty 的 electricity（电）是正确答案。",
            family: "electricity (n.电) | electrically (adv.凭借电力地) | electrify (v.使通电/使兴奋) | electrical (adj.电气的)。",
            details: "electrify 是词尾为 -fy 的动词；electrical 是词尾为 -cal 的形容词；electrically 是词尾为 -ly 的副词，三者都不能作介词 of 的宾语。",
            cn: "上个月电价上涨了。",
            jp: "先月、電気（electricity）の料金が上がりました。"
        }
    },
    // [0044]
    {
        id: 4,
        target: "carefully",
        category: "練習",
        stem: "Please drive ________ on rainy days.",
        options: ["more careful", "carefully", "careful", "carefulness"],
        correct: "carefully",
        explanations: {
            guide: "祈使句 Please drive 已完整，空格处需要修饰动词 drive 的副词，选 carefully（慎重地、小心地）。",
            family: "more careful (adj.比较级，更慎重的) | carefully (adv.慎重地) | careful (adj.慎重的) | carefulness (n.慎重)。",
            details: "形容词 careful 及其比较级 more careful 不能修饰动词 drive；名词 carefulness 在此处也没有合适的语法位置。",
            cn: "雨天请小心驾驶。",
            jp: "雨の日は慎重に（carefully）運転してください。"
        }
    },
    // [0045]
    {
        id: 5,
        target: "free",
        category: "練習",
        stem: "The museum offers ________ tickets for children.",
        options: ["freedom", "freeing", "freely", "free"],
        correct: "free",
        explanations: {
            guide: "空格紧跟在动词 offers 之后、名词 tickets 之前，需要修饰名词 tickets 的形容词，选 free（免费的）。",
            family: "freedom (n.自由) | freeing (v-ing/动名词，使自由) | freely (adv.自由地) | free (adj.免费的)。",
            details: "副词 freely 不能直接修饰名词 tickets；freeing 作现在分词填入此处意思不通；名词 freedom 与 tickets 搭配也不符合句意。",
            cn: "这家博物馆为儿童提供免费门票。",
            jp: "その博物館は子ども向けに無料（free）のチケットを提供しています。"
        }
    },
    // [0046]
    {
        id: 6,
        target: "exclusively",
        category: "練習",
        stem: "This room is ________ for staff members.",
        options: ["exclusiveness", "exclusively", "exclusivity", "exclusive"],
        correct: "exclusively",
        explanations: {
            guide: "空格位于 be 动词 is 与介词 for 之间，需要副词 exclusively，表示“只供员工使用”，相当于 only。",
            family: "exclusiveness (n.独占) | exclusively (adv.只/仅仅) | exclusivity (n.独占) | exclusive (adj.独有的；n.独家新闻)。",
            details: "形容词 exclusive 后面通常直接接名词，不能这样接 for staff members；名词 exclusivity 和 exclusiveness 也不能作此处的修饰语。",
            cn: "这个房间只供员工使用。",
            jp: "この部屋はスタッフ専用（exclusively for staff members）です。"
        }
    },
    // [0047]
    {
        id: 7,
        target: "discussion",
        category: "練習",
        stem: "The ________ lasted for two hours.",
        options: ["discuss", "discussed", "discussions", "discusses"],
        correct: "discussions",
        explanations: {
            guide: "空格位于冠词 The 之后、谓语 lasted 之前，需要名词作主语，选 discussions（讨论）。",
            family: "discuss (v.讨论) | discussed (v-ed过去式/过去分词) | discussions (n.复数，讨论) | discusses (v.第三人称单数)。",
            details: "discuss 是动词原形，discussed 是过去式/过去分词，discusses 是第三人称单数现在时，都不能在冠词 The 后作主语。",
            cn: "这些讨论持续了两个小时。",
            jp: "その話し合い（discussions）は2時間続きました。"
        }
    },
    // [0048]
    {
        id: 8,
        target: "dependence",
        category: "練習",
        stem: "We should reduce our ________ on cars.",
        options: ["dependent", "dependable", "dependence", "dependently"],
        correct: "dependence",
        explanations: {
            guide: "所有格 our 后面需要表示所有物的名词，空格处同时是及物动词 reduce 的宾语，选 dependence（依赖），构成 dependence on cars。",
            family: "dependent (adj.依靠的；n.被扶养人) | dependable (adj.可信赖的) | dependence (n.依存/依赖) | dependently (adv.依赖地)。",
            details: "dependent 作名词表示“被扶养人”，与句意不符；dependently 是副词；dependable 是形容词，都不能放在 our 后作 reduce 的宾语。",
            cn: "我们应该减少对汽车的依赖。",
            jp: "私たちは車への依存（dependence）を減らすべきです。"
        }
    },
    // [0049]
    {
        id: 9,
        target: "suitable",
        category: "練習",
        stem: "This coat is ________ for cold weather.",
        options: ["suitable", "suitability", "suit", "suitably"],
        correct: "suitable",
        explanations: {
            guide: "空格位于 be 动词 is 之后，需要形容词作补语，构成 be suitable for（适合……），选 suitable（合适的）。",
            family: "suitable (adj.合适的) | suitability (n.合适性) | suit (v.符合；n.西服) | suitably (adv.恰当地)。",
            details: "suit 作动词或名词都不能作 is 的补语并与 for cold weather 搭配；副词 suitably 不能单独作补语；名词 suitability 与句意不符。",
            cn: "这件外套适合寒冷的天气。",
            jp: "このコートは寒い天気に適しています（suitable）。"
        }
    },
    // [0050]
    {
        id: 10,
        target: "comfort",
        category: "練習",
        stem: "The seats are made for passengers' ________.",
        options: ["comforted", "comfort", "comfortable", "comfortably"],
        correct: "comfort",
        explanations: {
            guide: "空格前是所有格 passengers'（乘客们的），后面需要名词，空格处同时是介词 for 的宾语，选 comfort（舒适）。",
            family: "comforted (v-ed过去式/过去分词，安慰) | comfort (n.舒适) | comfortable (adj.舒服的) | comfortably (adv.舒适地)。",
            details: "comfortable 是词尾为 -ble 的形容词；comforted 是词尾为 -ed 的过去式/过去分词；comfortably 是词尾为 -ly 的副词，都不能放在所有格后面作名词。",
            cn: "这些座椅是为乘客的舒适而设计的。",
            jp: "その座席は乗客の快適さ（comfort）のために作られています。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0041]
    {
        id: 11,
        target: "regularly",
        category: "本番",
        stem: "Public health inspectors monitor pools ________ to ensure that they meet specific guidelines and local laws.",
        options: ["regular", "regulate", "regularly", "regularity"],
        correct: "regularly",
        explanations: {
            guide: "Public health inspectors 为主语 (S)，monitor 为谓语动词 (V)，pools 为宾语 (O)，空格之前的话完整且成立。添加在这种句子要素完整的形式中修饰动词的是副词，所以 regularly（定期地）是正确答案，在这里修饰动词 monitor（监视）。",
            family: "regular (adj.定期的) | regulate (v.制约) | regularly (adv.定期地) | regularity (n.规则性)。",
            details: "regular “定期的”是形容词。regulate “制约”是动词。regularity “规则性”是名词。注释：inspector 为“检查员”。",
            cn: "公共卫生检查员定期检查泳池以确保其符合特定的标准和当地法律。",
            jp: "公衆衛生の検査官は、プールが特定のガイドラインと地元の法律を満たしていることを確認するために、定期的に（regularly）監視しています。"
        }
    },
    // [0042]
    {
        id: 12,
        target: "essential",
        category: "本番",
        stem: "The final chapter is the most ________ part of Amazing Ads, in which the author provides reviews, remarks, and analyses of a number of advertising strategies.",
        options: ["essence", "essential", "essentially", "essentiality"],
        correct: "essential",
        explanations: {
            guide: "作为谓语动词 is 的补语的名词 part 在空格之后，所以空格处应填修饰该名词的形容词 essential（不可欠缺的）。the most essential part of X（X 的最重要部分）是最高级形式。",
            family: "essence (n.本质) | essential (adj.不可欠缺的) | essentially (adv.本质地) | essentiality (n.必要性)。",
            details: "essence “本质”是名词。essentially “本质地”是副词。essentiality “必要性”是名词。注释：remark 为“意见，感想”。",
            cn: "最后一章是《绝妙的广告》一书的核心部分，作者在书中就许多广告策略提供了评价、意见和分析。",
            jp: "最終章は『Amazing Ads』の最も不可欠な（essential）部分であり、著者はその中で多くの広告戦略についてのレビュー、意見、分析を提供しています。"
        }
    },
    // [0043]
    {
        id: 13,
        target: "electricity",
        category: "本番",
        stem: "A change in the price of ________ is expected by the end of the year.",
        options: ["electrify", "electrical", "electrically", "electricity"],
        correct: "electricity",
        explanations: {
            guide: "空格处需要作为介词 of 的宾语的名词，所以 electricity（电）是正确答案。基本上，词尾是 -ty 的单词都是名词。",
            family: "electrify (v.使通电/使兴奋) | electrical (adj.电气的) | electrically (adv.凭借电力地) | electricity (n.电)。",
            details: "像 electrify “使感动”那样，词尾是 -fy 的单词为动词。像 electrical “电气的”那样，词尾是 -cal 的单词是形容词。像 electrically “凭借电力地”那样，词尾是 -ly 的单词是副词。",
            cn: "电费预计会在年末之前变化。",
            jp: "電気（electricity）料金の変更が年末までに予想されています。"
        }
    },
    // [0044]
    {
        id: 14,
        target: "carefully",
        category: "本番",
        stem: "Employees are reminded to record their vacation days ________ on their time sheets.",
        options: ["careful", "more careful", "carefully", "carefulness"],
        correct: "carefully",
        explanations: {
            guide: "排除空格，句子依然成立，所以空格处应填修饰语。从句子开头到空格前是完整句子，所以添加在完整句子中修饰动词的副词 carefully（慎重地）是正确答案，在这里修饰动词 record（记录）。",
            family: "careful (adj.慎重的) | more careful (adj.比较级，更慎重的) | carefully (adv.慎重地) | carefulness (n.慎重)。",
            details: "careful “慎重的”是形容词。more careful 是其比较级。carefulness “慎重”是名词。",
            cn: "员工们被提醒要在时间表上认真记录他们的休假天数。",
            jp: "従業員は、タイムシートに休暇日を慎重に（carefully）記録するよう注意されています。"
        }
    },
    // [0045]
    {
        id: 15,
        target: "free",
        category: "本番",
        stem: "Sun Watch Corporation offers ________ replacement batteries for all of its products.",
        options: ["free", "freely", "freeing", "freedom"],
        correct: "free",
        explanations: {
            guide: "排除空格，句子依然成立，所以空格处应该填修饰紧跟其后名词 replacement batteries（备用电池）的形容词 free（免费的）。",
            family: "free (adj.免费的) | freely (adv.自由地) | freeing (v-ing/动名词，使自由) | freedom (n.自由)。",
            details: "freely “自由地”是副词。freeing 是动词 free（使自由）的现在分词和动名词。即使作为现在分词填入空格，意思也不通。freedom “自由”为名词。",
            cn: "太阳钟表公司为其所有的产品提供免费的备用电池。",
            jp: "サン・ウォッチ社は、自社のすべての製品に無料（free）の交換用電池を提供しています。"
        }
    },
    // [0046]
    {
        id: 16,
        target: "exclusively",
        category: "本番",
        stem: "Mr. Yashima spoke ________ with the vice president about his decision to step down as CEO.",
        options: ["exclusively", "exclusive", "exclusivity", "exclusiveness"],
        correct: "exclusively",
        explanations: {
            guide: "排除空格，句子依然成立，所以空格处应该填修饰语，修饰前面动词 spoke 的是副词 exclusively（=only）。",
            family: "exclusively (adv.只/仅仅) | exclusive (adj.独有的；n.独家新闻) | exclusivity (n.独占) | exclusiveness (n.独占)。",
            details: "exclusive 是形容词“独有的”或名词“独家新闻”。exclusivity、exclusiveness 是名词“独占”。speak 虽然有作为及物动词的用法，但在句中表示“说（话）”，所以不能以 exclusivity、exclusiveness 为宾语。",
            cn: "矢岛先生只和副总裁说了他打算卸任首席执行官的决定。",
            jp: "矢島氏は、CEOを退任するという自身の決定について、副社長とだけ（exclusively）話しました。"
        }
    },
    // [0047]
    {
        id: 17,
        target: "discussion",
        category: "本番",
        stem: "Summaries of the ________ among the hiring committee will be distributed to board members by the end of the week.",
        options: ["discuss", "discussed", "discusses", "discussions"],
        correct: "discussions",
        explanations: {
            guide: "空格前冠词 the 的后面缺少名词，所以要补上 discussions（讨论）。“冠词 + 空格 + 介词”的空格中填名词的题型也频繁地出现在词性问题中。",
            family: "discuss (v.讨论) | discussed (v-ed过去式/过去分词) | discusses (v.第三人称单数) | discussions (n.复数，讨论)。",
            details: "discuss “讨论”是动词。discussed 是其过去式和过去分词，discusses 是第三人称单数现在时。",
            cn: "雇用委员会上的讨论概要将于本周末之前分发给董事会成员。",
            jp: "採用委員会での話し合い（discussions）の概要は、今週末までに取締役会のメンバーに配布される予定です。"
        }
    },
    // [0048]
    {
        id: 18,
        target: "dependence",
        category: "本番",
        stem: "The best way to help people reduce their ________ on non-renewable energy sources is to educate consumers about the potential of solar energy.",
        options: ["dependent", "dependently", "dependable", "dependence"],
        correct: "dependence",
        explanations: {
            guide: "代词所有格 their 后面需要表示所有物的名词，所以 dependence（依存）是正确答案，作为及物动词 reduce（减少）的宾语发挥作用。",
            family: "dependent (adj.依靠的；n.被扶养人) | dependently (adv.依赖地) | dependable (adj.可信赖的) | dependence (n.依存)。",
            details: "dependent 是形容词“依靠的”或名词“被扶养人”，名词和句子意思不符。dependently “依赖地”是副词。dependable “可信赖的”是形容词。",
            cn: "帮助人们减少对于不可再生能源依赖性的最佳方法，就是教导消费者太阳能的潜力。",
            jp: "人々が再生不可能なエネルギー源への依存（dependence）を減らすのを助ける最善の方法は、太陽エネルギーの可能性について消費者を教育することです。"
        }
    },
    // [0049]
    {
        id: 19,
        target: "suitable",
        category: "本番",
        stem: "It is important that the materials used for the building be ________ for the climate of the area.",
        options: ["suit", "suitable", "suitably", "suitability"],
        correct: "suitable",
        explanations: {
            guide: "空格处需要作为前面 be 动词原形 be 的补语的形容词或名词。和 that 从句的主语 the materials（材料）是对等关系，且使句子意思通顺的是形容词 suitable（合适的）。",
            family: "suit (v.符合；n.西服) | suitable (adj.合适的) | suitably (adv.恰当地) | suitability (n.合适性)。",
            details: "名词 suitability “合适性”与句子意思不符。suit 是动词“符合”或名词“西服”。suitably “恰当地”是副词。在 important 和 necessary 之类表示“重要性或必要性”等的形容词后面的 that 从句中要使用动词原形（这里是 be），这点要注意。这是第 2 章“动词问题”的出题要点。",
            cn: "建筑物中使用的材料需要适应这片区域的气候，这点非常重要。",
            jp: "建物に使用される材料が、その地域の気候に適している（suitable）ことが重要です。"
        }
    },
    // [0050]
    {
        id: 20,
        target: "comfort",
        category: "本番",
        stem: "There are blankets and pillows in the overhead compartments for the passengers' ________ during the flight.",
        options: ["comfortable", "comforted", "comfortably", "comfort"],
        correct: "comfort",
        explanations: {
            guide: "空格前的所有格 passengers'（乘客们的）后面需要名词，所以 comfort（舒适）是正确答案，作为介词 for 的宾语发挥作用。",
            family: "comfortable (adj.舒服的) | comforted (v-ed过去式/过去分词，安慰) | comfortably (adv.舒适地) | comfort (n.舒适)。",
            details: "comfortable “舒服的”是形容词（-ble）。comforted 是动词 comfort（安慰）的过去式和过去分词（-ed）。comfortably “舒适地”是副词（-ly）。",
            cn: "乘客们头顶上的隔层里有毯子和枕头以保证他们旅途中的舒适。",
            jp: "飛行中の乗客の快適さ（comfort）のために、頭上の荷物入れに毛布と枕が用意されています。"
        }
    }
];
