// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0431-0440.js)
// 题目编号 0431-0440
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "refund",
        pos: "动/名",
        ipa: "/ˈriːfʌnd/",
        cn: "退款；退还",
        jp: "払い戻す；払い戻し",
        family: "refunded / refunding / to refund",
        tips: "have their money refunded 表示“让钱被退还”，have X done 结构。refund 作名词意为“退款”。",
        desc: "We will refund your money."
    },
    {
        word: "deliver",
        pos: "动",
        ipa: "/dɪˈlɪvər/",
        cn: "运送，交付",
        jp: "配達する、届ける",
        family: "being delivered / delivered / having delivered",
        tips: "Before being delivered to the factory 中介词 before 后接动名词，部件是被运输的一方，用被动动名词。",
        desc: "They deliver goods every day."
    },
    {
        word: "host",
        pos: "动",
        ipa: "/hoʊst/",
        cn: "主办，举办",
        jp: "主催する、開催する",
        family: "hosted / is hosting / will be hosted / had been hosting",
        tips: "is hosting 表示确定的将来计划；host 是及物动词，后面接宾语时用主动语态。",
        desc: "The library hosts many events."
    },
    {
        word: "leave",
        pos: "动",
        ipa: "/liːv/",
        cn: "离开",
        jp: "去る、出る",
        family: "leaves / left / leaving",
        tips: "when leaving the office 是省略主语和 be 动词的用法，相当于 when employees are leaving the office。",
        desc: "She leaves the office at six."
    },
    {
        word: "delay",
        pos: "动",
        ipa: "/dɪˈleɪ/",
        cn: "推迟，延误",
        jp: "遅らせる、延期する",
        family: "to delay / has been delayed / will be delaying",
        tips: "has been delayed 是现在完成时的被动语态，表示“已被推迟”；delay 作及物动词时需要宾语。",
        desc: "The flight was delayed."
    },
    {
        word: "situate",
        pos: "动",
        ipa: "/ˈsɪtʃueɪt/",
        cn: "使位于",
        jp: "位置させる",
        family: "Situates / Situated / Situating / Situation",
        tips: "Situated about 20 kilometers from... 是过去分词作补语的倒装句，be situated 表示“位于”。situation 是名词“情况、位置”。",
        desc: "The hotel is situated near the station."
    },
    {
        word: "although",
        pos: "连",
        ipa: "/ɔːlˈðoʊ/",
        cn: "虽然，尽管",
        jp: "〜ではあるが、しかし",
        family: "Although / Despite / Nevertheless / Because",
        tips: "although 是连词，后接分句；despite 是介词，后接名词；nevertheless 是副词，不能连接两个分句。",
        desc: "Although it rained, we went out."
    },
    {
        word: "according to",
        pos: "介",
        ipa: "/əˈkɔːrdɪŋ tuː/",
        cn: "根据，按照",
        jp: "〜によると",
        family: "According to / When / In case / Since",
        tips: "According to 是介词短语，后接名词，表示“根据……”；when、in case 是连词，后接分句。",
        desc: "According to the report, sales rose."
    },
    {
        word: "as soon as",
        pos: "连",
        ipa: "/æz suːn æz/",
        cn: "一……就……",
        jp: "〜するとすぐに",
        family: "As well as / In addition to / As soon as / In regard to",
        tips: "as soon as 是连词，连接两个分句，表示“一……就……”；in addition to、in regard to 是介词短语，后接名词。",
        desc: "As soon as he arrives, call me."
    },
    {
        word: "but",
        pos: "连",
        ipa: "/bʌt/",
        cn: "但是",
        jp: "しかし、だが",
        family: "or / but / whether / either",
        tips: "but 是并列连词，连接前后转折的内容；either 通常与 or 搭配成 either X or Y。",
        desc: "I tried, but I failed."
    }
];

