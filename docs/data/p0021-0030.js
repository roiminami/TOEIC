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
        stem: "She ________ finished the report on time.",
        options: ["successfully", "successful", "succeed", "success"],
        correct: "successfully",
        explanations: {
            guide: "主谓结构 She finished 已完整，空格处需要副词修饰动词 finished，选 successfully（成功地/顺利地）。",
            family: "successfully (adv.成功地) | successful (adj.成功的) | succeed (v.成功) | success (n.成功)。",
            details: "名词 success 和形容词 successful 都不能修饰动词；动词 succeed 若填入则句子出现两个谓语动词。",
            cn: "她顺利地按时完成了报告。",
            jp: "彼女は報告書を期限通りに無事（successfully）仕上げました。"
        }
    },
    // [0022]
    {
        id: 2,
        target: "increasingly",
        category: "練習",
        stem: "Online sales have ________ grown this year.",
        options: ["increase", "increases", "increasingly", "increasing"],
        correct: "increasingly",
        explanations: {
            guide: "排除空格后 have grown 句子成立，空格处应填修饰语。在现在完成时的 have 与过去分词 grown 之间修饰动词的是副词 increasingly（越来越多地）。",
            family: "increase (v.增加; n.增加) | increases (v.第三人称单数; n.复数) | increasingly (adv.越来越多地/日益) | increasing (v-ing/动名词，增加)。",
            details: "increase 和 increases 是动词或名词形式，increasing 是现在分词/动名词，都不能放在 have 与过去分词之间作修饰语。",
            cn: "今年线上销售额日益增长。",
            jp: "今年、オンライン販売はますます（increasingly）伸びています。"
        }
    },
    // [0023]
    {
        id: 3,
        target: "reliable",
        category: "練習",
        stem: "This car is fast and ________.",
        options: ["reliable", "reliably", "rely", "reliance"],
        correct: "reliable",
        explanations: {
            guide: "并列连词 and 连接相同词性，and 前面是形容词 fast，所以空格处也填形容词 reliable（可靠的），作表语。",
            family: "reliable (adj.可靠的) | reliably (adv.确实地/可靠地) | rely (v.依赖/依靠) | reliance (n.依靠/信赖)。",
            details: "动词 rely、副词 reliably 和名词 reliance 都不能与形容词 fast 并列作表语。",
            cn: "这辆车既快又可靠。",
            jp: "この車は速くて信頼できます（reliable）。"
        }
    },
    // [0024]
    {
        id: 4,
        target: "construction",
        category: "練習",
        stem: "The new bridge is a major ________ project.",
        options: ["construction", "constructs", "constructed", "construct"],
        correct: "construction",
        explanations: {
            guide: "空格后是名词 project，填入名词 construction 构成 construction project（建设工程）这一复合名词，句意成立。",
            family: "construction (n.建设/施工) | constructs (v.第三人称单数) | constructed (v-ed过去式/过去分词) | construct (v.建设/建造)。",
            details: "若填过去分词 constructed，就成了“被建设的项目”，与 major 搭配句意不通；construct 和 constructs 是动词形式，不能修饰名词 project。",
            cn: "这座新桥是一个大型建设项目。",
            jp: "新しい橋は大規模な建設（construction）プロジェクトです。"
        }
    },
    // [0025]
    {
        id: 5,
        target: "benefit",
        category: "練習",
        stem: "Some of the ________ for staff include free lunch and parking.",
        options: ["benefit", "beneficially", "beneficial", "benefits"],
        correct: "benefits",
        explanations: {
            guide: "“冠词 + 空格 + 介词”的空格处应填名词。谓语动词 include 没有第三人称单数的 s，主语必须是复数形式，所以选 benefits（福利）。",
            family: "benefit (n.好处/福利; v.受益) | beneficially (adv.有益地) | beneficial (adj.有益的) | benefits (n.复数，福利/好处)。",
            details: "benefit 是单数形式，与谓语 include 形式不符；beneficial 是形容词，beneficially 是副词，都不能作主语。",
            cn: "员工福利包括免费午餐和停车位。",
            jp: "スタッフ向けの福利厚生（benefits）には、無料の昼食と駐車場が含まれます。"
        }
    },
    // [0026]
    {
        id: 6,
        target: "facility",
        category: "練習",
        stem: "They opened a new sports ________ near the station.",
        options: ["facilitate", "facilitates", "facility", "facilitation"],
        correct: "facility",
        explanations: {
            guide: "空格前有冠词 a 和形容词 sports，需要填入名词作 opened 的宾语。sports facility（体育设施）是复合名词，选 facility。",
            family: "facilitate (v.促进/使便利) | facilitates (v.第三人称单数) | facility (n.设施/场所) | facilitation (n.促进/助长)。",
            details: "facilitate 和 facilitates 是动词，不能作宾语；facilitation（促进）是不可数名词，不能加 a，句意也不符。",
            cn: "他们在车站附近开设了一家新的体育设施。",
            jp: "彼らは駅の近くに新しいスポーツ施設（facility）を開きました。"
        }
    },
    // [0027]
    {
        id: 7,
        target: "task",
        category: "練習",
        stem: "Please finish these urgent ________ today.",
        options: ["task", "tasking", "tasks", "tasked"],
        correct: "tasks",
        explanations: {
            guide: "空格处需要作 finish 宾语、且被形容词 urgent 修饰的名词。前面有 these 限定复数，所以选复数形式 tasks（任务）。",
            family: "task (n.任务/工作; v.分配任务) | tasking (v-ing/动名词) | tasks (n.复数，任务) | tasked (v-ed过去式/过去分词)。",
            details: "task 是单数形式，与 these 不一致；tasked 和 tasking 是动词 task 的过去式/过去分词和现在分词/动名词，不能作宾语。",
            cn: "请今天完成这些紧急任务。",
            jp: "今日中にこれらの緊急の仕事（tasks）を終えてください。"
        }
    },
    // [0028]
    {
        id: 8,
        target: "designed",
        category: "練習",
        stem: "We visited a newly ________ office.",
        options: ["designing", "design", "designs", "designed"],
        correct: "designed",
        explanations: {
            guide: "“冠词 + 副词 + 空格 + 名词”的空格处应填形容词。名词 office 与 design 之间是被动关系（被设计），所以选过去分词 designed。",
            family: "designing (v-ing/动名词，设计) | design (n.设计; v.设计) | designs (n.复数; v.第三人称单数) | designed (v-ed过去分词，设计好的)。",
            details: "若用现在分词 designing，office 就成了设计动作的发出者，意思不通；design 是名词或动词，designs 是名词复数或动词第三人称单数。",
            cn: "我们参观了一间新设计的办公室。",
            jp: "私たちは新しく設計された（designed）オフィスを訪れました。"
        }
    },
    // [0029]
    {
        id: 9,
        target: "nearly",
        category: "練習",
        stem: "Sales rose by ________ 20 percent last year.",
        options: ["nears", "nearness", "nearing", "nearly"],
        correct: "nearly",
        explanations: {
            guide: "排除空格后 Sales rose by 20 percent 句子成立，空格处应填修饰语。修饰数词 20 的是副词 nearly（将近），nearly 20 percent 意为“近20%”。",
            family: "nears (v.第三人称单数，接近) | nearness (n.接近/靠近) | nearing (v-ing/动名词，接近) | nearly (adv.几乎/将近)。",
            details: "nears 是动词 near 的第三人称单数现在时，nearing 是其现在分词/动名词，nearness 是名词，都不能修饰数词。",
            cn: "去年销售额增长了近20%。",
            jp: "昨年、売上は約（nearly）20パーセント増加しました。"
        }
    },
    // [0030]
    {
        id: 10,
        target: "rotating",
        category: "練習",
        stem: "Staff take turns on a ________ weekly basis.",
        options: ["rotate", "rotating", "rotation", "rotates"],
        correct: "rotating",
        explanations: {
            guide: "“冠词 + 空格 + 形容词 + 名词”的空格处应填形容词或副词。选项中没有副词，选作为形容词发挥作用的现在分词 rotating（轮流的）。",
            family: "rotate (v.轮流/旋转) | rotating (v-ing/现在分词，轮流的) | rotation (n.轮流制/旋转) | rotates (v.第三人称单数)。",
            details: "rotate 是动词，rotates 是其第三人称单数现在时；名词 rotation 不应放在形容词 weekly 的前面，而是放在后面。",
            cn: "员工按周轮流值班。",
            jp: "スタッフは週替わり（rotating）で交替に担当します。"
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
            details: "success “成功”是名词，successful “成功的”是形容词，succeed “成功”是动词。要记住“由于动名词原本是动词，所以修饰它的应该是副词”。注释：contractor 为“承包人”，solid 为“可靠的，确实的”。",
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
            details: "increase 是动词“增加”或名词“增加”，increases 是动词第三人称单数现在时或名词的复数形式，increasing 是现在分词和动名词。现在完成时的 has/have 和过去分词中间也是副词填入的一个基本位置。注释：domestic 为“国内的”，mature 为“成熟，长成”。",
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
            details: "rely “依赖”是动词，reliably “确实地”是副词，reliance “依靠”是名词。",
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
            details: "construct “建设”为动词，constructs 是动词的第三人称单数现在时。注释：undertake 为“接受，着手”。",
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
            details: "benefit 是单数形式，主语和谓语形式不符，beneficial “有益的”是形容词，beneficially “有益地”是副词。如果遇到高难度的词性问题，不仅要判断词性，而且要考虑一些要素的添加（这道题中是“主谓一致”），才能做出正确的选择。",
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
            details: "名词 facilitation（促进）与句子意思不符，而且是不可数名词，不加 a。facilitate “促进”是动词，facilitates 是其第三人称单数现在时。",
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
            details: "tasked 是动词 task（给某人分配任务）的过去式和过去分词，tasking 是其现在分词和动名词。",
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
            details: "如果是现在分词 designing，Web site 就成了设计动作的发出者，意思不通。design 是名词或动词，designs 是名词复数形式或第三人称单数现在时。",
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
            details: "nears 是动词 near（接近）的第三人称单数现在时，nearing 是其现在分词和动名词，nearness “近”是名词。",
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
            details: "rotate “交替”是动词，rotates 是其第三人称单数现在时，rotation “轮流制”是名词，不应放在形容词 two-year（带连字符的单词通常为形容词）的前面，而是放在后面。",
            cn: "贝尔公司一半的董事会成员按照两年期限轮流任命。",
            jp: "ベル社の取締役の半数は、2年交替（rotating）で任命されます。"
        }
    }
];
