// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0201-0210.js)
// 题目编号 0201-0210
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "increasingly",
        pos: "副",
        ipa: "/ɪnˈkriːsɪŋli/",
        cn: "日益，越来越",
        jp: "ますます、だんだんと",
        family: "increase / increases / increasing",
        tips: "increasingly large（越来越大的）中副词修饰形容词，表示程度不断加深。increasing 是现在分词/形容词，意为“增长中的”；increase 可作动词或名词。",
        desc: "The task is becoming increasingly difficult."
    },
    {
        word: "acquaintance",
        pos: "名",
        ipa: "/əˈkweɪntəns/",
        cn: "熟人；认识，了解",
        jp: "知人；面識",
        family: "acquaint / acquainted / acquaintances",
        tips: "many friends and acquaintances（许多朋友和熟人）中并列结构需要复数名词。acquaint 是动词“使熟悉”，acquainted 是过去式/过去分词。",
        desc: "He is an acquaintance of mine."
    },
    {
        word: "subsequently",
        pos: "副",
        ipa: "/ˈsʌbsɪkwəntli/",
        cn: "随后，后来",
        jp: "その後、後になって",
        family: "subsequent / most subsequent / subsequence",
        tips: "were subsequently implemented（随后被实施）中副词修饰被动动词部分。subsequent 是形容词“随后的”，subsequence 是名词“结果、后续”。",
        desc: "She subsequently moved to Tokyo."
    },
    {
        word: "founder",
        pos: "名",
        ipa: "/ˈfaʊndər/",
        cn: "创始人，创立者",
        jp: "創設者、創業者",
        family: "foundation / found / founded",
        tips: "Under founder and CEO ... 中 founder 与 CEO 并列，指人。foundation 指“创立、基金会”，found 是动词“创立”或 find 的过去式，founded 是过去式/过去分词。",
        desc: "She is the founder of the company."
    },
    {
        word: "journalist",
        pos: "名",
        ipa: "/ˈdʒɜːrnəlɪst/",
        cn: "记者，新闻工作者",
        jp: "ジャーナリスト、記者",
        family: "journal / journalism / journalistic",
        tips: "an award-winning journalist at ... 中空格是主语的同位语，指人。journal 是“专业杂志/期刊”，journalism 是“新闻业”，journalistic 是形容词。",
        desc: "The journalist interviewed the mayor."
    },
    {
        word: "respect",
        pos: "名",
        ipa: "/rɪˈspekt/",
        cn: "敬意，尊重",
        jp: "敬意、尊敬",
        family: "respected / respecting / respectable",
        tips: "demonstrate respect for subordinates（对下属表示尊重）中及物动词后需要名词宾语。respect 也可作动词；respectable 是形容词“值得尊敬的”。",
        desc: "Show respect for your colleagues."
    },
    {
        word: "specialized",
        pos: "形",
        ipa: "/ˈspeʃəlaɪzd/",
        cn: "专业的，专门的",
        jp: "専門的な、特殊な",
        family: "specialize / specializing / specialization",
        tips: "specialized skills（专业技能）中过去分词作形容词修饰名词。specialize 是动词，specializing 是现在分词/动名词，specialization 是名词“专业化”。",
        desc: "He has specialized knowledge of tax law."
    },
    {
        word: "distributor",
        pos: "名",
        ipa: "/dɪˈstrɪbjətər/",
        cn: "经销商，销售商",
        jp: "販売業者、流通業者",
        family: "distributing / distribute / distribution",
        tips: "the main distributor of products（产品的主要销售商）中 be 动词补语需要与主语公司对等的名词。distribution 指“分发、流通”，distribute 是动词。",
        desc: "They are the main distributor in Asia."
    },
    {
        word: "created",
        pos: "形",
        ipa: "/kriˈeɪtɪd/",
        cn: "被创造的，新设立的",
        jp: "作られた、創設された",
        family: "creates / creating / creation",
        tips: "newly created jobs（新创造的岗位）中 jobs 与 create 是被动关系，用过去分词。creating 表示主动，creation 是名词“创造”。",
        desc: "The newly created department starts in April."
    },
    {
        word: "strictly",
        pos: "副",
        ipa: "/ˈstrɪktli/",
        cn: "严格地",
        jp: "厳格に、厳しく",
        family: "strict / stricter / strictness",
        tips: "more strictly enforced（被更严格地执行）中副词修饰被动动词。strict 是形容词“严格的”，stricter 是比较级，strictness 是名词“严格”。",
        desc: "The rules are strictly enforced."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0201]
    {
        id: 1,
        target: "increasingly",
        category: "練習",
        stem: "Because of the ________ number of online orders received during the holiday season, the warehouse has hired additional staff to pack and ship products on time.",
        options: ["increasingly", "increase", "increasing", "increases"],
        correct: "increasing",
        explanations: {
            guide: "the ________ number of... 中空格修饰名词 number，表示数量不断增长，选 increasing。",
            family: "increasingly (adv.日益/越来越) | increase (v./n.增加) | increasing (adj.增长中的) | increases (v.第三人称单数/n.复数，增加)。",
            details: "Because of the ________ number of online orders 中冠词与名词 number 之间需要形容词性成分修饰 number；副词不能直接修饰名词，动词原形和第三人称单数形式也不能作定语。",
            cn: "由于假期期间收到的在线订单数量不断增加，仓库增聘了员工，以便按时打包和发货。",
            jp: "ホリデーシーズンに受けたオンライン注文の数が増え続けている（increasing）ため、倉庫は商品を時間どおりに梱包・発送する追加スタッフを雇いました。"
        }
    },
    // [0202]
    {
        id: 2,
        target: "acquaintance",
        category: "練習",
        stem: "Ms. Park, a close ________ of the gallery owner, was invited to the private opening even though she had never purchased any of the paintings on display.",
        options: ["acquaintances", "acquaint", "acquaintance", "acquainted"],
        correct: "acquaintance",
        explanations: {
            guide: "a close ________ of... 中冠词 a 后需要单数名词指人，选 acquaintance（熟人）。",
            family: "acquaintances (n.复数，熟人) | acquaint (v.使熟悉) | acquaintance (n.熟人) | acquainted (v-ed过去式/过去分词)。",
            details: "a close ________ of the gallery owner 是主语 Ms. Park 的同位语，a 限定为单数，复数形式不合；动词形式不能作同位语中心词。",
            cn: "朴女士是画廊老板的一位亲近熟人，尽管她从未购买过展出的任何画作，仍受邀参加了私人开幕式。",
            jp: "ギャラリーオーナーの親しい知人（acquaintance）であるパクさんは、展示されている絵画を一度も購入したことがないにもかかわらず、内覧会に招待されました。"
        }
    },
    // [0203]
    {
        id: 3,
        target: "subsequently",
        category: "練習",
        stem: "The committee approved the initial budget in March, but the ________ meeting in April focused mainly on how the funds would be divided among the three departments.",
        options: ["subsequently", "subsequence", "most subsequent", "subsequent"],
        correct: "subsequent",
        explanations: {
            guide: "the ________ meeting 中空格修饰名词 meeting，选形容词 subsequent（随后的）。",
            family: "subsequently (adv.随后) | subsequence (n.结果/后续) | most subsequent (adj.最高级，最随后的) | subsequent (adj.随后的)。",
            details: "the ________ meeting in April 中冠词与名词之间需要形容词；副词和名词都不能作定语，最高级形式前缺少 the 且句意不需要最高级。",
            cn: "委员会在3月批准了初步预算，但4月随后的会议主要讨论资金如何在三个部门之间分配。",
            jp: "委員会は3月に当初の予算を承認しましたが、4月のその後の（subsequent）会議では、資金を3つの部門にどう配分するかが主に話し合われました。"
        }
    },
    // [0204]
    {
        id: 4,
        target: "founder",
        category: "練習",
        stem: "The scholarship is funded by a charitable ________ that was established in 1990 to help students from rural areas attend universities in the city.",
        options: ["foundation", "founded", "founder", "found"],
        correct: "foundation",
        explanations: {
            guide: "a charitable ________ that was established 中空格指被设立的组织，选 foundation（基金会）。",
            family: "foundation (n.基金会/创立) | founded (v-ed过去式/过去分词，创立) | founder (n.创始人) | found (v.创立/找到)。",
            details: "funded by a charitable ________ that was established in 1990 中 a 后缺名词，且定语从句说明它在1990年被设立、用来资助学生，指组织而非个人；动词形式不能作宾语中心词。",
            cn: "该奖学金由一个慈善基金会资助，该基金会成立于1990年，旨在帮助农村地区的学生进入城市的大学就读。",
            jp: "その奨学金は、地方の学生が都市部の大学に通えるよう支援するために1990年に設立された慈善財団（foundation）によって資金提供されています。"
        }
    },
    // [0205]
    {
        id: 5,
        target: "journalist",
        category: "練習",
        stem: "Applicants for the position must have a degree in ________ or a related field, along with at least three years of experience writing for a daily newspaper.",
        options: ["journalistic", "journalist", "journal", "journalism"],
        correct: "journalism",
        explanations: {
            guide: "a degree in ________ 中介词 in 后接学科领域名词，选 journalism（新闻学）。",
            family: "journalistic (adj.新闻业的) | journalist (n.记者) | journal (n.期刊/杂志) | journalism (n.新闻学/新闻业)。",
            details: "a degree in ________ or a related field 中空格与 related field 并列，指学科领域；指人的名词和指刊物的名词都与 degree in 的搭配不合，形容词不能作介词宾语。",
            cn: "该职位申请者必须拥有新闻学或相关领域的学位，并至少有三年为日报撰稿的经验。",
            jp: "その職に応募するには、ジャーナリズム（journalism）または関連分野の学位と、日刊紙で執筆した3年以上の経験が必要です。"
        }
    },
    // [0206]
    {
        id: 6,
        target: "respect",
        category: "練習",
        stem: "After decades of honest dealing with suppliers and customers alike, the family-owned firm has earned a reputation as a ________ business in the region.",
        options: ["respecting", "respectable", "respected", "respect"],
        correct: "respectable",
        explanations: {
            guide: "a ________ business 中空格修饰名词 business，选 respectable（值得尊敬的、体面的）。",
            family: "respecting (v-ing/动名词，尊重) | respectable (adj.值得尊敬的) | respected (v-ed过去式/过去分词) | respect (n./v.敬意/尊重)。",
            details: "as a ________ business 中冠词与名词之间需要形容词，且前文 honest dealing 说明企业品行端正；名词不能作定语，分词形式在此处语义不合。",
            cn: "几十年来与供应商和客户都诚信往来，这家家族企业已在该地区赢得了体面企业的声誉。",
            jp: "何十年にもわたり仕入先とも顧客とも誠実に取引してきたその家族経営の会社は、地域で立派な（respectable）企業としての評判を得ています。"
        }
    },
    // [0207]
    {
        id: 7,
        target: "specialized",
        category: "練習",
        stem: "Although Dr. Lee treats many kinds of patients, her main area of ________ is the treatment of sports injuries among professional athletes.",
        options: ["specialization", "specialize", "specialized", "specializing"],
        correct: "specialization",
        explanations: {
            guide: "area of ________ 中介词 of 后需要名词，选 specialization（专业领域）。",
            family: "specialization (n.专业化/专业领域) | specialize (v.专攻/使专业化) | specialized (adj.专业的) | specializing (v-ing/动名词)。",
            details: "her main area of ________ is the treatment... 中 of 后缺名词中心词；动词原形、形容词和现在分词都不能作 of 的宾语中心词。",
            cn: "李医生虽然治疗各种患者，但她的主要专业领域是治疗职业运动员的运动损伤。",
            jp: "リー医師はさまざまな患者を診ていますが、主な専門分野（specialization）はプロアスリートのスポーツ傷害の治療です。"
        }
    },
    // [0208]
    {
        id: 8,
        target: "distributor",
        category: "練習",
        stem: "The new warehouse will be responsible for the ________ of fresh food products to supermarkets throughout the northern part of the country.",
        options: ["distribute", "distributor", "distribution", "distributing"],
        correct: "distribution",
        explanations: {
            guide: "the ________ of fresh food products 中冠词后需要名词，选 distribution（配送、流通）。",
            family: "distribute (v.分配/分发) | distributor (n.经销商) | distribution (n.分发/流通) | distributing (v-ing/动名词)。",
            details: "responsible for the ________ of fresh food products to supermarkets 中 the 与 of 之间缺名词，指配送这一业务活动；指经销商的名词与 of products to supermarkets 的结构不合，动词形式也不能作中心词。",
            cn: "新仓库将负责向该国北部地区的超市配送新鲜食品。",
            jp: "新しい倉庫は、国内北部のスーパーマーケットへの生鮮食品の配送（distribution）を担当します。"
        }
    },
    // [0209]
    {
        id: 9,
        target: "created",
        category: "練習",
        stem: "The city has launched a program aimed at ________ jobs for young people who have recently graduated from local high schools and colleges.",
        options: ["creating", "creation", "creates", "created"],
        correct: "creating",
        explanations: {
            guide: "aimed at ________ jobs 中介词 at 后接动名词并带宾语 jobs，选 creating。",
            family: "creating (v-ing/动名词，创造) | creation (n.创造) | creates (v.第三人称单数，创造) | created (adj./v-ed，被创造的)。",
            details: "a program aimed at ________ jobs for young people 中 at 是介词，后面需要动名词，且其后直接跟宾语 jobs；名词不能带宾语，动词第三人称单数和过去分词也不能跟在介词后带宾语。",
            cn: "该市启动了一项计划，旨在为刚从当地高中和大学毕业的年轻人创造就业机会。",
            jp: "市は、地元の高校や大学を卒業したばかりの若者のために雇用を創出する（creating）ことを目的としたプログラムを開始しました。"
        }
    },
    // [0210]
    {
        id: 10,
        target: "strictly",
        category: "練習",
        stem: "Visitors to the laboratory are required to follow the safety procedures ________, even when they are only staying for a short tour of the facility.",
        options: ["strict", "stricter", "strictness", "strictly"],
        correct: "strictly",
        explanations: {
            guide: "follow the safety procedures ________ 中空格修饰动词 follow，选副词 strictly（严格地）。",
            family: "strict (adj.严格的) | stricter (adj.比较级，更严格的) | strictness (n.严格) | strictly (adv.严格地)。",
            details: "are required to follow the safety procedures ________ 中句子成分已完整，空格是修饰 follow 的状语；形容词、比较级和名词都不能修饰动词。",
            cn: "实验室访客即使只是短暂参观设施，也必须严格遵守安全程序。",
            jp: "研究所の訪問者は、施設を短時間見学するだけの場合でも、安全手順を厳格に（strictly）守ることが求められます。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0201]
    {
        id: 11,
        target: "increasingly",
        category: "本番",
        stem: "An ________ large number of our customers now make reservations online rather than by phone.",
        options: ["increase", "increases", "increasing", "increasingly"],
        correct: "increasingly",
        explanations: {
            guide: "An ________ large number 中空格修饰形容词 large，表示程度不断加深，选 increasingly（日益）。",
            family: "increase (v./n.增加) | increases (v.第三人称单数/n.复数，增加) | increasing (adj.增长中的) | increasingly (adv.日益/越来越)。",
            details: "An ________ large number of our customers 中空格位于形容词 large 之前，需要副词修饰 large；形容词形式填入后与 large 并列修饰 number，语义不通，动词和名词形式也不能修饰形容词。",
            cn: "现在越来越多的客户在网上预订，而不是通过电话预订。",
            jp: "現在、ますます（increasingly）多くの顧客が電話ではなくオンラインで予約しています。"
        }
    },
    // [0202]
    {
        id: 12,
        target: "acquaintance",
        category: "本番",
        stem: "News of Felix Schneider's retirement spread quickly as he had made many friends and ________ during his 20 years on the job.",
        options: ["acquaint", "acquainted", "acquaintance", "acquaintances"],
        correct: "acquaintances",
        explanations: {
            guide: "many friends and ________ 中并列结构需要复数名词，选 acquaintances（熟人）。",
            family: "acquaint (v.使熟悉) | acquainted (v-ed过去式/过去分词) | acquaintance (n.熟人) | acquaintances (n.复数，熟人)。",
            details: "he had made many friends and ________ 中 and 前是 many 加复数名词 friends，后面应并列复数名词；单数形式数量不符，动词形式不能与 friends 并列作 made 的宾语。",
            cn: "费利克斯·施奈德退休的消息很快传开，因为他在20年的工作中结识了许多朋友和熟人。",
            jp: "フェリックス・シュナイダーの退職の知らせはすぐに広まりました。20年間の勤務で多くの友人や知人（acquaintances）を作っていたからです。"
        }
    },
    // [0203]
    {
        id: 13,
        target: "subsequently",
        category: "本番",
        stem: "The advertising campaigns Mr. Weyden had developed before he left were ________ implemented by his colleagues.",
        options: ["subsequent", "most subsequent", "subsequently", "subsequence"],
        correct: "subsequently",
        explanations: {
            guide: "were ________ implemented 中空格修饰被动动词部分，选副词 subsequently（随后）。",
            family: "subsequent (adj.随后的) | most subsequent (adj.最高级，最随后的) | subsequently (adv.随后) | subsequence (n.结果/后续)。",
            details: "The campaigns were implemented 是句子主干，即使去掉空格句子依然成立，所以空格是修饰 were implemented 的副词；形容词、最高级和名词都不能修饰动词部分。主语后的定语从句再长也不影响主干判断。",
            cn: "韦登先生在离开前创建的广告活动随后被他的同事们实施了。",
            jp: "ウェイデン氏が退職前に考案した広告キャンペーンは、その後（subsequently）同僚たちによって実施されました。"
        }
    },
    // [0204]
    {
        id: 14,
        target: "founder",
        category: "本番",
        stem: "Under ________ and CEO Jack Thompson, Thompson Legal has become a successful law firm within a relatively short span of time.",
        options: ["foundation", "founder", "found", "founded"],
        correct: "founder",
        explanations: {
            guide: "Under ________ and CEO 中空格与 CEO 并列指人，选 founder（创始人）。",
            family: "foundation (n.创立/基金会) | founder (n.创始人) | found (v.创立/找到) | founded (v-ed过去式/过去分词)。",
            details: "Under ________ and CEO Jack Thompson 中空格是介词 Under 的宾语，且 and 后的 CEO 表明这里指人；表示创立或基金会的名词与 CEO 并列语义不合，动词形式不能作介词宾语。",
            cn: "在创始人兼首席执行官杰克·汤普森的带领下，汤普森律师事务所在较短的时间内成为了一家成功的律师事务所。",
            jp: "創設者（founder）兼CEOのジャック・トンプソンのもとで、トンプソン・リーガルは比較的短期間で成功した法律事務所になりました。"
        }
    },
    // [0205]
    {
        id: 15,
        target: "journalist",
        category: "本番",
        stem: "Mr. Aiden Roy, an award-winning ________ at Calgary Daily Press, has agreed to chair an ad hoc committee on the newspaper's 75th anniversary.",
        options: ["journal", "journalism", "journalist", "journalistic"],
        correct: "journalist",
        explanations: {
            guide: "an award-winning ________ at... 中空格是主语的同位语指人，选 journalist（记者）。",
            family: "journal (n.专业杂志/期刊) | journalism (n.新闻业) | journalist (n.记者) | journalistic (adj.新闻业的)。",
            details: "Mr. Aiden Roy, an award-winning ________ at Calgary Daily Press 中空格与主语构成同位语，必须是能与人名对等的指人名词；指刊物和指行业的名词都与人名不对等，形容词不能作同位语中心词。",
            cn: "《卡尔加里日报》的获奖记者艾登·罗伊先生已同意担任该报75周年纪念活动的特别委员会主席。",
            jp: "カルガリー・デイリー・プレスの受賞歴のあるジャーナリスト（journalist）であるエイデン・ロイ氏は、同紙創刊75周年の特別委員会の委員長を務めることに同意しました。"
        }
    },
    // [0206]
    {
        id: 16,
        target: "respect",
        category: "本番",
        stem: "The award will promote workplace values within the company by giving recognition to successful managers who demonstrate ________ for subordinates.",
        options: ["respect", "respected", "respecting", "respectable"],
        correct: "respect",
        explanations: {
            guide: "demonstrate ________ for... 中及物动词后需要名词宾语，选 respect（敬意）。",
            family: "respect (n./v.敬意/尊重) | respected (v-ed过去式/过去分词) | respecting (v-ing/动名词) | respectable (adj.值得尊敬的)。",
            details: "managers who demonstrate ________ for subordinates 中 demonstrate 是及物动词，后面缺名词宾语；动名词作宾语时后面应直接接宾语而不是 for 短语，过去分词和形容词也不能作宾语。",
            cn: "该奖项将通过表彰对下属表示尊重的成功管理者来提升公司内部的职场价值观。",
            jp: "その賞は、部下への敬意（respect）を示す成功した管理者を表彰することで、社内の職場の価値観を促進します。"
        }
    },
    // [0207]
    {
        id: 17,
        target: "specialized",
        category: "本番",
        stem: "Small manufacturers operating using a limited workforce with ________ skills have recently been on the rise.",
        options: ["specialize", "specialized", "specializing", "specialization"],
        correct: "specialized",
        explanations: {
            guide: "with ________ skills 中空格修饰名词 skills，选 specialized（专业的）。",
            family: "specialize (v.使专业化/专攻) | specialized (adj.专业的) | specializing (v-ing/动名词) | specialization (n.专业化)。",
            details: "with ________ skills 中介词与名词之间需要形容词修饰 skills；现在分词通常后置修饰名词并带 in 短语，如 a firm specializing in X，放在 skills 前语义不合，动词原形和名词也不能作定语。",
            cn: "最近，利用有限劳动力和专业技能经营的小型制造商在不断增加。",
            jp: "最近、限られた労働力と専門的な（specialized）技能で経営する小規模メーカーが増えています。"
        }
    },
    // [0208]
    {
        id: 18,
        target: "distributor",
        category: "本番",
        stem: "Happy Wholesale is the main ________ of Wonder Toys' products including toys, video games, and kids' PCs.",
        options: ["distributor", "distributing", "distribute", "distribution"],
        correct: "distributor",
        explanations: {
            guide: "is the main ________ of... 中 be 动词补语需要与公司对等的名词，选 distributor（销售商）。",
            family: "distributor (n.销售商) | distributing (v-ing/动名词) | distribute (v.分配) | distribution (n.分发/流通)。",
            details: "Happy Wholesale is the main ________ of Wonder Toys' products 中空格是 is 的补语，主语是公司，应填指销售商的名词；表示分发流通的名词与主语不对等，动词和动名词也不能作补语中心词。",
            cn: "Happy Wholesale 公司是 Wonder Toys 公司产品的主要销售商，包括玩具、电子游戏和儿童电脑。",
            jp: "ハッピー・ホールセールは、玩具、テレビゲーム、子供用パソコンを含むワンダートイズ製品の主要な販売業者（distributor）です。"
        }
    },
    // [0209]
    {
        id: 19,
        target: "created",
        category: "本番",
        stem: "Current plant workers will be given hiring preference for the newly ________ jobs at the company's production facility in Kawasaki.",
        options: ["creates", "creating", "created", "creation"],
        correct: "created",
        explanations: {
            guide: "the newly ________ jobs 中 jobs 是被创造的一方，选过去分词 created。",
            family: "creates (v.第三人称单数，创造) | creating (v-ing/动名词，创造) | created (adj./v-ed，被创造的) | creation (n.创造)。",
            details: "the newly ________ jobs 中冠词、副词与名词之间需要形容词性分词，且 jobs 与 create 是被动关系，所以用过去分词；现在分词表示主动，动词第三人称单数和名词都不能作定语。",
            cn: "现有的工厂工人将优先录用到该公司在川崎新创造的工作岗位上。",
            jp: "現在の工場労働者は、川崎の生産施設に新たに創設された（created）職への採用で優先されます。"
        }
    },
    // [0210]
    {
        id: 20,
        target: "strictly",
        category: "本番",
        stem: "As of February 1, the no-smoking policy at the Mountain Tower apartments will be more ________ enforced.",
        options: ["strict", "strictly", "stricter", "strictness"],
        correct: "strictly",
        explanations: {
            guide: "more ________ enforced 中空格修饰被动动词 enforced，选副词 strictly（严格地）。",
            family: "strict (adj.严格的) | strictly (adv.严格地) | stricter (adj.比较级，更严格的) | strictness (n.严格)。",
            details: "The policy will be enforced 是句子主干，more 本身也是副词，去掉空格句子依然成立，所以空格应是修饰被动动词部分的副词，与 more 构成比较形式；形容词、比较级和名词都不能修饰动词。as of 加时间表示“……以后”，常用于法律、合同等生效日期。",
            cn: "2月1日之后，Mountain Tower 公寓的禁烟规定将被更加严格地执行。",
            jp: "2月1日以降、マウンテンタワー・アパートの禁煙方針はより厳格に（strictly）実施されます。"
        }
    }
];
