// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0441-0450.js)
// 题目编号 0441-0450
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "when",
        pos: "连",
        ipa: "/wen/",
        cn: "当……的时候",
        jp: "〜のとき",
        family: "whenever / while / during",
        tips: "when 作连词后接分句；主语相同时可省略主语+be 动词，如 when opening a new account。while 也有同样的省略用法。",
        desc: "Call me when you arrive."
    },
    {
        word: "so",
        pos: "连",
        ipa: "/soʊ/",
        cn: "所以，因此",
        jp: "だから、そのため",
        family: "so that / therefore / because",
        tips: "so 连接两个分句表示结果；注意与表示目的的 so that 区分。commuter 意为通勤人员，means 意为手段、方法。",
        desc: "It was raining, so we stayed home."
    },
    {
        word: "at first",
        pos: "副",
        ipa: "/ət ˈfɜːrst/",
        cn: "一开始，起初",
        jp: "最初は、はじめは",
        family: "at last / first of all / although",
        tips: "句中已有 but 时，句首不能再用 Although，改用副词 At first 修饰整句。In light of、Despite 是介词，后接名词。",
        desc: "At first, I was nervous."
    },
    {
        word: "that",
        pos: "连",
        ipa: "/ðət/",
        cn: "引导宾语从句",
        jp: "〜ということ",
        family: "which / what / those",
        tips: "indicate that S V 表示表明 S 做了 V；that 在此可省略。what 作关系代词会使后面缺主语或宾语。",
        desc: "She said that she was busy."
    },
    {
        word: "except",
        pos: "介",
        ipa: "/ɪkˈsept/",
        cn: "除了",
        jp: "〜を除いて",
        family: "except for / in spite of / even though",
        tips: "结构为分句 + ________ + 名词时填介词；except 表示规则的例外，in spite of 表示尽管。",
        desc: "Everyone came except Tom."
    },
    {
        word: "and",
        pos: "连",
        ipa: "/ənd/",
        cn: "和，并且",
        jp: "そして、〜と",
        family: "but / if / such",
        tips: "in X, Y and Z 三个名词并列时最后用 and 连接。but 表示转折，such 是形容词无连接功能。",
        desc: "Tea and coffee are available."
    },
    {
        word: "unless",
        pos: "连",
        ipa: "/ənˈles/",
        cn: "除非",
        jp: "〜でない限り",
        family: "whether / due to / if",
        tips: "unless 接分句表示例外条件；due to 是介词，后接名词。",
        desc: "You cannot enter unless you have a ticket."
    },
    {
        word: "while",
        pos: "连",
        ipa: "/waɪl/",
        cn: "当……时候；而",
        jp: "〜の間、一方で",
        family: "during / whereas / when",
        tips: "while 接分句，during 接名词。while 还可表示两件事对比。",
        desc: "While I was cooking, he cleaned."
    },
    {
        word: "although",
        pos: "连",
        ipa: "/ɔːlˈðoʊ/",
        cn: "虽然，尽管",
        jp: "〜だけれども",
        family: "though / despite / consequently",
        tips: "Although 接分句，Despite 接名词，意思同为尽管。not only X but also Y 是固定组合。versatile 意为多才多艺的。",
        desc: "Although it rained, we went out."
    },
    {
        word: "after",
        pos: "连",
        ipa: "/ˈæftər/",
        cn: "在……之后",
        jp: "〜の後で",
        family: "before / during / due to",
        tips: "after 既可作连词接分句，也可作介词接名词，如 after October 31。exception 意为例外，be slated for X 意为预定，demolition 意为拆除。",
        desc: "After lunch, we left."
    }
];

// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0441]
    {
        id: 1,
        target: "when",
        category: "練習",
        stem: "The meeting was postponed until the following week ________ the conference room had already been reserved by another department for the entire afternoon.",
        options: ["then", "because", "so that", "when"],
        correct: "because",
        explanations: {
            guide: "空格前后都是分句，后半是推迟的原因，选连词 because（因为）。",
            family: "then (adv.当时/然后) | because (conj.因为) | so that (conj.以便/为了) | when (conj.当……的时候)。",
            details: "空格前是会议推迟的结果，空格后是会议室已被预订这一完整分句，构成原因说明，需要 because；when 表示时间与语义不合，so that 表示目的、then 是副词不能连接两个分句。",
            cn: "会议推迟到下周，因为会议室整个下午已被另一个部门预订了。",
            jp: "会議室が午後いっぱい別の部署に予約されていたため（because）、会議は翌週まで延期されました。"
        }
    },
    // [0442]
    {
        id: 2,
        target: "so",
        category: "練習",
        stem: "The museum will remain open until nine in the evening ________ a special event requires the galleries to be cleared earlier than usual.",
        options: ["unless", "when", "though", "so"],
        correct: "unless",
        explanations: {
            guide: "空格后是例外条件，选 unless（除非）。",
            family: "unless (conj.除非) | when (conj.当……的时候) | though (conj.虽然) | so (conj.所以)。",
            details: "空格前是开放到晚上九点的通常安排，空格后是需要提前清场的特殊情况，构成例外条件，需要 unless；so 表示结果、when 表示时间、though 表示转折，都不能引出例外条件。",
            cn: "博物馆将开放到晚上九点，除非特殊活动要求展厅比平时提前清场。",
            jp: "特別なイベントで通常より早く展示室を空ける必要がある場合を除き（unless）、博物館は夜9時まで開館します。"
        }
    },
    // [0443]
    {
        id: 3,
        target: "at first",
        category: "練習",
        stem: "________ the new software was considerably more expensive than the previous version, the manager approved the purchase because it would save staff several hours each week.",
        options: ["Despite", "At first", "Although", "In light of"],
        correct: "Although",
        explanations: {
            guide: "空格后是完整分句且与后文转折，选连词 Although（虽然）。",
            family: "Despite (prep.尽管) | At first (adv.一开始) | Although (conj.虽然) | In light of (prep.根据/鉴于)。",
            details: "空格后 the new software was... 是完整分句，逗号后是与之转折的主句，需要连接分句的 Although；Despite 和 In light of 是介词，后面需要接名词；At first 是副词，不能连接两个分句。",
            cn: "虽然新软件比旧版贵得多，但经理还是批准了购买，因为它每周能为员工节省数小时。",
            jp: "新しいソフトウェアは旧版よりかなり高価でしたが（Although）、毎週数時間を節約できるため、マネージャーは購入を承認しました。"
        }
    },
    // [0444]
    {
        id: 4,
        target: "that",
        category: "練習",
        stem: "The report, ________ was submitted to the board after several weeks of research, recommends opening two new branches in Southeast Asia next year.",
        options: ["those", "what", "that", "which"],
        correct: "which",
        explanations: {
            guide: "空格位于逗号之间作关系代词指代 report 并作主语，选 which。",
            family: "those (pron./adj.那些) | what (pron.什么/所……的) | that (conj.引导宾语从句) | which (pron.哪一个/关系代词)。",
            details: "The report, ________ was submitted... 中空格引导非限制性定语从句并在从句中作主语，先行词是事物 report，需要 which；that 一般不用于逗号后的非限制性从句，what 不能指代先行词，those 是指示代词不能引导从句。",
            cn: "这份经过数周研究后提交给董事会的报告建议明年在东南亚开设两家新分店。",
            jp: "数週間の調査の後、取締役会に提出された報告書（which）は、来年東南アジアに2つの新支店を開くことを勧めています。"
        }
    },
    // [0445]
    {
        id: 5,
        target: "except",
        category: "練習",
        stem: "________ the heavy traffic on the highway this morning, Ms. Carter arrived at the client meeting fifteen minutes ahead of schedule.",
        options: ["except", "in spite of", "furthermore", "even though"],
        correct: "in spite of",
        explanations: {
            guide: "空格后是名词短语且表示让步，选介词短语 in spite of（尽管）。",
            family: "except (prep.除了) | in spite of (prep.尽管) | furthermore (adv.此外/而且) | even though (conj.即使)。",
            details: "空格后 the heavy traffic 是名词短语，逗号后是完整分句，需要介词；语义是交通拥堵却提前到达，构成让步关系，选 in spite of。except 表示排除与语义不合，even though 是连词需要接分句，furthermore 是副词不能接名词短语作状语。",
            cn: "尽管今早高速公路交通拥堵，卡特女士还是提前十五分钟到达了客户会议。",
            jp: "今朝の高速道路の渋滞にもかかわらず（in spite of）、Carter氏は顧客との会議に15分早く到着しました。"
        }
    },
    // [0446]
    {
        id: 6,
        target: "and",
        category: "練習",
        stem: "The renovated office is bright and spacious, ________ the meeting rooms on the second floor remain rather cramped for large group discussions.",
        options: ["such", "but", "and", "if"],
        correct: "but",
        explanations: {
            guide: "空格前后分句形成对比转折，选 but（但是）。",
            family: "such (adj.这样的) | but (conj.但是) | and (conj.和/并且) | if (conj.如果)。",
            details: "空格前说办公室明亮宽敞，空格后说会议室仍然局促，前后是对比转折关系，需要 but；and 只是并列添加、if 引出条件、such 是形容词，都不能表达这种转折。",
            cn: "翻新后的办公室明亮宽敞，但二楼的会议室对于大型小组讨论来说仍然相当局促。",
            jp: "改装されたオフィスは明るく広々していますが（but）、2階の会議室は大人数の議論にはやや狭いままです。"
        }
    },
    // [0447]
    {
        id: 7,
        target: "unless",
        category: "練習",
        stem: "The flight to Chicago was delayed for nearly two hours ________ thick fog that had settled over the airport early in the morning.",
        options: ["unless", "due to", "whether", "so"],
        correct: "due to",
        explanations: {
            guide: "空格后是名词短语 thick fog，选介词 due to（由于）。",
            family: "unless (conj.除非) | due to (prep.由于) | whether (conj.是否) | so (conj.所以)。",
            details: "空格前是完整分句，空格后 thick fog 是名词短语，需要连接名词的介词 due to；unless 和 whether 是连词需要接分句，so 连接分句表示结果，都不能直接接名词短语。",
            cn: "飞往芝加哥的航班延误了近两小时，原因是清晨机场上空弥漫着浓雾。",
            jp: "朝早く空港に立ち込めた濃霧のため（due to）、シカゴ行きの便は約2時間遅れました。"
        }
    },
    // [0448]
    {
        id: 8,
        target: "while",
        category: "練習",
        stem: "________ the summer vacation, the library extends its opening hours so that students preparing for exams can study in the evening.",
        options: ["while", "during", "what", "such"],
        correct: "during",
        explanations: {
            guide: "空格后是名词短语 the summer vacation，选介词 during（在……期间）。",
            family: "while (conj.当……时候/而) | during (prep.在……期间) | what (pron.什么/所……的) | such (adj.这样的)。",
            details: "空格后到逗号前是名词短语，逗号后是完整分句，需要连接名词的介词 during；while 是连词需要接分句，what 和 such 不能构成时间状语。",
            cn: "暑假期间，图书馆延长开放时间，以便准备考试的学生晚上也能学习。",
            jp: "夏休みの間（during）、図書館は開館時間を延長し、試験勉強をする学生が夜も勉強できるようにしています。"
        }
    },
    // [0449]
    {
        id: 9,
        target: "although",
        category: "練習",
        stem: "________ his lack of experience in the industry, Mr. Park was hired because the interviewers were impressed by his enthusiasm and willingness to learn.",
        options: ["Although", "Consequently", "Not only", "Despite"],
        correct: "Despite",
        explanations: {
            guide: "空格后是名词短语 his lack of experience，选介词 Despite（尽管）。",
            family: "Although (conj.虽然) | Consequently (adv.因此) | Not only (adv.不仅) | Despite (prep.尽管)。",
            details: "空格后到逗号前是名词短语，逗号后是完整分句，需要介词 Despite；Although 是连词需要接分句，Consequently 是副词不能接名词短语，Not only 需要与 but also 搭配。",
            cn: "尽管帕克先生缺乏该行业的经验，但他还是被录用了，因为面试官对他的热情和学习意愿印象深刻。",
            jp: "業界での経験不足にもかかわらず（Despite）、Park氏は熱意と学ぶ意欲が面接官に好印象を与えたため採用されました。"
        }
    },
    // [0450]
    {
        id: 10,
        target: "after",
        category: "練習",
        stem: "The committee will announce its final decision ________ it has reviewed all of the applications submitted before the deadline last Friday.",
        options: ["during", "due to", "after", "either"],
        correct: "after",
        explanations: {
            guide: "空格后是完整分句且表示时间先后，选 after（在……之后）。",
            family: "during (prep.在……期间) | due to (prep.由于) | after (conj./prep.在……之后) | either (conj./adv.或者/也)。",
            details: "空格前是主句，空格后 it has reviewed... 是完整分句，表示审查完成之后再公布决定，需要连词 after；during 和 due to 是介词需要接名词，either 需要与 or 搭配，都不合结构。",
            cn: "委员会将在审查完上周五截止日期前提交的所有申请后，公布最终决定。",
            jp: "委員会は、先週金曜日の締め切り前に提出されたすべての申請を審査した後（after）、最終決定を発表します。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0441]
    {
        id: 11,
        target: "when",
        category: "本番",
        stem: "Customers must show proof of identification ________ opening a new account with the Banana Bank.",
        options: ["when", "because", "then", "so that"],
        correct: "when",
        explanations: {
            guide: "空格后是 opening 开头的 -ing 形式，选连词 when（当……的时候），省略了主语和 be 动词。",
            family: "when (conj.当……的时候) | because (conj.因为) | then (adv.当时/然后) | so that (conj.以便/为了)。",
            details: "能连接分句的是连词 when、because、so that。其中 when 在两个分句主语相同时可省略其后的主语+be 动词，空格后正是以动词 open 的 -ing 形式开头，可理解为 when customers are opening a new account；because 和 so that 需要接完整分句。then 是副词，不具备连接功能。",
            cn: "顾客在 Banana 银行开设新账户时必须出示身份证明。",
            jp: "Banana Bankで新規口座を開設する際（when opening）、顧客は身分証明書を提示しなければなりません。"
        }
    },
    // [0442]
    {
        id: 12,
        target: "so",
        category: "本番",
        stem: "The Skyway Bridge will be closed for roadwork on Friday, ________ commuters should consider other means of transportation.",
        options: ["when", "so", "though", "unless"],
        correct: "so",
        explanations: {
            guide: "空格前是通知、后是建议，前后为因果关系，选 so（所以）。",
            family: "when (conj.当……的时候) | so (conj.所以) | though (conj.虽然) | unless (conj.除非)。",
            details: "四个选项都是连接分句的连词，要看上下文。空格前是 Skyway Bridge 将在周五关闭的通知，空格后是上下班的人请考虑其他交通方式的建议，因此应填表示结果的 so；when、though、unless 与句意都不相符。commuter 是通勤人员，means 是手段、方法。",
            cn: "周五 Skyway 大桥将因道路施工而关闭，所以建议上下班的人考虑使用其他交通工具。",
            jp: "Skyway Bridgeは金曜日に道路工事のため閉鎖されるので（so）、通勤者は他の交通手段を検討してください。"
        }
    },
    // [0443]
    {
        id: 13,
        target: "at first",
        category: "本番",
        stem: "________ Dr. Martin expected his patients to take advantage of the extended office hours, but they actually preferred earlier appointments.",
        options: ["Although", "In light of", "Despite", "At first"],
        correct: "At first",
        explanations: {
            guide: "句中已有连词 but，空格应填副词 At first（一开始）。",
            family: "Although (conj.虽然) | In light of (prep.根据/鉴于) | Despite (prep.尽管) | At first (adv.一开始)。",
            details: "整体结构是分句 but 分句，句中已有连词 but，即使没有空格也是完整的一句话，因此空格中应填修饰语，选副词 At first。Although 后面可接分句，但已有 but 时不能使用；In light of 和 Despite 都是介词，后面需要接名词。",
            cn: "一开始马丁医生希望病人能够充分利用延长的看病时间，但实际上病人们更喜欢早一点预约。",
            jp: "最初（At first）、Martin医師は患者が延長された診療時間を活用すると期待していましたが、実際には早い予約を好みました。"
        }
    },
    // [0444]
    {
        id: 14,
        target: "that",
        category: "本番",
        stem: "A recent survey indicates ________ 47 percent of travelers do not get enough sleep on business trips.",
        options: ["that", "what", "which", "those"],
        correct: "that",
        explanations: {
            guide: "indicate 后接 that 从句，选连词 that。",
            family: "that (conj.引导宾语从句) | what (pron.什么/所……的) | which (pron.哪一个/关系代词) | those (pron./adj.那些)。",
            details: "空格前的动词 indicate 后面需要接 that 从句，构成 indicate that S V 句型，意思是表明 S 做了 V，所以选 that。what 作关系代词成为名词性从句作 indicate 的宾语时，后面内容将缺主语或宾语；which 作关系代词需要先行词；those 后会变成那些 47% 的商旅人士，而那些指代的内容缺失。",
            cn: "最近的调查指出 47% 的商旅人士在出差时睡眠不足。",
            jp: "最近の調査は、出張者の47パーセントが十分な睡眠を取れていないこと（that）を示しています。"
        }
    },
    // [0445]
    {
        id: 15,
        target: "except",
        category: "本番",
        stem: "All city bus passengers should exit through the rear door, ________ passengers with small children and strollers.",
        options: ["even though", "furthermore", "in spite of", "except"],
        correct: "except",
        explanations: {
            guide: "空格后是名词，规则的例外用介词 except（除了）。",
            family: "even though (conj.即使) | furthermore (adv.此外/而且) | in spite of (prep.尽管) | except (prep.除了)。",
            details: "整体结构是分句，________ 名词，因此空格中需要填连接名词和前面分句的介词，in spite of 和 except 都是介词。空格前从后门下车表示规则，空格后是带小孩和婴儿车的乘客，填 except 可将后面看作规则的例外；in spite of 意为尽管，与句意不符。even though 是连接两个分句的连词，furthermore 是不具备连接功能的副词。",
            cn: "除了带小孩和婴儿车的乘客外，所有城市公共汽车的乘客都应该从后门下车。",
            jp: "小さな子供とベビーカーを連れた乗客を除き（except）、すべての市バス乗客は後部ドアから降りてください。"
        }
    },
    // [0446]
    {
        id: 16,
        target: "and",
        category: "本番",
        stem: "Currently, the Tokyo Central Bank has overseas branches in the UK, the US, ________ China.",
        options: ["and", "if", "such", "but"],
        correct: "and",
        explanations: {
            guide: "三个地名并列，选并列连词 and（和）。",
            family: "and (conj.和/并且) | if (conj.如果) | such (adj.这样的) | but (conj.但是)。",
            details: "空格中填入并列连词 and 后，成为 in X, Y and Z，即介词 in 的宾语三个名词并列的结构。if 是连接分句的连词，such 是不具备连接功能的形容词，but 会将上下文变为转折结构，与句意不符。",
            cn: "目前东京中央银行在英国、美国和中国都设有海外分行。",
            jp: "現在、Tokyo Central Bankは英国、米国、中国（and China）に海外支店を持っています。"
        }
    },
    // [0447]
    {
        id: 17,
        target: "unless",
        category: "本番",
        stem: "Apple Hills residents are encouraged to renew their driver's licenses online ________ they have already expired.",
        options: ["whether", "so", "unless", "due to"],
        correct: "unless",
        explanations: {
            guide: "空格后是例外条件分句，选 unless（除非）。",
            family: "whether (conj.是否) | so (conj.所以) | unless (conj.除非) | due to (prep.由于)。",
            details: "空格中需要填入连接前后分句的连词。空格后表示的是需要在网上更新驾照的例外条件，因此在 whether、so、unless 中符合句意的是 unless；whether 意为是否、so 意为因此，与句意不符。due to 意为由于，是介词，后面要接名词。",
            cn: "Apple Hills 居民被鼓励在网上更新驾照，除非驾照已经过期了。",
            jp: "Apple Hillsの住民は、免許証がすでに期限切れでない限り（unless）、オンラインで更新するよう勧められています。"
        }
    },
    // [0448]
    {
        id: 18,
        target: "while",
        category: "本番",
        stem: "Jackets are required for club members in the main dining room ________ casual dress is acceptable in all other areas of the club.",
        options: ["during", "what", "such", "while"],
        correct: "while",
        explanations: {
            guide: "空格前后都有分句且形成对比，选连词 while（而）。",
            family: "during (prep.在……期间) | what (pron.什么/所……的) | such (adj.这样的) | while (conj.当……时候/而)。",
            details: "空格前后都有分句，因此连接两个分句的应当是连词，选项中只有 while 是连词，表示对比两件事物。during 意为在……期间，是介词，需要接名词；what 如果作关系代词，则缺主语或宾语；such 意为那样的，是不具备连接功能的形容词。",
            cn: "俱乐部成员在主餐厅必须穿西装上衣，而在俱乐部其他区域则可以随便服。",
            jp: "クラブ会員はメインダイニングルームではジャケットが必要ですが、一方で（while）クラブの他のエリアではカジュアルな服装が認められています。"
        }
    },
    // [0449]
    {
        id: 19,
        target: "although",
        category: "本番",
        stem: "________ she has already proved herself a versatile actress, Helen Kuroshima continues to study to develop her acting style.",
        options: ["Not only", "Although", "Despite", "Consequently"],
        correct: "Although",
        explanations: {
            guide: "空格后是完整分句且与后文转折，选 Although（虽然）。",
            family: "Not only (adv.不仅) | Although (conj.虽然) | Despite (prep.尽管) | Consequently (adv.因此)。",
            details: "空格中需要填入连接前后分句的连词，选项中只有 Although 是连词。Not only 需要以 not only X but also Y 的形式出现；Despite 也是尽管的意思，但是它是介词，需要接名词；Consequently 意为因此，是不具备连接功能的副词。versatile 意为多才多艺的。",
            cn: "虽然海伦·黑岛已证明自己是个多才多艺的女演员，但她还在为形成她的表演风格而不断学习着。",
            jp: "Helen Kuroshimaはすでに多才な女優であることを証明していますが（Although）、演技スタイルを磨くために学び続けています。"
        }
    },
    // [0450]
    {
        id: 20,
        target: "after",
        category: "本番",
        stem: "With the exception of a few pavilions, all are slated for removal or demolition ________ the trade show closes on October 31.",
        options: ["after", "either", "due to", "during"],
        correct: "after",
        explanations: {
            guide: "空格前后都是分句，选连词 after（在……之后）。",
            family: "after (conj./prep.在……之后) | either (conj./adv.或者/也) | due to (prep.由于) | during (prep.在……期间)。",
            details: "空格前后都是分句，因此需要填入连接两个分句的连词，选项中只有 after 是连词。像 after October 31 一样，after 也经常作为介词出现。either 经常作为 either X or Y 的固定组合出现；due to 和 during 都是介词，后面需要接名词。exception 意为例外，be slated for X 意为预定，demolition 意为拆除。",
            cn: "除几个展馆之外，所有展馆都将在 10 月 31 日贸易展结束时撤走或拆除。",
            jp: "いくつかのパビリオンを除き、すべては10月31日に見本市が閉幕した後（after）、撤去または解体される予定です。"
        }
    }
];