// 2. 题目数据库 (Questions Database)
const questionsDatabase = [
    // [0431]
    {
        id: 1,
        target: "refund",
        category: "練習",
        stem: "The event organizer announced that those who had bought tickets for the canceled performance would receive a full ________ within two weeks.",
        options: ["refunded", "refunding", "refund", "to refund"],
        correct: "refund",
        explanations: {
            guide: "a full ________ 中冠词与形容词后需要名词，选 refund（退款）。",
            family: "refunded (v-ed过去式/过去分词退款) | refunding (v-ing/动名词退款) | refund (n./v.退款/退还) | to refund (v.不定式退还)。",
            details: "receive a full ________ within two weeks 中 a full 后缺名词中心词，表示收到的款项；过去分词和动名词不能作中心词，不定式也不能跟在形容词 full 后。",
            cn: "活动主办方宣布，购买了被取消演出门票的人将在两周内收到全额退款。",
            jp: "イベント主催者は、中止された公演のチケットを購入した人は2週間以内に全額払い戻し（refund）を受けると発表しました。"
        }
    },
    // [0432]
    {
        id: 2,
        target: "deliver",
        category: "練習",
        stem: "After ________ the components to the factory, the supplier sends a report to the quality control staff for a final check.",
        options: ["being delivered", "delivered", "having delivered", "deliver"],
        correct: "having delivered",
        explanations: {
            guide: "After ________ the components 中后接宾语且动作先完成，选 having delivered（运送之后）。",
            family: "being delivered (v-ing被动正在被运送) | delivered (v-ed过去式/过去分词运送) | having delivered (v-ing完成式已经运送) | deliver (v.原形运送)。",
            details: "After ________ the components to the factory 中介词 After 后需要动名词，空格后有宾语 the components，说明供应商主动运送且该动作在 sends 之前完成；被动形式 being delivered 后不能接宾语，过去分词和原形不能跟在介词后。",
            cn: "将部件运送到工厂后，供应商会向质量管理人员发送报告以供最终检查。",
            jp: "部品を工場に届けた（having delivered）後、供給業者は最終確認のため品質管理スタッフに報告書を送ります。"
        }
    },
    // [0433]
    {
        id: 3,
        target: "host",
        category: "練習",
        stem: "In celebration of Wonder Words Festival, the library ________ a traveling exhibit of miniature books at the beginning of last month.",
        options: ["hosted", "is hosting", "had been hosting", "will be hosted"],
        correct: "hosted",
        explanations: {
            guide: "句尾 last month 表示过去，后接宾语 a traveling exhibit，选过去式 hosted（举办了）。",
            family: "hosted (v-ed过去式举办) | is hosting (v.现在进行时正在/将要举办) | had been hosting (v.过去完成进行时一直举办) | will be hosted (v.将来时被动将被举办)。",
            details: "the library ________ a traveling exhibit... last month 中空格后有宾语，说明图书馆主动举办，last month 要求过去时；被动形式 will be hosted 后不能接宾语，进行时与过去时间不合。",
            cn: "为了庆祝神奇词语节，图书馆于上个月初举办了小型图书巡回展。",
            jp: "Wonder Words Festivalを祝して、図書館は先月初めにミニチュア本の巡回展を開催しました（hosted）。"
        }
    },
    // [0434]
    {
        id: 4,
        target: "leave",
        category: "練習",
        stem: "Employees must shut down their computers and other electronic devices when the last person ________ the office for the day.",
        options: ["leaves", "leaving", "left", "leave"],
        correct: "leaves",
        explanations: {
            guide: "when the last person ________ 中主语是单数，需要谓语动词，选 leaves（离开）。",
            family: "leaves (v.第三人称单数离开) | leaving (v-ing/动名词离开) | left (v-ed过去式离开) | leave (v.原形离开)。",
            details: "when the last person ________ the office 中 when 从句有主语 the last person，缺与单数主语一致的谓语；-ing 形式不能作谓语，过去式与 must 的现在语境不合，原形与单数主语不一致。",
            cn: "当最后一个人下班离开办公室时，员工必须关闭电脑和其他电子设备。",
            jp: "最後の人がその日の仕事を終えて事務所を出る（leaves）とき、従業員はコンピューターやその他の電子機器の電源を切らなければなりません。"
        }
    },
    // [0435]
    {
        id: 5,
        target: "delay",
        category: "練習",
        stem: "A thorough safety inspection may ________ the opening of the concert hall until all of the problems have been fixed.",
        options: ["has been delayed", "delay", "will be delaying", "to delay"],
        correct: "delay",
        explanations: {
            guide: "情态动词 may 后接动词原形，后接宾语 the opening，选 delay（推迟）。",
            family: "has been delayed (v.现在完成时被动已被推迟) | delay (v./n.推迟/延误) | will be delaying (v.将来进行时将推迟) | to delay (v.不定式推迟)。",
            details: "inspection may ________ the opening... 中 may 后缺动词原形作谓语并带宾语，说明检查主动推迟开幕；被动形式 has been delayed 后不能接宾语，将来时和不定式也不能跟在 may 后。",
            cn: "彻底的安全检查可能会推迟音乐厅的开放，直到所有问题都得到解决。",
            jp: "徹底した安全検査により、すべての問題が修正されるまでコンサートホールの開場が遅れる（delay）可能性があります。"
        }
    },
    // [0436]
    {
        id: 6,
        target: "situate",
        category: "練習",
        stem: "The ________ of the Benin City Airport, about 20 kilometers from the city center, makes it convenient for travelers.",
        options: ["Situated", "Situating", "Situates", "Situation"],
        correct: "Situation",
        explanations: {
            guide: "The ________ of the airport 中冠词后需要名词作主语，选 Situation（位置、情况）。",
            family: "Situated (v-ed过去分词位于) | Situating (v-ing/动名词使位于) | Situates (v.第三人称单数使位于) | Situation (n.情况/位置)。",
            details: "The ________ of the Benin City Airport... makes it convenient 中空格是主语中心词，需要名词，of 说明对象；过去分词和现在分词不能作中心词，第三人称单数动词也不能跟在冠词后。",
            cn: "贝宁城机场距市中心约20千米的位置使旅客出行方便。",
            jp: "市中心から約20キロの位置にあるベニン市空港の立地（Situation）は、旅行者にとって便利です。"
        }
    },
    // [0437]
    {
        id: 7,
        target: "although",
        category: "練習",
        stem: "________ being open for only two months, the Harbor Continental Hotel has already become very popular among business travelers.",
        options: ["Although", "Because", "Despite", "Nevertheless"],
        correct: "Despite",
        explanations: {
            guide: "空格后是 being open 这一名词性成分，需要介词 Despite（尽管）。",
            family: "Although (conj.虽然) | Because (conj.因为) | Despite (prep.尽管) | Nevertheless (adv.然而)。",
            details: "________ being open for only two months 中空格后不是完整分句，而是动名词短语，需要介词连接；although 和 because 是连词，后面需要分句，nevertheless 是副词，没有连接功能。后半句表示受欢迎，前后是转折关系。",
            cn: "港湾大陆酒店尽管只开业了两个月，但已经在商旅人士中有了很高的人气。",
            jp: "開業してわずか2か月であるにもかかわらず（Despite）、Harbor Continental Hotelは出張者にすでに非常に人気があります。"
        }
    },
    // [0438]
    {
        id: 8,
        target: "according to",
        category: "練習",
        stem: "________ the recent survey was published last year, managers have been paying more attention to adaptability and sensitivity.",
        options: ["According to", "Since", "When", "In case"],
        correct: "Since",
        explanations: {
            guide: "空格后是完整分句 the survey was published，需要连词；表示“自从……以来”选 Since。",
            family: "According to (prep.根据) | Since (conj./prep.自从/因为) | When (conj.当……时) | In case (conj.万一)。",
            details: "________ the recent survey was published last year 中空格后有主语和谓语，是分句，需要连词；According to 是介词，后面只能接名词。主句 have been paying 表示持续至今，Since 表示“自从……以来”最自然。",
            cn: "自从去年的最近调查发表以来，管理者们更加关注适应性和敏感性。",
            jp: "昨年の最近の調査が発表されて以来（Since）、管理者は適応力と感受性により注意を払っています。"
        }
    },
    // [0439]
    {
        id: 9,
        target: "as soon as",
        category: "練習",
        stem: "________ writing your report, please e-mail it to Ms. Garcia, one of the seminar instructors, with a short summary.",
        options: ["As soon as", "In regard to", "As well as", "In addition to"],
        correct: "In addition to",
        explanations: {
            guide: "空格后是 writing 这一动名词成分，需要介词短语 In addition to（除了……之外）。",
            family: "As soon as (conj.一……就) | In regard to (prep.关于) | As well as (prep.和……一样/以及) | In addition to (prep.除……之外)。",
            details: "________ writing your report, please e-mail it... 中空格后是动名词短语而非分句，需要介词；As soon as 是连词，后面需要分句。句意是“除了写报告，还要发邮件”，In addition to 最自然，In regard to 表示“关于”与祈使句不合。",
            cn: "除了写报告之外，请将报告连同简短摘要一起通过电子邮件发送给研讨会讲师之一 Garcia 女士。",
            jp: "報告書を書くことに加えて（In addition to）、短い要約とともにセミナー講師の一人であるGarcia氏にメールしてください。"
        }
    },
    // [0440]
    {
        id: 10,
        target: "but",
        category: "練習",
        stem: "We can process your order today ________ cancel it and refund your money, depending on which you prefer.",
        options: ["but", "whether", "either", "or"],
        correct: "or",
        explanations: {
            guide: "process... ________ cancel... 中两个动词并列表示选择，选 or（或者）。",
            family: "but (conj.但是) | whether (conj.是否) | either (conj./adv.或者/也) | or (conj.或者)。",
            details: "We can process your order today ________ cancel it... 中空格连接两个并列的动词短语，后文 depending on which you prefer 提示是二选一，需要 or；but 表示转折与句意不合，whether 需要引导从句，either 通常与 or 搭配且位置不对。",
            cn: "我们可以今天处理您的订单，或者取消订单并退还您的钱，取决于您更喜欢哪种。",
            jp: "ご希望に応じて、本日注文を処理するか（or）、キャンセルして返金することができます。"
        }
    },
    // [0431]
    {
        id: 11,
        target: "refund",
        category: "本番",
        stem: "The event organizer announced that those who had bought tickets for the canceled performance would have their money ________.",
        options: ["refunded", "refund", "refunding", "to refund"],
        correct: "refunded",
        explanations: {
            guide: "have their money ________ 中 money 与 refund 是被退还关系，选过去分词 refunded。",
            family: "refunded (v-ed过去分词退款) | refund (n./v.退款/退还) | refunding (v-ing/动名词退款) | to refund (v.不定式退还)。",
            details: "refund 是及物动词“退款”。与前面的 their money 之间是“被退还”的被动关系，因此正确答案是过去分词 refunded。have X done 表示“让某人完成 X”，表示主动关系的结构是 have X do 或 have X doing。",
            cn: "活动主办方宣布将向购买了被取消演出票的人退还票钱。",
            jp: "イベント主催者は、中止された公演のチケットを購入した人に払い戻しをすると発表しました（refunded）。"
        }
    },
    // [0432]
    {
        id: 12,
        target: "deliver",
        category: "本番",
        stem: "Before ________ to the factory, each component is carefully checked for imperfections by quality control staff hired by the supplier.",
        options: ["deliver", "being delivered", "delivered", "having delivered"],
        correct: "being delivered",
        explanations: {
            guide: "介词 Before 后接动名词，主语 component 是被运输的一方，选 being delivered。",
            family: "deliver (v.原形运送) | being delivered (v-ing被动正在被运送) | delivered (v-ed过去分词运送) | having delivered (v-ing完成式已经运送)。",
            details: "介词 Before 后面需要作宾语的名词，具有名词功能的是动名词 being delivered 和 having delivered。主语 component 是“被运输”的一方，因此正确答案是被动语态 being delivered。介词是 before 或 after 时，和 when 或 while 不同，后面不能接过去分词，所以 delivered 是错误的。imperfection 意为“缺点、瑕疵”。",
            cn: "在向工厂发送之前，每个部件都由供应商雇用的质量管理人员仔细检查是否有缺陷。",
            jp: "工場に届けられる（being delivered）前に、各部品は供給業者に雇われた品質管理スタッフによって欠陥がないか慎重に検査されます。"
        }
    },
    // [0433]
    {
        id: 13,
        target: "host",
        category: "本番",
        stem: "In celebration of Wonder Words Festival, the library ________ a traveling exhibit of miniature books at the beginning of next month.",
        options: ["hosted", "is hosting", "will be hosted", "had been hosting"],
        correct: "is hosting",
        explanations: {
            guide: "句尾 next month 表示将来，空格后有宾语，选 is hosting 表示确定的将来计划。",
            family: "hosted (v-ed过去式举办) | is hosting (v.现在进行时将要举办) | will be hosted (v.将来时被动将被举办) | had been hosting (v.过去完成进行时一直举办)。",
            details: "需要注意句尾 at the beginning of next month 这一表示将来时间的部分，因此只能选择 is hosting 或 will be hosted。而空格后有作宾语的名词 a traveling exhibit，所以正确答案是 is hosting，是 be 动词加现在分词表示确定的将来、计划的用法。will be hosted 是被动语态，所以不能接宾语。现代进行时表示将来计划时，还包含现在正在进行具体准备这一含义。",
            cn: "为了庆祝神奇词语节，图书馆将于下个月初举办小型图书巡回展。",
            jp: "Wonder Words Festivalを祝して、図書館は来月初めにミニチュア本の巡回展を開催します（is hosting）。"
        }
    },
    // [0434]
    {
        id: 14,
        target: "leave",
        category: "本番",
        stem: "Employees must shut down their computers, printers, and other electronic devices when ________ the office for the day.",
        options: ["leave", "leaves", "left", "leaving"],
        correct: "leaving",
        explanations: {
            guide: "when 后没有主语，是省略主语和 be 动词的用法，选 leaving。",
            family: "leave (v.原形离开) | leaves (v.第三人称单数离开) | left (v-ed过去式离开) | leaving (v-ing现在分词离开)。",
            details: "空格前的连词 when 后面没有主语，考虑这是 when they are leaving the office 省略主语和 be 动词的句型，当两个分句中主语相同时使用，因此选择 leaving。连词 while 和 if 的这种用法经常会出现在题目中。when 后面也有直接接过去分词的用法，但如果选 left，when employees are left the office 表示员工被留在了办公室，意思就不正确了。",
            cn: "员工结束当天工作离开办公室时必须关掉电脑、打印机和其他电子设备。",
            jp: "従業員はその日の仕事を終えて事務所を出る（leaving）とき、コンピューター、プリンター、その他の電子機器の電源を切らなければなりません。"
        }
    },
    // [0435]
    {
        id: 15,
        target: "delay",
        category: "本番",
        stem: "The opening of the concert hall ________ until a thorough safety inspection has been carried out.",
        options: ["delay", "to delay", "has been delayed", "will be delaying"],
        correct: "has been delayed",
        explanations: {
            guide: "空格后没有宾语，opening 是被推迟的一方，选被动语态 has been delayed。",
            family: "delay (v./n.推迟/延误) | to delay (v.不定式推迟) | has been delayed (v.现在完成时被动已被推迟) | will be delaying (v.将来进行时将推迟)。",
            details: "delay 意为“推迟”，是及物动词，作不及物动词时意思是“拖延”，与句意不符。空格后没有作宾语的名词，因此正确答案是被动语态的 has been delayed。开放是由于检查而“被推迟”的一方，不能选表示主动的 will be delaying。",
            cn: "音乐厅的开放被推迟至进行彻底的安全检查之后。",
            jp: "コンサートホールの開場は、徹底した安全検査が行われるまで延期されています（has been delayed）。"
        }
    },
    // [0436]
    {
        id: 16,
        target: "situate",
        category: "本番",
        stem: "________ about 20 kilometers from the city center is the Benin City Airport.",
        options: ["Situates", "Situated", "Situating", "Situation"],
        correct: "Situated",
        explanations: {
            guide: "倒装句还原为 the airport is ________ about...，选过去分词 Situated（位于）。",
            family: "Situates (v.第三人称单数使位于) | Situated (v-ed过去分词位于) | Situating (v-ing现在分词使位于) | Situation (n.情况/位置)。",
            details: "为了强调位置的便利性，使用了主语机场被移至句尾的倒装句，所以需要将句子还原成 the Benin City Airport is ________ about 20 kilometers...。空格中填入及物动词 situate 的过去分词作形容词的 Situated 后，可使句子意思通顺。Situating 需要宾语，Situation 与句意不符。",
            cn: "贝宁城机场位于距市中心约20千米的位置。",
            jp: "市中心から約20キロの位置に（Situated）ベニン市空港があります。"
        }
    },
    // [0437]
    {
        id: 17,
        target: "although",
        category: "本番",
        stem: "________ the Harbor Continental Hotel has been open for only two months, it has already become very popular among business travelers.",
        options: ["Although", "Despite", "Nevertheless", "Because"],
        correct: "Although",
        explanations: {
            guide: "空格后到逗号是分句，需要连词；前后转折，选 Although（虽然）。",
            family: "Although (conj.虽然) | Despite (prep.尽管) | Nevertheless (adv.然而) | Because (conj.因为)。",
            details: "空格后到逗号，以及逗号后面部分都是有主语和谓语动词的分句。可以连接两个分句的是连词，所以应该选择 Although 或 Because，排除介词 Despite 和副词 Nevertheless。前半句是酒店只开业了2个月，后半句是在商旅人士中很有人气，表示转折关系的 Although 最自然。介词后接名词，连词后接分句，副词没有连接功能。",
            cn: "港湾大陆酒店虽然只开业了两个月，但已经在商旅人士中有了很高的人气。",
            jp: "Harbor Continental Hotelは開業してわずか2か月ですが（Although）、出張者の間ですでに非常に人気があります。"
        }
    },
    // [0438]
    {
        id: 18,
        target: "according to",
        category: "本番",
        stem: "________ a recent survey, the top characteristics of effective managers include adaptability and sensitivity.",
        options: ["According to", "When", "In case", "Since"],
        correct: "According to",
        explanations: {
            guide: "空格后是名词 a recent survey，需要介词，选 According to（根据）。",
            family: "According to (prep.根据) | When (conj.当……时) | In case (conj.万一) | Since (conj./prep.自从/因为)。",
            details: "将空格后的 a recent survey 这一名词和逗号后的分句正确连接的是介词，选项中只有 According to 是介词，而“根据最近的调查”在意思上也通顺。When 和 In case 都是连词，用来连接分句与分句。Since 可以作连词，也可以作介词，但作介词时通常接过去的时间。adaptability 意为“适应性”，sensitivity 意为“敏感、悟性”。",
            cn: "最近的调查显示，高效管理人员的主要品质包括适应性和敏感性。",
            jp: "最近の調査によると（According to）、効果的な管理者の主な特性には適応力と感受性が含まれます。"
        }
    },
    // [0439]
    {
        id: 19,
        target: "as soon as",
        category: "本番",
        stem: "________ you finish writing your report, please e-mail it to Ms. Garcia, one of the seminar instructors.",
        options: ["As well as", "In addition to", "As soon as", "In regard to"],
        correct: "As soon as",
        explanations: {
            guide: "空格前后都是分句，需要连词，选 As soon as（一……就……）。",
            family: "As well as (prep.和……一样/以及) | In addition to (prep.除……之外) | As soon as (conj.一……就) | In regard to (prep.关于)。",
            details: "题目中的整体结构是空格加分句、逗号后分句，因此空格中需要填入连接两个分句的连词，选项中只有 As soon as 是连词。As well as 是介词，通常以 X as well as Y 的形式出现，需要接名词。In addition to 和 In regard to 都是介词，后面要接名词。",
            cn: "写完报告之后请立即发送电子邮件给研讨会的讲师之一 Garcia 女士。",
            jp: "報告書を書き終えたらすぐに（As soon as）、セミナー講師の一人であるGarcia氏にメールしてください。"
        }
    },
    // [0440]
    {
        id: 20,
        target: "but",
        category: "本番",
        stem: "We thank you for your order ________ regret to advise that it cannot be processed because the items are currently out of stock.",
        options: ["or", "but", "whether", "either"],
        correct: "but",
        explanations: {
            guide: "空格前后是感谢与缺货通知的转折关系，选连词 but（但是）。",
            family: "or (conj.或者) | but (conj.但是) | whether (conj.是否) | either (conj./adv.或者/也)。",
            details: "空格前是“对订单表示感谢”的积极内容，但空格后是“缺货的通知”的消极内容。空格前后的内容是转折关系，因此连接这两个分句、表示转折意思的是连词 but。thank...but regret... 是前后内容并列的结构。or 和句子含义不符，whether 是表示“是……还是……”的连词，either 通常以 either X or Y 的结构出现。",
            cn: "感谢您的订购，但很遗憾地通知您，由于该商品目前缺货，无法受理您的订单。",
            jp: "ご注文ありがとうございます。しかし（but）、商品が現在在庫切れのため、処理できないことをお知らせします。"
        }
    }
];
