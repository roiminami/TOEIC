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
        stem: "Although she met dozens of new clients at the conference, she has an excellent ________ for names and faces.",
        options: ["memorable", "memorably", "memorize", "memory"],
        correct: "memory",
        explanations: {
            guide: "形容词 excellent 之后缺少名词中心词，选名词 memory（记忆力）；have a good memory for ~ 表示“擅长记住 ~”。",
            family: "memorable (adj.难忘的) | memorably (adv.令人难忘地) | memorize (v.记住) | memory (n.记忆)。",
            details: "主句 she has an excellent … for names 中 excellent 只能修饰名词，空所须为 have 的宾语中心词；形容词、副词不能充当中心词，动词原形也不能接在 excellent 后。让步状语 Although … 只提供背景，不改变空所词性。",
            cn: "尽管她在会议上见了几十位新客户，她却很擅长记住名字和面孔。",
            jp: "会議で何十人もの新しい顧客に会ったにもかかわらず、彼女は名前と顔を覚える記憶力（memory）が優れています。"
        }
    },
    // [0062]
    {
        id: 2,
        target: "ease",
        category: "練習",
        stem: "Customers praised the new app not only for its low price but also for the ________ with which beginners can learn to use it.",
        options: ["easily", "ease", "easier", "easy"],
        correct: "ease",
        explanations: {
            guide: "the … with which 结构中空所为名词中心词，选 ease（容易、便捷）。",
            family: "easily (adv.简单地) | ease (n.简单/容易) | easier (adj.比较级，更简单的) | easy (adj.简单的)。",
            details: "not only … but also … 并列两个 for 短语，第二个 for 后是 the … with which 引导的定语从句，空所须为被 which 指代的名词；形容词、副词、比较级都不能作中心词，比较级还缺少 than。",
            cn: "顾客称赞这款新应用不仅价格低，而且初学者学起来也很容易。",
            jp: "顧客は、その新しいアプリが安いだけでなく、初心者でも簡単に（ease）使い方を覚えられる点を評価しました。"
        }
    },
    // [0063]
    {
        id: 3,
        target: "predict",
        category: "練習",
        stem: "The economist's ________ that inflation would slow down proved to be accurate.",
        options: ["predictable", "predict", "prediction", "predicting"],
        correct: "prediction",
        explanations: {
            guide: "所有格之后、谓语 proved 之前缺少作主语的名词，选 prediction（预测）；that 从句补充说明其内容。",
            family: "predictable (adj.可预测的) | predict (v.预测) | prediction (n.预测) | predicting (v-ing/动名词，预测)。",
            details: "The economist's 只能修饰名词，proved to be accurate 需要主语，空所须为名词，that 从句是其同位语；动词原形和形容词不能作主语中心词，动名词作主语需带宾语，与 that 从句的搭配不成立。",
            cn: "这位经济学家关于通胀将放缓的预测被证明是准确的。",
            jp: "インフレが鈍化するというその経済学者の予測（prediction）は正しいことが分かりました。"
        }
    },
    // [0064]
    {
        id: 4,
        target: "approve",
        category: "練習",
        stem: "The project cannot move forward until it receives formal ________ from the board of directors.",
        options: ["approvingly", "approves", "approvable", "approval"],
        correct: "approval",
        explanations: {
            guide: "形容词 formal 之后、介词 from 之前缺少名词，选 approval（批准）；receive approval from ~ 表示“获得 ~ 的批准”。",
            family: "approvingly (adv.赞成地) | approves (v.第三人称单数，批准) | approvable (adj.可批准的) | approval (n.批准/认可)。",
            details: "receives formal … from … 中 formal 只能修饰名词，空所须为 receives 的宾语；动词和副词不能充当宾语中心词，形容词也不能单独作宾语。注意 approval 虽以 -al 结尾，却是名词，勿凭词尾误判。",
            cn: "该项目在获得董事会的正式批准之前无法推进。",
            jp: "そのプロジェクトは、取締役会から正式な承認（approval）を受けるまで進めることができません。"
        }
    },
    // [0065]
    {
        id: 5,
        target: "surprisingly",
        category: "練習",
        stem: "Even experienced managers were ________ by how quickly the small company grew in a single year.",
        options: ["surprised", "surprisingly", "surprises", "surprise"],
        correct: "surprised",
        explanations: {
            guide: "be 动词后表示人的感受用过去分词形容词 surprised（感到惊讶的），常与 by 连用引出原因。",
            family: "surprised (adj.感到惊讶的) | surprisingly (adv.令人惊讶地) | surprises (n.复数; v.第三人称单数) | surprise (n.惊奇; v.使惊讶)。",
            details: "主语是人，空所作 were 的补语并接 by how … 表示感受的原因，需要形容词；副词不能作补语，名词和动词形式也不能构成 were … by …。诀窍：surprised 表人的感受，surprising 表事物令人惊讶。",
            cn: "就连经验丰富的经理们也对这家小公司在一年内增长之快感到惊讶。",
            jp: "経験豊富なマネージャーでさえ、その小さな会社が1年でこれほど急成長したことに驚きました（surprised）。"
        }
    },
    // [0066]
    {
        id: 6,
        target: "readily",
        category: "練習",
        stem: "After weeks of training and final checks, the new employees are ________ to handle customers on their own.",
        options: ["readiness", "readying", "readily", "ready"],
        correct: "ready",
        explanations: {
            guide: "be ready to do 表示“准备好做某事”，空所选形容词 ready（准备好的）。",
            family: "readiness (n.准备就绪状态) | readying (v-ing/动名词，准备) | readily (adv.容易地/迅速地) | ready (adj.准备好的; v.准备)。",
            details: "空所作 are 的补语并接 to handle，需要形容词；副词不能作补语，名词不能接不定式表示准备就绪，分词 readying 作动词时需带宾语。句首 After … 说明已完成准备，与 ready 的语义呼应。",
            cn: "经过数周培训和最后检查，新员工已准备好独立接待顾客。",
            jp: "数週間の研修と最終確認を経て、新入社員は自分たちで顧客対応をする準備ができています（ready）。"
        }
    },
    // [0067]
    {
        id: 7,
        target: "replacement",
        category: "練習",
        stem: "Because the current software is too slow, the company plans to ________ it with a faster system next spring.",
        options: ["replacing", "replacement", "replace", "replaced"],
        correct: "replace",
        explanations: {
            guide: "plan to do 结构中 to 后接动词原形，选 replace（更换）；replace A with B 表示“用 B 替换 A”。",
            family: "replacing (v-ing/动名词，代替) | replacement (n.替代者/更换) | replace (v.代替/调换) | replaced (v-ed过去式/过去分词)。",
            details: "plans to … it 中 to 是不定式标记，后须接动词原形且带宾语 it；名词和过去分词不能接在 to 后作谓语，动名词也不能构成 plan to do。",
            cn: "由于现有软件太慢，公司计划明年春天用更快的系统取而代之。",
            jp: "現在のソフトウェアが遅すぎるため、会社は来春、より速いシステムに交換する（replace）予定です。"
        }
    },
    // [0068]
    {
        id: 8,
        target: "creativity",
        category: "練習",
        stem: "Instead of following the usual format, the designer proposed a ________ approach that surprised the client.",
        options: ["create", "creatively", "creative", "creativity"],
        correct: "creative",
        explanations: {
            guide: "冠词 a 与名词 approach 之间需要形容词，选 creative（有创造力的）。",
            family: "create (v.创造) | creatively (adv.创造性地) | creative (adj.创造性的; n.创作者) | creativity (n.创造力/创造性)。",
            details: "a … approach that … 中空所须修饰 approach 并被 that 从句共同限定，需要形容词；动词和副词不能处在此位置，名词也不能被 a 直接限定后修饰 approach。Instead of … 的对比也提示此处是性质描述。",
            cn: "这位设计师没有采用通常的形式，而是提出了一个让客户惊讶的创造性方案。",
            jp: "いつもの形式に従う代わりに、そのデザイナーは顧客を驚かせる創造的な（creative）アプローチを提案しました。"
        }
    },
    // [0069]
    {
        id: 9,
        target: "improvement",
        category: "練習",
        stem: "________ the lighting and seating in the office should make employees more comfortable during long meetings.",
        options: ["improving", "improve", "improvements", "improves"],
        correct: "improving",
        explanations: {
            guide: "句首缺少主语时可用动名词短语作主语，选 improving（改善）。",
            family: "improving (v-ing/动名词，改善) | improve (v.改善) | improvements (n.复数，改善/改进) | improves (v.第三人称单数)。",
            details: "空所后接宾语 the lighting and seating、其后谓语是 should make，整个空所短语须作主语，需要带宾语的动名词；动词原形和第三人称单数不能作主语，名词后不能再带宾语。",
            cn: "改善办公室的照明和座椅，应该能让员工在长时间会议中更舒适。",
            jp: "オフィスの照明と座席を改善すること（improving）で、長い会議でも従業員がより快適になるはずです。"
        }
    },
    // [0070]
    {
        id: 10,
        target: "additional",
        category: "練習",
        stem: "The hotel offers free parking and breakfast; ________, guests can use the gym at no extra charge.",
        options: ["additionally", "add", "additional", "additive"],
        correct: "additionally",
        explanations: {
            guide: "分号后、逗号前修饰后句的成分用副词，选 additionally（此外）。",
            family: "additionally (adv.除此之外) | add (v.添加) | additional (adj.额外的/追加的) | additive (n.添加物)。",
            details: "分号后 guests can use the gym 主谓宾已完整，空所只作句首状语连接前后两句，需要副词；动词会多出谓语，形容词和名词不能独立置于句首修饰全句。",
            cn: "这家酒店提供免费停车和早餐；此外，客人还可以免费使用健身房。",
            jp: "そのホテルは無料駐車場と朝食を提供しています。さらに（additionally）、ゲストは追加料金なしでジムを利用できます。"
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
            guide: "and 连接平行结构时前后词性相同；形容词之后选形容词 memorable（难忘的）。",
            family: "memory (n.记忆) | memorable (adj.难忘的) | memorize (v.记住) | memorably (adv.留在记忆中地/令人难忘地)。",
            details: "exciting 与空所由 and 并列、共同作 was 的补语，需要形容词；名词、动词、副词都不能与 exciting 并列作表语。",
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
            guide: "X, Y, and Z 并列时词性一致；名词之后选名词 ease（简单），ease of use 意为“使用便捷度”。",
            family: "easy (adj.简单的) | easily (adv.简单地) | ease (n.简单/容易; v.使缓和) | easier (adj.比较级，更简单的)。",
            details: "color、design 都是名词，空所同属 in terms of 的宾语且后接 of use，需要名词；形容词、副词不能与名词并列，比较级还缺少 than。注释：in terms of X 意为“就 X 而言”。",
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
            guide: "句子缺少谓语时，选能以 that 从句作宾语的及物动词 predict（预测）。",
            family: "predict (v.预测) | predicting (v-ing/动名词，预测) | predictable (adj.可预测的) | prediction (n.预测)。",
            details: "Experts 后无谓语，that 从句须作宾语，需要动词原形（主语为复数）；现在分词不能单独作谓语，形容词和名词也不能带 that 宾语从句。注释：insulation 意为“隔热”，dependency 意为“依赖”。",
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
            guide: "If 从句缺少谓语，主语为单数时选第三人称单数动词 approves（认可）。",
            family: "approves (v.第三人称单数，认可/批准) | approvable (adj.能够认可的) | approval (n.认可/批准) | approvingly (adv.赞成地)。",
            details: "the City Council 后无谓语、空所后接宾语 the renovation plan，需要第三人称单数动词；形容词、名词、副词不能作谓语。注意 approval 与 proposal 一样，词尾虽是 -al，却是名词。",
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
            guide: "修饰形容词的成分用副词，选 surprisingly（令人惊讶地），a surprisingly large number 意为“数量惊人”。",
            family: "surprise (n.惊奇; v.使惊讶) | surprised (adj.感到惊讶的) | surprisingly (adv.令人惊讶地) | surprises (n.复数; v.第三人称单数)。",
            details: "a … large number 中 large 已修饰 number，空所只能再修饰 large，需要副词；表示人感受的形容词修饰 number 语义不通，名词和动词形式也不能修饰形容词。",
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
            guide: "修饰作补语的形容词时用副词，选 readily（容易地）。",
            family: "ready (adj.准备好的; v.准备) | readying (v-ing/动名词，准备) | readily (adv.简单地/迅速地) | readiness (n.准备就绪状态)。",
            details: "are 后的补语 accessible 已完整，空所位于其前只能作修饰语，需要副词；形容词会与 accessible 并列却缺少连词，名词和分词也不能修饰形容词。注释：accessible 意为“可获取的”。",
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
            guide: "find 后缺少宾语时选名词 replacement（替代者）。",
            family: "replace (v.代替/调换) | replaced (v-ed过去式/过去分词) | replacing (v-ing/动名词，代替) | replacement (n.代替/替代者)。",
            details: "a … for its chief executive 中 a 后需要名词作 find 的宾语；动词原形和过去分词不能接在 a 后，动名词需带宾语（如 replacing its CEO），此处后接 for 不合。注释：speculation 意为“推测”。",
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
            guide: "介词 of 后需要名词作宾语；词尾 -ty 是名词标识，选 creativity（创造性）。",
            family: "create (v.创造) | creative (adj.创造性的; n.创作者) | creatively (adv.创造性地) | creativity (n.创造性/独创性)。",
            details: "a high level of … 位于句末，of 后需要名词，且与 visual impact、clear messages 并列；动词和副词不能作 of 的宾语，creative 作名词指“创作者”，与 level of 搭配语义不合。注释：generate 意为“产生”，combine 意为“组合”。",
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
            guide: "make 后缺少宾语时选名词 improvements（改善）。",
            family: "improve (v.改善) | improvements (n.复数，改善) | improves (v.第三人称单数) | improving (v-ing/动名词，改善)。",
            details: "make 之后、to the Web site 之前需要名词作宾语；动词原形和第三人称单数不能作宾语，动名词需带宾语（如 improving the Web site），此处不合。",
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
            guide: "“冠词 + 空格 + 名词”中填修饰名词的形容词，选 additional（追加的）。",
            family: "add (v.添加) | additional (adj.追加的/额外的) | additionally (adv.除此之外) | additive (n.添加物)。",
            details: "an … day of paid vacation 中空所位于冠词与 day 之间，需要形容词修饰 day；动词和副词不能修饰名词，additive 词尾 -tive 虽像形容词，实为名词“添加物”。",
            cn: "当年假撞上公共假日时，那家公司会额外提供一天的带薪休假。",
            jp: "年次休暇の日が祝日に当たる場合、その会社は追加の（additional）有給休暇を1日提供します。"
        }
    }
];
