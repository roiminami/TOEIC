// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0171-0180.js)
// 题目编号 0171-0180
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "employee",
        pos: "名",
        ipa: "/ɪmˈplɔɪiː/",
        cn: "员工，雇员",
        jp: "従業員、社員",
        family: "employs / employed / employment / employees",
        tips: "employee 是指人的可数名词，复数 employees 常作主语，后面的分词短语和代词 their 都是判断线索。注意不要与动词 employ（雇用）和名词 employment（雇用、就业）混淆。",
        desc: "She is a new employee."
    },
    {
        word: "subscriber",
        pos: "名",
        ipa: "/səbˈskraɪbər/",
        cn: "订阅者，用户",
        jp: "購読者、加入者",
        family: "subscribe / subscriptions / subscribed / subscribers",
        tips: "subscriber 是指人的名词，subscriptions 指订阅本身。subscribe 通常指支付会费以享受杂志或网络等会员服务，如 subscribe to a magazine。",
        desc: "He is a subscriber to the magazine."
    },
    {
        word: "producer",
        pos: "名",
        ipa: "/prəˈduːsər/",
        cn: "生产者，制造商",
        jp: "生産者、メーカー",
        family: "produce / produces / productions / producers",
        tips: "producer 是指人或企业的名词，productions 指作品或产量。作谓语 are 的主语时需要复数名词，再结合句意在指人与指物之间判断。",
        desc: "Japan is a producer of cars."
    },
    {
        word: "personalized",
        pos: "形",
        ipa: "/ˈpɜːrsənəlaɪzd/",
        cn: "个性化的",
        jp: "パーソナライズされた、個別対応の",
        family: "personalize / personalizes / personalizing",
        tips: "personalized 是过去分词作形容词，修饰名词表示被个性化处理过的，如 personalized service。现在分词 personalizing 表示主动实施动作，修饰 service 时语义不通。",
        desc: "We offer personalized advice."
    },
    {
        word: "medication",
        pos: "名",
        ipa: "/ˌmedɪˈkeɪʃn/",
        cn: "药物",
        jp: "薬、薬物",
        family: "medically / medicated / medications",
        tips: "指示代词 This 后接可数名词单数或不可数名词，medication 作主语时符合。修饰复数形式 medications 的应是 These，不是 This。",
        desc: "Take your medication every morning."
    },
    {
        word: "tightly",
        pos: "副",
        ipa: "/ˈtaɪtli/",
        cn: "紧紧地，牢固地",
        jp: "しっかりと、きつく",
        family: "tightening / tighten / tightness",
        tips: "tightly 是副词，常修饰过去分词或动词，如 stretched tightly（紧紧地拉开）。注意不要与动词 tighten（使变紧）和名词 tightness（紧密）混淆。",
        desc: "Hold the rope tightly."
    },
    {
        word: "shortly",
        pos: "副",
        ipa: "/ˈʃɔːrtli/",
        cn: "不久，很快",
        jp: "まもなく、すぐに",
        family: "shorten / short / shortness",
        tips: "shortly 是 soon 的同义词，在 TOEIC 听力和阅读中经常出现，意为不久、很快。注意不要与动词 shorten（使变短）和形容词 short（短的）混淆。",
        desc: "The train will arrive shortly."
    },
    {
        word: "functional",
        pos: "形",
        ipa: "/ˈfʌŋkʃənl/",
        cn: "功能的，实用的",
        jp: "機能的な、実用的な",
        family: "function / functioned / functionally",
        tips: "functional 是形容词，意为功能的、实用的。as well as 在句中可替换为 and，前后连接相同词性，前面是形容词时后面也填形容词。",
        desc: "The design is simple and functional."
    },
    {
        word: "approximately",
        pos: "副",
        ipa: "/əˈprɑːksɪmətli/",
        cn: "大约",
        jp: "おおよそ、約",
        family: "approximate / approximation / approximates",
        tips: "approximately 是副词，常修饰后面的数词，如 approximately five days（大约五天）。注意不要与形容词 approximate（大约的）和名词 approximation（粗略估计）混淆。",
        desc: "It costs approximately ten dollars."
    },
    {
        word: "newest",
        pos: "形",
        ipa: "/ˈnuːɪst/",
        cn: "最新的",
        jp: "最新の",
        family: "newer / newly / newness",
        tips: "所有格与名词之间的空格填形容词。比较级 newer 需要比较对象，没有比较对象时用最高级 newest 表示最新的。newly 是副词，newness 是名词。",
        desc: "This is our newest model."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0171]
    {
        id: 1,
        target: "employee",
        category: "練習",
        stem: "________ at the new distribution center has grown steadily since it opened last year, and more positions will be added in the spring.",
        options: ["Employed", "Employment", "Employees", "Employs"],
        correct: "Employment",
        explanations: {
            guide: "句首空格作主语，后面谓语是单数 has grown，需要单数名词，选 Employment（就业人数、雇用）。",
            family: "Employed (v-ed过去式/过去分词，雇用) | Employment (n.雇用/就业) | Employees (n.复数，员工) | Employs (v.第三人称单数，雇用)。",
            details: "________ at the new distribution center has grown steadily 中 has 是单数谓语，主语必须是单数名词；复数名词与 has 不一致，动词的两种形式也不能作主语。",
            cn: "自去年开业以来，新配送中心的就业人数稳步增长，春季还将增设更多职位。",
            jp: "新しい配送センターでは、昨年オープンして以来雇用（Employment）が着実に増えており、春にはさらに職位が追加されます。"
        }
    },
    // [0172]
    {
        id: 2,
        target: "subscriber",
        category: "練習",
        stem: "More than five thousand readers have ________ to the online magazine since the free trial was introduced last month.",
        options: ["subscribers", "subscribe", "subscribed", "subscriptions"],
        correct: "subscribed",
        explanations: {
            guide: "have 后需要过去分词构成现在完成时，subscribe to 表示订阅，选 subscribed。",
            family: "subscribers (n.复数，用户) | subscribe (v.订阅) | subscribed (v-ed过去式/过去分词，订阅) | subscriptions (n.复数，订阅)。",
            details: "readers have ________ to the online magazine 中 have 后缺过去分词作谓语；名词和动词原形都不能跟在 have 后构成完成时。",
            cn: "自上个月推出免费试用以来，已有五千多名读者订阅了这本在线杂志。",
            jp: "先月無料トライアルが導入されて以来、5千人以上の読者がそのオンライン雑誌を購読（subscribed）しています。"
        }
    },
    // [0173]
    {
        id: 3,
        target: "producer",
        category: "練習",
        stem: "Local farms ________ most of the vegetables sold at the market, although some items are imported during the winter.",
        options: ["produce", "producers", "productions", "produces"],
        correct: "produce",
        explanations: {
            guide: "复数主语 farms 后缺谓语，后接宾语 most of the vegetables，选动词原形 produce（生产）。",
            family: "produce (v.生产) | producers (n.复数，生产者) | productions (n.复数，作品/产量) | produces (v.第三人称单数，生产)。",
            details: "Local farms ________ most of the vegetables 中主语是复数，谓语要用动词原形；名词不能作谓语，第三人称单数形式与复数主语不一致。",
            cn: "当地农场生产市场上出售的大部分蔬菜，尽管有些商品在冬季是进口的。",
            jp: "地元の農場は市場で販売される野菜の大部分を生産（produce）していますが、冬には輸入される品目もあります。"
        }
    },
    // [0174]
    {
        id: 4,
        target: "personalized",
        category: "練習",
        stem: "Customers who order online can ________ their gift boxes by adding a message card and choosing the wrapping paper.",
        options: ["personalizing", "personalized", "personalize", "personalizes"],
        correct: "personalize",
        explanations: {
            guide: "can 后接动词原形，宾语是 their gift boxes，选 personalize（使个性化）。",
            family: "personalizing (v-ing/动名词，使个性化) | personalized (adj.个性化的) | personalize (v.使个性化) | personalizes (v.第三人称单数，使个性化)。",
            details: "Customers can ________ their gift boxes by adding... 中 can 后缺谓语原形；形容词、现在分词和第三人称单数形式都不能跟在 can 后带宾语。",
            cn: "在线订购的顾客可以通过添加留言卡和选择包装纸来个性化定制礼盒。",
            jp: "オンラインで注文する顧客は、メッセージカードを添えたり包装紙を選んだりして、ギフトボックスをカスタマイズ（personalize）できます。"
        }
    },
    // [0175]
    {
        id: 5,
        target: "medication",
        category: "練習",
        stem: "Passengers who are ________ unable to wear a seat belt must inform the airline before boarding so that special arrangements can be made.",
        options: ["medication", "medications", "medicated", "medically"],
        correct: "medically",
        explanations: {
            guide: "空格修饰形容词 unable，需要副词，选 medically（医学上地）。",
            family: "medication (n.药物) | medications (n.复数，药物) | medicated (adj.药物的) | medically (adv.医学上地)。",
            details: "who are ________ unable to wear a seat belt 中 unable 是形容词作表语，空格作状语修饰它；名词和形容词都不能修饰形容词。",
            cn: "因医学原因无法系安全带的乘客必须在登机前通知航空公司，以便做出特殊安排。",
            jp: "医学的な理由で（medically）シートベルトを着用できない乗客は、特別な手配ができるよう搭乗前に航空会社へ知らせる必要があります。"
        }
    },
    // [0176]
    {
        id: 6,
        target: "tightly",
        category: "練習",
        stem: "Maintenance workers are ________ the bolts on the bridge while traffic is diverted to another route for safety.",
        options: ["tightening", "tightness", "tighten", "tightly"],
        correct: "tightening",
        explanations: {
            guide: "are 后需要现在分词构成进行时，后接宾语 the bolts，选 tightening（拧紧）。",
            family: "tightening (v-ing现在分词，拧紧) | tightness (n.紧密) | tighten (v.使变紧) | tightly (adv.紧紧地)。",
            details: "workers are ________ the bolts 中 are 后缺现在分词作谓语；名词、动词原形和副词都不能与 are 构成进行时并带宾语。",
            cn: "维修工人正在拧紧桥上的螺栓，同时为了安全，交通被疏导到另一条路线。",
            jp: "安全のため交通が別のルートへ迂回されている間、保守作業員が橋のボルトを締めています（tightening）。"
        }
    },
    // [0177]
    {
        id: 7,
        target: "shortly",
        category: "練習",
        stem: "To ________ the presentation without removing important information, Ms. Lee combined several slides into one summary chart.",
        options: ["short", "shorten", "shortness", "shortly"],
        correct: "shorten",
        explanations: {
            guide: "To 后接动词原形表示目的，宾语是 the presentation，选 shorten（缩短）。",
            family: "short (adj.短的) | shorten (v.使变短) | shortness (n.短小) | shortly (adv.不久)。",
            details: "To ________ the presentation without removing... 是不定式表目的，空格必须是动词原形；形容词、名词和副词都不能跟在 to 后带宾语。",
            cn: "为了在不删除重要信息的情况下缩短演示，李女士将几张幻灯片合并成一张汇总图表。",
            jp: "重要な情報を削除せずにプレゼンテーションを短く（shorten）するため、リー氏は複数のスライドを1つの要約チャートにまとめました。"
        }
    },
    // [0178]
    {
        id: 8,
        target: "functional",
        category: "練習",
        stem: "Although the office is small, it is highly ________, with storage space built into every wall and desk.",
        options: ["functionally", "functional", "function", "functioned"],
        correct: "functional",
        explanations: {
            guide: "is 后作表语并被副词 highly 修饰，需要形容词，选 functional（实用的）。",
            family: "functionally (adv.功能地) | functional (adj.功能的/实用的) | function (n.功能/v.起作用) | functioned (v-ed过去式/过去分词，起作用)。",
            details: "it is highly ________, with storage space... 中 highly 是副词，修饰其后的形容词作表语；名词和动词形式都不能被 highly 修饰作表语，副词也不能作表语。",
            cn: "虽然办公室很小，但它非常实用，每面墙和每张桌子都内置了储物空间。",
            jp: "そのオフィスは小さいですが、壁や机のすべてに収納スペースが組み込まれており、非常に機能的（functional）です。"
        }
    },
    // [0179]
    {
        id: 9,
        target: "approximately",
        category: "練習",
        stem: "Please give us an ________ estimate of the repair cost before we decide whether to replace the machine entirely.",
        options: ["approximate", "approximates", "approximation", "approximately"],
        correct: "approximate",
        explanations: {
            guide: "an 与名词 estimate 之间需要形容词，选 approximate（大约的）。",
            family: "approximate (adj.大约的) | approximates (v.第三人称单数，接近) | approximation (n.粗略估计) | approximately (adv.大约)。",
            details: "give us an ________ estimate of the repair cost 中 estimate 是宾语中心词，空格作定语；副词和动词不能修饰名词，名词作定语在此也不合习惯。",
            cn: "在我们决定是否彻底更换机器之前，请给我们一个维修费用的大致估算。",
            jp: "機械を丸ごと交換するかどうか決める前に、修理費用のおおよその（approximate）見積もりをください。"
        }
    },
    // [0180]
    {
        id: 10,
        target: "newest",
        category: "練習",
        stem: "This laptop is ________ than the model we bought two years ago, so it runs the design software much faster.",
        options: ["newest", "newly", "newness", "newer"],
        correct: "newer",
        explanations: {
            guide: "空格后有 than 引出比较对象，需要比较级，选 newer（更新的）。",
            family: "newest (adj.最高级，最新的) | newly (adv.最近) | newness (n.新) | newer (adj.比较级，更新的)。",
            details: "This laptop is ________ than the model... 中 than 表明是两者比较，表语要用比较级；最高级不能与 than 连用，副词和名词也不能作此处的表语。",
            cn: "这台笔记本电脑比我们两年前买的型号更新，所以运行设计软件快得多。",
            jp: "このノートパソコンは2年前に買ったモデルより新しい（newer）ため、デザインソフトがはるかに速く動きます。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0171]
    {
        id: 11,
        target: "employee",
        category: "本番",
        stem: "________ scheduling vacation leave of one full week or more must obtain permission from their supervisors in advance.",
        options: ["Employs", "Employed", "Employment", "Employees"],
        correct: "Employees",
        explanations: {
            guide: "空格作句子主语，后面的 scheduling... 修饰主语，且代词 their 表明是复数的人，选 Employees（员工）。",
            family: "Employs (v.第三人称单数，雇用) | Employed (v-ed过去式/过去分词，雇用) | Employment (n.雇用) | Employees (n.复数，员工)。",
            details: "________ scheduling vacation leave... must obtain permission from their supervisors 是句子的主干，空格是主语；能作主语的名词中，结合 their supervisors 和 scheduling 的动作发出者，指人的复数名词才符合句意，表示雇用的抽象名词则句意不通。动词的两种形式不能作主语。",
            cn: "计划休假一个星期或更长时间的职工，必须提前得到主管的批准。",
            jp: "1週間以上の休暇を予定している従業員（Employees）は、事前に上司の許可を得なければなりません。"
        }
    },
    // [0172]
    {
        id: 12,
        target: "subscriber",
        category: "本番",
        stem: "New ________ are eligible for a 30 day free trial period and will receive one free song download upon signing up.",
        options: ["subscribe", "subscriptions", "subscribed", "subscribers"],
        correct: "subscribers",
        explanations: {
            guide: "空格作主语，谓语 are 和 will receive 的发出者应是人，选 subscribers（用户）。",
            family: "subscribe (v.订阅) | subscriptions (n.复数，订阅) | subscribed (v-ed过去式/过去分词，订阅) | subscribers (n.复数，用户)。",
            details: "New ________ are eligible for a 30 day free trial period 中空格是主语；能作主语的名词中，表示订阅本身的名词与 eligible、receive 的语义不合，指人的复数名词才使句意通顺。subscribe 通常指支付会费以享受杂志或网络等会员服务。",
            cn: "新用户可以享受30天的免费体验期，而且在登录时可以免费下载一首歌。",
            jp: "新規加入者（subscribers）は30日間の無料トライアルを利用でき、登録時に曲を1曲無料でダウンロードできます。"
        }
    },
    // [0173]
    {
        id: 13,
        target: "producer",
        category: "本番",
        stem: "Rubber ________ are working hard to fill orders from the automobile industry which is expecting to sell record numbers of vehicles this year.",
        options: ["produce", "produces", "productions", "producers"],
        correct: "producers",
        explanations: {
            guide: "空格作谓语 are working 的主语，需要复数名词，且动作发出者应是生产者，选 producers。",
            family: "produce (v.生产/n.农产品) | produces (v.第三人称单数，生产) | productions (n.复数，作品) | producers (n.复数，生产者)。",
            details: "Rubber ________ are working hard to fill orders 中空格是 are 的主语，必须是复数名词；表示作品的名词与 are working hard 的语义不符，指生产者的名词才使句意通顺。动词原形和第三人称单数形式不能作主语。",
            cn: "今年汽车销量预计会创下纪录，橡胶生产商正努力满足汽车行业的订单。",
            jp: "今年は自動車の販売台数が記録的になると予想されており、ゴムの生産者（producers）は自動車業界からの注文に応えるため懸命に働いています。"
        }
    },
    // [0174]
    {
        id: 14,
        target: "personalized",
        category: "本番",
        stem: "Fast & Falls is a Dallas-based interior design firm, known for ________ service and a sophisticated style.",
        options: ["personalized", "personalize", "personalizes", "personalizing"],
        correct: "personalized",
        explanations: {
            guide: "介词 for 与名词 service 之间填修饰名词的形容词，选 personalized（个性化的）。",
            family: "personalized (adj.个性化的) | personalize (v.使个性化) | personalizes (v.第三人称单数，使个性化) | personalizing (v-ing/动名词，使个性化)。",
            details: "known for ________ service and a sophisticated style 中 service 是介词 for 的宾语中心词，空格作定语；动词原形和第三人称单数形式不能修饰名词。如果填现在分词，service 就成了实施个性化这一行为的一方，意思不通；过去分词表示服务是被个性化处理过的。",
            cn: "Fast & Falls 是一家位于达拉斯的室内设计公司，因其个性化的服务和精致的风格而闻名。",
            jp: "Fast & Falls はダラスに拠点を置くインテリアデザイン会社で、パーソナライズされた（personalized）サービスと洗練されたスタイルで知られています。"
        }
    },
    // [0175]
    {
        id: 15,
        target: "medication",
        category: "本番",
        stem: "This ________ should only be taken as directed by a qualified physician.",
        options: ["medication", "medically", "medicated", "medications"],
        correct: "medication",
        explanations: {
            guide: "空格作句子主语，指示代词 This 后接单数或不可数名词，选 medication（药物）。",
            family: "medication (n.药物) | medically (adv.医学上地) | medicated (adj.药物的) | medications (n.复数，药物)。",
            details: "This ________ should only be taken... 中空格是主语，必须是名词；This 修饰可数名词的单数形式或不可数名词，修饰复数形式 medications 的应是 These，不是 This。副词和形容词不能作主语。",
            cn: "这种药只能在有资质的医生的指导下服用。",
            jp: "この薬（medication）は、資格のある医師の指示どおりにのみ服用してください。"
        }
    },
    // [0176]
    {
        id: 16,
        target: "tightly",
        category: "本番",
        stem: "The jewelry box is covered in a thin layer of hand-stitched black leather stretched ________ around the frame.",
        options: ["tightening", "tightly", "tighten", "tightness"],
        correct: "tightly",
        explanations: {
            guide: "句子结构已完整，空格修饰过去分词 stretched，需要副词，选 tightly（紧紧地）。",
            family: "tightening (v-ing/动名词，使变紧) | tightly (adv.紧紧地) | tighten (v.使变紧) | tightness (n.紧密)。",
            details: "leather stretched ________ around the frame 中 stretched 是修饰 leather 的过去分词，空格作状语说明拉伸的程度和状态，只有副词能修饰过去分词；现在分词、动词原形和名词放在此处都会使结构不完整或语义不通。",
            cn: "那个珠宝盒上面罩着一层紧紧绷在框架上、手工缝制的黑色薄皮革。",
            jp: "その宝石箱は、枠の周りにしっかりと（tightly）張られた、手縫いの黒い薄い革で覆われています。"
        }
    },
    // [0177]
    {
        id: 17,
        target: "shortly",
        category: "本番",
        stem: "Fun Toys is pleased to announce two shipments of the popular game will arrive this month, the first of which should come ________.",
        options: ["shortly", "shorten", "short", "shortness"],
        correct: "shortly",
        explanations: {
            guide: "空格前是不及物动词 come，后面是句号，需要修饰动词的副词，选 shortly（马上）。",
            family: "shortly (adv.马上/不久) | shorten (v.使变短) | short (adj.短的) | shortness (n.短小)。",
            details: "the first of which should come ________ 中 come 是不及物动词，不需要宾语，空格作状语修饰 come；动词、形容词和名词放在句末都不能作状语。shortly 是 soon 的同义词，在 TOEIC 听力和阅读中经常出现。",
            cn: "趣味玩具公司很高兴宣布本月会有两批人气游戏到货，最早一批应该快到了。",
            jp: "Fun Toys は、人気ゲームの出荷が今月2回届くことを発表できてうれしく思っており、最初の便はまもなく（shortly）到着するはずです。"
        }
    },
    // [0178]
    {
        id: 18,
        target: "functional",
        category: "本番",
        stem: "Ms. Watanabe's new coffee tumbler, which cost over 30 dollars, is stylish as well as ________.",
        options: ["function", "functioned", "functional", "functionally"],
        correct: "functional",
        explanations: {
            guide: "as well as 在这里可替换为 and，连接相同词性，前面是形容词 stylish，后面也填形容词 functional（实用的）。",
            family: "function (v.起作用/n.功能) | functioned (v-ed过去式/过去分词，起作用) | functional (adj.功能的/实用的) | functionally (adv.功能地)。",
            details: "is stylish as well as ________ 中 stylish 是表语形容词，as well as 连接的空格也必须是形容词作表语；名词、动词的过去式和副词都不能与 stylish 并列作表语。",
            cn: "渡边女士花30多美元买的新咖啡杯既时尚又实用。",
            jp: "渡辺さんが30ドル以上で買った新しいコーヒータンブラーは、おしゃれで実用的（functional）です。"
        }
    },
    // [0179]
    {
        id: 19,
        target: "approximately",
        category: "本番",
        stem: "When placing an order during holiday seasons, please note that it will take ________ five to seven days for the delivery.",
        options: ["approximate", "approximately", "approximation", "approximates"],
        correct: "approximately",
        explanations: {
            guide: "空格后是数词 five to seven，修饰数词的是副词，选 approximately（大约）。",
            family: "approximate (adj.大约的/v.接近) | approximately (adv.大约) | approximation (n.粗略估计) | approximates (v.第三人称单数，接近)。",
            details: "it will take ________ five to seven days 中 five to seven days 是 take 的宾语，空格修饰后面的数词；数词起形容词作用，修饰它的只能是副词。形容词、名词和动词第三人称单数形式放在数词前都不成立。",
            cn: "如果是在节假日期间下单的话，请注意配送需要大约5到7天。",
            jp: "休暇シーズンに注文する場合は、配送におおよそ（approximately）5日から7日かかることにご注意ください。"
        }
    },
    // [0180]
    {
        id: 20,
        target: "newest",
        category: "本番",
        stem: "Justin Moore's ________ jazz album from Spark Records combines modern rhythms with traditional elements.",
        options: ["newer", "newly", "newest", "newness"],
        correct: "newest",
        explanations: {
            guide: "所有格与名词之间的空格填形容词，没有比较对象时用最高级，选 newest（最新的）。",
            family: "newer (adj.比较级，更新的) | newly (adv.最近) | newest (adj.最高级，最新的) | newness (n.新)。",
            details: "Justin Moore's ________ jazz album 中 jazz album 是主语中心词，空格作定语，必须是形容词；如果填比较级 newer，就成了更新的爵士乐专辑，但由于没有比较对象，意思不通。副词和名词不能修饰名词。",
            cn: "火花唱片公司发行的贾斯汀·摩尔的最新爵士乐专辑，将现代节奏与传统元素结合在了一起。",
            jp: "Spark Records から発売されたジャスティン・ムーアの最新の（newest）ジャズアルバムは、モダンなリズムと伝統的な要素を組み合わせています。"
        }
    }
];
