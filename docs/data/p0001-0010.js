// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0001-0010.js)
// 题目编号 0001-0010
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "donation",
        pos: "名",
        ipa: "/doʊˈneɪʃn/",
        cn: "捐赠，捐款；捐赠物",
        jp: "寄付、寄贈；寄付金",
        family: "donate / donating / donated / donations / donor",
        tips: "名词后缀 -tion 是典型的名词标识。作主语时注意与谓语动词的单复数一致：谓语为 are 时需用复数形式 donations。动名词 donating 作主语时视为单数。",
        desc: "Thank you for your donation."
    },
    {
        word: "extensive",
        pos: "形",
        ipa: "/ɪkˈstensɪv/",
        cn: "广泛的；详细的，全面的",
        jp: "広範囲の；詳細な、全面的な",
        family: "extend / extensive / extensively / extension",
        tips: "形容词后缀 -ive。常见结构为“冠词 + 空格 + 名词”，空格处填修饰名词的形容词。注意不要与副词 extensively（广泛地）和名词 extension（延伸、延期）混淆。",
        desc: "She has extensive experience."
    },
    {
        word: "agreeable",
        pos: "形",
        ipa: "/əˈɡriːəbl/",
        cn: "舒适的，惬意的；令人愉快的",
        jp: "心地よい、快適な；気持ちのよい",
        family: "agree / agreement / agreeably / disagreeable",
        tips: "托业词性题高频形容词后缀 -able。常出现在 “be 动词 + 副词（如 very）+ 空格” 结构中作表语/补语。注意不要与名词 agreement（同意、协议）混淆。",
        desc: "We had an agreeable chat."
    },
    {
        word: "entry",
        pos: "名",
        ipa: "/ˈentri/",
        cn: "参赛作品；进入，入口；条目",
        jp: "応募作品、出展作；入場、入り口；項目",
        family: "enter / entered / entering / entries",
        tips: "在比赛或抽奖语境中，entry 为可数名词，意为“参赛作品/报名表”，常以复数形式 entries 出现并作主语或宾语。",
        desc: "My entry won first prize."
    },
    {
        word: "legislation",
        pos: "名",
        ipa: "/ˌledʒɪsˈleɪʃn/",
        cn: "法律，法规；立法",
        jp: "法律、法令、法規；立法",
        family: "legislate / legislative / legislator",
        tips: "不可数名词，后缀 -tion 是典型的名词标识。托业常见搭配：approve legislation（批准法令）、pass legislation（通过法规）。",
        desc: "The new legislation starts next month."
    },
    {
        word: "open",
        pos: "動/形",
        ipa: "/ˈoʊpən/",
        cn: "开始，开幕；打开；营业的",
        jp: "始まる、開会する；開く；営業している",
        family: "opened / opening / opener",
        tips: "除“打开”外，在商务活动语境中常作不及物动词表示“（典礼、会议等）开始/开幕”，常与介词 with 连用（open with a speech）。",
        desc: "The store opens at 9 A.M."
    },
    {
        word: "particularly",
        pos: "副",
        ipa: "/pərˈtɪkjələrli/",
        cn: "特别地，尤其",
        jp: "特に、とりわけ",
        family: "particular / particularity / particulars",
        tips: "托业词性题高频副词。常见句式为 “be 动词 + 副词 + 形容词”，用来加强后面形容词（如 good、helpful）的语气。",
        desc: "This soup is particularly good."
    },
    {
        word: "addition",
        pos: "名",
        ipa: "/əˈdɪʃn/",
        cn: "新增，追加；添加物",
        jp: "追加、増設；加わるもの",
        family: "add / added / additive / additional",
        tips: "常见结构为 “the + 名词 + of”，此处应选表示“增设/加入”的 addition。注意区分名词 additive（食品或化学添加剂）。",
        desc: "The garden is a nice addition."
    },
    {
        word: "promptly",
        pos: "副",
        ipa: "/ˈprɑːmptli/",
        cn: "准时地；迅速地，立即",
        jp: "きっかり、時間通りに；迅速に、直ちに",
        family: "prompt / prompted / promptness",
        tips: "常用来修饰动作动词或紧接其后的时间点（如 start promptly at 10 A.M.），表示“准时、分毫不差”。",
        desc: "She answered the email promptly."
    },
    {
        word: "emphatically",
        pos: "副",
        ipa: "/ɪmˈfætɪkli/",
        cn: "断然地，有力地，强调地",
        jp: "きっぱりと、断固として、強く",
        family: "emphasize / emphatic / emphasis",
        tips: "托业高频位置考点：“主语 (S) + 副词 + 谓语动词 (V)”。常与 deny（否认）、refuse（拒绝）、state（声明）等动词搭配。",
        desc: "He emphatically said no."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0001]
    {
        id: 1,
        target: "donation",
        category: "練習",
        stem: "________ to a charity is a good way to help people in need, even if the amount is small.",
        options: ["Donations", "Donate", "Donating", "Donated"],
        correct: "Donating",
        explanations: {
            guide: "句首空格后接介词短语和系动词 is，先看空格在句中作什么成分。能作主语、表示“捐赠这件事”的是动名词 Donating。",
            family: "Donations (n.复数，捐赠/捐款) | Donate (v.捐赠) | Donating (v-ing/动名词，捐赠) | Donated (v-ed过去式/过去分词)。",
            details: "空格在句首，to a charity 是修饰语，谓语是单数 is，说明主语被看作一件事，需要动名词作主语。动词原形和过去式不能作主语；复数名词与单数 is 数不一致。故选 Donating。",
            cn: "向慈善机构捐赠是帮助有需要的人的好方法，即使金额很小。",
            jp: "慈善団体への寄付（Donating）は、金額が少なくても困っている人を助けるよい方法です。"
        }
    },
    // [0002]
    {
        id: 2,
        target: "extensive",
        category: "練習",
        stem: "The ________ of the application deadline gave students two more weeks to prepare their documents.",
        options: ["extend", "extensively", "extensive", "extension"],
        correct: "extension",
        explanations: {
            guide: "“the + 空格 + of” 是名词位置的信号，先确认空格是主语的中心词。表示“延期”的名词 extension 符合句意。",
            family: "extend (v.延伸/扩大) | extensively (adv.广泛地) | extensive (adj.广泛的/详细的) | extension (n.延伸/延期)。",
            details: "空格被 the 和 of 夹住，整个短语作主语、谓语是 gave，中心词必须是名词。动词、副词、形容词都不能被 the … of 包住作中心词。故选 extension（延期）。",
            cn: "申请截止日期的延期给了学生两周多的时间准备文件。",
            jp: "申請期限の延長（extension）により、学生は書類を準備する時間がさらに2週間得られました。"
        }
    },
    // [0003]
    {
        id: 3,
        target: "agreeable",
        category: "練習",
        stem: "After several rounds of talks, the two companies finally reached an ________ on the price and delivery schedule.",
        options: ["agreeable", "agreement", "agreeably", "agree"],
        correct: "agreement",
        explanations: {
            guide: "reach an … on … 中空格是动词的宾语中心词，需要名词。表示“协议”的 agreement 与谈判语境相符。",
            family: "agreeable (adj.舒适的/惬意的) | agreement (n.协议/同意) | agreeably (adv.惬意地/愉快地) | agree (v.同意)。",
            details: "reached 是及物动词，后面 an ________ on … 是宾语，an 后面必须接名词中心词。形容词、副词、动词都不能跟在 an 后面充当宾语。故选 agreement。",
            cn: "经过几轮谈判后，两家公司终于就价格和交货时间达成了协议。",
            jp: "数回の協議の末、両社は価格と納期についてようやく合意（agreement）に達しました。"
        }
    },
    // [0004]
    {
        id: 4,
        target: "entry",
        category: "練習",
        stem: "Before ________ the examination room, candidates must turn off their phones and leave their bags outside.",
        options: ["Entries", "Entering", "Entered", "Enter"],
        correct: "Entering",
        explanations: {
            guide: "before 后面没有主语时，常接动名词构成时间状语。表示“进入”的 Entering 符合结构。",
            family: "Entries (n.复数，参赛作品/条目) | Entering (v-ing/动名词，进入) | Entered (v-ed过去式/过去分词) | Enter (v.进入/报名)。",
            details: "Before 后直接接空格和宾语 the examination room，没有新主语，所以需要动名词。动词原形和过去式缺少主语不能成立；名词放在此处也无法带宾语。故选 Entering。",
            cn: "进入考场前，考生必须关掉手机，把包留在外面。",
            jp: "試験室に入る（Entering）前に、受験者は携帯電話の電源を切り、かばんを外に置かなければなりません。"
        }
    },
    // [0005]
    {
        id: 5,
        target: "legislation",
        category: "練習",
        stem: "The city council ________ on public safety issues every year, although the mayor can veto its decisions.",
        options: ["legislate", "legislates", "legislated", "legislation"],
        correct: "legislates",
        explanations: {
            guide: "主语是单数、句中有 every year 时，谓语要用第三人称单数现在时。legislates 表示“立法”。",
            family: "legislate (v.立法/制定法律) | legislates (v.第三人称单数) | legislated (v-ed过去式/过去分词) | legislation (n.法规/法律)。",
            details: "主语 The city council 是单数，every year 表示习惯性动作，空格又是全句谓语，需要第三人称单数动词。原形与单数主语不一致，过去式与 every year 的现在习惯冲突，名词则使句子没有谓语。故选 legislates。",
            cn: "市议会每年都会就公共安全问题立法，尽管市长可以否决其决定。",
            jp: "市議会は毎年公共の安全に関する立法を行います（legislates）が、市長はその決定を拒否できます。"
        }
    },
    // [0006]
    {
        id: 6,
        target: "open",
        category: "練習",
        stem: "The ________ speech, given by the company president, set the tone for the two-day conference.",
        options: ["opening", "opener", "to open", "opened"],
        correct: "opening",
        explanations: {
            guide: "空格后是名词 speech，先判断空格是修饰语还是中心词。opening speech 是“开场致辞”的固定说法。",
            family: "opening (n.开幕/职位空缺; adj.开场的) | opener (n.开罐器/开场者) | to open (不定式，打开/开始) | opened (v-ed过去式，开始/打开)。",
            details: "The ________ speech 整体作主语，speech 已是中心词，空格只需作定语修饰 speech，且语义是“开场的”。表示工具或人的名词、不定式、过去式放在 the 与 speech 之间都无法构成自然的定语。故选 opening。",
            cn: "公司总裁所作的开场致辞为为期两天的会议定下了基调。",
            jp: "社長による開会の（opening）挨拶が、2日間の会議の雰囲気を決めました。"
        }
    },
    // [0007]
    {
        id: 7,
        target: "particularly",
        category: "練習",
        stem: "Please pay ________ attention to the deadline, because late applications will not be accepted for any reason.",
        options: ["particularity", "particular", "particularly", "particulars"],
        correct: "particular",
        explanations: {
            guide: "pay … attention to … 是固定搭配，空格修饰名词 attention，需要形容词。particular attention 意为“特别注意”。",
            family: "particularity (n.特殊性) | particular (adj.特别的; n.详情) | particularly (adv.特别地/尤其) | particulars (n.复数，细节/详情)。",
            details: "attention 是名词中心词，空格在动词 pay 和 attention 之间作定语，必须用形容词。副词不能直接修饰名词，两个名词形式也无法与 attention 构成搭配。故选 particular。",
            cn: "请特别注意截止日期，因为迟交的申请无论出于什么原因都不会被接受。",
            jp: "遅れた申請はいかなる理由でも受け付けられないため、締め切りに特に（particular）注意してください。"
        }
    },
    // [0008]
    {
        id: 8,
        target: "addition",
        category: "練習",
        stem: "The new library wing, a welcome ________ to the campus, will open to students next spring.",
        options: ["addition", "add", "additive", "added"],
        correct: "addition",
        explanations: {
            guide: "逗号之间的 a welcome … to … 是同位语，中心词需要名词。addition to 表示“新增部分”。",
            family: "addition (n.新增/追加) | add (v.添加/增加) | additive (n.添加剂/添加物; adj.添加的) | added (v-ed过去式/过去分词)。",
            details: "a welcome ________ to the campus 是插入的同位语，冠词和形容词后面需要名词中心词，且指校园的新增建筑。表示添加剂的名词与建筑语义不合，动词形式不能作同位语中心词。故选 addition。",
            cn: "新建的图书馆侧翼是校园里受欢迎的新增建筑，将于明年春天向学生开放。",
            jp: "新しい図書館棟はキャンパスへの歓迎すべき追加（addition）で、来春学生に開放されます。"
        }
    },
    // [0009]
    {
        id: 9,
        target: "promptly",
        category: "練習",
        stem: "Rising rent prices may ________ many young workers to move to smaller cities where living costs are lower.",
        options: ["prompt", "prompted", "promptness", "promptly"],
        correct: "prompt",
        explanations: {
            guide: "may 后面接动词原形，prompt somebody to do 表示“促使某人做某事”。",
            family: "prompt (adj.迅速的/准时的; v.促使) | prompted (v-ed过去式/过去分词) | promptness (n.准时/敏捷) | promptly (adv.准时地/迅速地)。",
            details: "空格在情态动词 may 之后、宾语 many young workers 之前，是谓语动词位置，必须用原形，且 prompt … to move 构成“促使……搬家”的结构。过去式、名词、副词都不能跟在 may 后作谓语。故选 prompt。",
            cn: "房租上涨可能会促使许多年轻劳动者搬到生活成本更低的小城市。",
            jp: "家賃の上昇により、多くの若い労働者が生活費の安い小さな都市へ移るよう促される（prompt）かもしれません。"
        }
    },
    // [0010]
    {
        id: 10,
        target: "emphatically",
        category: "練習",
        stem: "Unlike the old course, the new program puts special ________ on speaking practice rather than on memorizing grammar rules.",
        options: ["emphatic", "emphatically", "emphasized", "emphasis"],
        correct: "emphasis",
        explanations: {
            guide: "put emphasis on … 是固定搭配，空格是动词 puts 的宾语中心词，需要名词 emphasis。",
            family: "emphatic (adj.坚决的/有力的) | emphatically (adv.断然地/有力地) | emphasized (v-ed过去式/过去分词，强调) | emphasis (n.强调/重点)。",
            details: "puts special ________ on … 中，special 是定语、on … 是介词短语，中间缺名词宾语。形容词、副词、动词过去式都不能被 special 修饰并作 puts 的宾语。故选 emphasis（重点）。",
            cn: "与旧课程不同，新课程把重点放在口语练习上，而不是背诵语法规则上。",
            jp: "旧コースとは異なり、新プログラムは文法規則の暗記よりも会話練習に重点（emphasis）を置いています。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0001]
    {
        id: 11,
        target: "donation",
        category: "本番",
        stem: "________ to the Queensland Museum from local residents and corporations are welcome but entirely optional.",
        options: ["Donate", "Donating", "Donated", "Donations"],
        correct: "Donations",
        explanations: {
            guide: "开头的空格处为主语，to...corporations 为主语的修饰语，谓语动词是 are。也就是说，空格处需要填上充当主语的复数形式的名词。因此，正确答案为 Donations。",
            family: "Donate (v.捐赠) | Donating (v-ing/动名词，捐赠) | Donated (v-ed过去式/过去分词) | Donations (n.复数，捐赠/捐款)。",
            details: "空格在句首，to … corporations 是主语的修饰语，谓语是复数 are，所以主语中心词必须是复数名词。动名词作主语时看作单数，与 are 不一致；动词原形和过去式不能作主语。故选 Donations。",
            cn: "欢迎当地居民和企业对于昆士兰博物馆的捐赠，但捐赠完全是自愿的。",
            jp: "地元住民や企業からクイーンズランド博物館への寄付（Donations）は歓迎されますが、完全に任意です。"
        }
    },
    // [0002]
    {
        id: 12,
        target: "extensive",
        category: "本番",
        stem: "Roux Corporation conducted an ________ analysis on its new product by surveying its customers.",
        options: ["extend", "extensive", "extensively", "extension"],
        correct: "extensive",
        explanations: {
            guide: "该句的主语 (S) 为 Roux Corporation，谓语动词 (V) 为 conducted，宾语 (O) 为 analysis。句子不缺少要素，空格处缺少的是修饰语。这里是“冠词 ________ 名词”的形式，空格处修饰紧跟其后的名词 analysis。由于修饰名词的是形容词，所以 extensive（广泛的，详细的）是正确答案。",
            family: "extend (v.延伸/扩大) | extensive (adj.广泛的/详细的) | extensively (adv.广泛地) | extension (n.延伸/延期)。",
            details: "conducted 的宾语是 analysis，空格夹在冠词 an 与名词 analysis 之间，只能作定语修饰 analysis，需要形容词。副词不能直接修饰名词，动词和名词放在此处会使宾语结构断裂。故选 extensive。",
            cn: "Roux 公司通过调查其客户，对其新产品进行了一项详细的分析。",
            jp: "ルークス社は顧客へのアンケート調査を通じて、自社の新製品について詳細な（extensive）分析を行いました。"
        }
    },
    // [0003]
    {
        id: 13,
        target: "agreeable",
        category: "本番",
        stem: "The weather in Merizo is very ________ year-round, though there are showers almost daily from December through March.",
        options: ["agreeable", "agree", "agreement", "agreeably"],
        correct: "agreeable",
        explanations: {
            guide: "“be 动词 + 副词”的空格处应填作为补语的形容词。带形容词词尾 -able 的 agreeable（惬意的）是正确答案。",
            family: "agreeable (adj.舒适的/惬意的) | agree (v.同意) | agreement (n.协议/同意) | agreeably (adv.惬意地/愉快地)。",
            details: "is very ________ year-round 中，very 只能修饰形容词，空格又作系动词的补语，需要形容词。名词不被 very 修饰且与天气语义不合，动词和副词不能作补语；句末 year-round 在此作副词。故选 agreeable。",
            cn: "梅里佐全年的天气都十分惬意，虽然从12月到3月几乎每天都有阵雨。",
            jp: "メリゾの天気は1年を通してとても快適（agreeable）ですが、12月から3月まではほぼ毎日通り雨があります。"
        }
    },
    // [0004]
    {
        id: 14,
        target: "entry",
        category: "本番",
        stem: "________ for the competition should be submitted by November 28 at the latest.",
        options: ["Enter", "Entered", "Entering", "Entries"],
        correct: "Entries",
        explanations: {
            guide: "should be submitted 是全句主干，空格处需要句子的主语。能作主语的是名词，表示“参赛作品”的 Entries 是正确答案。",
            family: "Enter (v.进入/报名) | Entered (v-ed过去式/过去分词) | Entering (v-ing/动名词，进入) | Entries (n.复数，参赛作品/条目)。",
            details: "空格后是 for the competition 和谓语 should be submitted，句子缺主语，且被提交的是作品，需要复数名词。动名词作主语会变成“进入应当被提交”，语义不通；动词形式不能作主语。故选 Entries。",
            cn: "参加比赛的作品，最迟应在11月28日前提交。",
            jp: "コンテストの応募作品（Entries）は、遅くとも11月28日までに提出されるべきです。"
        }
    },
    // [0005]
    {
        id: 15,
        target: "legislation",
        category: "本番",
        stem: "Creek County approved ________ to create a transportation council, which will coordinate the planning of new roads and tunnels.",
        options: ["legislation", "legislate", "legislated", "legislates"],
        correct: "legislation",
        explanations: {
            guide: "主语是 Creek County，谓语动词是 approved（批准），空格处需要作宾语的名词。带名词词尾 -tion 的 legislation（法律/法令）是正确答案。",
            family: "legislation (n.法规/法律) | legislate (v.立法/制定法律) | legislated (v-ed过去式/过去分词) | legislates (v.第三人称单数)。",
            details: "approved 是及物动词，空格后 to create … 是目的状语，空格本身作宾语，需要名词，approve legislation 是“批准法令”的搭配。动词的各种形式都不能作宾语。故选 legislation。",
            cn: "克里克县批准了设立协调新道路和隧道规划的交通委员会的法令。",
            jp: "クリーク郡は、新しい道路やトンネルの計画を調整する交通評議会を設立するための法律（legislation）を承認しました。"
        }
    },
    // [0006]
    {
        id: 16,
        target: "open",
        category: "本番",
        stem: "The award ceremony ________ with a speech by the Chief Executive Officer, Harry Robinson.",
        options: ["opening", "to open", "opener", "opened"],
        correct: "opened",
        explanations: {
            guide: "主语是 The award ceremony（颁奖典礼），空格处缺少谓语动词，填动词 open 的过去式 opened。",
            family: "opening (n.开幕/职位空缺; adj.开场的) | to open (不定式，打开/开始) | opener (n.开罐器/开场者) | opened (v-ed过去式，开始/打开)。",
            details: "主语 The award ceremony 后缺谓语，with a speech 是伴随状语，需要动词过去式作谓语。名词、不定式都不能单独作谓语；opener 指开罐器等工具，与典礼语义不合。故选 opened。",
            cn: "颁奖典礼在首席执行官哈里·罗宾逊的演讲中开始了。",
            jp: "授賞式は、最高経営責任者（CEO）のハリー・ロビンソン氏のスピーチで始まりました（opened）。"
        }
    },
    // [0007]
    {
        id: 17,
        target: "particularly",
        category: "本番",
        stem: "The ensemble's performance was ________ impressive because they decided to enter the contest at the last minute.",
        options: ["particular", "particularity", "particulars", "particularly"],
        correct: "particularly",
        explanations: {
            guide: "空格前是 was，后面是作补语的形容词 impressive，SVC 要素完整，空格处应填修饰语。修饰形容词的是副词 particularly（特别地）。",
            family: "particular (adj.特别的; n.详情) | particularity (n.特殊性) | particulars (n.复数，细节/详情) | particularly (adv.特别地/尤其)。",
            details: "was ________ impressive 中主系表已完整，impressive 是补语形容词，空格只能作修饰它的状语，需要副词。形容词和名词都不能修饰另一个形容词。故选 particularly。",
            cn: "那个乐团的演奏令人印象非常深刻，因为他们在最后一刻才决定参加比赛。",
            jp: "そのアンサンブルの演奏は、土壇場でコンテストへの参加を決めたにもかかわらず、特に（particularly）印象的でした。"
        }
    },
    // [0008]
    {
        id: 18,
        target: "addition",
        category: "本番",
        stem: "Ogawara Electronics is going to relocate its corporate headquarters to a larger facility in order to accommodate the ________ of a legal department.",
        options: ["additive", "addition", "added", "add"],
        correct: "addition",
        explanations: {
            guide: "空格前有冠词 the，后面有“of + 名词”修饰语，因此应填名词。带名词词尾 -tion 的 addition（追加/增设）是正确答案。",
            family: "additive (n.添加剂/添加物; adj.添加的) | addition (n.新增/追加) | added (v-ed过去式/过去分词) | add (v.添加/增加)。",
            details: "空格夹在冠词 the 与 of a legal department 之间，是名词中心词的位置，且语义是法务部的“增设”。表示添加剂的名词与部门语义不合，动词形式不能置于 the … of 结构中。故选 addition。",
            cn: "Ogawara 电器为了容纳增设的法务部，要将其公司总办事处搬迁至更大的办公地点。",
            jp: "大河原電機は、法務部の新設（addition）に対応するために、本社をより大きな施設へ移転する予定です。"
        }
    },
    // [0009]
    {
        id: 19,
        target: "promptly",
        category: "本番",
        stem: "The shareholders meeting will begin ________ at 2 P.M., so all presenters should be well prepared by that time.",
        options: ["prompt", "prompted", "promptly", "promptness"],
        correct: "promptly",
        explanations: {
            guide: "排除空格后 will begin at 2 P.M. 句子成立，空格处应填修饰语。修饰时间点 at 2 P.M. 表示“恰好在2点”的是副词 promptly。",
            family: "prompt (adj.迅速的/准时的; v.促使) | prompted (v-ed过去式/过去分词) | promptly (adv.准时地/迅速地) | promptness (n.准时/敏捷)。",
            details: "去掉空格后 will begin at 2 P.M. 已完整，空格是修饰 begin 和时间点的状语，需要副词表示“准时”。形容词、名词、过去式都不能在此作状语；prompt 多作形容词“迅速的”或动词“催促”。故选 promptly。",
            cn: "股东大会将在下午2点准时召开，所有发言的人都要在此之前做好准备。",
            jp: "株主総会は午後2時ちょうど（promptly）に始まるため、すべての発表者はその時間までに十分な準備をしておくべきです。"
        }
    },
    // [0010]
    {
        id: 20,
        target: "emphatically",
        category: "本番",
        stem: "During yesterday's press conference, Mr. Shimura ________ denied that the company would acquire Seattle-based White Corporation.",
        options: ["emphasized", "emphatic", "emphatically", "emphasis"],
        correct: "emphatically",
        explanations: {
            guide: "排除空格后 Mr. Shimura denied ... 句子成立，空格处应填修饰语。在 SV 中间修饰动词 denied（否认）的是副词 emphatically（有力地/断然地）。",
            family: "emphasized (v-ed过去式/过去分词，强调) | emphatic (adj.坚决的/有力的) | emphatically (adv.断然地/有力地) | emphasis (n.强调/重点)。",
            details: "Mr. Shimura denied … 主谓已完整，空格插在主语与谓语之间，只能作修饰 denied 的状语，需要副词。再插入一个动词、形容词或名词都会使主谓结构断裂。故选 emphatically。",
            cn: "在昨天的记者会上，志村先生断然否认公司会收购总部位于西雅图的 White 集团。",
            jp: "昨日の記者会見で、志村氏は同社がシアトルを拠点とするホワイト社を買収するという話をきっぱりと（emphatically）否定しました。"
        }
    }
];
