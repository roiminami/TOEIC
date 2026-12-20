// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0011-0020.js)
// 题目编号 0011-0020
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "regularly",
        pos: "副",
        ipa: "/ˈreɡjələrli/",
        cn: "定期地，有规律地；经常地",
        jp: "定期的に、規則正しく；頻繁に",
        family: "regular / regulate / regulation / regulating",
        tips: "常修饰过去分词形容词（如 regularly scheduled event，“定期安排的活动”）或实义动词。注意不要与同词根的 regulate（监管）混淆。",
        desc: "We water the plants regularly."
    },
    {
        word: "opening",
        pos: "名",
        ipa: "/ˈoʊpənɪŋ/",
        cn: "职位空缺；开幕，开业；开口",
        jp: "求人、空きポスト；開会、開業；開口部",
        family: "open / opens / opened / openings / opener",
        tips: "job openings（职位空缺）是托业高频表达。空格处需要主语时选名词 openings，不要与动词 open、opens、opened 混淆。",
        desc: "We have an opening for a driver."
    },
    {
        word: "appreciation",
        pos: "名",
        ipa: "/əˌpriːʃiˈeɪʃn/",
        cn: "感激，感谢；欣赏",
        jp: "感謝；鑑賞",
        family: "appreciate / appreciated / appreciating / appreciative",
        tips: "重要表达 in appreciation of X（感谢 X）。“介词 + 空格 + 介词”结构中空格处常填名词，带名词词尾 -tion 的 appreciation 符合。",
        desc: "She showed her appreciation with a card."
    },
    {
        word: "automatically",
        pos: "副",
        ipa: "/ˌɔːtəˈmætɪkli/",
        cn: "自动地",
        jp: "自動的に",
        family: "automatic / automation / automate / automated",
        tips: "副词词尾 -ly。句子要素完整时，空格处填修饰动词的副词；被动语态之后也是放置副词的基本位置。",
        desc: "The lights turn off automatically."
    },
    {
        word: "booking",
        pos: "名",
        ipa: "/ˈbʊkɪŋ/",
        cn: "预订，预约",
        jp: "予約",
        family: "book / booked / bookings / bookable",
        tips: "所有格 their 之后需要名词，bookings 表示“预订”。注意区分名词 book（书）和动词 book（预订）。",
        desc: "I made a booking for two nights."
    },
    {
        word: "easily",
        pos: "副",
        ipa: "/ˈiːzəli/",
        cn: "容易地，轻松地",
        jp: "簡単に、容易に、楽に",
        family: "easy / ease / eased / easier",
        tips: "完整句子的句末常填副词修饰谓语动词。注意区分形容词 easy（简单的）和名词或动词 ease。",
        desc: "She easily passed the test."
    },
    {
        word: "recommendation",
        pos: "名",
        ipa: "/ˌrekəmenˈdeɪʃn/",
        cn: "推荐，建议",
        jp: "推薦、勧告、提案",
        family: "recommend / recommending / recommended / recommendable",
        tips: "所有格 ’s 之后需要作为所有物的名词。带名词词尾 -tion 的 recommendation 常作主语或宾语。",
        desc: "Thank you for your recommendation."
    },
    {
        word: "clear",
        pos: "形",
        ipa: "/klɪr/",
        cn: "明确的，清楚的；晴朗的",
        jp: "明確な、はっきりした；晴れた",
        family: "clearly / clarity / clears / cleared",
        tips: "“冠词 + 空格 + 名词”结构中空格处填修饰名词的形容词。注意不要把词尾为 -ing 的名词 understanding 误看作动名词而选副词。",
        desc: "Please give a clear answer."
    },
    {
        word: "conventionally",
        pos: "副",
        ipa: "/kənˈvenʃənəli/",
        cn: "按常规地，照惯例",
        jp: "従来の方法で、慣習的に",
        family: "convention / conventions / conventional",
        tips: "空格后是过去分词 designed 时，需要副词 conventionally 修饰过去分词，表示“按常规设计的”；形容词 conventional 放在此处语义不通。",
        desc: "The house was conventionally built."
    },
    {
        word: "familiar",
        pos: "形",
        ipa: "/fəˈmɪliər/",
        cn: "熟悉的",
        jp: "よく知っている、なじみのある",
        family: "familiarize / familiarizing / familiarization / familiarity",
        tips: "become familiar with X 意为“熟悉 X”。become 之后需要作补语的形容词 familiar，不要与动词 familiarize 混淆。",
        desc: "I am familiar with this area."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0011]
    {
        id: 1,
        target: "regularly",
        category: "練習",
        stem: "We hold a ________ scheduled meeting every Monday morning.",
        options: ["regulation", "regulate", "regularly", "regulating"],
        correct: "regularly",
        explanations: {
            guide: "空格后是过去分词形容词 scheduled（安排好的），需要填入副词进行修饰，选 regularly（定期地）。",
            family: "regulation (n.规章/法规) | regulate (v.监管/规范) | regularly (adv.定期地/经常地) | regulating (v-ing/动名词，管理/规范)。",
            details: "句尾的 every Monday morning 提示了周期性，regularly scheduled meeting 意为“定期安排的会议”。其余三项在词性与语义上均不合适。",
            cn: "我们每周一早上举行一次定期例会。",
            jp: "私たちは毎週月曜日の朝に、定期的に（regularly）予定された会議を開いています。"
        }
    },
    // [0012]
    {
        id: 2,
        target: "opening",
        category: "練習",
        stem: "New job ________ are listed on our Web site.",
        options: ["opened", "opens", "openings", "open"],
        correct: "openings",
        explanations: {
            guide: "空格处需要句子的主语，且谓语为复数 are，选名词复数 openings（职位空缺）。",
            family: "opened (v-ed过去式/过去分词) | opens (v.第三人称单数) | openings (n.复数，职位空缺) | open (v.打开; adj.开着的)。",
            details: "job openings 是表示“职位空缺”的固定表达。open、opens、opened 均为动词形式，不能作主语。",
            cn: "新的职位空缺已登载在我们的网站上。",
            jp: "新しい求人（openings）が当社のウェブサイトに掲載されています。"
        }
    },
    // [0013]
    {
        id: 3,
        target: "appreciation",
        category: "練習",
        stem: "She gave him a gift in ________ of his help.",
        options: ["appreciated", "appreciate", "appreciation", "appreciating"],
        correct: "appreciation",
        explanations: {
            guide: "空格前是介词 in，后面是 of，需要填入作介词宾语的名词，选 appreciation（感激）。",
            family: "appreciated (v-ed过去式/过去分词) | appreciate (v.感谢/欣赏) | appreciation (n.感激/欣赏) | appreciating (v-ing/动名词)。",
            details: "in appreciation of X 是表示“感谢 X”的重要表达。其余三项均为动词形式，不能作介词 in 的宾语。",
            cn: "她送给他一份礼物，以感谢他的帮助。",
            jp: "彼女は彼の助けへの感謝（appreciation）として、贈り物を渡しました。"
        }
    },
    // [0014]
    {
        id: 4,
        target: "automatically",
        category: "練習",
        stem: "The door opens ________ when you walk near it.",
        options: ["automatic", "automation", "automatically", "automated"],
        correct: "automatically",
        explanations: {
            guide: "去掉空格后句子完整，需要副词修饰动词 opens，选 automatically（自动地）。",
            family: "automatic (adj.自动的; n.自动汽车) | automation (n.自动化) | automatically (adv.自动地) | automated (adj.被自动化的)。",
            details: "形容词 automatic、automated 和名词 automation 都不能直接修饰动词 opens。",
            cn: "当你走近时，这扇门会自动打开。",
            jp: "近づくと、そのドアは自動的に（automatically）開きます。"
        }
    },
    // [0015]
    {
        id: 5,
        target: "booking",
        category: "練習",
        stem: "Please check your ________ before you travel.",
        options: ["book", "bookable", "booked", "bookings"],
        correct: "bookings",
        explanations: {
            guide: "空格前是所有格 your，需要填入作为其所有物的名词，结合旅行语境选 bookings（预订）。",
            family: "book (n.书; v.预订) | bookable (adj.可以预订的) | booked (v-ed过去式/过去分词) | bookings (n.复数，预订)。",
            details: "名词 book 表示“书”，与句意不符；booked 为动词形式，bookable 为形容词，均不能作 your 的所有物。",
            cn: "旅行前请确认你的预订。",
            jp: "旅行前に予約（bookings）を確認してください。"
        }
    },
    // [0016]
    {
        id: 6,
        target: "easily",
        category: "練習",
        stem: "He finished the test ________.",
        options: ["ease", "easy", "easily", "eased"],
        correct: "easily",
        explanations: {
            guide: "空格前的句子要素完整，句末需要副词修饰谓语动词 finished，选 easily（轻松地）。",
            family: "ease (v.使缓和; n.简单/轻松) | easy (adj.简单的) | easily (adv.容易地/轻松地) | eased (v-ed过去式/过去分词，使缓和)。",
            details: "形容词 easy 不能修饰动词 finished；eased 和 ease 为动词或名词形式，放在句末语义不通。",
            cn: "他轻松地完成了测试。",
            jp: "彼はテストを簡単に（easily）終えました。"
        }
    },
    // [0017]
    {
        id: 7,
        target: "recommendation",
        category: "練習",
        stem: "Ms. Park's ________ was accepted by the team.",
        options: ["recommendation", "recommendable", "recommending", "recommend"],
        correct: "recommendation",
        explanations: {
            guide: "Ms. Park's 的 ’s 表示所有格，空格处需要作为所有物并充当主语的名词，选 recommendation（建议）。",
            family: "recommendation (n.推荐/建议) | recommendable (adj.可推荐的) | recommending (v-ing/动名词) | recommend (v.推荐/建议)。",
            details: "recommend 为动词，recommendable 为形容词；recommending 作动名词时通常需要接宾语，此处不符合结构。",
            cn: "朴女士的建议被团队接受了。",
            jp: "パクさんの提案（recommendation）はチームに受け入れられました。"
        }
    },
    // [0018]
    {
        id: 8,
        target: "clear",
        category: "練習",
        stem: "We need a ________ plan for tomorrow.",
        options: ["clears", "clear", "clearly", "clarity"],
        correct: "clear",
        explanations: {
            guide: "空格处于冠词 a 与名词 plan 之间，需要填入修饰名词的形容词，选 clear（明确的）。",
            family: "clears (v.第三人称单数，整理/清除) | clear (adj.明确的/清楚的) | clearly (adv.明确地) | clarity (n.明晰)。",
            details: "副词 clearly 不能直接修饰名词 plan；名词 clarity 和动词 clears 放在冠词与名词之间结构不通。",
            cn: "我们需要一个明确的明日计划。",
            jp: "私たちには明日の明確な（clear）計画が必要です。"
        }
    },
    // [0019]
    {
        id: 9,
        target: "conventionally",
        category: "練習",
        stem: "This house was ________ built with wood.",
        options: ["convention", "conventions", "conventionally", "conventional"],
        correct: "conventionally",
        explanations: {
            guide: "空格后是过去分词 built，需要副词修饰过去分词，选 conventionally（按常规地）。",
            family: "convention (n.会议/惯例) | conventions (n.复数，会议/惯例) | conventionally (adv.按常规地/照惯例) | conventional (adj.常规的/传统的)。",
            details: "conventionally built 意为“按常规建造的”。名词 convention、conventions 和形容词 conventional 放在此处均语义不通。",
            cn: "这栋房子是按常规用木材建造的。",
            jp: "この家は従来の方法で（conventionally）木材を使って建てられました。"
        }
    },
    // [0020]
    {
        id: 10,
        target: "familiar",
        category: "練習",
        stem: "Are you ________ with this computer?",
        options: ["familiarizing", "familiarization", "familiarize", "familiar"],
        correct: "familiar",
        explanations: {
            guide: "be 动词 Are 之后需要形容词作补语，be familiar with X 意为“熟悉 X”，选 familiar。",
            family: "familiarizing (v-ing/动名词) | familiarization (n.使知晓/熟悉过程) | familiarize (v.使通晓/使熟悉) | familiar (adj.熟悉的)。",
            details: "familiarize 为动词，familiarizing 为其现在分词/动名词；名词 familiarization 与主语 you 不构成对等关系，语义不通。",
            cn: "你熟悉这台电脑吗？",
            jp: "あなたはこのコンピューターに慣れていますか（familiar）。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0011]
    {
        id: 11,
        target: "regularly",
        category: "本番",
        stem: "A proposal to upgrade the data security software will be considered at the next ________ scheduled meeting.",
        options: ["regulating", "regularly", "regulate", "regulation"],
        correct: "regularly",
        explanations: {
            guide: "即使排除空格，at the next scheduled meeting 也是前后衔接的，所以空格处应该填修饰语。修饰空格后形容词 scheduled 的是副词 regularly（定期地）。这样就成了“定期预先安排的会议”，句子意思也通顺。",
            family: "regulating (v-ing/动名词，管理/规范) | regularly (adv.定期地/经常地) | regulate (v.监管/规范) | regulation (n.规章/法规)。",
            details: "regulating 为动词 regulate（制约）的现在分词和动名词。regulation（规章）是名词。由于也会有“空格 + 形容词 + 名词”的空格处填形容词的情况，所以，如果选项中两者都有，就要考虑句子的意思。",
            cn: "下次的定期例会将讨论一项升级数据保护软件的提案。",
            jp: "データセキュリティソフトウェアをアップグレードする提案は、次回の定期（regularly）会議で検討される予定です。"
        }
    },
    // [0012]
    {
        id: 12,
        target: "opening",
        category: "本番",
        stem: "Job ________ will be posted on the college Web site and normally remain open for one to two weeks depending on the position.",
        options: ["open", "opens", "opened", "openings"],
        correct: "openings",
        explanations: {
            guide: "空格处需要句子的主语，名词 openings 是正确答案。job openings（职位空缺）是 TOEIC L&R 中的高频词。",
            family: "open (v.打开; adj.开着的) | opens (v.第三人称单数) | opened (v-ed过去式/过去分词) | openings (n.复数，职位空缺)。",
            details: "open 是动词“打开”或形容词“开着的”。opens 是动词第三人称单数现在时。opened 是动词的过去式和过去分词。正如开头的 Job 那样，可数名词的单数形式按照没有冠词等的原形使用时，很有可能是作为修饰紧跟其后名词的形容词而发挥作用，是一种“名词 + 名词”的复合名词。",
            cn: "职位空缺会登载在大学网站上，根据职位种类通常保留 1~2 周。",
            jp: "求人（openings）は大学のウェブサイトに掲載され、職種によって通常1〜2週間掲載されます。"
        }
    },
    // [0013]
    {
        id: 13,
        target: "appreciation",
        category: "本番",
        stem: "During the company banquet, David Thomas was presented with a watch in ________ of his thirty years of service.",
        options: ["appreciate", "appreciated", "appreciating", "appreciation"],
        correct: "appreciation",
        explanations: {
            guide: "空格前是介词 in，空格后的“of + 名词”是前面名词的修饰语。空格处需要作为介词 in 宾语的名词，所以 appreciation（感激）是正确答案。in appreciation of X（感谢 X）是一个重要表达。",
            family: "appreciate (v.感谢/欣赏) | appreciated (v-ed过去式/过去分词) | appreciating (v-ing/动名词) | appreciation (n.感激/欣赏)。",
            details: "appreciate “感谢”是动词。appreciated 是其过去式和过去分词。appreciating 是现在分词和动名词。“介词 + 空格 + 介词”在词性问题中是一种正确答案为名词的常见类型。",
            cn: "在公司宴会上，戴维·托马斯被赠予了一块手表以表达对他工作 30 年的感谢。",
            jp: "会社の宴会で、デイビッド・トーマス氏は30年間の勤務への感謝（appreciation）として時計を贈られました。"
        }
    },
    // [0014]
    {
        id: 14,
        target: "automatically",
        category: "本番",
        stem: "Shipping costs will be calculated ________ at the sales counter based on the product weight, size, and destination.",
        options: ["automatic", "automatically", "automation", "automated"],
        correct: "automatically",
        explanations: {
            guide: "如果排除空格，S will be calculated at... 这一被动句也成立，所以空格处应填修饰语。添加在完整句子中，修饰动词部分 will be calculated 的是副词 automatically“自动地”。",
            family: "automatic (adj.自动的; n.自动汽车) | automatically (adv.自动地) | automation (n.自动化) | automated (adj.被自动化的)。",
            details: "automatic 是形容词“自动的”或名词“自动汽车”。automation 是名词“自动化”。automated 是形容词“被自动化的”。被动语态的后面也是放置副词的一个基本位置。",
            cn: "运费会根据产品重量、尺寸、目的地在销售柜台自动计算。",
            jp: "送料は、商品の重量、サイズ、配送先に基づいて、販売カウンターで自動的に（automatically）計算されます。"
        }
    },
    // [0015]
    {
        id: 15,
        target: "booking",
        category: "本番",
        stem: "Passengers on Air Atlanta may cancel their ________ for a nominal fee, if the requests are filed one week in advance.",
        options: ["book", "booked", "bookings", "bookable"],
        correct: "bookings",
        explanations: {
            guide: "空格前是代词的所有格 their，空格处需要作为其所有物的名词。符合“乘客可以取消……”意思的名词是 bookings（预订）。",
            family: "book (n.书; v.预订) | booked (v-ed过去式/过去分词) | bookings (n.复数，预订) | bookable (adj.可以预订的)。",
            details: "名词 book “书”和句子意思不符。booked 是动词 book（预订）的过去式和过去分词。bookable “可以预订的”是形容词。另外，也有类似 their online bookings 这种在所有格和名词之间填形容词的情况，所以空格后面也要确认。nominal 意为“极少的，名义上的”，file 意为“提出”。",
            cn: "亚特兰大航空公司的乘客如果提前一周申请，就可以花很少的钱取消预约。",
            jp: "エア・アトランタの乗客は、1週間前に申請すれば、わずかな料金で予約（bookings）をキャンセルできます。"
        }
    },
    // [0016]
    {
        id: 16,
        target: "easily",
        category: "本番",
        stem: "Ms. Kelly was able to solve the issues with the new software ________ after consulting Mr. Lee in the technical support department.",
        options: ["easily", "easy", "eased", "ease"],
        correct: "easily",
        explanations: {
            guide: "Ms. Kelly was able to solve the issues，空格前的这个句子成立。添加在这种要素完整的句子中、修饰谓语动词的是副词，所以 easily（容易地）是正确答案。在词性问题中，完整句子的句末填入副词也是词性问题中常见的一种题型。",
            family: "easily (adv.容易地/轻松地) | easy (adj.简单的) | eased (v-ed过去式/过去分词，使缓和) | ease (v.使缓和; n.简单/轻松)。",
            details: "easy “简单的”是形容词。eased 是动词 ease（使缓和）的过去式/过去分词。ease 是动词或名词“简单”。",
            cn: "凯利女士咨询了技术支持部的李先生，可以用新软件轻松地解决问题。",
            jp: "ケリーさんは技術サポート部のリーさんに相談した後、新しいソフトウェアの問題を簡単に（easily）解決できました。"
        }
    },
    // [0017]
    {
        id: 17,
        target: "recommendation",
        category: "本番",
        stem: "Mr. Garcia's ________ for updating the current inventory control system will be reviewed at the next board meeting.",
        options: ["recommend", "recommending", "recommendation", "recommendable"],
        correct: "recommendation",
        explanations: {
            guide: "句子开头的 Mr. Garcia's 的“’s”表示所有格（……的），空格处需要作为所有物的名词。因此，recommendation（推荐，建议）是正确答案，在这里作为句子主语发挥作用。",
            family: "recommend (v.推荐/建议) | recommending (v-ing/动名词) | recommendation (n.推荐/建议) | recommendable (adj.可推荐的)。",
            details: "recommend “推荐”为动词。recommending 为其现在分词和动名词。作动名词时，要像 Thank you for recommending the book. 这样接宾语。recommendable “可推荐的”是形容词。",
            cn: "加西亚先生关于升级现行库存控制系统的建议将在下次董事会会议上讨论。",
            jp: "現在の在庫管理システムの更新に関するガルシアさんの提案（recommendation）は、次回の取締役会で検討されます。"
        }
    },
    // [0018]
    {
        id: 18,
        target: "clear",
        category: "本番",
        stem: "Department managers are required to ensure all the staff members they supervise have a ________ understanding of the company mission.",
        options: ["clear", "clearly", "clarity", "clears"],
        correct: "clear",
        explanations: {
            guide: "作为及物动词 have 宾语的名词 understanding（理解）在空格之后，所以空格处应填修饰名词的形容词 clear（明确的）。",
            family: "clear (adj.明确的/清楚的) | clearly (adv.明确地) | clarity (n.明晰) | clears (v.第三人称单数，整理/清除)。",
            details: "clearly “明确地”是副词。clarity “明晰”是名词。clears 是动词 clear（整理）的第三人称单数现在时。为了不将词尾是 -ing 的 understanding 看作动名词或现在分词而选择副词，看清句子结构是关键。ensure 意为“确保”。",
            cn: "部门经理需要确保其管理的所有员工都对公司的使命有明确的认识。",
            jp: "部門マネージャーは、管理するすべてのスタッフが会社の使命を明確に（clear）理解していることを確認する必要があります。"
        }
    },
    // [0019]
    {
        id: 19,
        target: "conventionally",
        category: "本番",
        stem: "Yearly utility costs for the new energy efficient headquarters will be about 50% lower than those of ________ designed buildings.",
        options: ["conventionally", "convention", "conventions", "conventional"],
        correct: "conventionally",
        explanations: {
            guide: "“空格 + 形容词 + 名词”的空格中应该填的是副词 conventionally 或形容词 conventional。空格处如果填副词 conventionally（按常规地，按常例地），就是“按常规设计的建筑物”，修饰紧跟在后面的过去分词 designed（被设计的），句子意思成立。",
            family: "conventionally (adv.按常规地/照惯例) | convention (n.会议/惯例) | conventions (n.复数，会议/惯例) | conventional (adj.常规的/传统的)。",
            details: "如果填形容词 conventional，则是“常规的被设计的建筑”，意思不通。convention、conventions 是名词“会议”及其复数形式。utility costs 意为“照明取暖费”，conventionally 意为“按常规地，按常例地”。",
            cn: "相比传统设计的建筑，高能效的新总部每年的照明取暖费用将降低约 50%。",
            jp: "新しい省エネルギーの本社の年間光熱費は、従来の方法で（conventionally）設計された建物よりも約50%低くなります。"
        }
    },
    // [0020]
    {
        id: 20,
        target: "familiar",
        category: "本番",
        stem: "New and transferred employees must become ________ with company policies and procedures in order to perform their jobs safely and efficiently.",
        options: ["familiar", "familiarize", "familiarizing", "familiarization"],
        correct: "familiar",
        explanations: {
            guide: "空格前是动词 become，句子采用 SVC 的形式，所以空格处需要补语。作为补语的是形容词或名词，空格处如果填上形容词 familiar，句子意思成立。become familiar with X 是“熟悉 X”的意思。",
            family: "familiar (adj.熟悉的) | familiarize (v.使通晓/使熟悉) | familiarizing (v-ing/动名词) | familiarization (n.使知晓/熟悉过程)。",
            details: "名词 familiarization “使知晓”也可作补语，但是和主语 employees 不构成对等关系，句子意思也不通。familiarize “使通晓”是动词。familiarizing 是其现在分词和动名词。",
            cn: "新员工和职位变动的员工应知悉公司政策和程序以便安全高效地完成工作。",
            jp: "新入社員と異動した従業員は、安全かつ効率的に仕事を行うために、会社の方針と手順に精通（familiar）しなければなりません。"
        }
    }
];
