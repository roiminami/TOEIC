// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0131-0140.js)
// 题目编号 0131-0140
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "noticeable",
        pos: "形",
        ipa: "/ˈnoʊtɪsəbl/",
        cn: "显著的，明显的",
        jp: "顕著な、目立つ",
        family: "notice / noticing / noticeably",
        tips: "“冠词 + 空格 + 名词”结构中应填修饰名词的形容词，如 a noticeable rise（显著上升）。注意区分动词或名词 notice、现在分词 noticing 和副词 noticeably。",
        desc: "There is a noticeable difference."
    },
    {
        word: "mistakenly",
        pos: "副",
        ipa: "/mɪˈsteɪkənli/",
        cn: "错误地，误以为地",
        jp: "間違って、誤って",
        family: "mistake / mistakes / mistook",
        tips: "主语与谓语动词之间的空格常填修饰动词的副词。mistake A for B 表示“把 A 误认为 B”，其过去式是 mistook。",
        desc: "I mistakenly sent the email."
    },
    {
        word: "delay",
        pos: "名",
        ipa: "/dɪˈleɪ/",
        cn: "延迟，耽搁",
        jp: "遅延、遅れ",
        family: "delays / delayed / to delay / be delayed",
        tips: "及物动词 cause 后需要名词作宾语，cause delays 表示“造成延迟”。delay 也可作动词，be delayed 表示“被耽搁”。",
        desc: "There was a long delay."
    },
    {
        word: "display",
        pos: "名",
        ipa: "/dɪˈspleɪ/",
        cn: "展示，陈列",
        jp: "展示、陳列",
        family: "displaying / displayed / displayable",
        tips: "“冠词 + 空格 + 介词”结构中空格是主语中心词，应填名词。display 也可作动词，displaying 后通常需要宾语。",
        desc: "The display looks beautiful."
    },
    {
        word: "forecast",
        pos: "名",
        ipa: "/ˈfɔːrkæst/",
        cn: "预测，预报",
        jp: "予測、予報",
        family: "forecasts / will forecast / to forecast",
        tips: "weather forecast 是“名词 + 名词”复合名词，意为天气预报。forecast 也可作动词，第三人称单数形式 forecasts 后可接 that 从句。",
        desc: "The forecast says it will rain."
    },
    {
        word: "interview",
        pos: "名",
        ipa: "/ˈɪntərvjuː/",
        cn: "面试，采访",
        jp: "面接、インタビュー",
        family: "interviews / interviewed / interviewer",
        tips: "a round of X 中 X 通常用复数名词，表示一轮多次进行的活动，如 a round of interviews。interviewer 是“面试官”，不要与 interview 混淆。",
        desc: "She had an interview yesterday."
    },
    {
        word: "memorable",
        pos: "形",
        ipa: "/ˈmemərəbl/",
        cn: "难忘的，值得纪念的",
        jp: "思い出深い、忘れられない",
        family: "memory / memorize / memorably",
        tips: "be 动词后作表语并与 more ... than 连用时需要形容词。注意区分名词 memory（记忆）、动词 memorize（记住）和副词 memorably。",
        desc: "It was a memorable trip."
    },
    {
        word: "application",
        pos: "名",
        ipa: "/ˌæplɪˈkeɪʃn/",
        cn: "申请，申请材料",
        jp: "申請、応募書類",
        family: "applications / applicants / applicability / applies",
        tips: "所有格后填名词。file applications 表示“提交申请材料”，applicants 则是“申请人”，两者都是名词，需结合动词宾语的语义判断。",
        desc: "Please send your application today."
    },
    {
        word: "industry",
        pos: "名",
        ipa: "/ˈɪndəstri/",
        cn: "行业，工业",
        jp: "業界、産業",
        family: "industrialize / industrial / industrialist",
        tips: "名词 + 名词可构成复合名词，如 textile industry（纺织行业）。industrial 是形容词，常修饰 area、equipment 等名词。",
        desc: "The industry is growing fast."
    },
    {
        word: "nearly",
        pos: "副",
        ipa: "/ˈnɪrli/",
        cn: "几乎，差不多",
        jp: "ほぼ、もう少しで",
        family: "neared / nearest / nearness",
        tips: "nearly 修饰其后的谓语动词，表示“几乎……”。注意 nearest 是形容词最高级，常用于 the nearest station 等表达。",
        desc: "It is nearly noon."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0131]
    {
        id: 1,
        target: "noticeable",
        category: "練習",
        stem: "Although the new advertisement ran for only two weeks, sales of the product rose ________ in regions where it was shown on television.",
        options: ["notice", "noticeably", "noticing", "noticeable"],
        correct: "noticeably",
        explanations: {
            guide: "谓语 rose 已完整，空格说明上升的程度，需要副词，选 noticeably（显著地）。",
            family: "notice (v./n.注意/通知) | noticeably (adv.显著地) | noticing (v-ing/动名词，注意到) | noticeable (adj.显著的)。",
            details: "sales ... rose ________ in regions 中空格修饰 rose，后面没有被修饰的名词；形容词、名词和现在分词都不能在此说明动词的程度。",
            cn: "虽然新广告只播放了两周，但在播放该广告的地区，该产品的销量显著上升。",
            jp: "新しい広告は2週間しか放映されませんでしたが、テレビで放映された地域では製品の売上が顕著に（noticeably）伸びました。"
        }
    },
    // [0132]
    {
        id: 2,
        target: "mistakenly",
        category: "練習",
        stem: "Because the two reports had similar covers, the assistant ________ the old version for the new one and sent it to the manager.",
        options: ["mistake", "mistakes", "mistakenly", "mistook"],
        correct: "mistook",
        explanations: {
            guide: "主语 assistant 后缺谓语，且有 mistake A for B 结构，过去语境选 mistook（误认）。",
            family: "mistake (n./v.错误/误解) | mistakes (n.复数/v.第三人称单数) | mistakenly (adv.错误地) | mistook (v-ed过去式，误认)。",
            details: "the assistant ________ the old version for the new one 中空格后有宾语和 for 短语，需要及物动词作谓语；副词不能带宾语，名词和第三人称单数形式也与过去的叙述不一致。",
            cn: "因为两份报告的封面相似，助理把旧版本误认为新版本，并把它发给了经理。",
            jp: "2つの報告書の表紙が似ていたため、アシスタントは旧版を新版と間違え（mistook）、マネージャーに送ってしまいました。"
        }
    },
    // [0133]
    {
        id: 3,
        target: "delay",
        category: "練習",
        stem: "Because of the storm, deliveries to stores in the northern area may ________ until the roads are reopened and drivers can travel safely.",
        options: ["delayed", "to delay", "be delayed", "delays"],
        correct: "be delayed",
        explanations: {
            guide: "may 后需要动词原形结构，主语 deliveries 是被耽搁的一方，选 be delayed（被延迟）。",
            family: "delayed (v-ed过去式/过去分词) | to delay (不定式，延迟) | be delayed (被动语态，被延迟) | delays (n.复数/v.第三人称单数)。",
            details: "deliveries ... may ________ until... 中 may 后缺谓语，且配送本身不能主动延迟某物，需要被动形式；名词复数、不定式和单独的过去分词都不能跟在 may 后作谓语。",
            cn: "由于暴风雨，北部地区商店的配送可能会延迟，直到道路重新开通、司机能够安全行驶为止。",
            jp: "嵐のため、北部地域の店舗への配送は、道路が再開され運転手が安全に走行できるようになるまで遅れる（be delayed）可能性があります。"
        }
    },
    // [0134]
    {
        id: 4,
        target: "display",
        category: "練習",
        stem: "The museum is now ________ photographs taken by local artists in its main hall, where visitors can see them until the end of March.",
        options: ["displayed", "displaying", "display", "displayable"],
        correct: "displaying",
        explanations: {
            guide: "is now 后接现在分词构成进行时，后面有宾语 photographs，选 displaying（正在展示）。",
            family: "displayed (v-ed过去式/过去分词) | displaying (v-ing/动名词，展示) | display (n./v.展示) | displayable (adj.可显示的)。",
            details: "The museum is now ________ photographs 中 is 后需要现在分词与宾语构成主动进行时；名词、形容词和过去分词都不能表示博物馆正在主动展示照片。",
            cn: "该博物馆现在正在主展厅展示当地艺术家拍摄的照片，参观者可以在三月底前观看。",
            jp: "その博物館は現在、メイン・ホールで地元芸術家が撮影した写真を展示して（displaying）おり、来館者は3月末まで見ることができます。"
        }
    },
    // [0135]
    {
        id: 5,
        target: "forecast",
        category: "練習",
        stem: "The report ________ that demand for electric vehicles will grow steadily over the next five years as battery prices continue to fall.",
        options: ["to forecast", "forecasts", "forecast", "will forecast"],
        correct: "forecasts",
        explanations: {
            guide: "单数主语 report 后缺谓语，后接 that 从句，选 forecasts（预测）。",
            family: "to forecast (不定式，预测) | forecasts (v.第三人称单数/n.复数) | forecast (n./v.预测) | will forecast (将来时，将预测)。",
            details: "The report ________ that demand ... will grow 中空格作主句谓语并带 that 宾语从句；名词和不定式不能作谓语，将来时与报告陈述预测内容的语境不如现在时自然。",
            cn: "该报告预测，随着电池价格持续下降，未来五年电动汽车的需求将稳步增长。",
            jp: "その報告書は、バッテリー価格が下がり続けるにつれて、今後5年間で電気自動車の需要が着実に伸びると予測して（forecasts）います。"
        }
    },
    // [0136]
    {
        id: 6,
        target: "interview",
        category: "練習",
        stem: "During the hiring process, each ________ asked the candidates the same questions so that their answers could be compared fairly.",
        options: ["interviewer", "interviewed", "interview", "interviews"],
        correct: "interviewer",
        explanations: {
            guide: "each 后接单数名词作主语，且是提问的人，选 interviewer（面试官）。",
            family: "interviewer (n.面试官) | interviewed (v-ed过去式/过去分词) | interview (n./v.面试) | interviews (n.复数/v.第三人称单数)。",
            details: "each ________ asked the candidates 中 each 后需要单数可数名词，且该名词是 asked 的执行者；复数形式与 each 不一致，过去分词不能作主语，interview 本身不是提问的人。",
            cn: "在招聘过程中，每位面试官都向候选人提出相同的问题，以便公平地比较他们的回答。",
            jp: "採用過程では、各面接官（interviewer）が候補者に同じ質問をし、回答を公平に比較できるようにしました。"
        }
    },
    // [0137]
    {
        id: 7,
        target: "memorable",
        category: "練習",
        stem: "New employees are asked to ________ the safety rules before they start working in the factory, so that they can act quickly in an emergency.",
        options: ["memorize", "memory", "memorably", "memorable"],
        correct: "memorize",
        explanations: {
            guide: "are asked to 后接动词原形，宾语是 the safety rules，选 memorize（记住）。",
            family: "memorize (v.记住) | memory (n.记忆) | memorably (adv.令人难忘地) | memorable (adj.难忘的)。",
            details: "are asked to ________ the safety rules 中 to 后缺动词原形；名词、形容词和副词都不能在 to 后带宾语作谓语。",
            cn: "新员工被要求在开始在工厂工作前记住安全规则，以便在紧急情况下迅速行动。",
            jp: "新入社員は、緊急時に迅速に行動できるよう、工場で働き始める前に安全規則を覚える（memorize）よう求められます。"
        }
    },
    // [0138]
    {
        id: 8,
        target: "application",
        category: "練習",
        stem: "All ________ for the position must submit a resume and a cover letter by Friday, even if they have already spoken with the manager.",
        options: ["applies", "applicability", "applicants", "applications"],
        correct: "applicants",
        explanations: {
            guide: "All 后需要复数名词作主语，且是提交材料的人，选 applicants（申请人）。",
            family: "applies (v.第三人称单数，申请/适用) | applicability (n.适用性) | applicants (n.复数，申请人) | applications (n.复数，申请材料)。",
            details: "All ________ for the position must submit... 中空格作主语并执行 submit 的动作，必须指人；申请材料不能自己提交，适用性与语境不符，动词形式也不能作主语。",
            cn: "所有该职位的申请人必须在周五前提交简历和求职信，即使他们已经与经理交谈过。",
            jp: "その職位への応募者（applicants）は全員、すでにマネージャーと話している場合でも、金曜日までに履歴書とカバーレターを提出しなければなりません。"
        }
    },
    // [0139]
    {
        id: 9,
        target: "industry",
        category: "練習",
        stem: "The city is building a new ________ area near the port, where factories and warehouses will be located away from residential neighborhoods.",
        options: ["industrialize", "industrialist", "industrial", "industry"],
        correct: "industrial",
        explanations: {
            guide: "a new 与名词 area 之间需要形容词，industrial area 意为“工业区”，选 industrial。",
            family: "industrialize (v.工业化) | industrialist (n.实业家) | industrial (adj.工业的) | industry (n.行业/工业)。",
            details: "a new ________ area near the port 中 area 是中心名词，空格作定语；动词不能修饰名词，指人的名词与 area 语义不搭，industry 作定语也不如固定搭配 industrial area 自然。",
            cn: "该市正在港口附近建设一个新的工业区，工厂和仓库将位于远离住宅区的地方。",
            jp: "その市は港の近くに新しい工業（industrial）地区を建設しており、工場や倉庫は住宅地から離れた場所に置かれます。"
        }
    },
    // [0140]
    {
        id: 10,
        target: "nearly",
        category: "練習",
        stem: "If you need help while traveling, please go to the ________ information desk, which is located just inside the main entrance of the station.",
        options: ["nearly", "nearness", "neared", "nearest"],
        correct: "nearest",
        explanations: {
            guide: "the 与名词短语 information desk 之间需要形容词最高级，选 nearest（最近的）。",
            family: "nearly (adv.几乎) | nearness (n.接近) | neared (v-ed过去式/过去分词) | nearest (adj.最高级，最近的)。",
            details: "the ________ information desk 中 desk 是中心名词，空格作定语并表示距离最近；副词、名词和动词过去式都不能修饰 desk。",
            cn: "如果您在旅行时需要帮助，请前往最近的咨询台，它就位于车站主入口内侧。",
            jp: "旅行中に助けが必要な場合は、駅の正面入口のすぐ内側にある一番近い（nearest）案内デスクへ行ってください。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0131]
    {
        id: 11,
        target: "noticeable",
        category: "本番",
        stem: "Sales figures from the Shinjuku, Shibuya, and Yokohama stores showed a ________ rise in the volume of winter clothing sold during September and October.",
        options: ["notice", "noticing", "noticeable", "noticeably"],
        correct: "noticeable",
        explanations: {
            guide: "“冠词 + 空格 + 名词”结构中填形容词修饰 rise，选 noticeable（显著的）。",
            family: "notice (v./n.注意/通知) | noticing (v-ing/动名词，注意到) | noticeable (adj.显著的) | noticeably (adv.显著地)。",
            details: "showed a ________ rise 中 rise 是宾语中心词，空格作定语；副词不能修饰名词，现在分词会变成“注意的上升”而语义不通，notice 作定语也不成立。",
            cn: "新宿、涩谷、横滨店的销售额显示，9月和10月的冬衣销量显著上升。",
            jp: "新宿、渋谷、横浜の店舗の売上高は、9月と10月に販売された冬服の量が顕著に（noticeable）増加したことを示しました。"
        }
    },
    // [0132]
    {
        id: 12,
        target: "mistakenly",
        category: "本番",
        stem: "Mr. Ali ________ threw away the copies of his itinerary for his trip to Mumbai, so he had to have new ones printed.",
        options: ["mistake", "mistakenly", "mistakes", "mistook"],
        correct: "mistakenly",
        explanations: {
            guide: "主语与谓语动词之间填副词修饰 threw away，选 mistakenly（错误地）。",
            family: "mistake (n./v.错误/误解) | mistakenly (adv.错误地) | mistakes (n.复数/v.第三人称单数) | mistook (v-ed过去式，误认)。",
            details: "Mr. Ali ________ threw away the copies 中谓语 threw away 已完整，空格只能说明动作方式；名词和动词形式进入此处都会破坏句子结构。itinerary 意为旅行计划、行程表。",
            cn: "阿里先生把他去孟买的旅行行程的复印件误扔了，所以他不得不重印了一批。",
            jp: "アリ氏はムンバイ旅行の旅程表のコピーを間違って（mistakenly）捨ててしまったため、新しいものを印刷しなければなりませんでした。"
        }
    },
    // [0133]
    {
        id: 13,
        target: "delay",
        category: "本番",
        stem: "Repairs on Highway 12 are likely to cause ________ in the delivery of supplies to local restaurants.",
        options: ["delays", "delayed", "to delay", "be delayed"],
        correct: "delays",
        explanations: {
            guide: "及物动词 cause 后需要名词作宾语，选 delays（延迟）。",
            family: "delays (n.复数，延迟) | delayed (v-ed过去式/过去分词) | to delay (不定式，延迟) | be delayed (被动语态，被延迟)。",
            details: "are likely to cause ________ in the delivery 中 cause 缺宾语，空格必须是名词；过去分词、不定式和被动结构都不能作 cause 的宾语。delay 作动词表示“延迟”也经常出现。",
            cn: "12号公路的维修可能导致当地餐馆供应的配送延迟。",
            jp: "12号線の修理により、地元のレストランへの物資配送に遅れ（delays）が生じる可能性があります。"
        }
    },
    // [0134]
    {
        id: 14,
        target: "display",
        category: "本番",
        stem: "The ________ in the produce section of the Freshone Supermarket will feature exotic fruit from Australia.",
        options: ["display", "displaying", "displayed", "displayable"],
        correct: "display",
        explanations: {
            guide: "“冠词 + 空格 + 介词”结构中空格是主语中心词，填名词 display（展示）。",
            family: "display (n.展示) | displaying (v-ing/动名词，展示) | displayed (v-ed过去式/过去分词) | displayable (adj.可显示的)。",
            details: "The ________ in the produce section will feature... 中空格作主语，后面是介词短语；动名词作主语通常需要像 displaying fruit 这样接宾语，过去分词和形容词也不能作主语中心词。produce 指农产品、蔬菜水果。",
            cn: "Freshone 超市果蔬区摆放将以澳大利亚的异域水果为特色。",
            jp: "フレッシュワン・スーパーマーケットの青果売り場の展示（display）では、オーストラリア産の珍しい果物が特集されます。"
        }
    },
    // [0135]
    {
        id: 15,
        target: "forecast",
        category: "本番",
        stem: "The company picnic will be held on a beach, but the weather ________ is predicting heavy rain.",
        options: ["forecast", "forecasts", "will forecast", "to forecast"],
        correct: "forecast",
        explanations: {
            guide: "空格是谓语 is 的主语中心词，需要单数名词，weather forecast 意为“天气预报”，选 forecast。",
            family: "forecast (n.预测) | forecasts (v.第三人称单数/n.复数) | will forecast (将来时，将预测) | to forecast (不定式，预测)。",
            details: "the weather ________ is predicting heavy rain 中 is 已是谓语，空格与 weather 构成复合名词主语；复数形式与 is 不一致，将来时和不定式也不能作主语中心词。",
            cn: "公司野餐计划在海边举行，可天气预报说会有大雨。",
            jp: "会社のピクニックはビーチで開催される予定ですが、天気予報（forecast）では大雨が予測されています。"
        }
    },
    // [0136]
    {
        id: 16,
        target: "interview",
        category: "本番",
        stem: "The board conducted a second round of ________ with the four selected candidates for the position on Tuesday.",
        options: ["interview", "interviews", "interviewed", "interviewer"],
        correct: "interviews",
        explanations: {
            guide: "介词与介词之间的空格填名词，a round of X 中 X 用复数，选 interviews（面试）。",
            family: "interview (n./v.面试) | interviews (n.复数，面试) | interviewed (v-ed过去式/过去分词) | interviewer (n.面试官)。",
            details: "a second round of ________ with the four candidates 中 of 后缺宾语，且是对四名候选人多次进行的面试，需要复数名词；过去分词不能作宾语，指面试官的名词与 conducted a round of 的搭配语义不符。",
            cn: "董事会在星期二对该职位4名脱颖而出的候选人进行了第二次面试。",
            jp: "取締役会は火曜日に、その職位に選ばれた4名の候補者との2回目の面接（interviews）を実施しました。"
        }
    },
    // [0137]
    {
        id: 17,
        target: "memorable",
        category: "本番",
        stem: "More than half of the respondents said television was more ________ than any other form of advertising.",
        options: ["memory", "memorize", "memorable", "memorably"],
        correct: "memorable",
        explanations: {
            guide: "be 动词 was 后作表语并构成 more ... than 比较级，需要形容词，选 memorable（难忘的）。",
            family: "memory (n.记忆) | memorize (v.记住) | memorable (adj.难忘的) | memorably (adv.令人难忘地)。",
            details: "television was more ________ than any other form 中空格作表语说明 television 的性质；名词、动词和副词都不能进入 was more ___ than 结构。respondent 意为调查对象。",
            cn: "超过半数的受访者表示电视比其他任何一种广告形式都令人难忘。",
            jp: "回答者の半数以上が、テレビは他のどの広告形態よりも印象に残る（memorable）と答えました。"
        }
    },
    // [0138]
    {
        id: 18,
        target: "application",
        category: "本番",
        stem: "All students who wish to be considered for financial aid for the fall semester should file their ________ by May 30.",
        options: ["applications", "applicants", "applicability", "applies"],
        correct: "applications",
        explanations: {
            guide: "所有格 their 后填名词，且是 file 的宾语，选 applications（申请材料）。",
            family: "applications (n.复数，申请材料) | applicants (n.复数，申请人) | applicability (n.适用性) | applies (v.第三人称单数，申请/适用)。",
            details: "should file their ________ by May 30 中 their 后缺宾语中心词；申请人不能被提交，适用性与 file 的搭配语义不通，动词形式也不能跟在所有格后。aid 意为援助。",
            cn: "所有希望得到秋季学期资助的学生，都要在5月30日前提交申请材料。",
            jp: "秋学期の経済的援助の対象となることを希望する学生は全員、5月30日までに申請書類（applications）を提出しなければなりません。"
        }
    },
    // [0139]
    {
        id: 19,
        target: "industry",
        category: "本番",
        stem: "Texas Carbide is looking for three marketing professionals who have work experience in the textile ________.",
        options: ["industry", "industrialize", "industrial", "industrialist"],
        correct: "industry",
        explanations: {
            guide: "textile 与空格构成复合名词 textile industry（纺织行业），选 industry。",
            family: "industry (n.行业) | industrialize (v.工业化) | industrial (adj.工业的) | industrialist (n.实业家)。",
            details: "experience in the textile ________ 中 in 后需要名词短语作宾语，textile 作定语修饰空格；动词和形容词不能作宾语中心词，指人的名词与“在纺织行业有经验”的语境不符。textile 意为纺织品、织物。",
            cn: "Texas Carbide 公司正在寻找三位具备纺织行业工作经验的营销专家。",
            jp: "テキサス・カーバイド社は、繊維業界（industry）での職務経験を持つマーケティングの専門家を3名募集しています。"
        }
    },
    // [0140]
    {
        id: 20,
        target: "nearly",
        category: "本番",
        stem: "The company performed well this year and ________ surpassed last year's profits.",
        options: ["neared", "nearly", "nearest", "nearness"],
        correct: "nearly",
        explanations: {
            guide: "and 连接两个谓语，空格修饰其后的 surpassed，需要副词，选 nearly（几乎）。",
            family: "neared (v-ed过去式/过去分词) | nearly (adv.几乎) | nearest (adj.最高级，最近的) | nearness (n.接近)。",
            details: "performed well ... and ________ surpassed last year's profits 中 surpassed 已是第二个谓语，空格说明其程度；动词过去式、形容词最高级和名词进入此处都会破坏并列谓语结构。surpass 意为超过、超出。",
            cn: "那家公司今年业绩很好，收益几乎超过了去年。",
            jp: "その会社は今年好調で、利益は昨年の水準をほぼ（nearly）上回りました。"
        }
    }
];
