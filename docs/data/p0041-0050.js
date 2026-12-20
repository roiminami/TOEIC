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
        stem: "The train runs on a ________ schedule, leaving every hour.",
        options: ["regular", "regulate", "regularity", "regularly"],
        correct: "regular",
        explanations: {
            guide: "名词前需要形容词修饰时，先看空格后是否紧跟名词；表示“定期的”用 regular。",
            family: "regular (adj.定期的) | regulate (v.制约/监管) | regularity (n.规则性) | regularly (adv.定期地)。",
            details: "空格后是名词 schedule，前面又有冠词 a，空格须作定语修饰 schedule，所以需要形容词 regular（定期的）。regulate 是动词，regularly 是副词，都不能修饰名词；regularity 是名词，放在 schedule 前构成的名词叠加不自然，也不如固定搭配 regular schedule 准确。",
            cn: "这趟火车按固定时刻表运行，每小时发一班。",
            jp: "その列車は定期的な（regular）時刻表で運行し、1時間ごとに発車します。"
        }
    },
    // [0042]
    {
        id: 2,
        target: "essential",
        category: "練習",
        stem: "The two plans are ________ the same, although their prices differ slightly.",
        options: ["essence", "essential", "essentiality", "essentially"],
        correct: "essentially",
        explanations: {
            guide: "修饰形容词或整个判断、表示“本质上”时用副词；essentially 常放在 be 动词后、形容词前。",
            family: "essence (n.本质) | essential (adj.不可欠缺的) | essentiality (n.必要性) | essentially (adv.本质地)。",
            details: "空格在 are 与 the same 之间，修饰“相同”这一判断，所以需要副词 essentially（本质上）。essential 是形容词，填入会与后面的 the same 冲突；essence、essentiality 是名词，不能在此作修饰语。",
            cn: "这两个方案本质上相同，尽管价格略有不同。",
            jp: "価格は少し異なりますが、2つのプランは本質的には（essentially）同じです。"
        }
    },
    // [0043]
    {
        id: 3,
        target: "electricity",
        category: "練習",
        stem: "Engineers plan to ________ the railway line next year so that trains will no longer need diesel fuel.",
        options: ["electricity", "electrically", "electrify", "electrical"],
        correct: "electrify",
        explanations: {
            guide: "to 后接动词原形；-fy 结尾常为动词，electrify 表示使电气化、使通电。",
            family: "electricity (n.电) | electrically (adv.凭借电力地) | electrify (v.使通电/使兴奋) | electrical (adj.电气的)。",
            details: "plan to 后缺少谓语动词，后面又有宾语 the railway line，所以需要动词原形 electrify。electricity 是名词、electrical 是形容词、electrically 是副词，都不能接在 to 后作谓语。诀窍：-ty 多为名词、-cal 多为形容词、-ly 多为副词、-fy 多为动词。",
            cn: "工程师计划明年使这条铁路线电气化，这样火车就不再需要柴油燃料。",
            jp: "技術者たちは、列車がディーゼル燃料を必要としなくなるよう、来年その鉄道路線を電化する（electrify）計画です。"
        }
    },
    // [0044]
    {
        id: 4,
        target: "carefully",
        category: "練習",
        stem: "He is a very ________ driver who always checks the mirrors before changing lanes.",
        options: ["careful", "carefully", "more careful", "carefulness"],
        correct: "careful",
        explanations: {
            guide: "very 后接形容词原级；修饰名词 driver 用 careful。",
            family: "careful (adj.慎重的) | carefully (adv.慎重地) | more careful (adj.比较级，更慎重的) | carefulness (n.慎重)。",
            details: "空格在 very 与名词 driver 之间，既受 very 修饰、又修饰 driver，所以需要形容词原级 careful。more careful 是比较级，不能放在 very 后；carefully 是副词，不能修饰名词；carefulness 是名词，此处没有其语法位置。",
            cn: "他是一名非常谨慎的司机，变道前总是查看后视镜。",
            jp: "彼は車線変更の前に必ずミラーを確認する、とても慎重な（careful）運転者です。"
        }
    },
    // [0045]
    {
        id: 5,
        target: "free",
        category: "練習",
        stem: "The new rules give employees more ________ to choose their working hours according to their family needs.",
        options: ["free", "freeing", "freely", "freedom"],
        correct: "freedom",
        explanations: {
            guide: "more 后可接名词表示程度增加；freedom to do 表示做某事的自由。",
            family: "free (adj.免费的) | freeing (v-ing/动名词，使自由) | freely (adv.自由地) | freedom (n.自由)。",
            details: "give employees more 后需要名词作宾语，后面的 to choose 说明这种自由的内容，所以选 freedom。free 是形容词、freely 是副词，不能作 more 后的宾语中心词；freeing 是现在分词/动名词，填入后与 to choose 的搭配不成立。",
            cn: "新规定让员工有更多自由，可以根据家庭需要选择工作时间。",
            jp: "新しい規則により、従業員は家庭の事情に合わせて勤務時間を選ぶ自由（freedom）が増えます。"
        }
    },
    // [0046]
    {
        id: 6,
        target: "exclusively",
        category: "練習",
        stem: "The hotel offers an ________ tour that is available only to guests staying at the hotel.",
        options: ["exclusiveness", "exclusively", "exclusivity", "exclusive"],
        correct: "exclusive",
        explanations: {
            guide: "冠词与名词之间填形容词；exclusive 表示独有的、专属的。",
            family: "exclusiveness (n.独占) | exclusively (adv.只/仅仅) | exclusivity (n.独占) | exclusive (adj.独有的；n.独家新闻)。",
            details: "空格在 an 与名词 tour 之间，须修饰 tour，所以需要形容词 exclusive；后面的 only to guests 也印证“专属”之意。exclusively 是副词，不能修饰名词；exclusivity、exclusiveness 是名词，放在 tour 前不构成自然搭配。",
            cn: "这家酒店提供一项仅供住店客人参加的专属游览。",
            jp: "そのホテルは、宿泊客だけが参加できる専用の（exclusive）ツアーを提供しています。"
        }
    },
    // [0047]
    {
        id: 7,
        target: "discussion",
        category: "練習",
        stem: "Before making a final decision, the committee will ________ the proposal in detail at tomorrow's meeting.",
        options: ["discuss", "discussed", "discussions", "discusses"],
        correct: "discuss",
        explanations: {
            guide: "will 后接动词原形；discuss 后直接接宾语，不加 about。",
            family: "discuss (v.讨论) | discussed (v-ed过去式/过去分词) | discussions (n.复数，讨论) | discusses (v.第三人称单数)。",
            details: "主语 the committee 后有 will，后面又有宾语 the proposal，空格须是动词原形 discuss。discussed 是过去式/过去分词、discusses 是第三人称单数形式，都不能跟在 will 后；discussions 是名词，不能作谓语。",
            cn: "在作出最终决定之前，委员会将在明天的会议上详细讨论该提案。",
            jp: "最終決定をする前に、委員会は明日の会議でその提案を詳しく議論します（discuss）。"
        }
    },
    // [0048]
    {
        id: 8,
        target: "dependence",
        category: "練習",
        stem: "Many small shops in this town are ________ on tourists who visit during the summer season.",
        options: ["dependent", "dependable", "dependence", "dependently"],
        correct: "dependent",
        explanations: {
            guide: "be dependent on 是固定搭配，表示依赖、依靠。",
            family: "dependent (adj.依靠的；n.被扶养人) | dependable (adj.可信赖的) | dependence (n.依存/依赖) | dependently (adv.依赖地)。",
            details: "空格在 are 与介词 on 之间，作表语并与 on 搭配，所以需要形容词 dependent。dependence 是名词，不能直接作 are 的表语并接 on tourists；dependable 表示可信赖，与 on 的搭配和句意都不合；dependently 是副词，不能作表语。",
            cn: "这个小镇的许多小商店依赖夏季来访的游客。",
            jp: "この町の多くの小さな店は、夏に訪れる観光客に依存しています（dependent）。"
        }
    },
    // [0049]
    {
        id: 9,
        target: "suitable",
        category: "練習",
        stem: "The new office hours ________ employees who need to pick up their children in the afternoon.",
        options: ["suitable", "suitability", "suit", "suitably"],
        correct: "suit",
        explanations: {
            guide: "句中缺少谓语且主语为复数时，需要动词原形；suit 可表示对某人方便、适合某人。",
            family: "suitable (adj.合适的) | suitability (n.合适性) | suit (v.符合；n.西服) | suitably (adv.恰当地)。",
            details: "句子只有主语 The new office hours，后面是宾语 employees，中间缺少谓语；主语为复数，所以用动词原形 suit。suitable 是形容词、suitably 是副词、suitability 是名词，都不能充当谓语。",
            cn: "新的办公时间适合需要在下午接孩子的员工。",
            jp: "新しい勤務時間は、午後に子どもを迎えに行く必要がある従業員に合っています（suit）。"
        }
    },
    // [0050]
    {
        id: 10,
        target: "comfort",
        category: "練習",
        stem: "The new chairs are very ________, so employees can sit through long meetings without back pain.",
        options: ["comforted", "comfort", "comfortable", "comfortably"],
        correct: "comfortable",
        explanations: {
            guide: "very 后接形容词；-ble 结尾常为形容词，comfortable 表示舒适的。",
            family: "comforted (v-ed过去式/过去分词，安慰) | comfort (n.舒适) | comfortable (adj.舒服的) | comfortably (adv.舒适地)。",
            details: "空格在 are very 之后作表语，说明椅子的性质，所以需要形容词 comfortable。comfort 是名词，不能受 very 修饰作表语；comfortably 是副词；comforted 表示“被安慰”，主语是椅子，语义不成立。诀窍：-ble 多为形容词、-ly 多为副词、-ed 多为过去式/过去分词。",
            cn: "新椅子非常舒适，因此员工开长会时也不会腰背疼痛。",
            jp: "新しい椅子はとても快適（comfortable）なので、従業員は腰を痛めることなく長時間の会議に座っていられます。"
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
            guide: "句子成分完整时，空格多填修饰动词的副词；regularly 表示定期地。",
            family: "regular (adj.定期的) | regulate (v.制约) | regularly (adv.定期地) | regularity (n.规则性)。",
            details: "inspectors 是主语、monitor 是谓语、pools 是宾语，句子已完整，空格只能作修饰 monitor 的状语，所以需要副词 regularly。regular 是形容词、regularity 是名词，都不能修饰动词；regulate 是动词，填入会多出一个谓语。注释：inspector 为“检查员”。",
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
            guide: "名词前填形容词；the most essential part 表示最重要的部分。",
            family: "essence (n.本质) | essential (adj.不可欠缺的) | essentially (adv.本质地) | essentiality (n.必要性)。",
            details: "空格后紧跟名词 part，前面有 the most，空格须修饰 part 并构成最高级结构，所以需要形容词 essential。essence、essentiality 是名词，不能作 part 的定语；essentially 是副词，不能修饰名词。注释：remark 为“意见，感想”。",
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
            guide: "介词后填名词作宾语；-ty 结尾多为名词。",
            family: "electrify (v.使通电/使兴奋) | electrical (adj.电气的) | electrically (adv.凭借电力地) | electricity (n.电)。",
            details: "空格前是介词 of，后面是 is expected，空格须作 of 的宾语，所以需要名词 electricity。electrify 是动词、electrical 是形容词、electrically 是副词，都不能作介词宾语。诀窍：-fy 多为动词、-cal 多为形容词、-ly 多为副词。",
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
            guide: "句子完整时填副词修饰动词；carefully 表示认真、慎重地。",
            family: "careful (adj.慎重的) | more careful (adj.比较级，更慎重的) | carefully (adv.慎重地) | carefulness (n.慎重)。",
            details: "Employees are reminded to record their vacation days 已构成完整结构，空格后是地点状语 on their time sheets，空格只能修饰 record，所以需要副词 carefully。careful 与 more careful 是形容词，不能修饰动词；carefulness 是名词，此处没有名词位置。",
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
            guide: "名词前填形容词；free 修饰事物时可表示免费的。",
            family: "free (adj.免费的) | freely (adv.自由地) | freeing (v-ing/动名词，使自由) | freedom (n.自由)。",
            details: "空格后紧跟名词 replacement batteries，须作定语，所以需要形容词 free。freely 是副词，不能直接修饰名词；freedom 是名词，与 batteries 叠加不合句意；freeing 是现在分词/动名词，填入后意思不通。",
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
            guide: "句子完整时，修饰动词用副词；exclusively 相当于 only。",
            family: "exclusively (adv.只/仅仅) | exclusive (adj.独有的；n.独家新闻) | exclusivity (n.独占) | exclusiveness (n.独占)。",
            details: "Mr. Yashima spoke with the vice president 已完整，空格位于 spoke 与 with 之间，只能修饰 spoke，所以需要副词 exclusively。exclusive 是形容词（也可作名词），不能修饰动词；exclusivity、exclusiveness 是名词，此处 speak 表示“说话”，不能以它们作宾语。",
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
            guide: "冠词后、介词前常填名词；“冠词＋空格＋介词”是高频结构。",
            family: "discuss (v.讨论) | discussed (v-ed过去式/过去分词) | discusses (v.第三人称单数) | discussions (n.复数，讨论)。",
            details: "空格前有 the、后有 among，Summaries of 后也需要名词中心词，所以选名词 discussions。discuss、discussed、discusses 都是动词形式，不能放在冠词 the 后作名词成分。",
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
            guide: "所有格后填名词；dependence on 表示对……的依赖。",
            family: "dependent (adj.依靠的；n.被扶养人) | dependently (adv.依赖地) | dependable (adj.可信赖的) | dependence (n.依存)。",
            details: "空格前是所有格 their，后面接 on，空格又是 reduce 的宾语，所以需要名词 dependence。dependent 作名词时表示被扶养人，与能源语境不合；dependable 是形容词、dependently 是副词，都不能放在 their 后作宾语。",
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
            guide: "be 动词后作表语常用形容词；be suitable for 表示适合。",
            family: "suit (v.符合；n.西服) | suitable (adj.合适的) | suitably (adv.恰当地) | suitability (n.合适性)。",
            details: "空格在 be 与 for 之间，说明 materials 的性质并与 for 搭配，所以需要形容词 suitable。suitability 是名词，与主语 materials 不构成对等关系；suit 是动词/名词、suitably 是副词，都不能作此处的表语。注释：important 后的 that 从句中用动词原形 be，这是动词题的出题要点。",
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
            guide: "所有格后填名词；comfort 表示舒适。",
            family: "comfortable (adj.舒服的) | comforted (v-ed过去式/过去分词，安慰) | comfortably (adv.舒适地) | comfort (n.舒适)。",
            details: "空格前是所有格 passengers'，空格又是介词 for 的宾语，所以需要名词 comfort。comfortable 是形容词、comfortably 是副词、comforted 是过去式/过去分词，都不能放在所有格后作名词。诀窍：-ble 多为形容词、-ly 多为副词、-ed 多为过去式/过去分词。",
            cn: "乘客们头顶上的隔层里有毯子和枕头以保证他们旅途中的舒适。",
            jp: "飛行中の乗客の快適さ（comfort）のために、頭上の荷物入れに毛布と枕が用意されています。"
        }
    }
];
