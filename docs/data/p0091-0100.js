// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0091-0100.js)
// 题目编号 0091-0100
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "broad",
        pos: "形",
        ipa: "/brɔːd/",
        cn: "宽阔的；广泛的，各种各样的",
        jp: "広い；幅広い、さまざまな",
        family: "breadth / broaden / broadly",
        tips: "高频搭配 a broad variety of X（许多种类的 X），与 a wide variety of X 同义。冠词与名词之间的空格应填修饰名词的形容词。注意不要与名词 breadth（宽度）、动词 broaden（拓宽）和副词 broadly（总体上）混淆。",
        desc: "The road is very broad."
    },
    {
        word: "necessity",
        pos: "名",
        ipa: "/nɪˈsesəti/",
        cn: "必需品；必要性",
        jp: "必需品；必要性",
        family: "necessary / necessarily / necessitate / necessities",
        tips: "表示“必需品”时常用复数形式 necessities，作动词 buying 等的宾语。注意区分形容词 necessary（必要的）、副词 necessarily（必定）和动词 necessitate（使必要）。",
        desc: "Water is a necessity."
    },
    {
        word: "perfect",
        pos: "形",
        ipa: "/ˈpɜːrfɪkt/",
        cn: "完美的，理想的",
        jp: "完全な、完璧な",
        family: "perfectly / perfection / perfects",
        tips: "“冠词 + 空格 + 名词”结构中应填修饰名词的形容词 perfect。注意不要与副词 perfectly（完美地）、名词 perfection（完美）和动词第三人称单数 perfects（使完美）混淆。",
        desc: "It was a perfect day."
    },
    {
        word: "decision",
        pos: "名",
        ipa: "/dɪˈsɪʒn/",
        cn: "决定，决断",
        jp: "決定、決断",
        family: "decide / deciding / decided / decisions",
        tips: "名词后缀 -sion 是典型的名词标识。常见搭配 hiring decisions（雇用决定）。动名词 deciding 作主语时通常视为单数，且不能被前面的动名词 Hiring 直接修饰。",
        desc: "She made a good decision."
    },
    {
        word: "directly",
        pos: "副",
        ipa: "/dɪˈrektli/",
        cn: "直接地",
        jp: "直接に",
        family: "direct / direction / directing / directed",
        tips: "句子结构完整时，空格处常填修饰动词部分的副词。副词紧跟在被动语态后面（如 may be purchased directly from）也是高频题型。",
        desc: "Please call me directly."
    },
    {
        word: "brief",
        pos: "形",
        ipa: "/briːf/",
        cn: "简短的，短暂的",
        jp: "短い、簡潔な",
        family: "briefed / briefest / briefly / briefing",
        tips: "冠词与名词之间应填形容词，如 a brief survey（简短的问卷调查）。注意最高级 briefest 前的冠词是 the 不是 a；brief 作动词时意为“向……介绍情况”。",
        desc: "We had a brief meeting."
    },
    {
        word: "preventable",
        pos: "形",
        ipa: "/prɪˈventəbl/",
        cn: "可预防的，可以避免的",
        jp: "予防できる、防げる",
        family: "prevent / preventing / prevention",
        tips: "形容词后缀 -able 表示“可以……的”。be 动词后面作补语时，在形容词与名词之间结合句意判断：主语与名词不构成对等关系时通常选形容词。",
        desc: "This accident was preventable."
    },
    {
        word: "qualification",
        pos: "名",
        ipa: "/ˌkwɑːlɪfɪˈkeɪʃn/",
        cn: "资格，资历",
        jp: "資格、資質",
        family: "qualify / qualified / qualifications / qualifier",
        tips: "所有格 your 后面应填名词，常以复数形式 qualifications 表示“资格、资历”。注意区分动词 qualify（具有资格，qualify for X 为重要表达）、形容词 qualified（胜任的）和名词 qualifier（预选赛）。",
        desc: "She has a teaching qualification."
    },
    {
        word: "considerably",
        pos: "副",
        ipa: "/kənˈsɪdərəbli/",
        cn: "相当地，大幅地",
        jp: "かなり、大幅に",
        family: "consider / considerate / considerable",
        tips: "常修饰动词部分表示程度，如 has expanded considerably（大幅扩大）。注意区分 considerate（体贴的）与 considerable（相当大的），两者均为形容词。",
        desc: "Prices rose considerably."
    },
    {
        word: "vacant",
        pos: "形",
        ipa: "/ˈveɪkənt/",
        cn: "空的，空缺的",
        jp: "空いている、空の",
        family: "vacating / vacancy / vacantly",
        tips: "常作 be 动词的补语表示“空的”，如 has been vacant。名词 vacancy 指“（工作或房间的）空缺”，是可数名词，作补语时需要冠词，且与主语不构成对等关系时不选。",
        desc: "The seat is vacant."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0091]
    {
        id: 1,
        target: "broad",
        category: "練習",
        stem: "The store sells a ________ variety of snacks.",
        options: ["broaden", "breadth", "broad", "broadly"],
        correct: "broad",
        explanations: {
            guide: "冠词 a 与名词 variety 之间的空格应填修饰名词的形容词，所以 broad（各种各样的）是正确答案。a broad variety of X 意为“许多种类的 X”。",
            family: "broaden (v.拓宽) | breadth (n.宽度) | broad (adj.宽阔的/广泛的) | broadly (adv.总体上)。",
            details: "breadth 是名词，broaden 是动词，broadly 是副词，都不能在冠词与名词之间修饰名词 variety。",
            cn: "这家店出售各种各样的零食。",
            jp: "その店では幅広い（broad）種類のスナックを販売しています。"
        }
    },
    // [0092]
    {
        id: 2,
        target: "necessity",
        category: "練習",
        stem: "We bought ________ like rice and soap.",
        options: ["necessities", "necessarily", "necessitate", "necessary"],
        correct: "necessities",
        explanations: {
            guide: "空格处需要作为动词 bought 宾语的名词，所以 necessities（必需品）是正确答案。",
            family: "necessities (n.复数，必需品) | necessarily (adv.必定) | necessitate (v.使必要) | necessary (adj.必要的)。",
            details: "necessitate 是动词，necessary 是形容词，necessarily 是副词，都不能作 bought 的宾语。",
            cn: "我们买了大米和肥皂之类的必需品。",
            jp: "私たちは米や石鹸のような必需品（necessities）を買いました。"
        }
    },
    // [0093]
    {
        id: 3,
        target: "perfect",
        category: "練習",
        stem: "She gave a ________ answer.",
        options: ["perfection", "perfectly", "perfect", "perfects"],
        correct: "perfect",
        explanations: {
            guide: "“冠词 + 空格 + 名词”的空格处应填修饰名词 answer 的形容词 perfect（完美的）。",
            family: "perfection (n.完美) | perfectly (adv.完美地) | perfect (adj.完美的) | perfects (v.第三人称单数，使完美)。",
            details: "perfectly 是副词，perfects 是动词的第三人称单数现在时，perfection 是名词，都不能修饰名词 answer。",
            cn: "她给出了一个完美的回答。",
            jp: "彼女は完璧な（perfect）答えをしました。"
        }
    },
    // [0094]
    {
        id: 4,
        target: "decision",
        category: "練習",
        stem: "The hiring ________ were made yesterday.",
        options: ["decisions", "to decide", "deciding", "decided"],
        correct: "decisions",
        explanations: {
            guide: "空格处缺少作为主语的名词，且谓语为复数形式 were made，所以选择 decisions（决定）。",
            family: "decisions (n.复数，决定) | to decide (不定式，决定) | deciding (v-ing/动名词，决定) | decided (v-ed过去式/过去分词)。",
            details: "动名词 deciding 作主语时视为单数，与复数谓语 were 不一致，且句意不符。decided 是过去式/过去分词，to decide 是不定式，都不能在此作主语。",
            cn: "雇用决定是昨天做出的。",
            jp: "採用の決定（decisions）は昨日下されました。"
        }
    },
    // [0095]
    {
        id: 5,
        target: "directly",
        category: "練習",
        stem: "You can buy tickets ________ from our office.",
        options: ["directing", "directly", "direction", "directed"],
        correct: "directly",
        explanations: {
            guide: "排除空格后句子成立，空格处应填修饰动词 buy 的副词 directly（直接地）。",
            family: "directing (v-ing/动名词，使朝向) | directly (adv.直接地) | direction (n.指示/方向) | directed (v-ed过去式/过去分词)。",
            details: "direction 是名词，directing 是现在分词和动名词，directed 是过去式和过去分词，都不能在此修饰动词 buy。",
            cn: "你可以直接从我们的办公室买票。",
            jp: "チケットは当事務所から直接（directly）購入できます。"
        }
    },
    // [0096]
    {
        id: 6,
        target: "brief",
        category: "練習",
        stem: "Please write a ________ report.",
        options: ["briefest", "briefed", "brief", "briefly"],
        correct: "brief",
        explanations: {
            guide: "冠词 a 与名词 report 之间需要修饰名词的形容词，所以 brief（简短的）是正确答案。",
            family: "briefest (adj.最高级，最简短的) | briefed (v-ed过去式/过去分词，向……介绍情况) | brief (adj.简短的) | briefly (adv.简洁地)。",
            details: "briefed 是动词 brief 的过去式/过去分词，填入后句意不通。最高级 briefest 前的冠词是 the 不是 a。briefly 是副词，不能修饰名词。",
            cn: "请写一份简短的报告。",
            jp: "短い（brief）レポートを書いてください。"
        }
    },
    // [0097]
    {
        id: 7,
        target: "preventable",
        category: "練習",
        stem: "Most mistakes are ________.",
        options: ["prevent", "prevention", "preventing", "preventable"],
        correct: "preventable",
        explanations: {
            guide: "空格处需要 be 动词 are 的补语。能使句意通顺的是形容词 preventable（可预防的、可以避免的）。",
            family: "prevent (v.防止) | prevention (n.防止) | preventing (v-ing/动名词，防止) | preventable (adj.可预防的)。",
            details: "名词 prevention（防止）和主语 mistakes 不构成对等关系。prevent 是动词。preventing 是现在分词和动名词，填入后就成了防止错误的一方，句意不通。",
            cn: "大多数错误都是可以避免的。",
            jp: "ほとんどのミスは防げる（preventable）ものです。"
        }
    },
    // [0098]
    {
        id: 8,
        target: "qualification",
        category: "練習",
        stem: "She has good ________ for the job.",
        options: ["qualifier", "qualified", "qualify", "qualifications"],
        correct: "qualifications",
        explanations: {
            guide: "形容词 good 后面需要名词作 has 的宾语，所以 qualifications（资格、资历）是正确答案。",
            family: "qualifier (n.预选赛) | qualified (adj.胜任的) | qualify (v.具有资格) | qualifications (n.复数，资格)。",
            details: "qualify 是动词，qualified 是形容词。qualifier 也是名词，但意为“预选赛”，和句意不符。",
            cn: "她具备胜任这份工作的良好资历。",
            jp: "彼女はその仕事に適した十分な資格（qualifications）を持っています。"
        }
    },
    // [0099]
    {
        id: 9,
        target: "considerably",
        category: "練習",
        stem: "Sales grew ________ last year.",
        options: ["considerably", "considerate", "consider", "considerable"],
        correct: "considerably",
        explanations: {
            guide: "排除空格后句子依然成立，空格处应填修饰动词 grew 的副词 considerably（相当地、大幅地）。",
            family: "considerably (adv.相当地) | considerate (adj.体贴的) | consider (v.考虑) | considerable (adj.相当大的)。",
            details: "consider 是动词，considerate（体贴的）和 considerable（相当大的）都是形容词，不能修饰动词 grew。",
            cn: "去年销售额大幅增长。",
            jp: "昨年、売上は大幅に（considerably）伸びました。"
        }
    },
    // [0100]
    {
        id: 10,
        target: "vacant",
        category: "練習",
        stem: "The room has been ________ since Monday.",
        options: ["vacating", "vacant", "vacantly", "vacancy"],
        correct: "vacant",
        explanations: {
            guide: "空格处如果填形容词 vacant（空的），就可作为 be 动词 been 的补语发挥作用，句意也通顺。",
            family: "vacating (v-ing/动名词，腾出) | vacant (adj.空的) | vacantly (adv.空白地) | vacancy (n.空缺)。",
            details: "名词 vacancy（空缺）和主语不构成对等关系，而且是可数名词，需要冠词。vacating 若看作及物动词 vacate（腾出）的现在分词，则需要宾语。vacantly 是副词。",
            cn: "这个房间从星期一起就一直空着。",
            jp: "その部屋は月曜日から空いて（vacant）います。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0091]
    {
        id: 11,
        target: "broad",
        category: "本番",
        stem: "A ________ variety of amenities and services are provided by the newly opened Oakridge Hotel.",
        options: ["broad", "breadth", "broaden", "broadly"],
        correct: "broad",
        explanations: {
            guide: "冠词和名词之间的空格应填修饰名词的形容词，所以 broad（宽阔的）是正确答案。a broad variety of X（许多种类的 X）是 TOEIC L&R 中的高频表达。将 broad 换成 wide，a wide variety of X 也是相同的意思。在 TOEIC L&R 的世界中，不知道为什么总有很多品类丰富的店铺，所以这两者都是高频表达。",
            family: "broad (adj.宽阔的/广泛的) | breadth (n.宽度) | broaden (v.拓宽) | broadly (adv.总体上)。",
            details: "breadth “宽度”是名词。broaden “拓宽”是动词。broadly “总体上”是副词。",
            cn: "新开的奥克里奇酒店提供各种各样的生活设施和服务。",
            jp: "新しくオープンしたオークリッジホテルでは、幅広い（broad）種類の設備とサービスが提供されています。"
        }
    },
    // [0092]
    {
        id: 12,
        target: "necessity",
        category: "本番",
        stem: "Consumers tend to prefer domestic brands when buying ________ like milk, medicines, or diapers.",
        options: ["necessitate", "necessary", "necessarily", "necessities"],
        correct: "necessities",
        explanations: {
            guide: "空格处需要作为空格前现在分词 buying 宾语的名词，所以 necessities（必需品）是正确答案。when 之后是 when (they are) buying 这一“主语 + be 动词”被省略的形式。",
            family: "necessitate (v.使必要) | necessary (adj.必要的) | necessarily (adv.必定) | necessities (n.复数，必需品)。",
            details: "necessitate “使必要”是动词。necessary “必要的”是形容词。necessarily “必定”是副词。",
            cn: "当购买必需品，如牛奶、药品、尿布时，消费者更倾向于国产品牌。",
            jp: "牛乳、薬、おむつなどの必需品（necessities）を買うとき、消費者は国産ブランドを好む傾向があります。"
        }
    },
    // [0093]
    {
        id: 13,
        target: "perfect",
        category: "本番",
        stem: "Hareyama Flowers provides the ________ arrangements for any occasion including anniversaries, graduations, and weddings.",
        options: ["perfect", "perfectly", "perfects", "perfection"],
        correct: "perfect",
        explanations: {
            guide: "“冠词 + 空格 + 名词”的空格处应填修饰名词 arrangements 的形容词 perfect（完美的）。",
            family: "perfect (adj.完美的) | perfectly (adv.完美地) | perfects (v.第三人称单数，使完美) | perfection (n.完美)。",
            details: "perfectly “完美地”是副词。perfects 是动词 perfect（使完美）的第三人称单数现在时。perfection “完美”是名词。",
            cn: "晴山花店为各种场合提供完美的布置，包括周年纪念日、毕业典礼、婚庆。",
            jp: "晴山フラワーズは、記念日、卒業式、結婚式など、あらゆる場面に完璧な（perfect）アレンジメントを提供します。"
        }
    },
    // [0094]
    {
        id: 14,
        target: "decision",
        category: "本番",
        stem: "Hiring ________ for the new board members will be announced at the meeting this afternoon.",
        options: ["deciding", "decisions", "decided", "to decide"],
        correct: "decisions",
        explanations: {
            guide: "在“雇用的空格”这一结构中，现在分词 Hiring 后面缺少作为主语的名词，所以选择 decisions（决定）。",
            family: "deciding (v-ing/动名词，决定) | decisions (n.复数，决定) | decided (v-ed过去式/过去分词) | to decide (不定式，决定)。",
            details: "deciding 是动词 decide（决定）的现在分词和动名词，动名词不是发挥形容词作用的分词，且现在分词要用副词修饰，所以不合适，另外和句子意思也不符。decided 是动词的过去式和过去分词。to decide 是不定式。",
            cn: "新董事会成员的雇用决定将在今天下午的会议上宣布。",
            jp: "新しい取締役の採用決定（decisions）は、今日午後の会議で発表されます。"
        }
    },
    // [0095]
    {
        id: 15,
        target: "directly",
        category: "本番",
        stem: "The photographs featured on our Web site may be purchased ________ from the photographers using the links provided below.",
        options: ["direction", "directing", "directed", "directly"],
        correct: "directly",
        explanations: {
            guide: "主语 may be purchased 这一被动语态的句子成立，所以加在完整句子中修饰动词部分的副词 directly（直接地）是正确答案。副词紧跟在被动语态后面的题型也是经常出现的。",
            family: "direction (n.指示/方向) | directing (v-ing/动名词，使朝向) | directed (v-ed过去式/过去分词) | directly (adv.直接地)。",
            details: "direction “指示”是名词。directing 是动词 direct（使朝向）的现在分词和动名词，directed 是过去式和过去分词。",
            cn: "通过下方提供的链接，就可以直接从摄影家那里购买我们网站上展出的摄影作品。",
            jp: "当ウェブサイトに掲載されている写真は、以下のリンクを使って写真家から直接（directly）購入できます。"
        }
    },
    // [0096]
    {
        id: 16,
        target: "brief",
        category: "本番",
        stem: "Attendees will be asked to complete a ________ survey at the beginning and end of the training program.",
        options: ["brief", "briefed", "briefest", "briefly"],
        correct: "brief",
        explanations: {
            guide: "冠词和名词之间需要修饰名词 survey（调查）的形容词，所以 brief（简短的）是正确答案。",
            family: "brief (adj.简短的) | briefed (v-ed过去式/过去分词，向……介绍情况) | briefest (adj.最高级，最简短的) | briefly (adv.简洁地)。",
            details: "briefed 是动词 brief（向……介绍情况）的过去式和过去分词。如果填过去分词，就成了“传达信息的调查”，意思不通。briefest 最高级前的冠词是 the 不是 a。briefly “简洁地”是副词。",
            cn: "出席者需要在培训计划开始和结束时完成一项简短的问卷调查。",
            jp: "参加者は、研修プログラムの開始時と終了時に短い（brief）アンケートに回答するよう求められます。"
        }
    },
    // [0097]
    {
        id: 17,
        target: "preventable",
        category: "本番",
        stem: "Mr. Hamilton pointed out that most clerical errors are ________, and suggested a system of checks to resolve the problem.",
        options: ["preventable", "prevent", "preventing", "prevention"],
        correct: "preventable",
        explanations: {
            guide: "空格处需要 be 动词 are 的补语。在可作补语的形容词 preventable 和名词 prevention 中，能使句子意思通顺的是 preventable（可预防的）。",
            family: "preventable (adj.可预防的) | prevent (v.防止) | preventing (v-ing/动名词，防止) | prevention (n.防止)。",
            details: "prevention “防止”和主语的“错误”不构成对等关系。prevent “防止”是动词。preventing 是现在分词和动名词。如果将现在分词填入空格，就成了防止错误的一方，句意不通。",
            cn: "汉密尔顿先生指出大多数笔误都是可以避免的，而且推荐了一个解决这些问题的检查系统。",
            jp: "ハミルトン氏は、ほとんどの事務的なミスは防げる（preventable）と指摘し、問題を解決するためのチェック体制を提案しました。"
        }
    },
    // [0098]
    {
        id: 18,
        target: "qualification",
        category: "本番",
        stem: "Urbandale City College provides several management courses that will improve your employment prospects and add to your ________.",
        options: ["qualify", "qualified", "qualifications", "qualifier"],
        correct: "qualifications",
        explanations: {
            guide: "“所有格 + 空格”的空格处需要作为所有物的名词，所以 qualifications（资格）是正确答案。",
            family: "qualify (v.具有资格) | qualified (adj.胜任的) | qualifications (n.复数，资格) | qualifier (n.预选赛)。",
            details: "qualify “具有资格”为动词，qualify for X（有 X 的资格）是重要表达。qualified “胜任的”是高频形容词。qualifier “预选赛”也是名词，但和句意不符。",
            cn: "Urbandale 城市学院提供几门可以帮你拓宽职业可能性和资历的管理课程。",
            jp: "アーバンデール・シティ・カレッジでは、就職の見通しを改善し、資格（qualifications）を高める経営学の講座をいくつか提供しています。"
        }
    },
    // [0099]
    {
        id: 19,
        target: "considerably",
        category: "本番",
        stem: "The use of recyclable materials has expanded ________ in the last few years, thanks to the conscientious effort of manufacturers.",
        options: ["consider", "considerate", "considerable", "considerably"],
        correct: "considerably",
        explanations: {
            guide: "排除空格，主语 has expanded in the last few years 这句话依然成立，所以空格处应填修饰现在完成时动词部分 has expanded（扩大了）的副词 considerably（相当大地）。",
            family: "consider (v.考虑) | considerate (adj.体贴的) | considerable (adj.相当大的) | considerably (adv.相当地)。",
            details: "consider “考虑”是动词。considerate “体贴的”和 considerable “相当大的”是形容词。",
            cn: "多亏了制造商的认真努力，在过去几年里可回收材料的使用大量增加。",
            jp: "メーカーの真摯な努力のおかげで、過去数年間でリサイクル可能な材料の使用は大幅に（considerably）拡大しました。"
        }
    },
    // [0100]
    {
        id: 20,
        target: "vacant",
        category: "本番",
        stem: "Torres Furniture's old location has been ________ since last February, when the store moved to 1630 Sherman Avenue.",
        options: ["vacant", "vacating", "vacancy", "vacantly"],
        correct: "vacant",
        explanations: {
            guide: "空格处如果填形容词 vacant（空的），就可作为 be 动词 been 的补语发挥作用，句意也通顺。",
            family: "vacant (adj.空的) | vacating (v-ing/动名词，腾出) | vacancy (n.空缺) | vacantly (adv.空白地)。",
            details: "vacancy “（工作或房间的）空缺”和主语不构成对等关系，而且是可数名词，需要冠词。vacating 如果看作及物动词 vacate（腾出）的现在分词的话，则需要宾语。vacantly “空白地”是副词。",
            cn: "自从去年 2 月搬到了谢尔曼大街 1630 号之后，托雷斯家具店的老地址就空了。",
            jp: "トーレス家具店の旧店舗は、昨年2月にシャーマン通り1630番地へ移転して以来、空いて（vacant）います。"
        }
    }
];
