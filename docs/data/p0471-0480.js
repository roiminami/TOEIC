// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0471-0480.js)
// 题目编号 0471-0480
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "although",
        pos: "连",
        ipa: "/ɔːlˈðoʊ/",
        cn: "尽管，虽然",
        jp: "～だけれども",
        family: "although / despite",
        tips: "although 后接分句表让步；despite 后接名词。advisory 意为“顾问的，咨询的”。",
        desc: "Although it was late, we kept working."
    },
    {
        word: "except for",
        pos: "介",
        ipa: "/ɪkˈsept fɔːr/",
        cn: "除了",
        jp: "～を除いて",
        family: "except for / apart from",
        tips: "except for 后接名词，表示“除了”；apart 单独使用是副词，apart from 才是介词短语。",
        desc: "Everyone except for Tom came."
    },
    {
        word: "whether",
        pos: "连",
        ipa: "/ˈweðər/",
        cn: "是否；无论是……还是",
        jp: "～かどうか；～であれ",
        family: "whether X or Y",
        tips: "whether X or Y 表示“是 X 还是 Y”，可省略主语和 be 动词；therefore 是副词表结果。",
        desc: "I don't know whether he will come."
    },
    {
        word: "provided that",
        pos: "连",
        ipa: "/prəˈvaɪdɪd ðæt/",
        cn: "假如，只要",
        jp: "～という条件で",
        family: "provided that / providing that",
        tips: "provided that 与 providing that 同义，都可省略 that；otherwise 是副词表“否则”。",
        desc: "You can go provided that you finish your work."
    },
    {
        word: "whenever",
        pos: "连",
        ipa: "/wenˈevər/",
        cn: "在任何……时候，每当",
        jp: "～するときはいつでも",
        family: "whenever / whether X or Y",
        tips: "whenever 连接两个分句表示“每当”；whether 连接分句时用于 whether X or Y 的形式。",
        desc: "Whenever I visit, she cooks for me."
    },
    {
        word: "before",
        pos: "介",
        ipa: "/bɪˈfɔːr/",
        cn: "在……之前",
        jp: "～の前に",
        family: "before doing",
        tips: "before doing 表示“在做……之前”，Part 5 经常出现 before 接动名词的形式；renew 意为“更新”。",
        desc: "Wash your hands before eating."
    },
    {
        word: "in order that",
        pos: "连",
        ipa: "/ɪn ˈɔːrdər ðæt/",
        cn: "为了",
        jp: "～するために",
        family: "in order that / so that",
        tips: "in order that 与 so that 一样表示目的，后接分句；in regard to、because of 是介词，however 是副词。",
        desc: "He spoke loudly in order that everyone could hear."
    },
    {
        word: "given",
        pos: "介",
        ipa: "/ˈɡɪvən/",
        cn: "考虑到",
        jp: "～を考慮すると",
        family: "given / since",
        tips: "given 后接名词表示“考虑到”；since 后接过去时间起点或分句。invaluable 意为“宝贵的”，asset 意为“有价值的人/财产”。",
        desc: "Given the cost, we should wait."
    },
    {
        word: "unless",
        pos: "连",
        ipa: "/ənˈles/",
        cn: "除非",
        jp: "～でない限り",
        family: "unless / so that",
        tips: "unless 后接分句表示例外条件；so that 表目的，because of 是介词，however 是副词。",
        desc: "We will go unless it rains."
    },
    {
        word: "notwithstanding",
        pos: "介",
        ipa: "/ˌnɑːtwɪθˈstændɪŋ/",
        cn: "尽管",
        jp: "～にもかかわらず",
        family: "notwithstanding / despite / in spite of",
        tips: "notwithstanding 与 despite、in spite of 同义，后接名词；although 后接分句。",
        desc: "Notwithstanding the rain, we went out."
    },
];

