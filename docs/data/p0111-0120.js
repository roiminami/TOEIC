// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0111-0120.js)
// 题目编号 0111-0120
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "universally",
        pos: "副",
        ipa: "/ˌjuːnɪˈvɜːrsəli/",
        cn: "普遍地",
        jp: "普遍的に、あまねく",
        family: "universe / universal / universality",
        tips: "be 动词与形容词之间是副词的一个位置，如 is universally recognizable（普遍可辨识）。注意区分名词 universe（宇宙）、形容词 universal（普遍的）和名词 universality（普遍性）。",
        desc: "This rule is universally accepted."
    },
    {
        word: "easily",
        pos: "副",
        ipa: "/ˈiːzəli/",
        cn: "容易地；轻松地",
        jp: "簡単に、容易に",
        family: "easy / ease / easiness",
        tips: "句子结构完整时，空格处常填修饰动词部分的副词，如 can easily be reached（可以轻松到达）。注意区分形容词 easy（容易的）、名词/动词 ease（容易；缓解）和名词 easiness（容易）。",
        desc: "You can easily find it."
    },
    {
        word: "necessary",
        pos: "形",
        ipa: "/ˈnesəseri/",
        cn: "必要的",
        jp: "必要な",
        family: "necessitate / necessity / necessarily",
        tips: "It is necessary to do... 是高频结构，空格作表语时用形容词。注意区分动词 necessitate（使必要）、名词 necessity（必要性；必需品）和副词 necessarily（必定）。",
        desc: "Sleep is necessary for health."
    },
    {
        word: "vital",
        pos: "形",
        ipa: "/ˈvaɪtl/",
        cn: "极重要的，必不可少的",
        jp: "極めて重要な、不可欠な",
        family: "vitalize / vitality / vitally",
        tips: "be vital to doing / for X 表示“对……至关重要”。be 动词后作补语时，在形容词与名词之间结合主语判断：主语与名词不构成对等关系时通常选形容词。",
        desc: "This information is vital."
    },
    {
        word: "building",
        pos: "名",
        ipa: "/ˈbɪldɪŋ/",
        cn: "建筑物，大楼",
        jp: "建物、ビル",
        family: "build / builder / built",
        tips: "construction of the new building 意为“新大楼的建设”。注意区分动词 build（建造）和名词 builder（建设者、建筑商）：介词 of 后缺宾语时需要名词，再结合句意在两个名词之间选择。",
        desc: "The building is very tall."
    },
    {
        word: "widely",
        pos: "副",
        ipa: "/ˈwaɪdli/",
        cn: "广泛地",
        jp: "広く",
        family: "wide / wider / widen / widened / widening",
        tips: "be widely regarded / recognized / known as X 表示“被广泛认为/认可/知晓为 X”，是高频搭配。注意区分形容词比较级 wider（更宽的）和动词 widen（拓宽）的各种形式。",
        desc: "English is widely spoken."
    },
    {
        word: "elegant",
        pos: "形",
        ipa: "/ˈelɪɡənt/",
        cn: "优雅的，精美的",
        jp: "優雅な、上品な",
        family: "elegance / elegantly",
        tips: "both X and Y 结构中 and 前后的 X 与 Y 词性相同。注意区分名词 elegance（优雅）和副词 elegantly（优雅地）。",
        desc: "The room looks elegant."
    },
    {
        word: "historically",
        pos: "副",
        ipa: "/hɪˈstɔːrɪkli/",
        cn: "历史上，历史地",
        jp: "歴史的に",
        family: "history / historian / historical",
        tips: "现在完成时的 has/have 与过去分词之间也是放副词的位置，如 has historically been（在历史上一直是）。注意区分名词 history（历史）、historian（历史学家）和形容词 historical（历史的）。",
        desc: "The town is historically important."
    },
    {
        word: "cleanliness",
        pos: "名",
        ipa: "/ˈklenlinəs/",
        cn: "清洁，干净",
        jp: "清潔さ",
        family: "clean / cleanly / cleans",
        tips: "名词词尾 -ness 是典型的名词标识。“冠词 + 空格 + 介词”结构中应填名词，如 the cleanliness of the rooms（房间的清洁）。",
        desc: "Cleanliness is important in a kitchen."
    },
    {
        word: "innovative",
        pos: "形",
        ipa: "/ˈɪnəveɪtɪv/",
        cn: "创新的，革新的",
        jp: "革新的な",
        family: "innovate / innovates / innovatively / innovation",
        tips: "空格紧跟名词之前时填修饰名词的形容词，如 innovative technologies（创新性技术）。派生名词 innovation（创新）也要掌握；注意区分动词 innovate（创新、改革）和副词 innovatively（创新地）。",
        desc: "She has an innovative idea."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0111]
    {
        id: 1,
        target: "universally",
        category: "練習",
        stem: "Although tastes differ from region to region, the appeal of a simple and well-made product is ________, attracting customers of all ages.",
        options: ["universality", "universal", "universe", "universally"],
        correct: "universal",
        explanations: {
            guide: "be 动词 is 后作表语说明 appeal 的性质，需要形容词，选 universal（普遍的）。",
            family: "universality (n.普遍性) | universal (adj.普遍的) | universe (n.宇宙) | universally (adv.普遍地)。",
            details: "the appeal ... is ________ 中空格作表语，后面的 attracting... 是分词状语；名词作表语会使 appeal 与宇宙或普遍性构成对等关系，语义不通，副词也不能作表语。",
            cn: "尽管各地口味不同，简单而做工精良的产品的吸引力是普遍的，能吸引各个年龄段的顾客。",
            jp: "地域によって好みは異なりますが、シンプルで作りの良い製品の魅力は普遍的（universal）で、あらゆる年齢層の顧客を引きつけます。"
        }
    },
    // [0112]
    {
        id: 2,
        target: "easily",
        category: "練習",
        stem: "The instructions, which were written for first-time users, are ________ to follow even if you have never used this kind of software before.",
        options: ["ease", "easiness", "easy", "easily"],
        correct: "easy",
        explanations: {
            guide: "are ________ to follow 结构中空格作表语，需要形容词，选 easy（容易的）。",
            family: "ease (n.容易；v.缓解) | easiness (n.容易) | easy (adj.容易的) | easily (adv.容易地)。",
            details: "主语 instructions 后 are 缺表语，后面的 to follow 说明容易的对象；副词不能作表语，名词作表语会与 instructions 构成对等关系且缺少冠词，语义也不通。",
            cn: "说明书是为初次使用者编写的，即使你以前从未使用过这类软件，也很容易照着做。",
            jp: "初めての利用者向けに書かれた説明書は、この種のソフトウェアを使ったことがなくても、従うのが簡単（easy）です。"
        }
    },
    // [0113]
    {
        id: 3,
        target: "necessary",
        category: "練習",
        stem: "A sudden increase in demand for the new model would ________ hiring additional workers at the factory over the next few months.",
        options: ["necessity", "necessarily", "necessary", "necessitate"],
        correct: "necessitate",
        explanations: {
            guide: "would 后接动词原形，且 necessitate doing 表示“使有必要做……”，选 necessitate（使必要）。",
            family: "necessity (n.必要性/必需品) | necessarily (adv.必定) | necessary (adj.必要的) | necessitate (v.使必要)。",
            details: "主语 increase 后 would ________ hiring... 缺谓语原形；名词和形容词不能跟在 would 后带宾语，副词后也不能直接接 hiring 作谓语。",
            cn: "新款需求的突然增加将使工厂在未来几个月有必要增雇工人。",
            jp: "新型モデルの需要が急増すれば、工場では今後数か月で追加の作業員を雇う必要が生じます（necessitate）。"
        }
    },
    // [0114]
    {
        id: 4,
        target: "vital",
        category: "練習",
        stem: "Clear communication is ________ important when teams in different countries have to solve a problem together under a tight deadline.",
        options: ["vitally", "vital", "vitalize", "vitality"],
        correct: "vitally",
        explanations: {
            guide: "空格修饰形容词 important，表示程度，需要副词，选 vitally（极其）。",
            family: "vitally (adv.极其) | vital (adj.极重要的) | vitalize (v.使有活力) | vitality (n.活力)。",
            details: "is ________ important 中 important 已作表语，空格只能修饰 important；再填形容词会形成两个形容词无连接词并列，动词和名词也不能修饰形容词。",
            cn: "当不同国家的团队必须在紧迫的期限内共同解决问题时，清晰的沟通极其重要。",
            jp: "異なる国のチームが厳しい期限の中で一緒に問題を解決しなければならないとき、明確なコミュニケーションは極めて（vitally）重要です。"
        }
    },
    // [0115]
    {
        id: 5,
        target: "building",
        category: "練習",
        stem: "The city hired a well-known ________ with experience in large projects to construct the new library near the station.",
        options: ["building", "builder", "build", "to build"],
        correct: "builder",
        explanations: {
            guide: "hired a ... ________ to construct... 中空格是被雇来施工的人，需要名词，选 builder（建筑商）。",
            family: "building (n.建筑物) | builder (n.建设者/建筑商) | build (v.建造) | to build (不定式，建造)。",
            details: "hired a well-known ________ to construct the library 中 a 后缺宾语中心词，后面的 to construct 说明其任务；动词原形和不定式不能跟在 a 后，另一个名词指建筑物，不能被雇来施工。",
            cn: "该市聘请了一位在大型项目方面经验丰富的知名建筑商，在车站附近建造新图书馆。",
            jp: "市は、駅の近くに新しい図書館を建設するため、大規模プロジェクトの経験を持つ有名な建築業者（builder）を雇いました。"
        }
    },
    // [0116]
    {
        id: 6,
        target: "widely",
        category: "練習",
        stem: "________ the main entrance, which is currently too narrow for delivery trucks, will make it easier for drivers to enter the warehouse.",
        options: ["widely", "wider", "widening", "widened"],
        correct: "widening",
        explanations: {
            guide: "句首空格带宾语 the main entrance 并作主语，需要动名词，选 widening（拓宽）。",
            family: "widely (adv.广泛地) | wider (adj.比较级，更宽的) | widening (v-ing/动名词，拓宽) | widened (v-ed过去式/过去分词，拓宽)。",
            details: "________ the main entrance ... will make... 中 will 前缺主语，空格后又有宾语；比较级形容词和副词不能带宾语作主语，过去式或过去分词也不能在此构成主语。",
            cn: "拓宽目前对送货卡车来说太窄的主入口，将使司机更容易进入仓库。",
            jp: "現在配送トラックには狭すぎる正面入口を広げること（widening）で、運転手が倉庫に入りやすくなります。"
        }
    },
    // [0117]
    {
        id: 7,
        target: "elegant",
        category: "練習",
        stem: "For the ceremony, she arranged the flowers on each table as ________ as possible so that guests would feel welcome when they arrived.",
        options: ["elegance", "elegantly", "more elegantly", "elegant"],
        correct: "elegantly",
        explanations: {
            guide: "as ... as possible 之间修饰动词 arranged，需要副词原级，选 elegantly（优雅地）。",
            family: "elegance (n.优雅) | elegantly (adv.优雅地) | more elegantly (adv.比较级，更优雅地) | elegant (adj.优雅的)。",
            details: "arranged the flowers as ________ as possible 中空格说明摆放的方式，且 as...as 结构要求原级；形容词和名词不能修饰 arranged，比较级也不能进入 as...as 结构。",
            cn: "为了仪式，她尽可能优雅地摆放了每张桌子上的花，以便客人到达时感到受欢迎。",
            jp: "式典のために、彼女は到着した客が歓迎されていると感じるよう、各テーブルの花をできるだけ優雅に（elegantly）飾りました。"
        }
    },
    // [0118]
    {
        id: 8,
        target: "historically",
        category: "練習",
        stem: "A well-known ________ was invited to speak about the events that led to the founding of the town more than two hundred years ago.",
        options: ["historical", "history", "historian", "historically"],
        correct: "historian",
        explanations: {
            guide: "a well-known ________ was invited to speak... 中空格是受邀发言的人，需要指人的名词，选 historian（历史学家）。",
            family: "historical (adj.历史的) | history (n.历史) | historian (n.历史学家) | historically (adv.历史上)。",
            details: "A well-known ________ was invited... 中 a 与 was 之间缺主语中心词；形容词和副词不能作主语，另一个名词指历史本身，不能被邀请发言。",
            cn: "一位著名的历史学家受邀讲述两百多年前导致该镇建立的事件。",
            jp: "200年以上前にその町の創設につながった出来事について話すため、著名な歴史家（historian）が招かれました。"
        }
    },
    // [0119]
    {
        id: 9,
        target: "cleanliness",
        category: "練習",
        stem: "Before new guests arrive, housekeeping employees ________ every room carefully and replace the towels with fresh ones.",
        options: ["cleans", "clean", "cleanly", "cleanliness"],
        correct: "clean",
        explanations: {
            guide: "复数主语 employees 后缺谓语，且与 replace 并列，需要动词原形，选 clean（清洁）。",
            family: "cleans (v.第三人称单数，清洁) | clean (v.清洁；adj.干净的) | cleanly (adv.干净地) | cleanliness (n.清洁)。",
            details: "employees ________ every room ... and replace... 中空格与 replace 并列作谓语，主语为复数；第三人称单数形式与主语不一致，副词和名词不能作谓语带宾语。",
            cn: "新客人到达前，客房服务员工会仔细清洁每个房间，并把毛巾换成新的。",
            jp: "新しい客が到着する前に、客室係の従業員はすべての部屋を丁寧に清掃し（clean）、タオルを新しいものに交換します。"
        }
    },
    // [0120]
    {
        id: 10,
        target: "innovative",
        category: "練習",
        stem: "Faced with rising material costs, the manufacturer adopted an ________ approach that reduced waste without lowering the quality of its products.",
        options: ["innovate", "innovatively", "innovative", "innovates"],
        correct: "innovative",
        explanations: {
            guide: "an 与名词 approach 之间需要形容词，选 innovative（创新的）。",
            family: "innovate (v.创新/改革) | innovatively (adv.创新地) | innovative (adj.创新的) | innovates (v.第三人称单数，创新)。",
            details: "adopted an ________ approach that reduced waste 中 approach 是宾语中心词，空格作定语；动词和副词都不能修饰名词 approach。",
            cn: "面对原材料成本上涨，该制造商采用了一种创新方法，在不降低产品质量的情况下减少了浪费。",
            jp: "原材料費の上昇に直面し、そのメーカーは製品の品質を下げることなく無駄を減らす革新的な（innovative）手法を採用しました。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0111]
    {
        id: 11,
        target: "universally",
        category: "本番",
        stem: "A well-designed logo that is ________ recognizable makes a company seem more dependable.",
        options: ["universe", "universal", "universally", "universality"],
        correct: "universally",
        explanations: {
            guide: "be 动词与形容词之间填副词修饰形容词，universally recognizable 表示“普遍可辨识”，选 universally。",
            family: "universe (n.宇宙) | universal (adj.全体的/普遍的) | universally (adv.普遍地) | universality (n.普遍性)。",
            details: "that is ________ recognizable 中 recognizable 已作补语，空格只能修饰该形容词；名词和形容词都不能在此修饰 recognizable。dependable 意为“可靠的”。",
            cn: "一个设计得好且具有普遍辨识度的标志会让一个企业显得更加可靠。",
            jp: "よくデザインされ、普遍的に（universally）認識できるロゴは、会社をより信頼できるものに見せます。"
        }
    },
    // [0112]
    {
        id: 12,
        target: "easily",
        category: "本番",
        stem: "Located approximately 150 miles south of Rome, Deer Island can ________ be reached by plane from Napoli Airport.",
        options: ["easily", "easy", "ease", "easiness"],
        correct: "easily",
        explanations: {
            guide: "被动语态 can be reached 结构完整，空格填副词修饰动词部分，选 easily（轻松地）。",
            family: "easily (adv.简单地/轻松地) | easy (adj.简单的) | ease (n.容易；v.缓解) | easiness (n.容易)。",
            details: "Deer Island can ________ be reached by plane 中去掉空格句子仍成立，空格说明到达的难易程度；形容词不能修饰动词部分，名词或动词原形插入 can 与 be reached 之间会破坏被动结构。approximately 意为“大约”。",
            cn: "Deer 岛位于罗马以南大约 150 英里处，可以从那不勒斯机场乘飞机轻松到达。",
            jp: "ディア島はローマの南約150マイルに位置し、ナポリ空港から飛行機で簡単に（easily）行くことができます。"
        }
    },
    // [0113]
    {
        id: 13,
        target: "necessary",
        category: "本番",
        stem: "The age of its components and the cost of repair can indicate whether or not it is ________ to purchase a new computer.",
        options: ["necessitate", "necessity", "necessary", "necessarily"],
        correct: "necessary",
        explanations: {
            guide: "把不定式看作主语 To purchase X is ________，空格作补语说明性质，选形容词 necessary（必要的）。",
            family: "necessitate (v.使必要) | necessity (n.必要性/必需品) | necessary (adj.必要的) | necessarily (adv.必定地)。",
            details: "whether or not it is ________ to purchase... 中空格作 is 的补语；名词作补语会变成“购买是必要性”，语义不通，动词和副词也不能作补语。",
            cn: "零部件的寿命和修理费用可以表明是否有必要购买一台新电脑。",
            jp: "部品の寿命と修理費用から、新しいコンピュータを購入する必要がある（necessary）かどうかが分かります。"
        }
    },
    // [0114]
    {
        id: 14,
        target: "vital",
        category: "本番",
        stem: "Employee training is ________ to running a smooth business and maintaining compliance with industry standards.",
        options: ["vitalize", "vitality", "vital", "vitally"],
        correct: "vital",
        explanations: {
            guide: "be 动词后作补语时结合主语判断，is vital to... 表示“对……至关重要”，选 vital（必不可少的）。",
            family: "vitalize (v.激活/使有活力) | vitality (n.活力) | vital (adj.必不可少的) | vitally (adv.极其)。",
            details: "Employee training is ________ to running... 中空格作补语；名词作补语会构成“员工培训＝活力”，关系不成立，动词和副词也不能作补语。compliance 意为“遵从（规则、命令等）”。",
            cn: "员工培训对于企业的顺利运营和遵守行业标准来说至关重要。",
            jp: "従業員研修は、事業を円滑に運営し、業界基準を遵守するために不可欠（vital）です。"
        }
    },
    // [0115]
    {
        id: 15,
        target: "building",
        category: "本番",
        stem: "Once the board of directors approves the plan, construction of the new ________ will begin.",
        options: ["build", "builder", "to build", "building"],
        correct: "building",
        explanations: {
            guide: "of + 冠词 + 形容词后缺介词 of 的宾语，需要名词，且与 construction 搭配，选 building（建筑物）。",
            family: "build (v.建造) | builder (n.建设者) | to build (不定式，建造) | building (n.建筑物)。",
            details: "construction of the new ________ will begin 中空格作 of 的宾语并被 new 修饰；动词原形和不定式不能作宾语，另一个名词指建设者，与“新的……的建设”语义不符。",
            cn: "一旦董事会同意这项计划，就会开始新大楼的建设。",
            jp: "取締役会が計画を承認すれば、新しい建物（building）の建設が始まります。"
        }
    },
    // [0116]
    {
        id: 16,
        target: "widely",
        category: "本番",
        stem: "Strong Steels Inc. is ________ regarded as one of the leading steel engineering companies in Asia.",
        options: ["wider", "widened", "widening", "widely"],
        correct: "widely",
        explanations: {
            guide: "被动语态 is regarded 结构完整，空格填副词修饰动词部分，be widely regarded as 表示“被广泛认为”，选 widely。",
            family: "wider (adj.比较级，更宽的) | widened (v-ed过去式/过去分词，拓宽) | widening (v-ing/动名词，拓宽) | widely (adv.广泛地)。",
            details: "is ________ regarded as one of... 中去掉空格句子仍成立，空格说明被看待的范围；比较级形容词不能修饰 regarded，现在分词、动名词或过去分词插入 is 与 regarded 之间会破坏被动结构。",
            cn: "斯特朗钢铁公司被广泛认为是亚洲的一家领头的钢铁工程公司。",
            jp: "Strong Steels Inc. は、アジア有数の鉄鋼エンジニアリング会社の一つとして広く（widely）認められています。"
        }
    },
    // [0117]
    {
        id: 17,
        target: "elegant",
        category: "本番",
        stem: "Ms. Anderson is looking for a dress that is both ________ and comfortable to wear to her supervisor's retirement party.",
        options: ["elegant", "elegance", "elegantly", "more elegantly"],
        correct: "elegant",
        explanations: {
            guide: "both X and Y 中 and 前后词性相同，Y 是形容词 comfortable，X 也填形容词，选 elegant（优雅的）。",
            family: "elegant (adj.优雅的/精美的) | elegance (n.优雅) | elegantly (adv.优雅地) | more elegantly (adv.比较级，更优雅地)。",
            details: "both ________ and comfortable 中空格与 comfortable 并列作 dress 的补语；名词和副词（包括其比较级）都不能与形容词 comfortable 并列。",
            cn: "安德森女士正在为主管的退休晚会挑选一件既优雅又舒适的连衣裙。",
            jp: "アンダーソン氏は、上司の退職パーティーに着ていく、優雅で（elegant）着心地のよいドレスを探しています。"
        }
    },
    // [0118]
    {
        id: 18,
        target: "historically",
        category: "本番",
        stem: "Iznik, the site of the ancient Greek Council of Nicaea, has ________ been an important center for ceramics production.",
        options: ["history", "historian", "historical", "historically"],
        correct: "historically",
        explanations: {
            guide: "现在完成时 has been 结构完整，has/have 与过去分词之间可放副词，选 historically（历史上）。",
            family: "history (n.历史) | historian (n.历史学家) | historical (adj.历史的) | historically (adv.历史上)。",
            details: "has ________ been an important center 中去掉空格句子仍成立，空格修饰 has been；名词和形容词插入 has 与 been 之间会破坏完成时结构。site 意为“场地、遗址”。",
            cn: "古希腊尼西亚会议遗址 Iznik，在历史上是一个重要的陶瓷生产中心。",
            jp: "古代ギリシャのニカイア公会議の遺跡であるイズニクは、歴史的に（historically）陶器生産の重要な中心地であり続けてきました。"
        }
    },
    // [0119]
    {
        id: 19,
        target: "cleanliness",
        category: "本番",
        stem: "Most of the business travelers surveyed rated Starlight Hotel highly because of the ________ of the rooms and its convenient location.",
        options: ["clean", "cleanly", "cleanliness", "cleans"],
        correct: "cleanliness",
        explanations: {
            guide: "冠词与介词之间的空格填名词，-ness 是名词词尾，the cleanliness of... 表示“……的清洁”，选 cleanliness。",
            family: "clean (adj.干净的；v.清洁；adv.彻底地) | cleanly (adv.干净地) | cleanliness (n.清洁) | cleans (v.第三人称单数，清洁)。",
            details: "because of the ________ of the rooms 中空格作 of 短语的中心词并被 the 限定；形容词、动词形式和副词都不能作该名词中心词。rate 意为“评价”。",
            cn: "大多数接受调查的商务旅行者都给星光酒店打了高分，因为其干净的房间和方便的地理位置。",
            jp: "調査対象のビジネス旅行者の多くは、部屋の清潔さ（cleanliness）と便利な立地のため、スターライトホテルを高く評価しました。"
        }
    },
    // [0120]
    {
        id: 20,
        target: "innovative",
        category: "本番",
        stem: "Venture capital firms are considering contests that offer competing entrepreneurs multimillion-dollar prizes if they come up with ________ technologies.",
        options: ["innovate", "innovative", "innovates", "innovatively"],
        correct: "innovative",
        explanations: {
            guide: "空格修饰紧随其后的名词 technologies，需要形容词，选 innovative（创新性的）。",
            family: "innovate (v.创新/改革) | innovative (adj.创新的) | innovates (v.第三人称单数，创新) | innovatively (adv.创新地)。",
            details: "come up with ________ technologies 中 technologies 是 with 的宾语中心词，空格作定语；动词（包括第三人称单数）和副词都不能修饰名词。派生名词 innovation（创新）也要掌握；come up with X 意为“想出 X”，entrepreneur 意为“企业家”。",
            cn: "风险资本公司正在考虑举行一些竞赛，如果参加竞赛的企业家想出了创新性的技术，将获得数百万美元的奖金。",
            jp: "ベンチャーキャピタル会社は、競合する起業家が革新的な（innovative）技術を考案すれば数百万ドルの賞金を与えるコンテストを検討しています。"
        }
    }
];
