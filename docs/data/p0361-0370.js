// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0361-0370.js)
// 题目编号 0361-0370
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "order",
        pos: "动",
        ipa: "/ˈɔːrdər/",
        cn: "订购；命令",
        jp: "注文する；命じる",
        family: "orders / ordered / ordering",
        tips: "主语是第三人称单数且表示习惯行为时，谓语用 orders；主语复数或 I/you 时用 order。on the third Friday of each month 是习惯行为的时间标志。",
        desc: "Please order lunch for the meeting."
    },
    {
        word: "drop",
        pos: "动",
        ipa: "/drɑːp/",
        cn: "顺便拜访；落下",
        jp: "立ち寄る；落ちる",
        family: "drops / dropped / dropping",
        tips: "drop by 表示“顺便拜访”，主语是访问的一方，用主动语态；Yesterday morning 等过去时间标志要求过去时 dropped。",
        desc: "I will drop by your office tomorrow."
    },
    {
        word: "relocate",
        pos: "动",
        ipa: "/ˌriːˈloʊkeɪt/",
        cn: "搬迁，迁移",
        jp: "移転する",
        family: "relocates / relocated / relocating",
        tips: "relocate 可作不及物动词表示“搬迁”，也可作及物动词表示“使迁移”；next spring 等将来时间标志用 will relocate。",
        desc: "Our office will relocate next year."
    },
    {
        word: "rise",
        pos: "动",
        ipa: "/raɪz/",
        cn: "上涨，上升",
        jp: "上がる、上昇する",
        family: "rises / rose / rising",
        tips: "rise 是不及物动词，价格“上涨”用 rise；raise 是及物动词，表示“提高”。in the next twelve months 表示将来，用 will rise。",
        desc: "Prices rose last month."
    },
    {
        word: "excited",
        pos: "形",
        ipa: "/ɪkˈsaɪtɪd/",
        cn: "兴奋的，激动的",
        jp: "興奮している、わくわくしている",
        family: "excite / exciting / excitement",
        tips: "人感到兴奋用 excited，事物令人兴奋用 exciting。be excited about 表示“对……感到兴奋”。",
        desc: "I am excited about the trip."
    },
    {
        word: "give",
        pos: "动",
        ipa: "/ɡɪv/",
        cn: "发表（演讲）；给予",
        jp: "（発表を）行う；与える",
        family: "gives / gave / given / giving",
        tips: "give a presentation 表示“发表演讲”；演讲是被发表的一方时用被动语态 be given。",
        desc: "She gave a short speech."
    },
    {
        word: "send",
        pos: "动",
        ipa: "/send/",
        cn: "发送，寄送",
        jp: "送る",
        family: "sends / sent / sending",
        tips: "信息是被发送的一方，用被动语态 be sent；will be sent 表示将来被动。",
        desc: "Please send me the file."
    },
    {
        word: "result",
        pos: "动",
        ipa: "/rɪˈzʌlt/",
        cn: "导致，结果是",
        jp: "結果となる、もたらす",
        family: "results / resulted / resulting",
        tips: "result in 表示“导致”，result 是不及物动词，不用于被动语态；主语第三人称单数时现在完成时用 has resulted。",
        desc: "The change resulted in higher sales."
    },
    {
        word: "contribute",
        pos: "动",
        ipa: "/kənˈtrɪbjuːt/",
        cn: "捐赠；贡献",
        jp: "寄贈する；貢献する",
        family: "contributes / contributed / contributing",
        tips: "物品被捐赠用被动语态 be contributed；contributions 是名词“捐赠品”。anonymous 指匿名的，donor 指捐赠者。",
        desc: "He contributed money to the museum."
    },
    {
        word: "struggle",
        pos: "动",
        ipa: "/ˈstrʌɡl/",
        cn: "挣扎，奋斗",
        jp: "苦戦する、奮闘する",
        family: "struggles / struggled / struggling",
        tips: "struggle 是不及物动词，不用于被动语态；has been struggling 是现在完成进行时，表示持续至今的状态。",
        desc: "The company is struggling to survive."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0361]
    {
        id: 1,
        target: "order",
        category: "練習",
        stem: "The branch managers ________ office supplies on the first Monday of each month, so requests submitted after that date are usually handled in the following cycle.",
        options: ["ordered", "orders", "to order", "order"],
        correct: "order",
        explanations: {
            guide: "主语 The branch managers 是复数，表示习惯行为用现在时原形 order。",
            family: "ordered (v-ed过去式/过去分词订购) | orders (v.第三人称单数订购) | to order (不定式订购) | order (v.原形/现在时订购).",
            details: "空格需要复数主语 The branch managers 的谓语；on the first Monday of each month 表示习惯行为，用现在时，复数主语对应原形 order。orders 只用于第三人称单数，ordered 是过去时，与 usually 的习惯语境不合，to order 不能作谓语。",
            cn: "各分店经理在每月第一个星期一订购办公用品，因此该日期之后提交的申请通常在下一个周期处理。",
            jp: "支店長たちは毎月第1月曜日に事務用品を注文する（order）ため、それ以降に提出された申請は通常翌サイクルで処理されます。"
        }
    },
    // [0362]
    {
        id: 2,
        target: "drop",
        category: "練習",
        stem: "Tomorrow morning, the district supervisor ________ by the new branch before attending the regional meeting downtown.",
        options: ["dropped", "was dropped", "drop", "will drop"],
        correct: "will drop",
        explanations: {
            guide: "句首 Tomorrow morning 表示将来，用 will drop。",
            family: "dropped (v-ed过去式/过去分词顺便拜访) | was dropped (被动语态被落下) | drop (v.原形/现在时顺便拜访) | will drop (将来时将顺便拜访).",
            details: "Tomorrow morning 是将来时间标志，主语是访问的一方，需要主动将来时 will drop。dropped 和 was dropped 都是过去形式，drop 原形不能单独作第三人称单数主语的谓语。",
            cn: "明天上午，地区负责人在参加市中心地区会议之前，将顺便拜访新分店。",
            jp: "明日の朝、地区責任者は市中心部での地区会議に出席する前に、新支店に立ち寄ります（will drop）。"
        }
    },
    // [0363]
    {
        id: 3,
        target: "relocate",
        category: "練習",
        stem: "After the lease expired last year, the small design studio ________ to a larger building near the station by its parent company, where it now employs twice as many people.",
        options: ["will relocate", "relocated", "to relocate", "was relocated"],
        correct: "was relocated",
        explanations: {
            guide: "last year 表示过去，公司是被迁移的一方，用 was relocated。",
            family: "will relocate (将来时将搬迁) | relocated (v-ed过去式/过去分词搬迁) | to relocate (不定式搬迁) | was relocated (被动过去时被迁移).",
            details: "After the lease expired last year 把时间定在过去；工作室是被迁往新楼的一方，空格后有 by its parent company 表示施事者，用被动过去时 was relocated。will relocate 是将来时，to relocate 不能作谓语，relocated 作主动过去时不能再接 by 施事者短语。",
            cn: "去年租约到期后，这家小设计工作室被母公司迁到车站附近一栋更大的楼里，如今员工人数翻了一倍。",
            jp: "昨年賃貸契約が切れた後、その小さなデザインスタジオは駅近くの大きなビルへ移転させられ（was relocated）、現在は従業員が2倍になっています。"
        }
    },
    // [0364]
    {
        id: 4,
        target: "rise",
        category: "練習",
        stem: "House prices in Richland ________ sharply last year after the new railway station opened, forcing many first-time buyers to look in neighboring towns.",
        options: ["will rise", "rising", "rose", "be raised"],
        correct: "rose",
        explanations: {
            guide: "last year 表示过去，用 rise 的过去式 rose。",
            family: "will rise (将来时将上涨) | rising (v-ing现在分词上涨) | rose (v.过去式上涨) | be raised (被动原形被提高).",
            details: "空格需要主语 House prices 的谓语，last year 决定过去时，rise 的过去式是 rose。will rise 是将来时，rising 不能单独作谓语，be raised 缺助动词且语义为“被提高”。",
            cn: "新火车站开通后，里奇兰房价去年大幅上涨，迫使许多首次购房者去邻近城镇寻找房源。",
            jp: "新しい鉄道駅が開業した後、Richlandの住宅価格は昨年急激に上がり（rose）、多くの初めての購入者が近隣の町を探さざるを得なくなりました。"
        }
    },
    // [0365]
    {
        id: 5,
        target: "excited",
        category: "練習",
        stem: "The prospect of winning the prestigious award is ________ for the designers, who have spent two years developing the new product line.",
        options: ["excited", "excitement", "excite", "exciting"],
        correct: "exciting",
        explanations: {
            guide: "主语是 prospect（可能性）这一事物，令人兴奋用 exciting。",
            family: "excited (adj./过去分词兴奋的) | excitement (n.兴奋) | excite (v.使兴奋) | exciting (adj./现在分词令人兴奋的).",
            details: "空格是 be 动词 is 的补语，主语 the prospect 是事物，表示“令人兴奋”要用现在分词形容词 exciting。excited 表示人感到兴奋，不能修饰事物；excite 是动词原形，excitement 是名词，放在此处结构或语义都不合。",
            cn: "赢得这一知名奖项的可能性令设计师们兴奋不已，他们花了两年时间开发新产品线。",
            jp: "名誉ある賞を受賞できる見込みは、新製品ラインの開発に2年を費やしたデザイナーたちにとってわくわくするもの（exciting）です。"
        }
    },
    // [0366]
    {
        id: 6,
        target: "give",
        category: "練習",
        stem: "The keynote speaker ________ a presentation on renewable energy during the conference, and transcripts were posted on the official Web site the following day.",
        options: ["given", "giving", "give", "gave"],
        correct: "gave",
        explanations: {
            guide: "主语是演讲者且叙述过去的会议，用过去式 gave 带宾语 a presentation。",
            family: "given (过去分词发表/给予) | giving (v-ing现在分词发表/给予) | give (v.原形发表/给予) | gave (v.过去式发表/给予).",
            details: "空格需要主语 The keynote speaker 的谓语，后接宾语 a presentation；后半句 transcripts were posted 表示事情已发生，用过去式 gave。given 和 giving 不能单独作谓语，give 原形与过去语境及第三人称单数主语不合。",
            cn: "主旨演讲者在会议期间发表了关于可再生能源的演讲，演示文稿记录于次日发布在官方网站上。",
            jp: "基調講演者は会議中に再生可能エネルギーについての発表を行い（gave）、記録は翌日に公式ウェブサイトへ掲載されました。"
        }
    },
    // [0367]
    {
        id: 7,
        target: "send",
        category: "練習",
        stem: "Our support team will be ________ the requested information to customers throughout the day, so please check your inbox before contacting us again.",
        options: ["sends", "send", "sent", "sending"],
        correct: "sending",
        explanations: {
            guide: "will be 后接现在分词构成将来进行时，主语是发送方，用 sending 带宾语。",
            family: "sends (v.第三人称单数发送) | send (v.原形发送) | sent (v-ed过去式/过去分词发送) | sending (v-ing现在分词发送).",
            details: "空格位于 will be 之后且后接宾语 the requested information，主语 Our support team 是发送的一方，用现在分词 sending 构成将来进行时。sent 构成被动语态则不能再带宾语，send 和 sends 不能跟在 be 后。",
            cn: "我们的支持团队将在全天向客户发送所请求的信息，因此再次联系我们之前请先查看收件箱。",
            jp: "サポートチームは一日を通して依頼された情報を顧客へ送っています（sending）ので、再度連絡する前に受信トレイを確認してください。"
        }
    },
    // [0368]
    {
        id: 8,
        target: "result",
        category: "練習",
        stem: "The restaurant added a new dish featuring local food to the menu last month, ________ in favorable feedback from customers who had asked for more regional options.",
        options: ["was resulted", "have resulted", "resulted", "resulting"],
        correct: "resulting",
        explanations: {
            guide: "主句谓语 added 已存在，逗号后用现在分词 resulting 构成分词结构表示结果。",
            family: "was resulted (被动形式) | have resulted (现在完成时已导致) | resulted (v-ed过去式/过去分词导致) | resulting (v-ing现在分词导致).",
            details: "主句 The restaurant added... 已有谓语，空格位于逗号后且后接 in favorable feedback，需要现在分词 resulting 构成分词结构说明结果。resulted 会形成第二个谓语，was resulted 是不存在的被动形式，have resulted 同样使句子多出谓语。",
            cn: "这家餐厅上个月在菜单中增加了以本地食材为特色的新菜品，获得了希望有更多地方菜选择的顾客的积极响应。",
            jp: "そのレストランは先月、地元の食材を使った新料理をメニューに加え、地域色のある選択肢を求めていた顧客から好意的な反応を得ました（resulting）。"
        }
    },
    // [0369]
    {
        id: 9,
        target: "contribute",
        category: "練習",
        stem: "An anonymous donor, ________ a wonderful antique chair to the museum last year, has asked that his name not be made public.",
        options: ["contributions", "contributed", "contribute", "contributing"],
        correct: "contributing",
        explanations: {
            guide: "主句谓语 has asked 已存在，逗号间用现在分词 contributing 作插入修饰并带宾语。",
            family: "contributions (n.复数捐赠品) | contributed (v-ed过去式/过去分词捐赠) | contribute (v.原形捐赠) | contributing (v-ing现在分词捐赠).",
            details: "句子主干是 An anonymous donor has asked...，空格位于两个逗号之间且后接宾语 a wonderful antique chair，需要现在分词 contributing 构成插入的分词短语。contributed 和 contribute 会多出谓语，contributions 是名词不能带宾语。",
            cn: "一位匿名捐赠者去年向博物馆捐赠了一把精美的古董椅子，并要求不公开他的姓名。",
            jp: "昨年、博物館へ素晴らしいアンティークの椅子を寄贈した（contributing）匿名の寄贈者は、名前を公表しないよう求めています。"
        }
    },
    // [0370]
    {
        id: 10,
        target: "struggle",
        category: "練習",
        stem: "Despite record sales of personal music players across the industry, Audio One has been ________ to maintain its market share since cheaper models entered the market.",
        options: ["struggled", "struggle", "struggling", "struggles"],
        correct: "struggling",
        explanations: {
            guide: "has been 后接现在分词，since 引导持续至今的时间，用 struggling。",
            family: "struggled (v-ed过去式/过去分词挣扎) | struggle (v.原形挣扎) | struggling (v-ing现在分词挣扎) | struggles (v.第三人称单数挣扎).",
            details: "空格位于 has been 之后且后接不定式 to maintain，主语是主动挣扎的一方，用现在分词 struggling 构成现在完成进行时，since 从句也提示持续状态。struggled 是被动所需的过去分词，struggle 和 struggles 不能跟在 been 后。",
            cn: "尽管整个行业个人音乐播放器销量创纪录，自从更便宜的机型进入市场以来，Audio One 一直在努力维持市场份额。",
            jp: "業界全体で携帯音楽プレーヤーの売上が記録的であるにもかかわらず、Audio Oneは安価なモデルが市場に入って以来、シェア維持に苦戦しています（struggling）。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0361]
    {
        id: 11,
        target: "order",
        category: "本番",
        stem: "Ms. Adams ________ office supplies on the third Friday of each month, so you should contact her if you need any.",
        options: ["order", "ordered", "orders", "to order"],
        correct: "orders",
        explanations: {
            guide: "主语 Ms. Adams 是第三人称单数，表示每月习惯行为用现在时 orders。",
            family: "order (v.原形/现在时订购) | ordered (v-ed过去式/过去分词订购) | orders (v.第三人称单数订购) | to order (不定式订购).",
            details: "空格需要主语 Ms. Adams 的谓语动词；on the third Friday of each month 表示每月进行的习惯行为，时态是现在时，第三人称单数主语要求带 -s 的 orders。order 与主语不一致，ordered 是过去时，与逗号后“今后需要就联系她”的语境不合，to order 不能作谓语。",
            cn: "亚当斯女士会在每月的第3个星期五订购办公用品，如果有需要请联系她。",
            jp: "Adamsさんは毎月第3金曜日に事務用品を注文します（orders）ので、必要なものがあれば連絡してください。"
        }
    },
    // [0362]
    {
        id: 12,
        target: "drop",
        category: "本番",
        stem: "Yesterday morning, the district supervisor ________ by a local store for her monthly visit.",
        options: ["drop", "will drop", "dropped", "was dropped"],
        correct: "dropped",
        explanations: {
            guide: "句首 Yesterday morning 表示过去，主语是访问方，用主动过去时 dropped。",
            family: "drop (v.原形/现在时顺便拜访) | will drop (将来时将顺便拜访) | dropped (v-ed过去式/过去分词顺便拜访) | was dropped (被动语态被落下).",
            details: "Yesterday morning 决定时态为过去；主语 the district supervisor 是 drop by（访问）的一方，所以用主动语态 dropped。was dropped 表示“被商店落下”，语义不通；drop 和 will drop 时态不符。",
            cn: "昨天上午，地区负责人来到当地一家商店，进行每月一次的访问。",
            jp: "昨日の朝、地区責任者は月例訪問のため地元の店に立ち寄りました（dropped）。"
        }
    },
    // [0363]
    {
        id: 13,
        target: "relocate",
        category: "本番",
        stem: "Attracted by lower rent and convenient access to public transportation, Magic Media Company ________ to Tarrytown next spring.",
        options: ["was relocated", "to relocate", "will relocate", "relocated"],
        correct: "will relocate",
        explanations: {
            guide: "句末 next spring 表示将来，用 will relocate。",
            family: "was relocated (被动过去时被迁移) | to relocate (不定式搬迁) | will relocate (将来时将搬迁) | relocated (v-ed过去式/过去分词搬迁).",
            details: "空格需要主语 Magic Media Company 的谓语；next spring 是将来时间标志，所以用伴随 will 的将来时 will relocate。was relocated 和 relocated 都是过去形式，时态不符；to relocate 不能作谓语。relocate 有不及物、及物两种用法，will be relocated 也可以。",
            cn: "由于低廉的租金和便利的公共交通工具，魔幻传媒公司将于明年春天搬到塔里敦。",
            jp: "安い家賃と便利な公共交通機関に惹かれ、Magic Media Companyは来春Tarrytownへ移転します（will relocate）。"
        }
    },
    // [0364]
    {
        id: 14,
        target: "rise",
        category: "本番",
        stem: "Twenty one percent of those surveyed believe house prices in Richland ________ by 10% or more in the next twelve months.",
        options: ["be raised", "will rise", "rising", "rose"],
        correct: "will rise",
        explanations: {
            guide: "believe (that) 从句中主语 house prices 的谓语，结合 in the next twelve months 用 will rise。",
            family: "be raised (被动原形被提高) | will rise (将来时将上涨) | rising (v-ing现在分词上涨) | rose (v.过去式上涨).",
            details: "believe 后省略了 that，空格需要 that 从句主语 house prices 的谓语动词；in the next twelve months 表示今后12个月的将来时间段，所以 will rise 正确。rose 时态不符，rising 不能单独作谓语，be raised 需要助动词且 raise 与 rise 用法不同。",
            cn: "21%的受访者认为，里奇兰的房价在未来12个月将飙升10%甚至更多。",
            jp: "調査対象者の21％は、Richlandの住宅価格が今後12か月で10％以上上がる（will rise）と信じています。"
        }
    },
    // [0365]
    {
        id: 15,
        target: "excited",
        category: "本番",
        stem: "Designers at Star Electronics are ________ about the prospect of winning the prestigious award.",
        options: ["excite", "excited", "exciting", "excitement"],
        correct: "excited",
        explanations: {
            guide: "主语是人，对获奖可能性感到兴奋，用 excited 作 be 动词补语。",
            family: "excite (v.使兴奋) | excited (adj./过去分词兴奋的) | exciting (adj./现在分词令人兴奋的) | excitement (n.兴奋).",
            details: "空格需要 be 动词 are 的补语；主语设计师对获奖的可能性“感到兴奋”，所以表示被动感受的过去分词 excited 正确。exciting 表示“令人兴奋”，语义不通，且 excite 是及物动词，需要宾语；excitement 作补语与句意不符。",
            cn: "Star Electronics 公司的设计师对有可能赢得这一知名奖项感到兴奋。",
            jp: "Star Electronicsのデザイナーたちは、名誉ある賞を受賞できる見込みに興奮しています（excited）。"
        }
    },
    // [0366]
    {
        id: 16,
        target: "give",
        category: "本番",
        stem: "Transcripts of all the presentations that were ________ during the conference can be found on the official Web site.",
        options: ["give", "gave", "given", "giving"],
        correct: "given",
        explanations: {
            guide: "that 引导的从句中 presentations 是被发表的一方，were 后用过去分词 given。",
            family: "give (v.原形发表/给予) | gave (v.过去式发表/给予) | given (过去分词发表/给予) | giving (v-ing现在分词发表/给予).",
            details: "空格前的 that 是主格关系代词，先行词是 the presentations；“发表”是被进行的一方，所以与 be 动词 were 组合成被动语态的过去分词 given 正确。giving 填入后语意不通；空格后没有及物动词 give 的宾语，也表明应使用被动语态。transcript 指（演讲等的）笔录。",
            cn: "会议期间所做的所有演示文稿记录均可在官方网站上查看。",
            jp: "会議中に行われたすべての発表の記録は、公式ウェブサイトで見ることができます（given）。"
        }
    },
    // [0367]
    {
        id: 17,
        target: "send",
        category: "本番",
        stem: "The information that you requested will be ________ to your e-mail address within 24 hours.",
        options: ["send", "sending", "sent", "sends"],
        correct: "sent",
        explanations: {
            guide: "will be 后接过去分词构成将来被动，主语 information 是被发送的一方，用 sent。",
            family: "send (v.原形发送) | sending (v-ing现在分词发送) | sent (v-ed过去式/过去分词发送) | sends (v.第三人称单数发送).",
            details: "与空格前 be 动词原形 be 组合的是分词；主语 The information 是被发送的一方，所以构成被动语态的过去分词 sent 正确。sending 填入后语意不通；空格后没有及物动词 sent 的宾语，也表明宾语出现在主语位置上，应选被动语态。",
            cn: "您请求的信息将在24小时内发送到您的电子邮件地址。",
            jp: "ご依頼の情報は24時間以内にメールアドレスへ送られます（sent）。"
        }
    },
    // [0368]
    {
        id: 18,
        target: "result",
        category: "本番",
        stem: "The addition of a new dish to the menu, featuring local food, ________ in favorable feedback from customers.",
        options: ["resulted", "resulting", "was resulted", "have resulted"],
        correct: "resulted",
        explanations: {
            guide: "空格需要与主语 The addition 对应的谓语，result 不及物且主语单数，用过去时 resulted。",
            family: "resulted (v-ed过去式/过去分词导致) | resulting (v-ing现在分词导致) | was resulted (被动形式) | have resulted (现在完成时已导致).",
            details: "空格应填入与主语 The addition 对应的谓语动词；result 是不及物动词，不会成为 was resulted 的被动语态。主语是第三人称单数，现在完成时形式必须是 has resulted 而非 have resulted，因此过去时 resulted 正确。addition 指增加，favorable 指赞同的、有利的。",
            cn: "菜单中增加了以本地食材为特色的新菜品，得到了顾客的积极响应。",
            jp: "地元の食材を使った新料理をメニューに加えたことで、顧客から好意的な反応が得られました（resulted）。"
        }
    },
    // [0369]
    {
        id: 19,
        target: "contribute",
        category: "本番",
        stem: "A wonderful antique chair was ________ to the museum by an anonymous donor.",
        options: ["contribute", "contributed", "contributing", "contributions"],
        correct: "contributed",
        explanations: {
            guide: "was 后接过去分词构成被动，椅子是被捐赠的一方，用 contributed。",
            family: "contribute (v.原形捐赠) | contributed (v-ed过去式/过去分词捐赠) | contributing (v-ing现在分词捐赠) | contributions (n.复数捐赠品).",
            details: "与空格前 be 动词 was 组合的是分词；主语 chair 是被捐赠的一方，因此过去分词 contributed 构成被动语态。contributing 填入后语意不通；名词 contributions 虽可作补语，但复数形式与单数主语数量不符。",
            cn: "一位匿名捐赠者向博物馆捐赠了一把精美的古董椅子。",
            jp: "素晴らしいアンティークの椅子が匿名の寄贈者によって博物館へ寄贈されました（contributed）。"
        }
    },
    // [0370]
    {
        id: 20,
        target: "struggle",
        category: "本番",
        stem: "Audio One has been ________ this year despite the fact that personal music players are selling at record numbers.",
        options: ["struggle", "struggles", "struggled", "struggling"],
        correct: "struggling",
        explanations: {
            guide: "has been 后接现在分词构成现在完成进行时，用 struggling。",
            family: "struggle (v.原形挣扎) | struggles (v.第三人称单数挣扎) | struggled (v-ed过去式/过去分词挣扎) | struggling (v-ing现在分词挣扎).",
            details: "空格前是 has been，能填入的是分词；struggle 是不及物动词，不用于被动语态，所以过去分词 struggled 不可能。表示主动语态现在完成进行时的现在分词 struggling 正确；struggle 是原形，struggles 是第三人称单数现在时，都不能跟在 been 后。",
            cn: "Audio One 公司尽管个人音乐播放器销量创下了纪录，今年却一直处于挣扎中。",
            jp: "Audio Oneは、携帯音楽プレーヤーの売上が記録的であるにもかかわらず、今年ずっと苦戦しています（struggling）。"
        }
    }
];
