// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0051-0060.js)
// 题目编号 0051-0060
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "description",
        pos: "名",
        ipa: "/dɪˈskrɪpʃn/",
        cn: "说明，描述",
        jp: "説明、描写",
        family: "describe / describes / described / descriptions",
        tips: "名词后缀 -tion 是典型的名词标识。常见结构为“冠词 + 形容词 + 空格”，空格处填作宾语的名词，如 a written description（书面说明）。",
        desc: "Please read the description carefully."
    },
    {
        word: "attractive",
        pos: "形",
        ipa: "/əˈtræktɪv/",
        cn: "有吸引力的，有魅力的",
        jp: "魅力的な、惹きつける",
        family: "attract / attractive / attractively / attraction",
        tips: "形容词后缀 -ive。常见结构为“冠词 + 空格 + 名词”，空格处填修饰名词的形容词，如 an attractive package（有吸引力的福利待遇）。",
        desc: "The job has an attractive salary."
    },
    {
        word: "national",
        pos: "形",
        ipa: "/ˈnæʃnəl/",
        cn: "全国性的，国家级的",
        jp: "全国的な、国家の",
        family: "nation / national / nationality / nationally",
        tips: "形容词后缀 -al。常见结构为“冠词 + 空格 + 名词”，如 a national award（国家级奖励）。注意不要与名词 nation（国家）、nationality（国籍）混淆。",
        desc: "She won a national prize."
    },
    {
        word: "enthusiastically",
        pos: "副",
        ipa: "/ɪnˌθuːziˈæstɪkli/",
        cn: "热情地，热心地",
        jp: "熱心に、熱狂的に",
        family: "enthusiastic / enthusiasm / enthuse",
        tips: "托业高频位置考点：“主语 (S) + 副词 + 谓语动词 (V)”。常与 support、endorse、welcome 等动词搭配，表示“热情地”。",
        desc: "They enthusiastically supported the plan."
    },
    {
        word: "excess",
        pos: "名",
        ipa: "/ˈekses/",
        cn: "过量，超过；剩余",
        jp: "過剰、超過；余分",
        family: "excessive / excessively / exceed",
        tips: "重要表达 in excess of X（超过 X）中，excess 为名词，置于两个介词 in 与 of 之间。注意不要与形容词 excessive（过量的）和动词 exceed（超过）混淆。",
        desc: "The cost was in excess of 100 dollars."
    },
    {
        word: "repeatedly",
        pos: "副",
        ipa: "/rɪˈpiːtɪdli/",
        cn: "反复地，再三地",
        jp: "繰り返し、何度も",
        family: "repeat / repeated / repeats",
        tips: "副词后缀 -ly。现在完成时 has/have 与过去分词之间是副词的常见位置，如 has repeatedly requested（反复要求）。",
        desc: "He repeatedly asked for help."
    },
    {
        word: "subscription",
        pos: "名",
        ipa: "/səbˈskrɪpʃn/",
        cn: "订阅，订购",
        jp: "購読、定期購読",
        family: "subscribe / subscribed / subscribing / subscriptions",
        tips: "名词后缀 -tion。常见搭配：a subscription to a magazine（杂志订阅）、get a free subscription（获得免费订阅）。",
        desc: "I have a subscription to this magazine."
    },
    {
        word: "direction",
        pos: "名",
        ipa: "/dəˈrekʃn/",
        cn: "指示，领导；方向",
        jp: "指示、指導；方向",
        family: "direct / directed / directly / director",
        tips: "重要表达 under the direction of X（在 X 的领导/指示下）中，direction 为名词，置于冠词 the 与介词 of 之间。",
        desc: "The team works under her direction."
    },
    {
        word: "reservation",
        pos: "名",
        ipa: "/ˌrezərˈveɪʃn/",
        cn: "预约，预订",
        jp: "予約",
        family: "reserve / reserves / reserved / reservations",
        tips: "名词后缀 -tion。常见搭配 make reservations（预约），常以复数形式作 make 的宾语。注意不要与动词 reserve（预约/保留）混淆。",
        desc: "I made a reservation for tonight."
    },
    {
        word: "emphasis",
        pos: "名",
        ipa: "/ˈemfəsɪs/",
        cn: "强调，重点",
        jp: "強調、重点",
        family: "emphasize / emphasized / emphasizes / emphatic",
        tips: "重要表达 put [place] an emphasis on X（重视 X，将重点放在 X 上）中，emphasis 为名词，置于冠词 an 与介词 on 之间。",
        desc: "Our school puts an emphasis on reading."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0051]
    {
        id: 1,
        target: "description",
        category: "練習",
        stem: "Please read the ________ of the product carefully.",
        options: ["describes", "description", "describe", "described"],
        correct: "description",
        explanations: {
            guide: "空格前有冠词 the，后面有介词 of，需要填入名词作 read 的宾语。带名词后缀 -tion 的 description（说明）正确。",
            family: "describes (v.第三人称单数) | description (n.说明/描述) | describe (v.说明/描述) | described (v-ed过去式/过去分词)。",
            details: "其余三项均为动词 describe 的不同形式，不能作 read 的宾语。",
            cn: "请仔细阅读该产品的说明。",
            jp: "製品の説明（description）をよく読んでください。"
        }
    },
    // [0052]
    {
        id: 2,
        target: "attractive",
        category: "練習",
        stem: "The hotel offers an ________ price for students.",
        options: ["attractively", "attraction", "attract", "attractive"],
        correct: "attractive",
        explanations: {
            guide: "空格处于冠词 an 与名词 price 之间，需要填入修饰名词的形容词，选 attractive（有吸引力的）。",
            family: "attractively (adv.有魅力地) | attraction (n.吸引/吸引力) | attract (v.吸引) | attractive (adj.有吸引力的)。",
            details: "副词 attractively 不能直接修饰名词 price；名词 attraction 与 price 搭配语义不通；动词 attract 不能置于冠词与名词之间。",
            cn: "这家酒店为学生提供有吸引力的价格。",
            jp: "そのホテルは学生向けに魅力的な（attractive）価格を提供しています。"
        }
    },
    // [0053]
    {
        id: 3,
        target: "national",
        category: "練習",
        stem: "She won a ________ award last year.",
        options: ["nationality", "nation", "national", "nationally"],
        correct: "national",
        explanations: {
            guide: "空格处于冠词 a 与名词 award 之间，需要填入修饰名词的形容词，选 national（全国性的/国家级的）。",
            family: "nationality (n.国籍) | nation (n.国家) | national (adj.全国性的/国家级的) | nationally (adv.全国性地)。",
            details: "名词 nation 与 nationality 不能修饰 award 构成“国家级奖励”的意思；副词 nationally 不能直接修饰名词。",
            cn: "她去年获得了一项国家级奖励。",
            jp: "彼女は昨年、国家レベルの（national）賞を受賞しました。"
        }
    },
    // [0054]
    {
        id: 4,
        target: "enthusiastically",
        category: "練習",
        stem: "The staff ________ welcomed the new manager.",
        options: ["enthusiasm", "enthusiastically", "enthuse", "enthusiastic"],
        correct: "enthusiastically",
        explanations: {
            guide: "主谓结构 The staff welcomed 已完整，在主语与动词之间需要填入副词修饰动词 welcomed，选 enthusiastically（热情地）。",
            family: "enthusiasm (n.热情) | enthusiastically (adv.热情地) | enthuse (v.兴奋地说) | enthusiastic (adj.热心的)。",
            details: "主语和谓语动词之间不可直接插入形容词（enthusiastic）、名词（enthusiasm）或另一个动词（enthuse）。",
            cn: "员工们热情地欢迎了新经理。",
            jp: "スタッフは新しいマネージャーを熱心に（enthusiastically）歓迎しました。"
        }
    },
    // [0055]
    {
        id: 5,
        target: "excess",
        category: "練習",
        stem: "The cost was in ________ of 100 dollars.",
        options: ["excessively", "excessive", "excess", "exceed"],
        correct: "excess",
        explanations: {
            guide: "空格处于介词 in 与介词 of 之间，需要填入名词。固定表达 in excess of X 意为“超过 X”，选 excess。",
            family: "excessively (adv.过量地) | excessive (adj.过量的) | excess (n.过量/超过) | exceed (v.超过)。",
            details: "形容词 excessive 和副词 excessively 不能作介词 in 的宾语；动词 exceed 也不能置于 in 与 of 之间。",
            cn: "费用超过了 100 美元。",
            jp: "費用は100ドルを超えていました（in excess of）。"
        }
    },
    // [0056]
    {
        id: 6,
        target: "repeatedly",
        category: "練習",
        stem: "He has ________ asked for help.",
        options: ["repeated", "repeats", "repeat", "repeatedly"],
        correct: "repeatedly",
        explanations: {
            guide: "句子为现在完成时 has asked，结构已完整，在 has 与过去分词 asked 之间需要填入副词修饰动词，选 repeatedly（反复地）。",
            family: "repeated (v-ed过去式/过去分词) | repeats (v.第三人称单数) | repeat (v.重复) | repeatedly (adv.反复地)。",
            details: "repeat 与 repeats 为动词形式，repeated 为过去式/过去分词，均不能插入 has 与 asked 之间作修饰语。",
            cn: "他反复请求帮助。",
            jp: "彼は繰り返し（repeatedly）助けを求めました。"
        }
    },
    // [0057]
    {
        id: 7,
        target: "subscription",
        category: "練習",
        stem: "I bought a ________ to a sports magazine.",
        options: ["subscribing", "subscribe", "subscribed", "subscription"],
        correct: "subscription",
        explanations: {
            guide: "空格前有冠词 a，需要填入名词作 bought 的宾语。带名词后缀 -tion 的 subscription（订阅）正确。",
            family: "subscribing (v-ing/动名词，订阅) | subscribe (v.订阅) | subscribed (v-ed过去式/过去分词) | subscription (n.订阅)。",
            details: "subscribe 为动词原形，subscribed 为过去式/过去分词，均不能作宾语。动名词 subscribing 前通常不加冠词 a。",
            cn: "我订阅了一本体育杂志。",
            jp: "私はスポーツ雑誌の定期購読（subscription）を購入しました。"
        }
    },
    // [0058]
    {
        id: 8,
        target: "direction",
        category: "練習",
        stem: "The team worked under the ________ of Ms. Lee.",
        options: ["direct", "directed", "directly", "direction"],
        correct: "direction",
        explanations: {
            guide: "空格处于冠词 the 与介词 of 之间，需要填入名词。固定表达 under the direction of X 意为“在 X 的领导下”，选 direction。",
            family: "direct (adj.直接的; v.指示/瞄准) | directed (v-ed过去式/过去分词) | directly (adv.直接地) | direction (n.指示/领导; 方向)。",
            details: "direct 可作形容词或动词，directed 为过去式/过去分词，directly 为副词，均不能置于 the 与 of 之间作名词。",
            cn: "该团队在李女士的领导下工作。",
            jp: "そのチームはリー氏の指導（direction）のもとで働きました。"
        }
    },
    // [0059]
    {
        id: 9,
        target: "reservation",
        category: "練習",
        stem: "Please make ________ for dinner tonight.",
        options: ["reserved", "reservations", "reserve", "reserves"],
        correct: "reservations",
        explanations: {
            guide: "空格处需要作及物动词 make 的宾语的名词。表示“预约”的 reservations 正确，make reservations 为常见搭配。",
            family: "reserved (v-ed过去式/过去分词) | reservations (n.复数，预约) | reserve (v.预约/保留; n.储备) | reserves (v.第三人称单数; n.复数，储备)。",
            details: "reserve 作名词意为“储备”，与晚餐搭配语义不符；reserves 与 reserved 为动词形式，不能作 make 的宾语。",
            cn: "请为今晚的晚餐预约。",
            jp: "今夜の夕食の予約（reservations）をお願いします。"
        }
    },
    // [0060]
    {
        id: 10,
        target: "emphasis",
        category: "練習",
        stem: "Our school puts an ________ on reading.",
        options: ["emphasized", "emphasis", "emphasize", "emphasizes"],
        correct: "emphasis",
        explanations: {
            guide: "空格处于冠词 an 与介词 on 之间，需要填入名词。固定表达 put an emphasis on X 意为“重视 X”，选 emphasis。",
            family: "emphasized (v-ed过去式/过去分词) | emphasis (n.强调/重点) | emphasize (v.强调) | emphasizes (v.第三人称单数)。",
            details: "其余三项均为动词 emphasize 的不同形式，不能置于 an 与 on 之间作名词。",
            cn: "我们学校重视阅读。",
            jp: "私たちの学校は読書に重点（emphasis）を置いています。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0051]
    {
        id: 11,
        target: "description",
        category: "本番",
        stem: "Please view the written ________ of the product online before contacting a company representative with a question.",
        options: ["describe", "describes", "described", "description"],
        correct: "description",
        explanations: {
            guide: "空格前的谓语动词 view（看）的后面是 the written（被写的），仅凭这一点可判断缺少宾语。作为宾语的是名词，所以选择词尾有 -tion 的 description（说明）。",
            family: "describe (v.说明/描述) | describes (v.第三人称单数) | described (v-ed过去式/过去分词) | description (n.说明/描述)。",
            details: "describe “说明”是动词。describes 是其第三人称单数现在时。described 是过去式和过去分词。",
            cn: "在咨询企业代表问题之前，请先阅读网上写的产品说明。",
            jp: "担当者に質問する前に、オンラインに掲載されている製品の説明（description）をご覧ください。"
        }
    },
    // [0052]
    {
        id: 12,
        target: "attractive",
        category: "本番",
        stem: "Lucky Corporation often receives interest from the most promising applicants because of the ________ package it offers to its staff.",
        options: ["attract", "attractive", "attractively", "attraction"],
        correct: "attractive",
        explanations: {
            guide: "“冠词 ________ 名词”的空格中应填修饰名词的形容词，所以 attractive（有魅力的）是正确答案。紧跟其后的名词 package 指“津贴和医疗保险等，由公司提供给员工的整套东西”。",
            family: "attract (v.吸引) | attractive (adj.有吸引力的/有魅力的) | attractively (adv.有魅力地) | attraction (n.吸引)。",
            details: "attract “吸引”是动词。attractively “有魅力地”是副词。attraction “吸引”是名词。",
            cn: "Lucky 公司因其提供给员工的吸引人的福利待遇，经常受到最有前途的求职者的青睐。",
            jp: "ラッキー社は従業員に提供する魅力的な（attractive）待遇のため、最も有望な応募者からしばしば関心を集めています。"
        }
    },
    // [0053]
    {
        id: 13,
        target: "national",
        category: "本番",
        stem: "The Westchester Philharmonic received a ________ award for its education program three years ago.",
        options: ["nation", "national", "nationality", "nationally"],
        correct: "national",
        explanations: {
            guide: "冠词和名词中间的空格应该填修饰紧跟其后的名词 award（奖励）的形容词 national（全国性的）。a national award（国家性奖励）作为动词 received（接受）的宾语发挥作用。",
            family: "nation (n.国家) | national (adj.全国性的/国家级的) | nationality (n.国籍) | nationally (adv.全国性地)。",
            details: "nation “国家”是名词。nationality “国籍”是名词。nationally “全国性地”是副词。",
            cn: "韦斯特切斯特爱乐乐团因其 3 年前的教育项目而获得了一项国家级奖励。",
            jp: "ウェストチェスター・フィルハーモニックは、3年前の教育プログラムにより国家レベルの（national）賞を受賞しました。"
        }
    },
    // [0054]
    {
        id: 14,
        target: "enthusiastically",
        category: "本番",
        stem: "City employees ________ endorsed the new benefits plan proposed by the city's Department of Health.",
        options: ["enthusiastically", "enthusiastic", "enthusiasm", "enthuse"],
        correct: "enthusiastically",
        explanations: {
            guide: "在 City employees endorsed 中间修饰紧跟其后谓语动词的是副词 enthusiastically（热心地）。这种 SV 之间空格处填副词的题型经常出现在词性问题中。",
            family: "enthusiastically (adv.热情地/热心地) | enthusiastic (adj.热心的) | enthusiasm (n.热情) | enthuse (v.兴奋地说)。",
            details: "enthusiastic “热心的”是形容词。enthusiasm “热情”是名词。enthuse “兴奋地说”是动词。",
            cn: "市政府雇员们热情地支持市健康部门发起的新福利计划。",
            jp: "市の職員は、市の保健局が提案した新しい福利厚生プランを熱心に（enthusiastically）支持しました。"
        }
    },
    // [0055]
    {
        id: 15,
        target: "excess",
        category: "本番",
        stem: "It is estimated that Coyote Oil's net profit last year was in ________ of 1 billion dollars.",
        options: ["excessive", "excess", "excessively", "exceed"],
        correct: "excess",
        explanations: {
            guide: "“介词 ________ 介词”的空格中应填名词 excess（过量）。in excess of X 是“超过 X”的意思。",
            family: "excessive (adj.过量的) | excess (n.过量/超过) | excessively (adv.过量地) | exceed (v.超过)。",
            details: "excessive “过量的”是形容词。excessively “过量地”是副词。exceed “超过”是动词，应该像 exceed expectations（超出预期）这样使用。",
            cn: "据估计，Coyote 石油去年的纯利润超过了 10 亿美元。",
            jp: "コヨーテ・オイルの昨年の純利益は10億ドルを超えていた（in excess of）と推定されています。"
        }
    },
    // [0056]
    {
        id: 16,
        target: "repeatedly",
        category: "本番",
        stem: "The Department of Transportation has ________ requested information about Mr. Becker's updated address.",
        options: ["repeat", "repeated", "repeatedly", "repeats"],
        correct: "repeatedly",
        explanations: {
            guide: "排除空格，has requested information 这一现在完成时的句子依然成立，因此空格处应填修饰语。修饰前后谓语动词的是副词 repeatedly（重复地）。",
            family: "repeat (v.重复) | repeated (v-ed过去式/过去分词) | repeatedly (adv.反复地/重复地) | repeats (v.第三人称单数)。",
            details: "repeat “重复”是动词。repeated 是其过去式和过去分词。repeats 是第三人称单数现在时。",
            cn: "交通部门反复询问后得到了贝克尔先生更新过的地址信息。",
            jp: "運輸局はベッカー氏の更新された住所に関する情報を繰り返し（repeatedly）求めました。"
        }
    },
    // [0057]
    {
        id: 17,
        target: "subscription",
        category: "本番",
        stem: "Buy one of our surfboards and get a free ________ to Surfing Life magazine.",
        options: ["subscription", "subscribe", "subscribed", "subscribing"],
        correct: "subscription",
        explanations: {
            guide: "空格部分是“冠词 + 形容词 ________”结构，缺少动词 get 的宾语。作为宾语的是名词，所以 subscription（订阅）是正确答案。",
            family: "subscription (n.订阅) | subscribe (v.订阅) | subscribed (v-ed过去式/过去分词) | subscribing (v-ing/动名词，订阅)。",
            details: "subscribe “订阅”是动词。subscribed 是过去式和过去分词。subscribing 是现在分词和动名词。动名词虽然也可以作为宾语，但是不加 a，而是像 regularly subscribing to X 这样由副词修饰，所以用在空格处不合适。",
            cn: "购买一块我们的冲浪板，可免费订阅《冲浪生活》杂志。",
            jp: "当社のサーフボードを1枚購入すると、『サーフィン・ライフ』誌の無料定期購読（subscription）が得られます。"
        }
    },
    // [0058]
    {
        id: 18,
        target: "direction",
        category: "本番",
        stem: "The supermarket chain has had a very successful year under the ________ of its new CEO, Aditya Kumar.",
        options: ["direct", "direction", "directed", "directly"],
        correct: "direction",
        explanations: {
            guide: "“冠词 ________ 介词”空格处应填名词，所以 direction（指示）是正确答案。under the direction of X（在 X 的指示下）是重要表达。",
            family: "direct (adj.直接的; v.瞄准/指示; adv.直接地) | direction (n.指示/领导; 方向) | directed (v-ed过去式/过去分词) | directly (adv.直接地)。",
            details: "direct 是形容词“直接的”或动词“瞄准”或副词“直接地”。directed 是动词的过去式和过去分词。directly “直接地”是副词。",
            cn: "那家超市连锁店在新首席执行官阿迪蒂亚·库马尔的领导下，度过了非常成功的一年。",
            jp: "そのスーパーマーケット・チェーンは、新しいCEOであるアディティア・クマール氏の指導（direction）のもとで、非常に成功した1年を送りました。"
        }
    },
    // [0059]
    {
        id: 19,
        target: "reservation",
        category: "本番",
        stem: "No seats for the concert are guaranteed unless you make ________ and payments in advance.",
        options: ["reserve", "reserves", "reserved", "reservations"],
        correct: "reservations",
        explanations: {
            guide: "空格处需要空格前及物动词 make 的宾语。作为宾语的是名词，所以 reservations（预约）是正确答案。",
            family: "reserve (v.预约; n.储备) | reserves (v.第三人称单数; n.复数，储备) | reserved (v-ed过去式/过去分词) | reservations (n.复数，预约)。",
            details: "reserve 是动词“预约”或名词“储备”，名词可作宾语，但是与句子意思不符。reserves 是动词第三人称单数现在时或名词的复数形式。reserved 是动词的过去式和过去分词。",
            cn: "那场音乐会不保证有座位，除非你提前预约和支付。",
            jp: "事前に予約（reservations）と支払いをしない限り、コンサートの座席は保証されません。"
        }
    },
    // [0060]
    {
        id: 20,
        target: "emphasis",
        category: "本番",
        stem: "The new sales manager has been putting an ________ on attracting new clients rather than just selling higher volumes.",
        options: ["emphasize", "emphasized", "emphasis", "emphasizes"],
        correct: "emphasis",
        explanations: {
            guide: "“冠词 ________ 介词”的空格中应填名词，所以 emphasis（强调）是正确答案。put [place] an emphasis on X（重视 X，将重点置于 X 上）是重要表达。",
            family: "emphasize (v.强调) | emphasized (v-ed过去式/过去分词) | emphasis (n.强调/重点) | emphasizes (v.第三人称单数)。",
            details: "emphasize “强调”是动词。emphasized 是其过去式和过去分词。emphasizes 是动词的第三人称单数现在时。",
            cn: "新销售经理一直将重点放在吸引新顾客上，而不仅仅是售卖更多的数量。",
            jp: "新しい営業マネージャーは、単に販売量を増やすことよりも、新規顧客の獲得に重点（emphasis）を置いてきました。"
        }
    }
];
