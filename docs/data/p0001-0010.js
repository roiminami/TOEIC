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
        stem: "________ to the local library are always welcome.",
        options: ["Donations", "Donate", "Donating", "Donated"],
        correct: "Donations",
        explanations: {
            guide: "空格位于句首，后面是谓语动词 are，空格处需要作主语的复数名词，选 Donations（捐赠）。",
            family: "Donations (n.复数，捐赠/捐款) | Donate (v.捐赠) | Donating (v-ing/动名词，捐赠) | Donated (v-ed过去式/过去分词)。",
            details: "Donate 为动词原形，Donated 为过去式/过去分词，均不能作主语。动名词 Donating 作主语时视为单数，与复数谓语 are 不一致。",
            cn: "对当地图书馆的捐赠总是受欢迎的。",
            jp: "地元の図書館への寄付（Donations）はいつでも歓迎されます。"
        }
    },
    // [0002]
    {
        id: 2,
        target: "extensive",
        category: "練習",
        stem: "The team did an ________ study of the market.",
        options: ["extend", "extensively", "extensive", "extension"],
        correct: "extensive",
        explanations: {
            guide: "空格处于冠词 an 与名词 study 之间，需要填入修饰名词的形容词，选 extensive（详细的/全面的）。",
            family: "extend (v.延伸/扩大) | extensively (adv.广泛地) | extensive (adj.广泛的/详细的) | extension (n.延伸/延期)。",
            details: "副词 extensively 不能直接修饰名词 study；名词 extension 与 study 搭配语义不通；动词 extend 不能置于冠词与名词之间。",
            cn: "该团队对市场做了一项全面的研究。",
            jp: "そのチームは市場について詳細な（extensive）調査を行いました。"
        }
    },
    // [0003]
    {
        id: 3,
        target: "agreeable",
        category: "練習",
        stem: "Our stay at the seaside hotel was very ________.",
        options: ["agreement", "agreeable", "agreeably", "agree"],
        correct: "agreeable",
        explanations: {
            guide: "“be 动词 + very + 空格”结构需要形容词作表语/补语。带形容词后缀 -able 的 agreeable（舒适的、愉快的）为正确答案。",
            family: "agreement (n.协议/同意) | agreeable (adj.舒适的/惬意的) | agreeably (adv.惬意地/愉快地) | agree (v.同意)。",
            details: "副词 very 修饰形容词，不能修饰名词 agreement，也不能接动词 agree；副词 agreeably 不能直接作系动词 was 的表语。",
            cn: "我们在海边酒店的住宿非常愉快。",
            jp: "海辺のホテルでの滞在はとても快適（agreeable）でした。"
        }
    },
    // [0004]
    {
        id: 4,
        target: "entry",
        category: "練習",
        stem: "________ for the art contest are displayed in the main hall.",
        options: ["Entries", "Entering", "Entered", "Enter"],
        correct: "Entries",
        explanations: {
            guide: "句中谓语为复数形式 are displayed，空格处需要复数名词作主语，选表示“参赛作品”的 Entries。",
            family: "Entries (n.复数，参赛作品/条目) | Entering (v-ing/动名词，进入) | Entered (v-ed过去式/过去分词) | Enter (v.进入/报名)。",
            details: "Enter 为动词原形，Entered 为过去式/过去分词，均不能作主语。动名词 Entering 作主语时谓语需用单数，且“进入被展示”语义不通。",
            cn: "艺术比赛的参赛作品在大厅展出。",
            jp: "アートコンテストの応募作品（Entries）はメインホールに展示されています。"
        }
    },
    // [0005]
    {
        id: 5,
        target: "legislation",
        category: "練習",
        stem: "The city council passed new ________ to improve public safety.",
        options: ["legislate", "legislates", "legislated", "legislation"],
        correct: "legislation",
        explanations: {
            guide: "空格前有及物动词 passed 和形容词 new，需要填入名词作宾语。带名词后缀 -tion 的 legislation（法规）正确。",
            family: "legislate (v.立法/制定法律) | legislates (v.第三人称单数) | legislated (v-ed过去式/过去分词) | legislation (n.法规/法律)。",
            details: "形容词 new 后面必须接名词。其余三项均为动词的不同形式，不能作 passed 的宾语。",
            cn: "市议会通过了改善公共安全的新法规。",
            jp: "市議会は公共の安全を改善するための新しい法律（legislation）を可決しました。"
        }
    },
    // [0006]
    {
        id: 6,
        target: "open",
        category: "練習",
        stem: "The new coffee shop ________ yesterday morning at 8:00.",
        options: ["opened", "opener", "to open", "opening"],
        correct: "opened",
        explanations: {
            guide: "主语为 The new coffee shop，句子缺少谓语动词；句尾有过去时间状语 yesterday morning，故选动词过去式 opened。",
            family: "opened (v-ed过去式，开始/打开) | opener (n.开罐器/开场者) | to open (不定式，打开/开始) | opening (n.开幕/职位空缺; adj.开场的)。",
            details: "opening 与 to open 均不能单独作句子的谓语动词；opener 为名词（开罐器等），同样导致句子缺少谓语。",
            cn: "这家新咖啡店于昨天早上八点开业了。",
            jp: "新しいコーヒーショップは昨日午前8時にオープン（opened）しました。"
        }
    },
    // [0007]
    {
        id: 7,
        target: "particularly",
        category: "練習",
        stem: "The customer service at the store was ________ helpful.",
        options: ["particularity", "particular", "particularly", "particulars"],
        correct: "particularly",
        explanations: {
            guide: "主系表结构（was helpful）已完整，空格处需要副词修饰形容词 helpful，选 particularly（特别地）。",
            family: "particularity (n.特殊性) | particular (adj.特别的; n.详情) | particularly (adv.特别地/尤其) | particulars (n.复数，细节/详情)。",
            details: "形容词和名词都不能用来修饰另一个形容词 helpful，只有副词 particularly 符合“be 动词 + 副词 + 形容词”的句式。",
            cn: "这家店的客服特别有帮助。",
            jp: "その店のカスタマーサービスは特に（particularly）親切で役に立ちました。"
        }
    },
    // [0008]
    {
        id: 8,
        target: "addition",
        category: "練習",
        stem: "Everyone in the office welcomed the ________ of a new team member.",
        options: ["addition", "add", "additive", "added"],
        correct: "addition",
        explanations: {
            guide: "空格处于定冠词 the 与介词 of 之间，需要填入名词。结合句意表示“新成员的加入”，选 addition。",
            family: "addition (n.新增/追加) | add (v.添加/增加) | additive (n.添加剂/添加物; adj.添加的) | added (v-ed过去式/过去分词)。",
            details: "additive 虽为名词，但多指“添加剂”，与团队成员搭配语义不符；add 为动词原形，added 为过去式/过去分词，均不能直接置于 the ___ of 结构中。",
            cn: "办公室里的每个人都欢迎新团队成员的加入。",
            jp: "オフィスの全員が、新しいチームメンバーの加入（addition）を歓迎しました。"
        }
    },
    // [0009]
    {
        id: 9,
        target: "promptly",
        category: "練習",
        stem: "The morning train always leaves ________ at 7:30.",
        options: ["prompt", "prompted", "promptness", "promptly"],
        correct: "promptly",
        explanations: {
            guide: "去掉空格后句子完整（leaves at 7:30），需要副词修饰动词 leaves 及时间点 at 7:30，选 promptly（准时地）。",
            family: "prompt (adj.迅速的/准时的; v.促使) | prompted (v-ed过去式/过去分词) | promptness (n.准时/敏捷) | promptly (adv.准时地/迅速地)。",
            details: "prompt 为形容词或动词，不能修饰实义动词 leaves；prompted 为动词形式；名词 promptness 不能充当此处的状态修饰语。",
            cn: "早班火车总是在七点半准时发车。",
            jp: "朝の電車はいつも7時30分きっかり（promptly）に出発します。"
        }
    },
    // [0010]
    {
        id: 10,
        target: "emphatically",
        category: "練習",
        stem: "The manager ________ refused to change the delivery date.",
        options: ["emphatic", "emphatically", "emphasized", "emphasis"],
        correct: "emphatically",
        explanations: {
            guide: "主谓结构 The manager refused 已完整，在主语与动词之间需要填入副词修饰动词 refused，选 emphatically（断然地/坚决地）。",
            family: "emphatic (adj.坚决的/有力的) | emphatically (adv.断然地/有力地) | emphasized (v-ed过去式/过去分词，强调) | emphasis (n.强调/重点)。",
            details: "主语和谓语动词之间不可直接插入另一个动词（emphasized）、形容词（emphatic）或名词（emphasis）。",
            cn: "经理断然拒绝更改交货日期。",
            jp: "マネージャーは納期を変更することをきっぱりと（emphatically）拒否しました。"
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
            details: "Donating 也可以作为动名词发挥名词的作用，但由于看作单数，和谓语动词 are 的形式不一致。Donate 为动词原形，Donated 是其过去式/过去分词，两者都不能作为主语。",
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
            details: "extend 是动词，extensively 是副词，extension 是名词。extensively 虽然也是修饰语，但副词修饰名词以外的其他词类及句子。",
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
            details: "名词 agreement（同意）虽然也可作补语，但与句意不符，且不被副词 very 修饰；动词 agree 和副词 agreeably 都不能作补语。空格后的 year-round 在此为副词。",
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
            details: "Enter 是动词，Entered 是其过去式/过去分词，都不能作主语。Entering 若当作动名词“进入”，句意会变成“进入应当被提交”，明显语义不通。",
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
            details: "approve legislation 意为“批准法律”。legislate 是动词“立法”，legislated 是其过去式/过去分词，legislates 是第三人称单数现在时，都不能作宾语。",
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
            details: "opening 常用于 a job opening（名词）或 the opening speech（形容词）中；to open 是不定式；opener 是名词，指用来打开罐头或信封的工具。",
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
            details: "“be 动词 ___ 形容词”是词性题中高频出现、答案通常为副词的句式。particular 为形容词或名词，particularity 和 particulars 均为名词。",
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
            details: "“冠词 ___ 介词”中间填名词的模式非常常见。additive 是表示“添加剂（食品等）”的名词，与句意不符；add 是动词，added 是其过去式/过去分词。",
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
            details: "prompt 常作形容词“迅速的”或动词“催促”；prompted 为过去式/过去分词；名词 promptness 若看作 begin 的宾语则句意不通。",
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
            details: "SV 之间填副词是词性题的常见题型。emphasized 是动词 emphasize 的过去式/过去分词，emphatic 是形容词，emphasis 是名词。",
            cn: "在昨天的记者会上，志村先生断然否认公司会收购总部位于西雅图的 White 集团。",
            jp: "昨日の記者会見で、志村氏は同社がシアトルを拠点とするホワイト社を買収するという話をきっぱりと（emphatically）否定しました。"
        }
    }
];
