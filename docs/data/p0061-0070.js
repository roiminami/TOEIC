// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0061-0070.js)
// 题目编号 0061-0070
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "memorable",
        pos: "形",
        ipa: "/ˈmemərəbl/",
        cn: "难忘的，值得纪念的",
        jp: "記憶に残る、忘れられない",
        family: "memory / memorize / memorably",
        tips: "形容词后缀 -able。连词 and 连接平行结构时，前后词性应相同，如 exciting and memorable。注意不要与名词 memory（记忆）和动词 memorize（记住）混淆。",
        desc: "The trip was memorable."
    },
    {
        word: "ease",
        pos: "名",
        ipa: "/iːz/",
        cn: "简单，容易；舒适，安逸",
        jp: "簡単さ、容易さ；安らぎ",
        family: "easy / easily / easier",
        tips: "ease 可作名词也可作动词（使缓和）。常见搭配 ease of use（使用便捷度）。在 X, Y, and Z 平行结构中，若 X、Y 为名词，空格处也应填名词。",
        desc: "He passed the test with ease."
    },
    {
        word: "predict",
        pos: "動",
        ipa: "/prɪˈdɪkt/",
        cn: "预测，预言",
        jp: "予測する、予言する",
        family: "predicting / predictable / prediction",
        tips: "及物动词，常接 that 从句作宾语（predict that SV）。注意不要与名词 prediction（预测）和形容词 predictable（可预测的）混淆。",
        desc: "Experts predict rain tomorrow."
    },
    {
        word: "approve",
        pos: "動",
        ipa: "/əˈpruːv/",
        cn: "批准，认可；同意",
        jp: "承認する、認める；賛成する",
        family: "approves / approvable / approval / approvingly",
        tips: "及物动词，后接宾语，如 approve the plan。注意 approval 虽以 -al 结尾，却是名词“批准”，不是形容词，与 proposal 同类。",
        desc: "The manager approved the plan."
    },
    {
        word: "surprisingly",
        pos: "副",
        ipa: "/sərˈpraɪzɪŋli/",
        cn: "令人惊讶地，出人意料地",
        jp: "驚くほど、意外にも",
        family: "surprise / surprised / surprising",
        tips: "副词修饰形容词，如 a surprisingly large number（数量惊人）。注意区分 surprised（感到惊讶的，形容人的感受）与 surprising（令人惊讶的）。",
        desc: "The room was surprisingly quiet."
    },
    {
        word: "readily",
        pos: "副",
        ipa: "/ˈredɪli/",
        cn: "容易地；迅速地；乐意地",
        jp: "簡単に、すぐに；快く",
        family: "ready / readying / readiness",
        tips: "副词修饰形容词，常见搭配 readily accessible / readily available（容易获得的）。注意不要与形容词 ready（准备好的）和名词 readiness（准备就绪状态）混淆。",
        desc: "The book is readily available."
    },
    {
        word: "replacement",
        pos: "名",
        ipa: "/rɪˈpleɪsmənt/",
        cn: "替代者，替代物；更换",
        jp: "後任、代わり；交換",
        family: "replace / replaced / replacing",
        tips: "名词后缀 -ment。常见结构 find a replacement for ~（为……寻找替代者）。动名词 replacing 作宾语时需带自己的宾语，如 replacing its CEO。",
        desc: "We need a replacement for the old printer."
    },
    {
        word: "creativity",
        pos: "名",
        ipa: "/ˌkriːeɪˈtɪvəti/",
        cn: "创造力，创造性，独创性",
        jp: "創造性、独創性",
        family: "create / creative / creatively",
        tips: "名词后缀 -ty（-ity）是典型的名词标识。介词 of 后面需要名词作宾语，如 a high level of creativity。",
        desc: "Her creativity is amazing."
    },
    {
        word: "improvement",
        pos: "名",
        ipa: "/ɪmˈpruːvmənt/",
        cn: "改善，改进，提高",
        jp: "改善、改良、向上",
        family: "improve / improves / improving / improvements",
        tips: "名词后缀 -ment。常见搭配 make improvements to ~（对……加以改进）。动名词 improving 作宾语时需带自己的宾语，如 improving the Web site。",
        desc: "We saw a big improvement."
    },
    {
        word: "additional",
        pos: "形",
        ipa: "/əˈdɪʃənl/",
        cn: "额外的，追加的，附加的",
        jp: "追加の、余分の、付加的な",
        family: "add / additionally / additive / addition",
        tips: "“冠词 + 空格 + 名词”结构中填修饰名词的形容词。注意 additive 虽以 -tive 结尾，却是名词“添加物”，不是形容词；additionally 是副词“除此之外”。",
        desc: "We need additional time."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0061]
    {
        id: 1,
        target: "memorable",
        category: "練習",
        stem: "The movie was exciting and ________.",
        options: ["memorable", "memorably", "memorize", "memory"],
        correct: "memorable",
        explanations: {
            guide: "连词 and 连接平行结构，前面的 exciting 是形容词，空格处也应填形容词，选 memorable（难忘的）。",
            family: "memorable (adj.难忘的) | memorably (adv.令人难忘地) | memorize (v.记住) | memory (n.记忆)。",
            details: "memory 是名词，memorize 是动词，memorably 是副词，都不能与形容词 exciting 并列作表语。",
            cn: "这部电影既振奋人心又令人难忘。",
            jp: "その映画はわくわくして、記憶に残る（memorable）ものでした。"
        }
    },
    // [0062]
    {
        id: 2,
        target: "ease",
        category: "練習",
        stem: "This bag is popular for its size, color, and ________ of use.",
        options: ["easily", "ease", "easier", "easy"],
        correct: "ease",
        explanations: {
            guide: "and 连接 X, Y, and Z 平行结构，size 和 color 都是名词，空格处也应填名词，选 ease（简单、便捷），ease of use 意为“使用便捷度”。",
            family: "easily (adv.简单地) | ease (n.简单/容易) | easier (adj.比较级，更简单的) | easy (adj.简单的)。",
            details: "easy 是形容词，easily 是副词，easier 是形容词比较级，都不能与名词 size、color 并列。",
            cn: "这个包因其尺寸、颜色和使用便捷度而受欢迎。",
            jp: "このバッグは、サイズ、色、使いやすさ（ease of use）で人気があります。"
        }
    },
    // [0063]
    {
        id: 3,
        target: "predict",
        category: "練習",
        stem: "Experts ________ that prices will rise next year.",
        options: ["predictable", "predict", "prediction", "predicting"],
        correct: "predict",
        explanations: {
            guide: "主语 Experts 后面缺少谓语动词，空格处需要将 that 从句作为宾语的及物动词，选 predict（预测）。",
            family: "predictable (adj.可预测的) | predict (v.预测) | prediction (n.预测) | predicting (v-ing/动名词，预测)。",
            details: "predicting 是现在分词/动名词，不能单独作谓语；predictable 是形容词；prediction 是名词，都不能充当句子的谓语动词。",
            cn: "专家预测，明年物价将上涨。",
            jp: "専門家は、来年価格が上昇すると予測しています（predict）。"
        }
    },
    // [0064]
    {
        id: 4,
        target: "approve",
        category: "練習",
        stem: "If the manager ________ the plan, we will start tomorrow.",
        options: ["approvingly", "approves", "approvable", "approval"],
        correct: "approves",
        explanations: {
            guide: "If 从句的主语 the manager 后面缺少谓语动词，且主语为第三人称单数，选动词 approves（批准、认可）。",
            family: "approvingly (adv.赞成地) | approves (v.第三人称单数，批准) | approvable (adj.可批准的) | approval (n.批准/认可)。",
            details: "approvable 是形容词，approval 是名词，approvingly 是副词，都不能作 If 从句的谓语动词。注意 approval 虽以 -al 结尾，却是名词。",
            cn: "如果经理批准这个计划，我们明天就开始。",
            jp: "マネージャーがその計画を承認すれば（approves）、明日開始します。"
        }
    },
    // [0065]
    {
        id: 5,
        target: "surprisingly",
        category: "練習",
        stem: "She received a ________ large number of emails today.",
        options: ["surprised", "surprisingly", "surprises", "surprise"],
        correct: "surprisingly",
        explanations: {
            guide: "空格处需要修饰紧跟其后形容词 large 的副词，选 surprisingly（令人惊讶地），a surprisingly large number 意为“数量惊人”。",
            family: "surprised (adj.感到惊讶的) | surprisingly (adv.令人惊讶地) | surprises (n.复数; v.第三人称单数) | surprise (n.惊奇; v.使惊讶)。",
            details: "surprised 表示人的感受，修饰 number 会变成“惊讶的数字”，意思不通；surprise 和 surprises 也不能修饰形容词 large。",
            cn: "她今天收到了数量惊人的邮件。",
            jp: "彼女は今日、驚くほど（surprisingly）多くのメールを受け取りました。"
        }
    },
    // [0066]
    {
        id: 6,
        target: "readily",
        category: "練習",
        stem: "The information is ________ available on our Web site.",
        options: ["readiness", "readying", "ready", "readily"],
        correct: "readily",
        explanations: {
            guide: "空格后面是作 be 动词 is 补语的形容词 available，空格处应填修饰该形容词的副词，选 readily（容易地）。",
            family: "readiness (n.准备就绪状态) | readying (v-ing/动名词，准备) | ready (adj.准备好的; v.准备) | readily (adv.容易地/迅速地)。",
            details: "ready 是形容词或动词，readying 是现在分词/动名词，readiness 是名词，都不能修饰形容词 available。",
            cn: "这些信息可以在我们的网站上很容易地获取。",
            jp: "その情報は、当社のウェブサイトで簡単に（readily）入手できます。"
        }
    },
    // [0067]
    {
        id: 7,
        target: "replacement",
        category: "練習",
        stem: "We need to find a ________ for our manager.",
        options: ["replacing", "replacement", "replace", "replaced"],
        correct: "replacement",
        explanations: {
            guide: "空格处需要及物动词 find 的宾语，且前面有不定冠词 a，应填名词，选 replacement（替代者）。",
            family: "replacing (v-ing/动名词，代替) | replacement (n.替代者/更换) | replace (v.代替/调换) | replaced (v-ed过去式/过去分词)。",
            details: "replace 是动词，replaced 是过去式/过去分词；动名词 replacing 作宾语时需带自己的宾语，如 replacing our manager，此处后面是介词 for，不合适。",
            cn: "我们需要为经理寻找一位替代者。",
            jp: "マネージャーの後任（replacement）を見つける必要があります。"
        }
    },
    // [0068]
    {
        id: 8,
        target: "creativity",
        category: "練習",
        stem: "Her work shows a high level of ________.",
        options: ["create", "creatively", "creativity", "creative"],
        correct: "creativity",
        explanations: {
            guide: "空格处需要介词 of 的宾语，应填名词。带名词后缀 -ty 的 creativity（创造性）是正确答案。",
            family: "create (v.创造) | creatively (adv.创造性地) | creativity (n.创造力/创造性) | creative (adj.创造性的; n.创作者)。",
            details: "create 是动词，creatively 是副词；creative 作名词意为“创作者”，与 a high level of 搭配意思不符。",
            cn: "她的工作展现了高水平的创造力。",
            jp: "彼女の仕事は、高いレベルの創造性（creativity）を示しています。"
        }
    },
    // [0069]
    {
        id: 9,
        target: "improvement",
        category: "練習",
        stem: "We will make ________ to the office next month.",
        options: ["improving", "improve", "improvements", "improves"],
        correct: "improvements",
        explanations: {
            guide: "空格处需要及物动词 make 的宾语，应填名词，选 improvements（改善），make improvements to ~ 意为“对……加以改进”。",
            family: "improving (v-ing/动名词，改善) | improve (v.改善) | improvements (n.复数，改善/改进) | improves (v.第三人称单数)。",
            details: "improve 是动词原形，improves 是第三人称单数现在时；动名词 improving 作宾语时需带自己的宾语，如 improving the office，此处不合适。",
            cn: "我们下个月将对办公室加以改进。",
            jp: "来月、オフィスに改善（improvements）を加える予定です。"
        }
    },
    // [0070]
    {
        id: 10,
        target: "additional",
        category: "練習",
        stem: "We need an ________ day to finish the work.",
        options: ["additionally", "add", "additional", "additive"],
        correct: "additional",
        explanations: {
            guide: "“冠词 + 空格 + 名词 day”的结构中，空格处应填修饰名词的形容词，选 additional（额外的、追加的）。",
            family: "additionally (adv.除此之外) | add (v.添加) | additional (adj.额外的/追加的) | additive (n.添加物)。",
            details: "add 是动词，additionally 是副词；additive 虽以 -tive 结尾，却是名词“添加物”，不能修饰 day。",
            cn: "我们需要额外一天来完成这项工作。",
            jp: "その仕事を終えるには、追加の（additional）1日が必要です。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0061]
    {
        id: 11,
        target: "memorable",
        category: "本番",
        stem: "A reviewer who attended the opening night of Max Cabernet's new musical reported that it was exciting and ________.",
        options: ["memory", "memorable", "memorize", "memorably"],
        correct: "memorable",
        explanations: {
            guide: "空格前连词 and 用于 X and Y 的形式中，基本上前后排列相同的词性。这里是“形容词 + and ________”的形式，所以空格处应填形容词 memorable（难忘的）。",
            family: "memory (n.记忆) | memorable (adj.难忘的) | memorize (v.记住) | memorably (adv.留在记忆中地/令人难忘地)。",
            details: "memory “记忆”是名词。memorize “记忆”是动词。memorably “留在记忆中地”是副词。",
            cn: "一位参加了马克斯·卡本妮新音乐剧首夜演出的评论家评价其是振奋人心且难忘的。",
            jp: "マックス・カベルネの新しいミュージカルの初日に出席した評論家は、それがわくわくして記憶に残る（memorable）ものだったと報じました。"
        }
    },
    // [0062]
    {
        id: 12,
        target: "ease",
        category: "本番",
        stem: "The TexPhone was found to be unattractive to consumers due to weaknesses in terms of color, design, and ________ of use.",
        options: ["easy", "easily", "ease", "easier"],
        correct: "ease",
        explanations: {
            guide: "空格前连词 and 用于 X, Y, and Z 的形式中时，XYZ 为相同词性排列连接在一起。这里 X 和 Y 部分是名词，所以空格处也应填名词 ease（简单）。ease 也作动词，是“使缓和”的意思。",
            family: "easy (adj.简单的) | easily (adv.简单地) | ease (n.简单/容易; v.使缓和) | easier (adj.比较级，更简单的)。",
            details: "easy “简单的”是形容词。easily “简单地”是副词。easier 是形容词的比较级。注释：in terms of X 意为“就 X 而言”。",
            cn: "TexPhone 由于其在颜色、设计、使用便捷度方面的缺点而无法吸引消费者。",
            jp: "テックスフォンは、色、デザイン、使いやすさ（ease of use）の点での弱点のため、消費者にとって魅力がないことが分かりました。"
        }
    },
    // [0063]
    {
        id: 13,
        target: "predict",
        category: "本番",
        stem: "Experts ________ that new building insulation regulations will reduce the state's dependency on fossil fuels.",
        options: ["predict", "predicting", "predictable", "prediction"],
        correct: "predict",
        explanations: {
            guide: "Experts [S] ________ that [S] [V]，抓住这句话整体的结构是关键点。空格处需要句子的谓语动词，所以将 that 从句作为宾语的及物动词 predict（预测）是正确答案。",
            family: "predict (v.预测) | predicting (v-ing/动名词，预测) | predictable (adj.可预测的) | prediction (n.预测)。",
            details: "predicting 是现在分词和动名词。predictable “可预测的”是形容词。prediction “预测”是名词。注释：insulation 意为“隔热（材料）”，dependency 意为“依赖”，predict 意为“预测”。",
            cn: "专家预测，新建筑隔热规定会减少国家对于化石燃料的依赖。",
            jp: "専門家は、新しい建築断熱規制により、州の化石燃料への依存が減ると予測しています（predict）。"
        }
    },
    // [0064]
    {
        id: 14,
        target: "approve",
        category: "本番",
        stem: "If the City Council ________ the renovation plan for the airport, workers will begin construction late this year.",
        options: ["approves", "approvable", "approval", "approvingly"],
        correct: "approves",
        explanations: {
            guide: "由于缺少和 If 从句（SV）的主语 the City Council（市议会）对应的谓语动词，所以动词 approves（认可）是正确答案。",
            family: "approves (v.第三人称单数，认可/批准) | approvable (adj.能够认可的) | approval (n.认可/批准) | approvingly (adv.赞成地)。",
            details: "approvable “能够认可的”是形容词。approval “认可”是名词。approvingly “赞成地”是副词。approval 和 proposal（提案）一样，词尾虽然是 -al，但不是形容词，而是名词。这点要注意。",
            cn: "如果市议会同意机场翻新计划，那么工人们今年晚些时候就可以开始动工建设了。",
            jp: "市議会が空港の改修計画を承認すれば（approves）、作業員は今年後半に建設を開始します。"
        }
    },
    // [0065]
    {
        id: 15,
        target: "surprisingly",
        category: "本番",
        stem: "Dr. Matthews has received a ________ large number of calls in response to her lectures at medical schools nationwide.",
        options: ["surprise", "surprised", "surprisingly", "surprises"],
        correct: "surprisingly",
        explanations: {
            guide: "空格处如果填上修饰紧跟其后形容词 large 的副词 surprisingly（令人惊讶地），就是“令人惊讶的大数字”，句子意思通顺。",
            family: "surprise (n.惊奇; v.使惊讶) | surprised (adj.感到惊讶的) | surprisingly (adv.令人惊讶地) | surprises (n.复数; v.第三人称单数)。",
            details: "如果将 surprised 看成作为形容词发挥作用的过去分词填入空格，就成了“惊讶的大数字”，意思不通。surprise 是名词“惊奇”或动词“使惊讶”。surprises 是名词的复数形式或动词第三人称单数现在时。",
            cn: "马修斯博士在全国范围内的医学院的演讲，听众打来的反馈电话数量惊人。",
            jp: "マシューズ博士は、全国の医学部での講義への反応として、驚くほど（surprisingly）多くの電話を受けています。"
        }
    },
    // [0066]
    {
        id: 16,
        target: "readily",
        category: "本番",
        stem: "BioTech's corporate structure and financial information are ________ accessible to customers on the Web site at www.biotech.com.",
        options: ["ready", "readying", "readily", "readiness"],
        correct: "readily",
        explanations: {
            guide: "空格后面是作为前面 be 动词 are 补语的形容词 accessible，所以空格处应填修饰语。修饰紧跟其后形容词的是副词 readily（简单地）。",
            family: "ready (adj.准备好的; v.准备) | readying (v-ing/动名词，准备) | readily (adv.简单地/迅速地) | readiness (n.准备就绪状态)。",
            details: "ready 是形容词“准备好的”或动词“准备”。readying 是动词 ready（使准备好）的现在分词和动名词。readiness “准备就绪状态”是名词。注释：accessible 意为“易得到的，可使用的”，readily 意为“简单地，迅速地”。",
            cn: "顾客可以很容易地通过 www.biotech.com 得到 BioTech 的公司架构和财务信息。",
            jp: "バイオテックの企業構造と財務情報は、www.biotech.com のウェブサイトで顧客が簡単に（readily）アクセスできます。"
        }
    },
    // [0067]
    {
        id: 17,
        target: "replacement",
        category: "本番",
        stem: "There has been speculation that Techsoft's board is trying to find a ________ for its chief executive by the end of the year.",
        options: ["replace", "replaced", "replacing", "replacement"],
        correct: "replacement",
        explanations: {
            guide: "空格处需要空格前及物动词 find 的宾语，所以名词 replacement（代替）是正确答案。",
            family: "replace (v.代替/调换) | replaced (v-ed过去式/过去分词) | replacing (v-ing/动名词，代替) | replacement (n.代替/替代者)。",
            details: "replace “代替，调换”是动词。replaced 是其过去式和过去分词。replacing 是现在分词和动名词。动名词需要像 replacing its CEO（代替其 CEO）一样伴随宾语。注释：speculation 意为“猜测，推断”。",
            cn: "据推测，Techsoft 的董事会打算在年末之前寻找一位总经理的替代者。",
            jp: "テックソフトの取締役会が、年末までに最高経営責任者の後任（replacement）を見つけようとしているという憶測があります。"
        }
    },
    // [0068]
    {
        id: 18,
        target: "creativity",
        category: "本番",
        stem: "Our design consultants generate concepts combining visual impact, clear messages, and a high level of ________.",
        options: ["create", "creative", "creatively", "creativity"],
        correct: "creativity",
        explanations: {
            guide: "空格处需要介词 of 的宾语，所以名词 creativity（创造性）是正确答案。如果不认识这个单词，也可以通过 -ty 这个词尾判断为名词。",
            family: "create (v.创造) | creative (adj.创造性的; n.创作者) | creatively (adv.创造性地) | creativity (n.创造性/独创性)。",
            details: "create “创造”是动词。creative 是形容词“创造性的”或名词“创作者”，名词虽可作宾语，但与句子意思不符。creatively “创造性地”是副词。注释：generate 意为“产生，做出”，combine 意为“组合，混合”。",
            cn: "我们的设计顾问提出了结合视觉冲击力、明确信息和高水平独创性的概念。",
            jp: "当社のデザインコンサルタントは、視覚的インパクト、明確なメッセージ、そして高いレベルの創造性（creativity）を組み合わせたコンセプトを生み出します。"
        }
    },
    // [0069]
    {
        id: 19,
        target: "improvement",
        category: "本番",
        stem: "Bookmart.com promises to make ________ to the Web site, and there could be an updated version as early as November.",
        options: ["improve", "improvements", "improves", "improving"],
        correct: "improvements",
        explanations: {
            guide: "空格处需要前面及物动词 make 的宾语，所以名词 improvements（改善）是正确答案。",
            family: "improve (v.改善) | improvements (n.复数，改善) | improves (v.第三人称单数) | improving (v-ing/动名词，改善)。",
            details: "improve “改善”是动词。improves 是其第三人称单数现在时。improving 是现在分词和动名词，作动名词时，需要像 improving the Web site（改良网站）一样伴随宾语。",
            cn: "Bookmart.com 承诺改进网站，快的话 11 月就会有一个更新的版本。",
            jp: "Bookmart.com はウェブサイトに改善（improvements）を加えることを約束しており、早ければ11月には更新版が出る可能性があります。"
        }
    },
    // [0070]
    {
        id: 20,
        target: "additional",
        category: "本番",
        stem: "The company will provide an ________ day of paid vacation when an annual leave day falls on a public holiday.",
        options: ["add", "additional", "additionally", "additive"],
        correct: "additional",
        explanations: {
            guide: "“冠词 ________ 名词”的空格中应填修饰紧跟其后名词 day 的形容词，所以 additional（追加的）是正确答案。",
            family: "add (v.添加) | additional (adj.追加的/额外的) | additionally (adv.除此之外) | additive (n.添加物)。",
            details: "add “添加”是动词。additionally “除此之外”是 Part 6 中的高频副词。additive “添加物”是名词。由于 additive 词尾是 -tive，所以感觉像是形容词，但其却是意思为“添加物”的名词，这点要注意。",
            cn: "当年假撞上公共假日时，那家公司会额外提供一天的带薪休假。",
            jp: "年次休暇の日が祝日に当たる場合、その会社は追加の（additional）有給休暇を1日提供します。"
        }
    }
];
