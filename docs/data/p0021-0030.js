// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0021-0030.js)
// 题目编号 0021-0030
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "successfully",
        pos: "副",
        ipa: "/səkˈsesfəli/",
        cn: "成功地；出色地，圆满地",
        jp: "成功裏に、見事に、無事に",
        family: "succeed / success / successful / successfully",
        tips: "副词后缀 -ly。动名词原本是动词，所以修饰动名词（如 completing projects）要用副词 successfully，而不是形容词 successful。",
        desc: "She successfully finished the race."
    },
    {
        word: "increasingly",
        pos: "副",
        ipa: "/ɪnˈkriːsɪŋli/",
        cn: "越来越多地；日益，愈加",
        jp: "ますます、次第に、一段と",
        family: "increase / increases / increasing / increasingly",
        tips: "现在完成时的 has/have 与过去分词中间是副词填入的基本位置，如 have increasingly turned。注意不要与现在分词/动名词 increasing 混淆。",
        desc: "The city is increasingly popular."
    },
    {
        word: "reliable",
        pos: "形",
        ipa: "/rɪˈlaɪəbl/",
        cn: "可靠的，可信赖的",
        jp: "信頼できる、頼りになる、確かな",
        family: "rely / reliable / reliably / reliance",
        tips: "形容词后缀 -able。并列连词 and 连接相同词性（平行结构），and 前面是形容词时，空格处也填形容词 reliable。",
        desc: "He is a reliable friend."
    },
    {
        word: "construction",
        pos: "名",
        ipa: "/kənˈstrʌkʃn/",
        cn: "建设，施工；建筑物，构造",
        jp: "建設、工事；建造物、構造",
        family: "construct / constructed / constructs / construction",
        tips: "名词后缀 -tion。construction project（建设工程）是复合名词，名词可直接修饰后面的名词。不要误选过去分词 constructed。",
        desc: "Construction starts next week."
    },
    {
        word: "benefit",
        pos: "名",
        ipa: "/ˈbenɪfɪt/",
        cn: "好处，益处；福利，津贴",
        jp: "利益、恩恵；福利厚生、給付",
        family: "benefit / benefits / beneficial / beneficially",
        tips: "表示公司的各种补贴和福利时通常用复数 benefits。注意主谓一致：谓语动词 include 没有第三人称单数的 s，主语须为复数。",
        desc: "Exercise has many benefits."
    },
    {
        word: "facility",
        pos: "名",
        ipa: "/fəˈsɪləti/",
        cn: "设施，场所；便利，灵巧",
        jp: "施設、設備、場所；便利さ",
        family: "facilitate / facility / facilitates / facilitation",
        tips: "wellness facility（用于保持健康的设施场所）是复合名词。不可数名词 facilitation（促进）不能加 a，也与句意不符。",
        desc: "The hotel has a gym facility."
    },
    {
        word: "task",
        pos: "名",
        ipa: "/tæsk/",
        cn: "任务，工作，作业",
        jp: "仕事、課題、作業、任務",
        family: "task / tasked / tasking / tasks",
        tips: "task 是可数名词，不能单独使用没有冠词（a/an/the）等限定的单数形式和原形；无限定词时要用复数 tasks。",
        desc: "This task is easy."
    },
    {
        word: "designed",
        pos: "形",
        ipa: "/dɪˈzaɪnd/",
        cn: "设计好的；有计划的",
        jp: "設計された、デザインされた",
        family: "design / designs / designed / designing",
        tips: "“冠词 + 副词 + 空格 + 名词”中空格填形容词。名词与 design 之间是被动关系（被设计）时用过去分词 designed，主动关系才用现在分词 designing。",
        desc: "It is a well designed room."
    },
    {
        word: "nearly",
        pos: "副",
        ipa: "/ˈnɪrli/",
        cn: "几乎，差不多；将近，接近",
        jp: "ほとんど、ほぼ；近く、間近に",
        family: "near / nears / nearly / nearing / nearness",
        tips: "数词是形容词的一种，接受副词修饰，如 nearly 50 percent（近50%）。排除空格后句子仍成立时，空格处填修饰语副词。",
        desc: "It is nearly noon."
    },
    {
        word: "rotating",
        pos: "形",
        ipa: "/ˈroʊteɪtɪŋ/",
        cn: "交替的，轮流的；旋转的",
        jp: "交替の、輪番の；回転する",
        family: "rotate / rotates / rotating / rotation",
        tips: "“冠词 + 空格 + 形容词 + 名词”中空格填形容词或副词。on a rotating basis 意为“按照轮流制”。名词 rotation 不应放在形容词 two-year 前面。",
        desc: "We have a rotating schedule."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0021]
    {
        id: 1,
        target: "successfully",
        category: "練習",
        stem: "Although the first attempt failed, the second event was very ________ and attracted many visitors.",
        options: ["successfully", "successful", "succeed", "success"],
        correct: "successful",
        explanations: {
            guide: "very 后接形容词作表语；-ful 结尾的 successful 是形容词。让步状语只提供语境，不改变空格的词性。",
            family: "successfully (adv.成功地) | successful (adj.成功的) | succeed (v.成功) | success (n.成功)。",
            details: "主句 was very ___ and attracted... 中空格与 attracted 并列描述 event，very 只能修饰形容词或副词，合起来只能填形容词；副词不能作表语，动词和名词也不能跟在 very 后，故选 successful（成功的）。",
            cn: "尽管第一次尝试失败了，第二次活动却非常成功，吸引了许多访客。",
            jp: "最初の試みは失敗しましたが、2回目のイベントはとてもうまくいき（successful）、多くの来場者を集めました。"
        }
    },
    // [0022]
    {
        id: 2,
        target: "increasingly",
        category: "練習",
        stem: "The manager expects sales to ________ steadily after the new store opens next month.",
        options: ["increase", "increases", "increasingly", "increasing"],
        correct: "increase",
        explanations: {
            guide: "expect ... to do 结构中，to 后接动词原形；steadily 是修饰该动词的副词。",
            family: "increase (v.增加; n.增加) | increases (v.第三人称单数; n.复数) | increasingly (adv.越来越多地/日益) | increasing (v-ing/动名词，增加)。",
            details: "expects sales to ___ steadily 中 to 后空缺动词原形，steadily 修饰它；第三人称单数形式不能跟在 to 后，副词和 -ing 形式也不能作不定式的动词，故选 increase（增加）。",
            cn: "经理预计新店下个月开业后，销售额会稳步增长。",
            jp: "マネージャーは、来月新店舗がオープンした後、売上が着実に増加する（increase）と見込んでいます。"
        }
    },
    // [0023]
    {
        id: 3,
        target: "reliable",
        category: "練習",
        stem: "When the system breaks down, we can always ________ on the support team to fix it quickly.",
        options: ["reliable", "reliably", "rely", "reliance"],
        correct: "rely",
        explanations: {
            guide: "情态动词 can 后接动词原形；rely on 是固定搭配，意为依靠。always 位于 can 与动词之间。",
            family: "reliable (adj.可靠的) | reliably (adv.确实地/可靠地) | rely (v.依赖/依靠) | reliance (n.依靠/信赖)。",
            details: "can always ___ on... 中 can 后空缺谓语动词原形，后面的 on 提示 rely on 搭配；形容词、副词、名词都不能跟在 can 后作谓语，故选 rely（依靠）。",
            cn: "系统出现故障时，我们总是可以依靠支持团队迅速修复。",
            jp: "システムが故障したときは、いつもサポートチームに頼って（rely）すぐに直してもらえます。"
        }
    },
    // [0024]
    {
        id: 4,
        target: "construction",
        category: "練習",
        stem: "The bridge, which was ________ over the river last year, now connects the two towns.",
        options: ["construction", "constructs", "constructed", "construct"],
        correct: "constructed",
        explanations: {
            guide: "which 引导定语从句，was 后接过去分词构成被动语态；桥是被建造的。",
            family: "construction (n.建设/施工) | constructs (v.第三人称单数) | constructed (v-ed过去式/过去分词) | construct (v.建设/建造)。",
            details: "which was ___ over the river 中 was 后需要过去分词构成被动，且 last year 提示过去；名词不能作表语构成被动，动词原形和第三人称单数也不能跟在 was 后，故选 constructed（建造）。",
            cn: "这座去年在河上建成的桥，如今连接着两座城镇。",
            jp: "昨年川の上に建設された（constructed）橋が、今では2つの町を結んでいます。"
        }
    },
    // [0025]
    {
        id: 5,
        target: "benefit",
        category: "練習",
        stem: "Regular exercise is especially ________ for people who spend most of the day sitting at a desk.",
        options: ["benefit", "beneficially", "beneficial", "benefits"],
        correct: "beneficial",
        explanations: {
            guide: "be 动词后接形容词作表语；especially 修饰形容词。-ial 结尾的 beneficial 是形容词。",
            family: "benefit (n.好处/福利; v.受益) | beneficially (adv.有益地) | beneficial (adj.有益的) | benefits (n.复数，福利/好处)。",
            details: "is especially ___ for people... 中 especially 后需要被修饰的形容词作表语，for 引出对象；副词不能作表语，名词形式无冠词且与单数主语不合，故选 beneficial（有益的）。",
            cn: "经常运动对那些一天大部分时间坐在办公桌前的人尤其有益。",
            jp: "定期的な運動は、一日の大半を机に座って過ごす人にとって特に有益（beneficial）です。"
        }
    },
    // [0026]
    {
        id: 6,
        target: "facility",
        category: "練習",
        stem: "The new software is designed to ________ communication between departments that rarely work together.",
        options: ["facilitate", "facilitates", "facility", "facilitation"],
        correct: "facilitate",
        explanations: {
            guide: "be designed to do 结构中，to 后接动词原形；facilitate 意为促进、使便利，后接宾语。",
            family: "facilitate (v.促进/使便利) | facilitates (v.第三人称单数) | facility (n.设施/场所) | facilitation (n.促进/助长)。",
            details: "is designed to ___ communication 中 to 后空缺动词原形，communication 是其宾语；第三人称单数形式不能跟在 to 后，两个名词也不能作谓语，故选 facilitate（促进）。",
            cn: "这款新软件旨在促进很少一起工作的部门之间的沟通。",
            jp: "新しいソフトウェアは、めったに一緒に働かない部門同士のコミュニケーションを促進する（facilitate）よう設計されています。"
        }
    },
    // [0027]
    {
        id: 7,
        target: "task",
        category: "練習",
        stem: "Finishing the report by Friday will be an easy ________ if we divide the work among three people.",
        options: ["task", "tasking", "tasks", "tasked"],
        correct: "task",
        explanations: {
            guide: "冠词 an + 形容词 + 空格，需要单数可数名词；动名词短语作主语不影响表语的单复数。",
            family: "task (n.任务/工作; v.分配任务) | tasking (v-ing/动名词) | tasks (n.复数，任务) | tasked (v-ed过去式/过去分词)。",
            details: "will be an easy ___ 中 an 限定单数，easy 后必须有被修饰的名词中心词；-ing 和 -ed 动词形式不能作中心词，复数形式与 an 矛盾，故选 task（任务）。",
            cn: "如果我们把工作分给三个人，在周五前完成报告将是一项简单的任务。",
            jp: "仕事を3人で分担すれば、金曜日までに報告書を仕上げるのは簡単な仕事（task）になるでしょう。"
        }
    },
    // [0028]
    {
        id: 8,
        target: "designed",
        category: "練習",
        stem: "The designer will ________ a new logo that reflects the company's long history.",
        options: ["designing", "design", "designs", "designed"],
        correct: "design",
        explanations: {
            guide: "will 后接动词原形；that 从句修饰 logo，与空格无关。",
            family: "designing (v-ing/动名词，设计) | design (n.设计; v.设计) | designs (n.复数; v.第三人称单数) | designed (v-ed过去分词，设计好的)。",
            details: "will ___ a new logo 中 will 后空缺谓语动词原形，a new logo 是宾语；-ing、-ed 形式和第三人称单数形式都不能直接跟在 will 后，故选 design（设计）。",
            cn: "设计师将设计一个能体现公司悠久历史的新标志。",
            jp: "デザイナーは、会社の長い歴史を反映する新しいロゴを設計します（design）。"
        }
    },
    // [0029]
    {
        id: 9,
        target: "nearly",
        category: "練習",
        stem: "Sales rose by ________ 20 percent last year, mainly because of strong demand from overseas customers.",
        options: ["nears", "nearness", "nearing", "nearly"],
        correct: "nearly",
        explanations: {
            guide: "修饰数词用副词；nearly 20 percent 意为近20%。后面的 because of 短语只说明原因。",
            family: "nears (v.第三人称单数，接近) | nearness (n.接近/靠近) | nearing (v-ing/动名词，接近) | nearly (adv.几乎/将近)。",
            details: "rose by ___ 20 percent 中句子结构已完整，空格只能修饰数词 20 表程度；数词接受副词修饰，动词形式和名词都不能放在数词前，故选 nearly（将近）。",
            cn: "去年销售额增长了近20%，主要是因为海外客户需求强劲。",
            jp: "昨年、海外顧客からの強い需要により、売上は約（nearly）20パーセント増加しました。"
        }
    },
    // [0030]
    {
        id: 10,
        target: "rotating",
        category: "練習",
        stem: "To avoid tiredness, drivers ________ shifts every four hours during long trips.",
        options: ["rotate", "rotating", "rotation", "rotates"],
        correct: "rotate",
        explanations: {
            guide: "主语 drivers 是复数，谓语动词用原形；rotate shifts 意为轮换班次。",
            family: "rotate (v.轮流/旋转) | rotating (v-ing/现在分词，轮流的) | rotation (n.轮流制/旋转) | rotates (v.第三人称单数)。",
            details: "drivers ___ shifts 中空格是谓语，主语为复数须用动词原形；第三人称单数形式主谓不一致，-ing 形式和名词不能单独作谓语，故选 rotate（轮流）。",
            cn: "为避免疲劳，司机在长途行车中每四小时轮换一次班次。",
            jp: "疲労を避けるため、運転手は長距離の移動中、4時間ごとに交替します（rotate）。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0021]
    {
        id: 11,
        target: "successfully",
        category: "本番",
        stem: "Dream Painting Ltd. is a painting contractor with a solid reputation for ________ completing projects by tight deadlines.",
        options: ["success", "successful", "successfully", "succeed"],
        correct: "successfully",
        explanations: {
            guide: "空格前介词 for 的宾语动名词 completing projects（完成项目）在空格的后面，没有空格，前后内容也能衔接。因此，空格处要填的是修饰语。由于修饰动名词的是副词，所以 successfully（成功地）是正确答案。",
            family: "success (n.成功) | successful (adj.成功的) | successfully (adv.成功地) | succeed (v.成功)。",
            details: "for 后是动名词 completing projects，结构已完整，空格只能修饰 completing；动名词本质是动词，修饰它要用副词，名词、形容词和动词原形都不能修饰动名词，故选 successfully。注释：contractor 为承包人，solid 为可靠的。",
            cn: "Dream Painting 有限公司是一家涂装承包商，因其能在紧迫的期限内出色完成工作而享有良好的声誉。",
            jp: "ドリーム・ペインティング社は、厳しい期限内にプロジェクトを見事に（successfully）完了させることで確かな評判を得ている塗装業者です。"
        }
    },
    // [0022]
    {
        id: 12,
        target: "increasingly",
        category: "本番",
        stem: "Over the past few years as the domestic market has matured, manufacturers in Japan have ________ turned to overseas markets.",
        options: ["increase", "increases", "increasing", "increasingly"],
        correct: "increasingly",
        explanations: {
            guide: "主语 have turned to X，即使排除空格，现在完成时的句子依然成立，所以空格处应填修饰语。修饰前后的动词部分 have turned 的是副词 increasingly（愈加地）。",
            family: "increase (v.增加; n.增加) | increases (v.第三人称单数; n.复数) | increasing (v-ing/动名词，增加) | increasingly (adv.愈加地/越来越多地)。",
            details: "have turned to overseas markets 已完整，空格只能作修饰语；has/have 与过去分词之间是副词的基本位置，其余动词和 -ing 形式填入都会破坏完成时，故选 increasingly。注释：domestic 为国内的，mature 为成熟。",
            cn: "随着过去几年国内市场的成熟，日本的制造业开始越来越多地转向海外市场。",
            jp: "ここ数年、国内市場が成熟するにつれて、日本の製造業者はますます（increasingly）海外市場へ目を向けるようになりました。"
        }
    },
    // [0023]
    {
        id: 13,
        target: "reliable",
        category: "本番",
        stem: "The purpose of the survey is to collect information from our customers in order to make our operations more efficient and ________.",
        options: ["rely", "reliable", "reliably", "reliance"],
        correct: "reliable",
        explanations: {
            guide: "空格前的并列连词 and 基本上通过 X and Y 或 X, Y, and Z 的形式，将相同词性排列连接（该形式称为平行结构）。在这里，and 前面是 efficient（有效的）这个形容词，所以空格处如果填上同为形容词的 reliable（可信赖的），就能作为 make O C 的 C（补语）发挥作用，成为正确的句子。",
            family: "rely (v.依赖/依靠) | reliable (adj.可信赖的/可靠的) | reliably (adv.确实地/可靠地) | reliance (n.依靠/信赖)。",
            details: "and 连接平行结构，前面 efficient 是形容词且同作 make 的宾语补语，空格须同为形容词；动词、副词、名词都不能与 efficient 并列作补语，故选 reliable。",
            cn: "调查的目的是收集客户的信息，以保证我们的操作更高效、更值得信赖。",
            jp: "調査の目的は、業務をより効率的で信頼できる（reliable）ものにするために、顧客から情報を収集することです。"
        }
    },
    // [0024]
    {
        id: 14,
        target: "construction",
        category: "本番",
        stem: "The most recently completed section of the water tunnel is considered to be the largest ________ project ever undertaken in Nagasaki.",
        options: ["construct", "constructed", "constructs", "construction"],
        correct: "construction",
        explanations: {
            guide: "如果空格处填入修饰紧跟在空格后面的名词 project 的过去分词 constructed，就成了“被建设的项目”，句子意思不通。如果空格处填入名词 construction（建设），就成了 construction project（建设工程）这一复合名词，句子意思成立。",
            family: "construct (v.建设/建造) | constructed (v-ed过去式/过去分词) | constructs (v.第三人称单数) | construction (n.建设/施工)。",
            details: "largest 与 project 之间，空格修饰 project；填名词构成 construction project 最自然，过去分词会变成“被建设的项目”语义不通，动词形式不能作定语，故选 construction。注释：undertake 为着手、承接。",
            cn: "该水下隧道最近完成的部分被认为是迄今为止在长崎施工的最大建设项目。",
            jp: "水底トンネルの最近完成した区間は、長崎でこれまでに行われた最大の建設（construction）プロジェクトであると考えられています。"
        }
    },
    // [0025]
    {
        id: 15,
        target: "benefit",
        category: "本番",
        stem: "Some of the ________ for employees at Sky Manufacturing include a company car and company stock options.",
        options: ["benefit", "benefits", "beneficial", "beneficially"],
        correct: "benefits",
        explanations: {
            guide: "“冠词 + 空格 + 介词”的空格处应该填名词，正确答案应该在 benefit、benefits 之中。该句的谓语动词 include 没有第三人称单数现在时的 s，也就是说，对应的主语必须是复数形式。所以 benefits（好处）是正确答案。表示“公司的各种补贴和福利”时通常用复数形式。",
            family: "benefit (n.好处/福利; v.受益) | benefits (n.复数，好处/福利) | beneficial (adj.有益的) | beneficially (adv.有益地)。",
            details: "the 与 for employees 之间是主语中心词，须为名词；谓语 include 无第三人称单数 s，主语须为复数，单数形式主谓不一致，形容词和副词不能作主语，故选 benefits。诀窍：词性题还要核对主谓一致等附加条件。",
            cn: "Sky 制造公司的员工福利包括一辆公司用车和本公司股票购买权。",
            jp: "スカイ・マニュファクチャリング社の従業員向け福利厚生（benefits）には、社用車と自社株購入権が含まれます。"
        }
    },
    // [0026]
    {
        id: 16,
        target: "facility",
        category: "本番",
        stem: "Francesco Romano opened a new wellness ________ on the first floor of his house after quitting his job as a television repairman.",
        options: ["facilitate", "facility", "facilitates", "facilitation"],
        correct: "facility",
        explanations: {
            guide: "空格前的名词 wellness（健康）是不可数名词，虽然不需要冠词，但其前有一个 a。另外，作为谓语动词 opened 的宾语，意思也不通。如果填上名词 facility，就成了 wellness facility（用于保持健康的设施场所）这一复合名词，并且是一个正确的句子。",
            family: "facilitate (v.促进/使便利) | facility (n.设施/场所) | facilitates (v.第三人称单数) | facilitation (n.促进/助长)。",
            details: "opened 后需要宾语，a 限定单数可数名词，wellness 作定语构成复合名词；动词形式不能作宾语，另一个名词不可数、不能加 a 且语义不合，故选 facility。",
            cn: "弗朗西斯科·罗马诺辞去电视修理员的工作以后，在自家的1层开了一家新的用于保持健康的设施场所。",
            jp: "フランチェスコ・ロマーノ氏はテレビ修理員の仕事を辞めた後、自宅の1階に新しい健康施設（facility）を開きました。"
        }
    },
    // [0027]
    {
        id: 17,
        target: "task",
        category: "本番",
        stem: "According to the event manager, it is important to complete urgent ________ in order of importance.",
        options: ["task", "tasked", "tasking", "tasks"],
        correct: "tasks",
        explanations: {
            guide: "空格处需要一个作为及物动词 complete（完成）的宾语，且被形容词 urgent（紧急的）修饰的名词。在选项中，名词有单数形式的 task 和复数形式的 tasks。task（任务、工作）是可数名词，不可以单独使用没有冠词（a/an/the）等限定的单数形式和原形，所以正确答案是复数形式的 tasks。",
            family: "task (n.任务/工作; v.分配任务) | tasked (v-ed过去式/过去分词) | tasking (v-ing/动名词) | tasks (n.复数，任务/工作)。",
            details: "complete 后需要宾语，urgent 作定语，空格须为名词；可数名词单数不能无冠词裸用，-ed 和 -ing 动词形式不能作宾语，故选复数 tasks。",
            cn: "按照活动负责人的说法，根据重要程度完成紧急任务是非常重要的。",
            jp: "イベントマネージャーによると、緊急の仕事（tasks）を重要度順に終えることが重要です。"
        }
    },
    // [0028]
    {
        id: 18,
        target: "designed",
        category: "本番",
        stem: "Harold's Ice Cream recently launched a newly ________ Web site that showcases its innovative ice-cream desserts.",
        options: ["design", "designs", "designed", "designing"],
        correct: "designed",
        explanations: {
            guide: "“冠词 + 副词 + 空格 + 名词”的空格处应填形容词。选项当中，作为形容词发挥作用的是分词 designed 或 designing。空格后面的名词 Web site 和动词 design 之间，有“被设计”的被动关系，所以正确答案是过去分词 designed。",
            family: "design (n.设计; v.设计) | designs (n.复数; v.第三人称单数) | designed (v-ed过去分词，设计好的) | designing (v-ing/动名词，设计)。",
            details: "a newly 与 Web site 之间需要形容词，newly 是副词提示其后为形容词性成分；网站是被设计的、与 design 为被动关系，现在分词会使网站成为设计者，故选过去分词 designed。",
            cn: "哈罗德冰淇淋公司最近发布了一个新设计的网站来展示它们新颖的冰淇淋甜点。",
            jp: "ハロルド・アイスクリーム社は最近、革新的なアイスクリームデザートを紹介する、新しく設計された（designed）ウェブサイトを公開しました。"
        }
    },
    // [0029]
    {
        id: 19,
        target: "nearly",
        category: "本番",
        stem: "The demand for electric automobiles has increased by ________ 50 percent over the past 10 years in Australia.",
        options: ["nears", "nearly", "nearing", "nearness"],
        correct: "nearly",
        explanations: {
            guide: "排除空格，主语 has increased by 50 percent 这句话也成立，所以空格处应填修饰语。空格处如果填入副词 nearly（几乎），就是修饰空格后的数词 50，nearly 50 percent 意思是“近50%”。要记住数词是形容词的一种，接受副词的修饰。",
            family: "nears (v.第三人称单数，接近) | nearly (adv.几乎/将近) | nearing (v-ing/动名词，接近) | nearness (n.接近/靠近)。",
            details: "has increased by 50 percent 已完整，空格只能修饰数词 50；数词是形容词的一种、接受副词修饰，动词形式和名词都不能表程度，故选 nearly。",
            cn: "在澳大利亚，过去10年电动汽车的需求增长了近50%。",
            jp: "オーストラリアでは、過去10年間で電気自動車の需要が約（nearly）50パーセント増加しました。"
        }
    },
    // [0030]
    {
        id: 20,
        target: "rotating",
        category: "本番",
        stem: "Half of the board members of Bell Corporation are appointed on a ________ two-year basis.",
        options: ["rotate", "rotates", "rotating", "rotation"],
        correct: "rotating",
        explanations: {
            guide: "“冠词 + 空格 + 形容词 + 名词”的空格处应该填形容词或副词。选项中没有副词，那就选择作为形容词发挥作用的现在分词 rotating（交替的）。on a rotating basis 是“按照轮流制”的意思。",
            family: "rotate (v.轮流/旋转) | rotates (v.第三人称单数) | rotating (v-ing/现在分词，交替的) | rotation (n.轮流制/旋转)。",
            details: "a 与 two-year basis 之间需要定语修饰 basis；名词不应放在形容词 two-year 前（带连字符的词通常为形容词），动词形式不能作定语，故选现在分词 rotating，on a rotating basis 为按轮流制。",
            cn: "贝尔公司一半的董事会成员按照两年期限轮流任命。",
            jp: "ベル社の取締役の半数は、2年交替（rotating）で任命されます。"
        }
    }
];