// 2. 题目数据库 (Questions Database)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0471]
    {
        id: 1,
        target: "although",
        category: "練習",
        stem: "________ his many years of experience in the industry, Mr. Yaguchi was not invited to join the advisory board after his retirement, which surprised many of his former colleagues.",
        options: ["Although", "Until", "Once", "Despite"],
        correct: "Despite",
        explanations: {
            guide: "空格后是名词短语 his many years of experience，需要介词 Despite（尽管）。",
            family: "Although (conj.尽管) | Until (conj./prep.直到) | Once (conj.一旦) | Despite (prep.尽管)。",
            details: "空格后到逗号前是名词短语 his many years of experience in the industry，没有谓语，需要介词引导；Although、Once、Until 都是连词，需要接完整分句，不能直接接名词短语。",
            cn: "尽管在该行业有多年经验，矢口先生退休后却没有被邀请加入顾问委员会，这让他的许多前同事感到惊讶。",
            jp: "業界での長年の経験にもかかわらず（Despite）、矢口氏は退職後、顧問委員会への参加を求められず、多くの元同僚を驚かせました。"
        }
    },
    // [0472]
    {
        id: 2,
        target: "except for",
        category: "練習",
        stem: "All of the reports were submitted on time, ________ the sales figures for March had to be corrected after the meeting.",
        options: ["even though", "except for", "also", "apart"],
        correct: "even though",
        explanations: {
            guide: "空格后是完整分句 the sales figures...had to be corrected，表让步用 even though（尽管）。",
            family: "even though (conj.尽管) | except for (prep.除了) | also (adv.也) | apart (adv.分开)。",
            details: "空格后是完整分句，与前句“报告按时提交”形成让步转折，需要连词；except for 是介词需要接名词，apart 和 also 是副词，不能连接分句。",
            cn: "所有报告都按时提交了，尽管三月份的销售数据在会后不得不更正。",
            jp: "すべての報告書は期限内に提出されましたが（even though）、3月の売上数値は会議後に修正しなければなりませんでした。"
        }
    },
    // [0473]
    {
        id: 3,
        target: "whether",
        category: "練習",
        stem: "The new system has reduced processing time significantly. ________, the company plans to introduce it to all branch offices next year.",
        options: ["whether", "since", "therefore", "because"],
        correct: "therefore",
        explanations: {
            guide: "空格位于新句子句首，表示前句的结果，用副词 therefore（因此）。",
            family: "whether (conj.是否/无论是……还是) | since (conj./prep.因为/自……以来) | therefore (adv.因此) | because (conj.因为)。",
            details: "空格后是完整句子 the company plans to introduce...，与前句是因果结果关系，需要句首副词；whether 需要与 or 搭配或引导名词从句，since 和 because 是连词需要引导从句，不能独立放在句首连接两个句子。",
            cn: "新系统大幅缩短了处理时间。因此，公司计划明年将其推广到所有分公司。",
            jp: "新しいシステムは処理時間を大幅に短縮しました。そのため（therefore）、会社は来年すべての支店に導入する計画です。"
        }
    },
    // [0474]
    {
        id: 4,
        target: "provided that",
        category: "練習",
        stem: "Please submit your application by Friday. ________, it may not be processed in time for the next training session.",
        options: ["otherwise", "except for", "provided that", "in spite of"],
        correct: "otherwise",
        explanations: {
            guide: "空格位于新句子句首，表示“否则”用副词 otherwise。",
            family: "otherwise (adv.否则) | except for (prep.除了) | provided that (conj.假如/只要) | in spite of (prep.尽管)。",
            details: "空格后是完整句子 it may not be processed...，与前句构成“不按时提交就会赶不上”的关系，需要表否则的副词；except for 和 in spite of 是介词需要接名词，provided that 是连词需要引导条件从句。",
            cn: "请在周五前提交申请。否则，可能来不及处理，赶不上下一期培训。",
            jp: "金曜日までに申請書を提出してください。さもなければ（otherwise）、次の研修に間に合うよう処理されないかもしれません。"
        }
    },
    // [0475]
    {
        id: 5,
        target: "whenever",
        category: "練習",
        stem: "Please let us know ________ you would like the documents sent by e-mail or by regular mail, so that we can prepare them accordingly.",
        options: ["whenever", "what", "whether", "which"],
        correct: "whether",
        explanations: {
            guide: "whether 与后面的 or 搭配，表示“是……还是”，空格引导名词从句作 know 的宾语。",
            family: "whenever (conj.每当) | what (pron.什么) | whether (conj.是否) | which (pron.哪一个/关系代词)。",
            details: "let us know 后需要名词从句作宾语，空格后 you would like the documents sent by e-mail or by regular mail 中有 or 呼应，需要 whether 构成 whether...or...；whenever 引导时间状语从句，what 和 which 填入后从句成分不完整。",
            cn: "请告诉我们您希望文件通过电子邮件还是普通邮件发送，以便我们相应准备。",
            jp: "書類をメールで送るか通常郵便で送るか（whether）お知らせください。こちらで準備いたします。"
        }
    },
    // [0476]
    {
        id: 6,
        target: "before",
        category: "練習",
        stem: "________ the new policy was introduced last year, employees were allowed to work from home only once a month.",
        options: ["before", "from", "and", "although"],
        correct: "although",
        explanations: {
            guide: "空格后是完整分句 the new policy was introduced...，表让步用 although（尽管）。",
            family: "before (prep./conj.在……之前) | from (prep.从) | and (conj.和) | although (conj.虽然)。",
            details: "空格后到逗号前是完整分句，逗号后是主句，两者是让步关系，需要连词；before 在此接分句表时间会与“政策出台后仍每月一次”的意思矛盾，from 是介词需要接名词，and 不能引导从句。",
            cn: "尽管新政策去年已经出台，员工每月仍只能在家办公一次。",
            jp: "新しい方針が昨年導入されたにもかかわらず（although）、従業員は月に1回しか在宅勤務が認められていませんでした。"
        }
    },
    // [0477]
    {
        id: 7,
        target: "in order that",
        category: "練習",
        stem: "Sales increased in the first half of the year. ________, they fell sharply in the second half because of rising competition.",
        options: ["However", "Because of", "In order that", "In regard to"],
        correct: "However",
        explanations: {
            guide: "空格位于新句子句首，与前句形成转折，用副词 However（然而）。",
            family: "However (adv.然而) | Because of (prep.由于) | In order that (conj.为了) | In regard to (prep.关于)。",
            details: "空格后是完整句子 they fell sharply...，与前句销量增长形成对比转折，需要句首副词；Because of 和 In regard to 是介词需要接名词，In order that 是连词需要引导目的从句。",
            cn: "上半年销量有所增长。然而，由于竞争加剧，下半年销量大幅下滑。",
            jp: "上半期は売上が増加しました。しかし（However）、競争の激化により下半期は急激に落ち込みました。"
        }
    },
    // [0478]
    {
        id: 8,
        target: "given",
        category: "練習",
        stem: "________ the company was founded ten years ago, it has opened offices in five countries and doubled its workforce.",
        options: ["Given", "That", "So", "Since"],
        correct: "Since",
        explanations: {
            guide: "空格后是分句 the company was founded ten years ago，表示自那时以来用 Since。",
            family: "Given (prep.考虑到) | That (conj.引导从句) | So (adv./conj.因此/以便) | Since (conj./prep.自……以来/因为)。",
            details: "空格后到逗号前是完整分句，主句是现在完成时 has opened，表示自公司成立以来，需要表时间起点的连词；Given 是介词需要接名词，That 和 So 不能引导这种时间状语从句。",
            cn: "自公司十年前成立以来，它已在五个国家开设了办事处，员工人数也翻了一番。",
            jp: "会社が10年前に設立されて以来（Since）、5か国に事務所を開設し、従業員数は倍増しました。"
        }
    },
    // [0479]
    {
        id: 9,
        target: "unless",
        category: "練習",
        stem: "The manager explained the new procedure in detail ________ every employee could follow it without making mistakes.",
        options: ["however", "unless", "so that", "because of"],
        correct: "so that",
        explanations: {
            guide: "空格后是分句 every employee could follow it，表目的用 so that（以便）。",
            family: "however (adv.然而) | unless (conj.除非) | so that (conj.以便) | because of (prep.因为)。",
            details: "空格前后都是分句，后半表示详细说明的目的，需要表目的的连词；unless 表例外条件与句意不符，however 是副词，because of 是介词需要接名词。",
            cn: "经理详细说明了新程序，以便每位员工都能照着做而不出错。",
            jp: "マネージャーは、すべての従業員が間違いなく従えるよう（so that）、新しい手順を詳しく説明しました。"
        }
    },
    // [0480]
    {
        id: 10,
        target: "notwithstanding",
        category: "練習",
        stem: "________ the product was popular with users, the company decided to discontinue it because support costs had become too high.",
        options: ["notwithstanding", "however", "although", "even"],
        correct: "although",
        explanations: {
            guide: "空格后是完整分句 the product was popular...，表让步用 although（尽管）。",
            family: "notwithstanding (prep.尽管) | however (adv.然而) | although (conj.虽然) | even (adv.甚至)。",
            details: "空格后到逗号前是完整分句，逗号后是主句，两者是让步关系，需要连词；notwithstanding 是介词需要接名词，however 和 even 是副词，不能引导从句。",
            cn: "尽管该产品深受用户欢迎，公司还是决定停产，因为支持成本变得太高了。",
            jp: "その製品は利用者に人気がありましたが（although）、サポートコストが高くなりすぎたため、会社は生産を中止することにしました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0471]
    {
        id: 11,
        target: "although",
        category: "本番",
        stem: "________ Mr. Yaguchi retired ten years ago, companies still request his assistance in an advisory role.",
        options: ["Although", "Once", "Despite", "Until"],
        correct: "Although",
        explanations: {
            guide: "空格需要连接逗号前后分句，表让步且意思通顺的是 Although（尽管）。",
            family: "Although (conj.尽管) | Once (conj.一旦) | Despite (prep.尽管) | Until (conj./prep.直到)。",
            details: "空格后 Mr. Yaguchi retired ten years ago 是完整分句，逗号后是主句，两者是让步关系，需要连词；Once 和 Until 都不符合时态，意思也不通；Despite 是需要接名词的介词。",
            cn: "尽管矢口先生 10 年前就退休了，但公司仍要求他作为顾问进行协助。",
            jp: "矢口氏は10年前に退職しましたが（Although）、企業は今も顧問としての支援を求めています。"
        }
    },
    // [0472]
    {
        id: 12,
        target: "except for",
        category: "本番",
        stem: "Everyone in the finance division ________ staff members working on special projects is expected to attend the meeting tomorrow afternoon.",
        options: ["apart", "even though", "also", "except for"],
        correct: "except for",
        explanations: {
            guide: "空格后是名词 staff members，作定语修饰主语 Everyone 的介词是 except for（除了）。",
            family: "apart (adv.分开) | even though (conj.尽管) | also (adv.也) | except for (prep.除了)。",
            details: "句子基本结构是 Everyone...is expected，中间部分是主语的修饰语；空格后是名词 staff members，需要介词连接；apart 和 also 是没有连接功能的副词，even though 是连词需要接分句。",
            cn: "除了负责特别项目的职员外，财务部的所有职员都被要求出席明天下午的会议。",
            jp: "特別プロジェクトに取り組む職員を除いて（except for）、財務部門の全員が明日の午後の会議に出席することになっています。"
        }
    },
    // [0473]
    {
        id: 13,
        target: "whether",
        category: "本番",
        stem: "To receive the following month's issue, subscriptions should be sent in by the 15th of each month ________ submitted electronically or by mail.",
        options: ["whether", "because", "since", "therefore"],
        correct: "whether",
        explanations: {
            guide: "whether 与空格后的 or 同时使用，whether X or Y 表示“是 X 还是 Y”。",
            family: "whether (conj.是否/无论是……还是) | because (conj.因为) | since (conj./prep.因为/自……以来) | therefore (adv.因此)。",
            details: "空格后 submitted electronically or by mail 中省略了主语和 be 动词，并有 or 与之呼应，需要 whether 构成 whether...or...；because 需要接完整句子，since 意思不通，therefore 是副词不能连接。",
            cn: "为了收到下个月的刊物，需要在每个月 15 日前通过线上或邮寄方式缴纳订阅费。",
            jp: "翌月号を受け取るため、購読料は毎月15日までに、電子的に送るか郵送するか（whether）にかかわらず送付しなければなりません。"
        }
    },
    // [0474]
    {
        id: 14,
        target: "provided that",
        category: "本番",
        stem: "Workers can leave the factory early ________ they have received permission to do so from a supervisor.",
        options: ["otherwise", "except for", "in spite of", "provided that"],
        correct: "provided that",
        explanations: {
            guide: "空格前后是两个分句，只有 provided that（假如）是连接分句的连词。",
            family: "otherwise (adv.否则) | except for (prep.除了) | in spite of (prep.尽管) | provided that (conj.假如/只要)。",
            details: "空格后 they have received permission... 是完整分句，表示提前离开的条件，需要表条件的连词；otherwise 是副词，与句意不符；except for 和 in spite of 都是介词，需要接名词。",
            cn: "只要得到上司的许可，工人们就可以从工厂早退。",
            jp: "上司の許可を受けていれば（provided that）、労働者は工場を早退できます。"
        }
    },
    // [0475]
    {
        id: 15,
        target: "whenever",
        category: "本番",
        stem: "Mr. Williams usually brings gifts to his colleagues ________ he returns from an overseas business trip.",
        options: ["which", "whenever", "whether", "what"],
        correct: "whenever",
        explanations: {
            guide: "空格连接前后两个分句，与上下文意思相符的是 whenever（在任何……时候）。",
            family: "which (pron.哪一个/关系代词) | whenever (conj.每当) | whether (conj.是否) | what (pron.什么)。",
            details: "空格后 he returns from an overseas business trip 是完整分句，表示每次回来都带礼物，需要表时间的连词；whether 连接分句时用于 whether X or Y 的形式；which 和 what 是关系代词，填入后将缺少主语或宾语。",
            cn: "威廉姆斯先生每次从国外出差回来时，通常都会给同事们带礼物。",
            jp: "ウィリアムズ氏は海外出張から戻るたびに（whenever）、通常同僚に贈り物を持ってきます。"
        }
    },
    // [0476]
    {
        id: 16,
        target: "before",
        category: "本番",
        stem: "Tanton City passed legislation requiring all drivers age 75 and older to pass a vision test ________ renewing their driver's license.",
        options: ["although", "before", "and", "from"],
        correct: "before",
        explanations: {
            guide: "空格前是句子，后面是动名词短语 renewing...，与句意相符的介词是 before（在……之前）。",
            family: "although (conj.虽然) | before (prep./conj.在……之前) | and (conj.和) | from (prep.从)。",
            details: "空格后 renewing their driver's license 是动名词结构，表示更新驾照之前通过视力测试，需要 before 构成 before doing；although 后面也可以接分词，但在这里不符合句子意思，and 和 from 在意思上也不通。",
            cn: "坦顿市通过了立法，要求所有 75 岁以上的司机在更新驾照前必须通过视力测试。",
            jp: "タントン市は、75歳以上のすべての運転者が運転免許を更新する前に（before）視力検査に合格することを義務付ける法律を可決しました。"
        }
    },
    // [0477]
    {
        id: 17,
        target: "in order that",
        category: "本番",
        stem: "________ the book may be understood by non-specialists, the first two chapters provide a detailed introduction.",
        options: ["In regard to", "Because of", "However", "In order that"],
        correct: "In order that",
        explanations: {
            guide: "空格需要连接逗号前后两个分句，可以作连词的只有 In order that（为了）。",
            family: "In regard to (prep.关于) | Because of (prep.由于) | However (adv.然而) | In order that (conj.为了)。",
            details: "空格后 the book may be understood by non-specialists 是完整分句，表示目的，逗号后是主句，需要表目的的连词；In regard to 和 Because of 是介词需要接名词，However 是没有连接功能的副词。",
            cn: "为了让不是专家的人也能够理解，这本书的前两章提供了详细的介绍。",
            jp: "専門家でない人にも理解できるよう（In order that）、この本の最初の2章では詳しい紹介がされています。"
        }
    },
    // [0478]
    {
        id: 18,
        target: "given",
        category: "本番",
        stem: "________ her extensive experience and past successes, Ms. Isohi is expected to be an invaluable asset to our company.",
        options: ["So", "That", "Given", "Since"],
        correct: "Given",
        explanations: {
            guide: "空格后到逗号前是名词结构，需要介词，与句意相符的是 Given（考虑到）。",
            family: "So (adv./conj.因此/以便) | That (conj.引导从句) | Given (prep.考虑到) | Since (conj./prep.自……以来/因为)。",
            details: "空格后 her extensive experience and past successes 是名词结构，逗号后是一句话，需要介词引导；Since 后面需要接过去时间的起点或完整分句，So 是副词或连词，That 作连词时需要接完整句子，都不能直接接名词结构表“考虑到”。",
            cn: "考虑到伊索希女士丰富的经验和过去的成功，她对我们公司来说是宝贵的人才。",
            jp: "磯日氏の豊富な経験と過去の成功を考慮すると（Given）、彼女は当社にとって貴重な人材になると期待されています。"
        }
    },
    // [0479]
    {
        id: 19,
        target: "unless",
        category: "本番",
        stem: "The fun run will be postponed until March 23 ________ the weather clears up by Friday.",
        options: ["unless", "however", "because of", "so that"],
        correct: "unless",
        explanations: {
            guide: "空格后是使活动不会延期的例外条件，连接前后分句的连词是 unless（除非）。",
            family: "unless (conj.除非) | however (adv.然而) | because of (prep.因为) | so that (conj.以便)。",
            details: "空格后 the weather clears up by Friday 是完整分句，表示延期决定的例外条件，需要表条件的连词；so that 表目的意思不符，however 是副词，because of 是连接名词的介词。",
            cn: "趣味赛跑将延期至 3 月 23 日，除非周五天气转晴。",
            jp: "ファンランは、金曜日までに天気が回復しない限り（unless）、3月23日まで延期されます。"
        }
    },
    // [0480]
    {
        id: 20,
        target: "notwithstanding",
        category: "本番",
        stem: "Due to excessive requests for support, GeoMax Technologies has decided to remove a map application from its mobile phones, ________ the product's popularity.",
        options: ["although", "notwithstanding", "however", "even"],
        correct: "notwithstanding",
        explanations: {
            guide: "空格前是句子，后面是名词 the product's popularity，只有表示“尽管”的 notwithstanding 是介词。",
            family: "although (conj.虽然) | notwithstanding (prep.尽管) | however (adv.然而) | even (adv.甚至)。",
            details: "空格后 the product's popularity 是名词，需要介词连接并表示让步；although 需要接句子，however 和 even 都是副词，不能直接接名词作状语。",
            cn: "由于过多的支持请求，GeoMax Technologies 决定从他们的移动电话中删除地图 APP，尽管这个产品很受欢迎。",
            jp: "サポートの要請が多すぎるため、GeoMax Technologiesは、その製品の人気にもかかわらず（notwithstanding）、携帯電話から地図アプリを削除することにしました。"
        }
    },
];
