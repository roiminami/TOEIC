// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0231-0240.js)
// 题目编号 0231-0240
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "arrangement",
        pos: "名",
        ipa: "/əˈreɪndʒmənt/",
        cn: "安排，筹备",
        jp: "手配、取り決め",
        family: "arrange / arranges / arranging / arrangements",
        tips: "arrangements had been made（已经做好安排）中复数名词作主语。arrange 是动词“安排”，assure 表示“保证”。",
        desc: "We made arrangements for the trip."
    },
    {
        word: "photographer",
        pos: "名",
        ipa: "/fəˈtɑːɡrəfər/",
        cn: "摄影师",
        jp: "写真家",
        family: "photograph / photography / photographic",
        tips: "an accomplished fashion photographer（有成就的时尚摄影师）中同位语需要指人的名词。photograph 是“照片”，photography 是“摄影”。",
        desc: "She is a fashion photographer."
    },
    {
        word: "visually",
        pos: "副",
        ipa: "/ˈvɪʒuəli/",
        cn: "视觉上",
        jp: "視覚的に",
        family: "visualize / visuals / visualizes",
        tips: "visually unique（视觉上独特的）中副词修饰形容词 unique。visualize 是动词“使形象化”。",
        desc: "The design is visually appealing."
    },
    {
        word: "number",
        pos: "名",
        ipa: "/ˈnʌmbər/",
        cn: "号码，编号",
        jp: "番号",
        family: "numbers / numbered / numbering",
        tips: "product identification number（产品识别编号）是复合名词。which 后的动词 is 决定用单数。",
        desc: "Please write your phone number."
    },
    {
        word: "understandably",
        pos: "副",
        ipa: "/ˌʌndərˈstændəbli/",
        cn: "合乎情理地，可以理解地",
        jp: "当然のことながら",
        family: "understood / understandable / understanding",
        tips: "understandably so（这样想合乎情理）中副词修饰代替形容词的 so。suburb 表示“郊外”。",
        desc: "Residents were understandably worried."
    },
    {
        word: "confidential",
        pos: "形",
        ipa: "/ˌkɑːnfɪˈdenʃl/",
        cn: "机密的，保密的",
        jp: "機密の",
        family: "confide / confides / confidentially",
        tips: "keep something confidential（对某事保密）中形容词作宾语补语。confidentially 是副词“秘密地”，merger 表示“合并”。",
        desc: "This information is confidential."
    },
    {
        word: "worth",
        pos: "形",
        ipa: "/wɜːrθ/",
        cn: "值得……的，具有……价值的",
        jp: "〜する価値がある",
        family: "worthy / worthwhile / worthless",
        tips: "be worth X（具有 X 的价值）是固定结构，worth 后直接接名词。worthwhile 表示“值得做的”，worthless 表示“没有价值的”。",
        desc: "This book is worth reading."
    },
    {
        word: "arguably",
        pos: "副",
        ipa: "/ˈɑːrɡjuəbli/",
        cn: "可以说，恐怕",
        jp: "おそらく、間違いなく",
        family: "Argue / Arguing / Argument",
        tips: "Arguably the most important invention... 是省略 Being 的分词结构。Argument 是名词“论点、争论”。",
        desc: "It is arguably the best film of the year."
    },
    {
        word: "enclosed",
        pos: "形",
        ipa: "/ɪnˈkloʊzd/",
        cn: "随函附上的",
        jp: "同封された",
        family: "Enclose / Enclosing / Enclosure",
        tips: "Enclosed with this letter is a survey 是倒装句，survey 与 enclose 之间是被动关系。Enclosure 是可数名词“附件”，需加冠词。",
        desc: "Enclosed is a copy of the contract."
    },
    {
        word: "demonstrated",
        pos: "形",
        ipa: "/ˈdemənstreɪtɪd/",
        cn: "表现出的，明确显示的",
        jp: "示された",
        family: "demonstrate / demonstrating / demonstration",
        tips: "a demonstrated interest（明确表现出的兴趣）中过去分词作形容词，因为 interest 被表现出来。demonstration 是名词“示范、演示”。",
        desc: "She has a demonstrated ability to lead."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0231]
    {
        id: 1,
        target: "arrangement",
        category: "練習",
        stem: "The hotel can ________ transportation to the airport for guests who inform the front desk of their flight time at least one day in advance.",
        options: ["arrangements", "arranging", "arrange", "arranges"],
        correct: "arrange",
        explanations: {
            guide: "can ________ transportation 中情态动词后接动词原形并带宾语，选 arrange（安排）。",
            family: "arrangements (n.复数，安排) | arranging (v-ing/动名词，安排) | arrange (v.安排) | arranges (v.第三人称单数，安排)。",
            details: "can ________ transportation to the airport 中 can 后缺动词原形作谓语；名词和动名词不能跟在情态动词后带宾语。",
            cn: "酒店可以为至少提前一天告知前台航班时间的客人安排去机场的交通。",
            jp: "ホテルは、少なくとも1日前にフロントにフライト時刻を伝えた宿泊客のために、空港への交通を手配（arrange）できます。"
        }
    },
    // [0232]
    {
        id: 2,
        target: "photographer",
        category: "練習",
        stem: "For the cover of the May catalog, the company selected a ________ of the new store taken early in the morning before any customers arrived.",
        options: ["photographer", "photographic", "photograph", "photography"],
        correct: "photograph",
        explanations: {
            guide: "selected a ________ of the new store 中 a 后需要可数名词，且 taken 说明是被拍下的照片，选 photograph（照片）。",
            family: "photographer (n.摄影师) | photographic (adj.摄影的) | photograph (n.照片) | photography (n.摄影)。",
            details: "selected a ________ of the new store taken... 中 a 后缺单数可数名词，taken early in the morning 修饰它；指人的名词与 taken 的被动关系不合，不可数名词不能加 a，形容词不能作中心词。",
            cn: "为了五月目录的封面，公司选择了一张清晨在顾客到达之前拍摄的新店照片。",
            jp: "5月のカタログの表紙のために、会社は顧客が到着する前の早朝に撮影された新店舗の写真（photograph）を選びました。"
        }
    },
    // [0233]
    {
        id: 3,
        target: "visually",
        category: "練習",
        stem: "Before approving the design, the manager asked the team to ________ how the logo would look on packaging, delivery trucks, and the company website.",
        options: ["visuals", "visualizes", "visually", "visualize"],
        correct: "visualize",
        explanations: {
            guide: "asked the team to ________ how... 中不定式后接动词原形并带宾语从句，选 visualize（设想、使形象化）。",
            family: "visuals (n.复数，视觉资料) | visualizes (v.第三人称单数，使形象化) | visually (adv.视觉上) | visualize (v.使形象化)。",
            details: "asked the team to ________ how the logo would look 中 to 后缺动词原形；名词、副词和第三人称单数不能跟在不定式 to 后。",
            cn: "在批准设计之前，经理要求团队设想标志在包装、送货卡车和公司网站上的样子。",
            jp: "デザインを承認する前に、マネージャーはチームに、ロゴが包装、配送トラック、会社のウェブサイトでどのように見えるかを思い描く（visualize）よう求めました。"
        }
    },
    // [0234]
    {
        id: 4,
        target: "number",
        category: "練習",
        stem: "The office manager keeps a list of the phone ________ of all employees so that they can be contacted quickly during an emergency.",
        options: ["number", "numbering", "numbers", "numbered"],
        correct: "numbers",
        explanations: {
            guide: "the phone ________ of all employees 中所有员工对应多个号码，选复数 numbers。",
            family: "number (n.号码) | numbering (v-ing/动名词，编号) | numbers (n.复数，号码) | numbered (v-ed过去式/过去分词，编号)。",
            details: "a list of the phone ________ of all employees 中 of all employees 说明号码不止一个，需要复数名词；单数与语义不合，动词形式不能作 of 的宾语中心词。",
            cn: "办公室经理保存着所有员工电话号码的清单，以便在紧急情况下能迅速联系他们。",
            jp: "オフィスマネージャーは、緊急時に迅速に連絡できるよう、全従業員の電話番号（numbers）のリストを保管しています。"
        }
    },
    // [0235]
    {
        id: 5,
        target: "understandably",
        category: "練習",
        stem: "Given the long delays at the airport, the passengers' frustration was entirely ________, and the airline offered them meal vouchers while they waited.",
        options: ["understood", "understandably", "understanding", "understandable"],
        correct: "understandable",
        explanations: {
            guide: "was entirely ________ 中系动词后需要形容词作补语，选 understandable（可以理解的）。",
            family: "understood (v-ed过去式/过去分词，理解) | understandably (adv.合乎情理地) | understanding (n./v-ing，理解) | understandable (adj.可以理解的)。",
            details: "the passengers' frustration was entirely ________ 中 was 后缺形容词补语，entirely 修饰该形容词；副词、名词和过去分词不能作此补语。",
            cn: "鉴于机场的长时间延误，乘客的沮丧完全可以理解，航空公司在他们等待时提供了餐券。",
            jp: "空港での長い遅延を考えると、乗客の苛立ちはまったく理解できる（understandable）もので、航空会社は待っている間に食事券を提供しました。"
        }
    },
    // [0236]
    {
        id: 6,
        target: "confidential",
        category: "練習",
        stem: "The two managers spoke ________ in the hallway so that other employees would not hear the details of the planned merger.",
        options: ["confidentially", "confides", "confidential", "confide"],
        correct: "confidentially",
        explanations: {
            guide: "spoke ________ in the hallway 中空格修饰动词 spoke，选副词 confidentially（秘密地）。",
            family: "confidentially (adv.秘密地) | confides (v.第三人称单数，吐露) | confidential (adj.机密的) | confide (v.吐露)。",
            details: "spoke ________ in the hallway so that... 中主语谓语齐全，空格是修饰 spoke 的副词；形容词和动词形式不能修饰谓语动词。",
            cn: "两位经理在走廊里秘密交谈，以免其他员工听到计划合并的细节。",
            jp: "2人のマネージャーは、他の従業員が計画された合併の詳細を聞かないよう、廊下で秘密裏に（confidentially）話しました。"
        }
    },
    // [0237]
    {
        id: 7,
        target: "worth",
        category: "練習",
        stem: "Although the course requires six months of evening classes, most graduates agree that it was a ________ investment of their time and money.",
        options: ["worth", "worthless", "worthy", "worthwhile"],
        correct: "worthwhile",
        explanations: {
            guide: "a ________ investment 中空格在冠词和名词之间修饰 investment，选形容词 worthwhile（值得的）。",
            family: "worth (adj.值得……的) | worthless (adj.没有价值的) | worthy (adj.有价值的) | worthwhile (adj.值得做的)。",
            details: "it was a ________ investment of their time 中空格位于 a 与 investment 之间作定语；worth 不能越过冠词修饰名词，worthy 需要 of 搭配，worthless 与后文毕业生认可的语义相反。",
            cn: "虽然这门课程需要六个月的晚间课程，但大多数毕业生都认为这是对时间和金钱的值得的投资。",
            jp: "そのコースは6か月の夜間クラスを必要としますが、ほとんどの卒業生は時間とお金の価値ある（worthwhile）投資だったと同意しています。"
        }
    },
    // [0238]
    {
        id: 8,
        target: "arguably",
        category: "練習",
        stem: "________ over the new parking policy continued for several weeks, with residents on both sides writing letters to the local newspaper.",
        options: ["Arguing", "Argument", "Arguably", "Argue"],
        correct: "Argument",
        explanations: {
            guide: "空格在句首作主语，后接谓语 continued，选名词 Argument（争论）。",
            family: "Arguing (v-ing/动名词，争论) | Argument (n.争论) | Arguably (adv.可以说) | Argue (v.争论)。",
            details: "________ over the new parking policy continued... 中空格后有介词短语和谓语 continued，缺名词主语；副词和动词原形不能作主语，动名词 Arguing 后通常直接带宾语或 with，此处结构不自然。",
            cn: "关于新停车政策的争论持续了数周，双方居民都给当地报纸写信。",
            jp: "新しい駐車政策をめぐる議論（Argument）は数週間続き、双方の住民が地元紙に手紙を書きました。"
        }
    },
    // [0239]
    {
        id: 9,
        target: "enclosed",
        category: "練習",
        stem: "________ with the application form is a checklist of the documents that candidates must submit before the end of the month.",
        options: ["Enclosing", "Enclosure", "Enclosed", "Enclose"],
        correct: "Enclosed",
        explanations: {
            guide: "空格后的内容出现在句首，是倒装句；checklist 与 enclose 是被动关系，选过去分词 Enclosed（随函附上的）。",
            family: "Enclosing (v-ing/动名词，附上) | Enclosure (n.附件) | Enclosed (adj./v-ed，随函附上的) | Enclose (v.附上)。",
            details: "________ with the application form is a checklist 中真正主语是 a checklist，空格作表语说明它被附上，需要过去分词；现在分词表示主动，名词 Enclosure 需加冠词且结构不合，动词原形不能作表语。",
            cn: "随申请表附上的是一份文件清单，候选人必须在本月底前提交这些文件。",
            jp: "申込書に同封（Enclosed）されているのは、候補者が月末までに提出しなければならない書類のチェックリストです。"
        }
    },
    // [0240]
    {
        id: 10,
        target: "demonstrated",
        category: "練習",
        stem: "The science teacher gave a short ________ of how the new equipment should be used before allowing students to begin the experiment on their own.",
        options: ["demonstrated", "demonstrating", "demonstration", "demonstrate"],
        correct: "demonstration",
        explanations: {
            guide: "gave a short ________ of how... 中冠词与形容词后需要名词，选 demonstration（演示）。",
            family: "demonstrated (adj./v-ed，表现出的) | demonstrating (v-ing/动名词，演示) | demonstration (n.演示) | demonstrate (v.演示)。",
            details: "gave a short ________ of how the equipment should be used 中 a short 后缺名词中心词，of 说明演示内容；动词和分词不能作中心词。",
            cn: "科学老师在让学生自己开始实验之前，简短演示了新设备的使用方法。",
            jp: "理科の教師は、生徒が自分で実験を始める前に、新しい機器の使い方の短い実演（demonstration）を行いました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0231]
    {
        id: 11,
        target: "arrangement",
        category: "本番",
        stem: "After their flight was canceled, the airline assured passengers that ________ had been made for them to stay at a hotel.",
        options: ["arrange", "arranges", "arranging", "arrangements"],
        correct: "arrangements",
        explanations: {
            guide: "that 从句缺少主语，选名词 arrangements（安排）。assure 表示“保证、承诺”。",
            family: "arrange (v.安排) | arranges (v.第三人称单数，安排) | arranging (v-ing/动名词，安排) | arrangements (n.复数，安排)。",
            details: "that ________ had been made for them 中 that 从句缺主语，需要名词；动词原形和第三人称单数不能作主语，动名词 arranging 后需补充宾语信息，此处不成立。",
            cn: "航班取消后，航空公司向乘客保证，已经为他们安排了酒店住宿。",
            jp: "フライトがキャンセルされた後、航空会社は乗客に、ホテルに宿泊するための手配（arrangements）がなされたと保証しました。"
        }
    },
    // [0232]
    {
        id: 12,
        target: "photographer",
        category: "本番",
        stem: "Walter Kling, an accomplished fashion ________, has been hired by the company to create images for the May catalog.",
        options: ["photograph", "photography", "photographic", "photographer"],
        correct: "photographer",
        explanations: {
            guide: "两个逗号之间是主语 Walter Kling 的同位语，应填表示人的名词 photographer（摄影师）。accomplished 表示“熟练的、有成就的”。",
            family: "photograph (n.照片) | photography (n.摄影) | photographic (adj.摄影的) | photographer (n.摄影师)。",
            details: "an accomplished fashion ________ 中空格与主语 Walter Kling 同位，必须是表示人的名词；照片和摄影与主语不等，形容词不能作同位语中心词。",
            cn: "沃尔特·克林是一位卓有成就的时尚摄影师，他被公司聘来为 5 月的商品目录制作图片。",
            jp: "Walter Klingは優れたファッション写真家（photographer）で、5月のカタログの画像を作成するために会社に雇われました。"
        }
    },
    // [0233]
    {
        id: 13,
        target: "visually",
        category: "本番",
        stem: "A team of animators was employed to create ________ unique animated logos for the company's television advertisements.",
        options: ["visualize", "visuals", "visually", "visualizes"],
        correct: "visually",
        explanations: {
            guide: "除去空格句子也成立，空格是修饰语；修饰形容词 unique 的是副词 visually（视觉上）。",
            family: "visualize (v.使形象化) | visuals (n.复数，视觉资料) | visually (adv.视觉上) | visualizes (v.第三人称单数，使形象化)。",
            details: "create ________ unique animated logos 中 unique 是形容词，空格修饰 unique 需要副词；动词和名词不能修饰形容词。",
            cn: "动画师团队被雇来为公司的电视广告创作一个视觉上独特的动画标识。",
            jp: "アニメーターのチームは、会社のテレビ広告のために視覚的に（visually）ユニークなアニメーションロゴを作成するために雇われました。"
        }
    },
    // [0234]
    {
        id: 14,
        target: "number",
        category: "本番",
        stem: "Please refer to the product identification ________, which is printed in the upper right hand corner of the warranty.",
        options: ["number", "numbers", "numbered", "numbering"],
        correct: "number",
        explanations: {
            guide: "空格补充名词构成 product identification number（产品识别编号）这一复合名词，句意通顺。",
            family: "number (n.号码) | numbers (n.复数，号码) | numbered (v-ed过去式/过去分词，编号) | numbering (v-ing/动名词，编号)。",
            details: "the product identification ________, which is printed... 中关系代词 which 后的动词是 is，所以需要单数名词；复数形式数量不符，动词形式不能作中心词。",
            cn: "请参考保证书右上角的产品识别编号。",
            jp: "保証書の右上に印刷されている製品識別番号（number）を参照してください。"
        }
    },
    // [0235]
    {
        id: 15,
        target: "understandably",
        category: "本番",
        stem: "Residents were concerned about increased traffic and ________ so, considering the size of the housing project approved for their suburb.",
        options: ["understood", "understandable", "understandably", "understanding"],
        correct: "understandably",
        explanations: {
            guide: "so 在这里代替已经出现的形容词 concerned 作补语，空格要填修饰它的副词 understandably（合乎情理地）。suburb 表示“郊外”。",
            family: "understood (v-ed过去式/过去分词，理解) | understandable (adj.可以理解的) | understandably (adv.合乎情理地) | understanding (n./v-ing，理解)。",
            details: "were concerned about increased traffic and ________ so 中 so 相当于 so concerned，空格修饰这个补语需要副词；形容词、名词和过去分词不能修饰 so。",
            cn: "从获得许可的郊外住宅计划规模来看，居民们担心交通量的增长问题也是非常合乎情理的事情。",
            jp: "郊外で承認された住宅プロジェクトの規模を考えると、住民が交通量の増加を心配するのは当然（understandably）のことでした。"
        }
    },
    // [0236]
    {
        id: 16,
        target: "confidential",
        category: "本番",
        stem: "Any information about the impending merger with Sakura First Bank should be kept strictly ________.",
        options: ["confide", "confides", "confidential", "confidentially"],
        correct: "confidential",
        explanations: {
            guide: "keep 一般用于 keep O C 句型，本题宾语移到主语位置，空格需要作补语的形容词 confidential（机密的）。impending 表示“即将发生的”，merger 表示“合并”。",
            family: "confide (v.吐露) | confides (v.第三人称单数，吐露) | confidential (adj.机密的) | confidentially (adv.秘密地)。",
            details: "should be kept strictly ________ 中 strictly 修饰空格，空格整体作补语说明 information 的状态，需要形容词；副词不能作补语，动词形式也不成立。",
            cn: "与樱花第一银行即将合并的所有信息都应严格保密。",
            jp: "Sakura First Bankとの差し迫った合併に関する情報は、厳重に機密（confidential）に保たれるべきです。"
        }
    },
    // [0237]
    {
        id: 17,
        target: "worth",
        category: "本番",
        stem: "The Archeological Museum of New York is an inexpensive attraction that is not listed in major guidebooks but well ________ a visit.",
        options: ["worth", "worthy", "worthwhile", "worthless"],
        correct: "worth",
        explanations: {
            guide: "题干为 S is an attraction but (S is) ________ a visit，worth a visit 是形容词短语作补语。记住 be worth X 结构。",
            family: "worth (adj.值得……的) | worthy (adj.有价值的) | worthwhile (adj.值得做的) | worthless (adj.没有价值的)。",
            details: "but well ________ a visit 中 well 修饰空格，空格后直接接名词 a visit，只有 worth 能构成 be worth a visit；worthy 需接 of，worthwhile 和 worthless 不能这样带名词宾语。",
            cn: "虽然主流旅游指南中一般不会列出纽约考古学博物馆，但该博物馆是很有参观价值的观光胜地，而且价格便宜。",
            jp: "ニューヨークの考古学博物館は主要なガイドブックには載っていませんが、訪れる価値（worth）のある安価な名所です。"
        }
    },
    // [0238]
    {
        id: 18,
        target: "arguably",
        category: "本番",
        stem: "________ the most important invention of the last 60 years, computers are used in almost every aspect of our lives.",
        options: ["Argue", "Arguing", "Arguably", "Argument"],
        correct: "Arguably",
        explanations: {
            guide: "副词 Arguably（恐怕）放入空格后变为省略 Being 的分词结构，句意通顺。",
            family: "Argue (v.争论) | Arguing (v-ing/动名词，争论) | Arguably (adv.可以说/恐怕) | Argument (n.论点)。",
            details: "________ the most important invention... 中空格后是名词短语，整句主语是 computers；现在分词 Arguing 会变成主语 computers 在争论，句意不通，动词和名词也不能引导这个修饰成分。",
            cn: "要说这 60 年内最重要的发明，恐怕就是电脑了，如今我们的生活方方面面几乎都离不开它。",
            jp: "過去60年で最も重要な発明はおそらく（Arguably）コンピュータで、私たちの生活のほぼあらゆる面で使われています。"
        }
    },
    // [0239]
    {
        id: 19,
        target: "enclosed",
        category: "本番",
        stem: "________ with this letter is a survey, which should be returned using the self-addressed envelope also supplied.",
        options: ["Enclosed", "Enclose", "Enclosing", "Enclosure"],
        correct: "Enclosed",
        explanations: {
            guide: "原句为 A survey is enclosed with this letter，空格后的内容出现在句首，故为倒装句；survey 与 enclose 之间存在被动关系，选过去分词 Enclosed。",
            family: "Enclosed (adj./v-ed，随函附上的) | Enclose (v.附上) | Enclosing (v-ing/动名词，附上) | Enclosure (n.附件)。",
            details: "________ with this letter is a survey 中真正主语是 a survey，空格说明它被随函附上，需要过去分词；现在分词表示主动，名词 Enclosure 为可数名词需要冠词，动词原形不能作表语。",
            cn: "这份随信附上的调查问卷，应该需要用附在信内的回信信封寄回去。",
            jp: "この手紙に同封（Enclosed）されているのは調査票で、同封の返信用封筒を使って返送してください。"
        }
    },
    // [0240]
    {
        id: 20,
        target: "demonstrated",
        category: "本番",
        stem: "The Green Scholars Program offers undergraduate students who have a ________ interest in environmental issues an opportunity to attend the Oslo Green Forum.",
        options: ["demonstrate", "demonstrated", "demonstrating", "demonstration"],
        correct: "demonstrated",
        explanations: {
            guide: "空格位于冠词和名词之间，只能填可作形容词的分词；interest 与 demonstrate 之间是被动关系，选过去分词 demonstrated。",
            family: "demonstrate (v.明确表示) | demonstrated (adj./v-ed，表现出的) | demonstrating (v-ing/动名词，演示) | demonstration (n.示范表演)。",
            details: "have a ________ interest in environmental issues 中空格修饰 interest，兴趣是被表现出来的一方，需要过去分词；现在分词表示主动，动词和名词不能作定语修饰 interest。",
            cn: "“绿色学者”计划会为明显关注环境问题的大学生提供参加奥斯陆环境论坛的机会。",
            jp: "Green Scholars Programは、環境問題に明確な関心を示した（demonstrated）学部生に、オスロ・グリーン・フォーラムに参加する機会を提供します。"
        }
    }
];
