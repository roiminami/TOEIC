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
        stem: "A new ________, which takes effect in April, requires all drivers to renew their licenses every five years.",
        options: ["regulation", "regulate", "regularly", "regulating"],
        correct: "regulation",
        explanations: {
            guide: "A new … 后接 which 从句和谓语 requires，空格是主语中心词，需要单数名词 regulation（规章）。",
            family: "regulation (n.规章/法规) | regulate (v.监管/规范) | regularly (adv.定期地/经常地) | regulating (v-ing/动名词，管理/规范)。",
            details: "空格被 A new 修饰，后面 which takes effect in April 是定语从句，requires 是谓语，所以空格必须是单数名词主语。动词、副词、动名词形式都不能跟在 A new 后作主语中心词。故选 regulation。",
            cn: "一项将于四月生效的新规定要求所有司机每五年更新一次驾照。",
            jp: "4月に施行される新しい規制（regulation）により、すべての運転者は5年ごとに免許を更新しなければなりません。"
        }
    },
    // [0012]
    {
        id: 2,
        target: "opening",
        category: "練習",
        stem: "The public library ________ at nine on weekdays, but it closes an hour earlier on weekends.",
        options: ["opened", "opens", "openings", "open"],
        correct: "opens",
        explanations: {
            guide: "单数主语加习惯性时间状语，谓语用第三人称单数；后半句 closes 也提示现在时。选 opens。",
            family: "opened (v-ed过去式/过去分词) | opens (v.第三人称单数) | openings (n.复数，职位空缺) | open (v.打开; adj.开着的)。",
            details: "主语 The public library 是单数，on weekdays 表示习惯，且与 but 后的 closes 并列，空格需要第三人称单数动词作谓语。原形与单数主语不一致，过去式与习惯性现在时冲突，名词则使句子缺谓语。故选 opens。",
            cn: "公共图书馆工作日九点开门，但周末提前一小时关门。",
            jp: "公共図書館は平日9時に開館します（opens）が、週末は1時間早く閉館します。"
        }
    },
    // [0013]
    {
        id: 3,
        target: "appreciation",
        category: "練習",
        stem: "We would ________ it very much if you could send us the revised schedule by Friday afternoon.",
        options: ["appreciated", "appreciate", "appreciation", "appreciating"],
        correct: "appreciate",
        explanations: {
            guide: "would 后面接动词原形，would appreciate it if … 是礼貌请求的固定句型。",
            family: "appreciated (v-ed过去式/过去分词) | appreciate (v.感谢/欣赏) | appreciation (n.感激/欣赏) | appreciating (v-ing/动名词)。",
            details: "空格紧跟情态动词 would，后面是宾语 it 和 if 从句，谓语必须用原形。过去式、动名词、名词都不能跟在 would 后构成谓语。故选 appreciate。",
            cn: "如果您能在周五下午之前把修订后的日程发给我们，我们将非常感谢。",
            jp: "金曜日の午後までに修正後の日程を送っていただければ、大変ありがたく思います（appreciate）。"
        }
    },
    // [0014]
    {
        id: 4,
        target: "automatically",
        category: "練習",
        stem: "________ has greatly reduced the time needed to pack orders, although some checks are still done by hand.",
        options: ["automation", "automatic", "automatically", "automated"],
        correct: "automation",
        explanations: {
            guide: "句首空格后是谓语 has reduced，空格作主语，需要名词。automation 表示“自动化”。",
            family: "automation (n.自动化) | automatic (adj.自动的; n.自动汽车) | automatically (adv.自动地) | automated (adj.被自动化的)。",
            details: "空格在句首，后面 has greatly reduced 是谓语，空格必须是名词主语，且语义上是“自动化减少了时间”。形容词、副词、过去分词都不能单独作主语中心词。故选 automation。",
            cn: "自动化大大减少了打包订单所需的时间，尽管有些检查仍由人工完成。",
            jp: "自動化（automation）により注文の梱包に必要な時間は大幅に短縮されましたが、一部の確認は今も手作業で行われています。"
        }
    },
    // [0015]
    {
        id: 5,
        target: "booking",
        category: "練習",
        stem: "Please ________ a table for two at the restaurant near the station before it fills up on Friday evening.",
        options: ["book", "bookable", "booked", "bookings"],
        correct: "book",
        explanations: {
            guide: "Please 开头的祈使句用动词原形，book a table 表示“订桌”。",
            family: "book (n.书; v.预订) | bookable (adj.可以预订的) | booked (v-ed过去式/过去分词) | bookings (n.复数，预订)。",
            details: "Please 后直接接空格和宾语 a table，是祈使句的谓语位置，必须用动词原形。名词复数、形容词、过去式都不能在 Please 后带宾语构成祈使句。故选 book。",
            cn: "请在周五晚上满座之前，在车站附近的餐厅订一张两人桌。",
            jp: "金曜日の夜に満席になる前に、駅近くのレストランで2人用の席を予約してください（book）。"
        }
    },
    // [0016]
    {
        id: 6,
        target: "easily",
        category: "練習",
        stem: "The instructions were ________ to follow, even for new staff members who had never used the system before.",
        options: ["ease", "easy", "easily", "eased"],
        correct: "easy",
        explanations: {
            guide: "were … to follow 中空格作系动词的补语，需要形容词。easy to follow 意为“容易照着做”。",
            family: "ease (v.使缓和; n.简单/轻松) | easy (adj.简单的) | easily (adv.容易地/轻松地) | eased (v-ed过去式/过去分词，使缓和)。",
            details: "主语 The instructions 后是 were，空格后是 to follow，构成“be + 形容词 + 不定式”的补语结构。副词不能作补语，名词与主语不对等，过去式放在 were 后也无法与 to follow 衔接。故选 easy。",
            cn: "这些说明很容易照着做，即使对从未使用过该系统的新员工也是如此。",
            jp: "その説明は、そのシステムを一度も使ったことのない新入社員にとっても、従いやすい（easy）ものでした。"
        }
    },
    // [0017]
    {
        id: 7,
        target: "recommendation",
        category: "練習",
        stem: "Doctors often ________ getting enough sleep, especially during busy periods when stress levels are high.",
        options: ["recommendation", "recommendable", "recommending", "recommend"],
        correct: "recommend",
        explanations: {
            guide: "复数主语 Doctors 后缺谓语，recommend doing 表示“建议做某事”。",
            family: "recommendation (n.推荐/建议) | recommendable (adj.可推荐的) | recommending (v-ing/动名词) | recommend (v.推荐/建议)。",
            details: "主语 Doctors 是复数，often 是频率副词，空格后 getting enough sleep 是宾语，空格必须是原形动词作谓语。动名词形式会使句子没有谓语，名词和形容词也不能带宾语作谓语。故选 recommend。",
            cn: "医生经常建议保证充足睡眠，尤其是在压力较大的忙碌时期。",
            jp: "医師は、特にストレスが高まる忙しい時期には、十分な睡眠を取ることをよく勧めます（recommend）。"
        }
    },
    // [0018]
    {
        id: 8,
        target: "clear",
        category: "練習",
        stem: "The report is written with great ________, so even readers without technical knowledge can follow the argument.",
        options: ["clears", "clear", "clearly", "clarity"],
        correct: "clarity",
        explanations: {
            guide: "with great … 中空格是介词的宾语中心词，需要名词。clarity 表示“明晰”。",
            family: "clears (v.第三人称单数，整理/清除) | clear (adj.明确的/清楚的) | clearly (adv.明确地) | clarity (n.明晰)。",
            details: "空格在介词 with 和形容词 great 之后，是介词宾语的中心词，必须用名词。形容词、副词、动词都不能跟在 great 后作介词宾语。故选 clarity。",
            cn: "这份报告写得非常清晰，即使没有专业知识的读者也能跟上论述。",
            jp: "その報告書は非常に明晰に（clarity）書かれているため、専門知識のない読者でも議論を追うことができます。"
        }
    },
    // [0019]
    {
        id: 9,
        target: "conventionally",
        category: "練習",
        stem: "The new office uses far less energy than ________ designed buildings of a similar size in the same area.",
        options: ["convention", "conventions", "conventionally", "conventional"],
        correct: "conventionally",
        explanations: {
            guide: "空格后是过去分词 designed，先看空格修饰谁。修饰分词的是副词 conventionally（按常规地）。",
            family: "convention (n.会议/惯例) | conventions (n.复数，会议/惯例) | conventionally (adv.按常规地/照惯例) | conventional (adj.常规的/传统的)。",
            details: "designed 是过去分词作定语修饰 buildings，空格紧贴 designed，是修饰分词的状语，需要副词。若用形容词与 designed 并列修饰 buildings，会变成“常规的被设计的建筑”，语义不通；名词也不能修饰分词。故选 conventionally。",
            cn: "这座新办公楼的能耗远低于同一地区规模相近的按常规设计的建筑。",
            jp: "新しいオフィスは、同じ地域にある同規模の従来方式で設計された（conventionally）建物よりもはるかに少ないエネルギーしか使いません。"
        }
    },
    // [0020]
    {
        id: 10,
        target: "familiar",
        category: "練習",
        stem: "New employees should ________ themselves with the safety rules before they start working on the factory floor.",
        options: ["familiarizing", "familiarization", "familiarize", "familiar"],
        correct: "familiarize",
        explanations: {
            guide: "should 后面接动词原形，familiarize oneself with … 表示“使自己熟悉……”。",
            family: "familiarizing (v-ing/动名词) | familiarization (n.使知晓/熟悉过程) | familiarize (v.使通晓/使熟悉) | familiar (adj.熟悉的)。",
            details: "空格在 should 之后、反身代词 themselves 之前，是谓语动词位置，必须用原形，且与 themselves with … 构成固定搭配。动名词、名词、形容词都不能跟在 should 后带反身代词作谓语。故选 familiarize。",
            cn: "新员工在工厂车间开始工作前，应先熟悉安全规则。",
            jp: "新入社員は、工場の現場で働き始める前に、安全規則に慣れておく（familiarize）べきです。"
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
            details: "the next ________ scheduled meeting 中 scheduled 已是形容词，空格紧贴它、修饰它，需要副词。注意“空格 + 形容词 + 名词”也可能填形容词与后者并列，此时要靠语义判断：这里是“定期安排的会议”。动名词和名词形式都无法修饰 scheduled。故选 regularly。",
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
            details: "空格后是谓语 will be posted，句子缺主语，需要复数名词，job openings 是“职位空缺”的高频说法。动词的各种形式不能作主语；句首 Job 无冠词、单数，是作定语修饰后面名词的复合名词用法。故选 openings。",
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
            details: "空格夹在介词 in 与 of his thirty years of service 之间，是介词宾语的中心词，需要名词。“介词 + 空格 + 介词”是名词答案的常见信号；动词形式不能作 in 的宾语。故选 appreciation。",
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
            details: "去掉空格后被动句 will be calculated at … 已完整，空格是修饰动词部分的状语，需要副词。被动语态之后是放置副词的基本位置；形容词和名词不能修饰动词。故选 automatically。",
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
            details: "空格在所有格 their 之后、作 cancel 的宾语，需要名词，且乘客取消的是“预订”。表示“书”的名词与句意不合，过去式和形容词不能作所有物。诀窍：所有格与名词之间也可能填形容词，所以空格之后也要确认；nominal 意为“极少的”，file 意为“提出”。故选 bookings。",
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
            details: "Ms. Kelly was able to solve the issues 已是完整句，空格在句中作修饰 solve 的状语，需要副词。形容词不能修饰动词，动词和名词形式放在此处会使句法断裂。故选 easily。",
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
            details: "Mr. Garcia's 的 ’s 是所有格，空格是其所有物、同时作主语（谓语 will be reviewed），需要名词。动名词作主语时通常要像 recommending the book 那样带宾语，此处不合；动词和形容词不能作所有物。故选 recommendation。",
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
            details: "空格在冠词 a 与名词 understanding 之间，作定语修饰 understanding，需要形容词。关键是不要把词尾 -ing 的 understanding 误看作动名词而选副词——它是 have 的宾语名词。ensure 意为“确保”。故选 clear。",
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
            details: "空格后是过去分词 designed，空格紧贴并修饰 designed，需要副词，表示“按常规设计的”。若用形容词与 designed 并列修饰 buildings，语义不通；名词不能修饰分词。utility costs 意为“照明取暖费”。故选 conventionally。",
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
            details: "become 后是 SVC 结构，空格作补语，后接 with company policies，become familiar with … 是“熟悉……”的搭配，需要形容词。表示“使知晓”的名词与主语 employees 不构成对等关系，动词形式不能作补语。故选 familiar。",
            cn: "新员工和职位变动的员工应知悉公司政策和程序以便安全高效地完成工作。",
            jp: "新入社員と異動した従業員は、安全かつ効率的に仕事を行うために、会社の方針と手順に精通（familiar）しなければなりません。"
        }
    }
];
