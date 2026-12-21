// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0181-0190.js)
// 题目编号 0181-0190
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "precisely",
        pos: "副",
        ipa: "/prɪˈsaɪsli/",
        cn: "恰好地，准确地",
        jp: "正確に、ちょうど",
        family: "precise / precision / preciseness",
        tips: "修饰数词的是副词，如 precisely eight years（正好 8 年），这一点要牢记。注意区分形容词 precise（准确的）和名词 precision、preciseness（精确、准确）。",
        desc: "The meeting starts at precisely nine o'clock."
    },
    {
        word: "exhaustively",
        pos: "副",
        ipa: "/ɪɡˈzɔːstɪvli/",
        cn: "彻底地，详尽地",
        jp: "徹底的に、詳しく",
        family: "exhaustive / exhaustion / exhausting",
        tips: "句子结构完整时，空格常填修饰动词的副词。注意区分形容词 exhaustive（详尽的）、exhausting（使人疲惫不堪的）和名词 exhaustion（筋疲力尽）。",
        desc: "She studied the report exhaustively."
    },
    {
        word: "attendee",
        pos: "名",
        ipa: "/əˌtenˈdiː/",
        cn: "参加者",
        jp: "参加者",
        family: "attendance / attend / attended / attendees",
        tips: "主语关系代词 who 的先行词一定是人，所以空格需要表示人的名词 attendees。attendance 表示出席人数或出席，不是人；动词 attend 表示参加。",
        desc: "Each attendee received a name badge."
    },
    {
        word: "edited",
        pos: "形",
        ipa: "/ˈedɪtɪd/",
        cn: "编辑过的，删减的",
        jp: "編集された",
        family: "edit / editing / edits",
        tips: "冠词和名词之间可填作形容词的分词。名词 version 与动词 edit 之间是被编辑的被动关系，所以用过去分词 edited；editing 表示正在编辑，与 version 搭配不通。",
        desc: "This is the edited version of the film."
    },
    {
        word: "foundation",
        pos: "名",
        ipa: "/faʊnˈdeɪʃn/",
        cn: "创建；基础，基金",
        jp: "設立；基礎、財団",
        family: "found / founded / foundations",
        tips: "所有格 its 后应填名词。foundation 表示创建时是不可数名词；作可数名词时表示基础、基金，复数 foundations 不符合 its foundation 的语境。found 是动词创立，founded 是过去式或过去分词。",
        desc: "The school was built on a strong foundation."
    },
    {
        word: "imaginative",
        pos: "形",
        ipa: "/ɪˈmædʒɪnətɪv/",
        cn: "富有想象力的，独创的",
        jp: "想像力豊かな、独創的な",
        family: "imagination / imagine / imaginary",
        tips: "空格后紧跟名词 commercials 时应填修饰名词的形容词。imaginative 表示富有想象力的；imaginary 表示想象中的，与广告语境不符。imagination 是名词想象力，imagine 是动词想象。",
        desc: "She wrote an imaginative story."
    },
    {
        word: "exceedingly",
        pos: "副",
        ipa: "/ɪkˈsiːdɪŋli/",
        cn: "非常，极其",
        jp: "非常に、きわめて",
        family: "excessive / exceed / excess",
        tips: "去掉空格后句子仍成立时，空格填修饰语；修饰形容词 rare 的是副词 exceedingly。注意区分形容词 excessive（过剩的）、动词 exceed（超过）和名词 excess（过剩）。",
        desc: "The task was exceedingly difficult."
    },
    {
        word: "noticeably",
        pos: "副",
        ipa: "/ˈnoʊtɪsəbli/",
        cn: "显著地，显眼地",
        jp: "目立って、著しく",
        family: "notice / noticeable / noticing",
        tips: "冠词与比较级形容词加名词的结构中，空格填修饰比较级 better 的副词 noticeably。notice 作动词是通知，作名词是告知；noticing 是现在分词或动名词。",
        desc: "Sales increased noticeably this year."
    },
    {
        word: "globally",
        pos: "副",
        ipa: "/ˈɡloʊbəli/",
        cn: "在全球范围内",
        jp: "世界的に、地球規模で",
        family: "globe / global / globalization",
        tips: "去掉空格后句子仍前后衔接时，空格填修饰语；修饰动词部分的是副词 globally。注意区分名词 globe（地球）、globalization（全球化）和形容词 global（世界性的）。",
        desc: "The product is sold globally."
    },
    {
        word: "demonstration",
        pos: "名",
        ipa: "/ˌdemənˈstreɪʃn/",
        cn: "演示，示范",
        jp: "実演、デモンストレーション",
        family: "demonstrates / demonstrator / demonstrated / demonstrations",
        tips: "cooking demonstrations 是复合名词，cooking 是动名词作定语；与 and 后的复数名词 activities 构成并列结构。demonstrator 是可数名词演示者，无冠词的单数形式不能入句。",
        desc: "The chef gave a cooking demonstration."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0181]
    {
        id: 1,
        target: "precisely",
        category: "練習",
        stem: "When the client asked about the delivery date, the engineer gave a ________ answer based on the latest production schedule.",
        options: ["precisely", "precise", "preciseness", "precision"],
        correct: "precise",
        explanations: {
            guide: "a 与名词 answer 之间需要形容词，选 precise（准确的）。",
            family: "precisely (adv.恰好地) | precise (adj.准确的) | preciseness (n.准确) | precision (n.精确)。",
            details: "gave a ________ answer based on... 中 answer 是宾语中心词，空格作定语；副词不能修饰名词，两个名词也不能跟在 a 后再直接接 answer 构成此意。",
            cn: "当客户询问交货日期时，工程师根据最新的生产计划给出了准确的答复。",
            jp: "顧客が納期について尋ねたとき、エンジニアは最新の生産スケジュールに基づいて正確な（precise）回答をしました。"
        }
    },
    // [0182]
    {
        id: 2,
        target: "exhaustively",
        category: "練習",
        stem: "Before launching the service, the company conducted an ________ review of its security procedures to identify every possible risk.",
        options: ["exhaustion", "exhaustively", "exhaustive", "exhausting"],
        correct: "exhaustive",
        explanations: {
            guide: "an 与名词 review 之间需要形容词，且 exhaustive review 表示详尽的审查，选 exhaustive。",
            family: "exhaustion (n.筋疲力尽) | exhaustively (adv.彻底地) | exhaustive (adj.详尽的) | exhausting (adj.使人疲惫不堪的)。",
            details: "conducted an ________ review ... to identify every possible risk 中 review 是中心词，空格作定语；名词和副词不能修饰 review，表示使人疲惫的形容词与查清全部风险的目的不符。",
            cn: "在推出该服务之前，公司对其安全程序进行了详尽审查，以识别每一个可能的风险。",
            jp: "サービス開始前に、その会社はあらゆるリスクを特定するため、セキュリティ手順の徹底的な（exhaustive）見直しを行いました。"
        }
    },
    // [0183]
    {
        id: 3,
        target: "attendee",
        category: "練習",
        stem: "Employees who wish to ________ the workshop on Friday must register online before seats are filled.",
        options: ["attendees", "attendance", "attended", "attend"],
        correct: "attend",
        explanations: {
            guide: "wish to 后接动词原形，宾语是 the workshop，选 attend（参加）。",
            family: "attendees (n.复数，参加者) | attendance (n.出席人数/出席) | attended (v-ed过去式/过去分词) | attend (v.参加)。",
            details: "who wish to ________ the workshop 中 to 后缺动词原形；两个名词和过去式都不能跟在不定式标记 to 后带宾语。",
            cn: "希望参加周五研讨会的员工必须在座位满员前在线报名。",
            jp: "金曜日のワークショップに参加（attend）したい従業員は、席が埋まる前にオンラインで登録しなければなりません。"
        }
    },
    // [0184]
    {
        id: 4,
        target: "edited",
        category: "練習",
        stem: "Please ________ the document carefully and remove any figures that are no longer accurate before sending it to the board.",
        options: ["edited", "editing", "edit", "edits"],
        correct: "edit",
        explanations: {
            guide: "Please 后接动词原形构成祈使句，宾语是 the document，选 edit（编辑）。",
            family: "edited (adj./v-ed，编辑过的) | editing (v-ing/动名词，编辑) | edit (v.编辑) | edits (v.第三人称单数)。",
            details: "Please ________ the document carefully and remove... 中空格与 remove 并列作祈使谓语，必须用原形；分词形式和第三人称单数都不能进入 Please 引导的祈使结构。",
            cn: "请仔细编辑这份文件，并在发送给董事会前删除任何已不准确的数字。",
            jp: "取締役会に送る前に、文書を注意深く編集（edit）し、正確でなくなった数値を削除してください。"
        }
    },
    // [0185]
    {
        id: 5,
        target: "foundation",
        category: "練習",
        stem: "The publishing company was ________ in 1990 by two editors who wanted to support young writers.",
        options: ["foundation", "founded", "found", "foundations"],
        correct: "founded",
        explanations: {
            guide: "was 后需要过去分词构成被动语态，was founded in 1990 表示创立于 1990 年，选 founded。",
            family: "foundation (n.创建/基础) | founded (v-ed过去式/过去分词，创立) | found (v.创立) | foundations (n.复数，基础/基金)。",
            details: "The company was ________ in 1990 by two editors 中主语是被创立的一方，by 后是创立者，必须用过去分词；名词和动词原形都不能与 was 构成被动谓语。",
            cn: "这家出版社由两名希望扶持年轻作家的编辑于 1990 年创立。",
            jp: "その出版社は、若い作家を支援したいと考えた2人の編集者によって1990年に設立（founded）されました。"
        }
    },
    // [0186]
    {
        id: 6,
        target: "imaginative",
        category: "練習",
        stem: "It is hard to ________ how different daily life would be without the Internet and mobile phones.",
        options: ["imagination", "imaginary", "imagine", "imaginative"],
        correct: "imagine",
        explanations: {
            guide: "It is hard to 后接动词原形，后接 how 引导的宾语从句，选 imagine（想象）。",
            family: "imagination (n.想象力) | imaginary (adj.想象中的) | imagine (v.想象) | imaginative (adj.富有想象力的)。",
            details: "It is hard to ________ how different... 中 to 后缺谓语原形；名词和两个形容词都不能跟在 to 后再带 how 从句。",
            cn: "很难想象，如果没有互联网和手机，日常生活会有多么不同。",
            jp: "インターネットや携帯電話がなければ日常生活がどれほど違うか、想像（imagine）するのは難しいです。"
        }
    },
    // [0187]
    {
        id: 7,
        target: "exceedingly",
        category: "練習",
        stem: "Although the quality of the course was high, the fee seemed ________ to small businesses with limited training budgets.",
        options: ["exceed", "exceedingly", "excessive", "excess"],
        correct: "excessive",
        explanations: {
            guide: "seemed 后作表语说明 fee 的性质，需要形容词，选 excessive（过高的）。",
            family: "exceed (v.超过) | exceedingly (adv.非常) | excessive (adj.过剩的/过高的) | excess (n.过剩)。",
            details: "the fee seemed ________ to small businesses 中空格作表语；动词原形和副词不能作表语，名词与 fee 不构成对等关系且此处无冠词。",
            cn: "虽然课程质量很高，但对培训预算有限的小企业来说，费用似乎过高。",
            jp: "コースの質は高かったものの、研修予算が限られた中小企業には料金が過大（excessive）に思われました。"
        }
    },
    // [0188]
    {
        id: 8,
        target: "noticeably",
        category: "練習",
        stem: "Since the new system was introduced, there has been a ________ improvement in the speed of customer service.",
        options: ["noticeably", "noticing", "notice", "noticeable"],
        correct: "noticeable",
        explanations: {
            guide: "a 与名词 improvement 之间需要形容词，a noticeable improvement 是常见搭配，选 noticeable（显著的）。",
            family: "noticeably (adv.显著地) | noticing (v-ing/动名词，注意到) | notice (v.通知/n.告知) | noticeable (adj.显著的)。",
            details: "there has been a ________ improvement in... 中 improvement 是中心词，空格作定语；副词不能修饰名词，动名词和名词也不能在此作定语表达显著改善之意。",
            cn: "自新系统引入以来，客户服务的速度有了显著改善。",
            jp: "新システムが導入されて以来、顧客サービスの速度には目立った（noticeable）改善が見られます。"
        }
    },
    // [0189]
    {
        id: 9,
        target: "globally",
        category: "練習",
        stem: "Driven by strong demand in Asia and Europe, the company's ________ sales rose sharply during the last quarter.",
        options: ["globally", "globe", "globalization", "global"],
        correct: "global",
        explanations: {
            guide: "所有格 company's 与名词 sales 之间需要形容词，global sales 表示全球销售额，选 global。",
            family: "globally (adv.在全球范围内) | globe (n.地球) | globalization (n.全球化) | global (adj.全球的)。",
            details: "the company's ________ sales rose sharply 中 sales 是主语中心词，空格作定语；副词不能修饰名词，两个名词作定语也不能表达全球销售额这一搭配。",
            cn: "受亚洲和欧洲强劲需求推动，该公司的全球销售额在上季度大幅增长。",
            jp: "アジアとヨーロッパの強い需要に後押しされ、その会社の世界全体の（global）売上は前四半期に急増しました。"
        }
    },
    // [0190]
    {
        id: 10,
        target: "demonstration",
        category: "練習",
        stem: "To attract families, the museum offers science ________ every weekend and hands-on activities for children.",
        options: ["demonstrates", "demonstrator", "demonstrations", "demonstrated"],
        correct: "demonstrations",
        explanations: {
            guide: "offers 后需要名词作宾语，并与 and 后的 activities 并列，science demonstrations 表示科学演示，选 demonstrations。",
            family: "demonstrates (v.第三人称单数，演示) | demonstrator (n.演示者) | demonstrations (n.复数，演示) | demonstrated (v-ed过去式/过去分词)。",
            details: "offers science ________ every weekend and hands-on activities 中 science 作定语，空格作 offers 的宾语并与复数名词 activities 并列；动词形式不能作宾语，单数可数名词 demonstrator 无冠词且语义不符。",
            cn: "为了吸引家庭参观，博物馆每个周末都提供科学演示和儿童动手活动。",
            jp: "家族連れを引きつけるため、その博物館は毎週末、科学の実演（demonstrations）と子ども向けの体験活動を提供しています。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0181]
    {
        id: 11,
        target: "precisely",
        category: "本番",
        stem: "The Darren Theater opened on Oct. 5, 1987, ________ eight years before Ms. Gonzalez was hired.",
        options: ["precise", "precision", "precisely", "preciseness"],
        correct: "precisely",
        explanations: {
            guide: "修饰数词的是副词，precisely eight years 表示正好 8 年，选 precisely。",
            family: "precise (adj.准确的) | precision (n.精确) | precisely (adv.恰好地) | preciseness (n.准确)。",
            details: "空格后是 eight years 这一数词加名词的结构，空格修饰数词 eight，只能用副词；形容词和两个名词都不能修饰数词。修饰数词用副词，这一点要牢记。",
            cn: "达伦剧院成立于 1987 年 10 月 5 日，刚好是冈萨雷斯女士被聘用的 8 年前。",
            jp: "ダレン劇場は1987年10月5日に開館し、それはゴンザレス氏が採用されるちょうど（precisely）8年前でした。"
        }
    },
    // [0182]
    {
        id: 12,
        target: "exhaustively",
        category: "本番",
        stem: "Mr. McConnell studied Japanese business culture and practices ________ before transferring to the Sendai branch.",
        options: ["exhaustive", "exhaustion", "exhausting", "exhaustively"],
        correct: "exhaustively",
        explanations: {
            guide: "完整句子中添加修饰动词的成分时填副词，studied ... exhaustively 表示彻底学习，选 exhaustively。",
            family: "exhaustive (adj.详尽的) | exhaustion (n.筋疲力尽) | exhausting (adj.使人疲惫不堪的) | exhaustively (adv.彻底地)。",
            details: "Mr. McConnell studied Japanese business culture and practices ________ before... 中主语、动词和宾语已完整，空格修饰 studied，只能用副词；若把 practices 看作动词练习再填名词，意思不通，两个形容词也不能修饰动词。practice 在此是名词习惯。",
            cn: "麦康奈尔先生在调到仙台分店之前，彻底学习了日本商业文化与习惯性处理方式。",
            jp: "マコーネル氏は仙台支店へ転勤する前に、日本のビジネス文化と慣行を徹底的に（exhaustively）学びました。"
        }
    },
    // [0183]
    {
        id: 13,
        target: "attendee",
        category: "本番",
        stem: "Located near the Dallas Convention Center, Hotel Camel is the perfect choice for convention ________ who want accommodations close to the venue.",
        options: ["attendance", "attendees", "attend", "attended"],
        correct: "attendees",
        explanations: {
            guide: "who 的先行词一定是人，空格需要表示参加者的名词，选 attendees。",
            family: "attendance (n.出席人数/出席) | attendees (n.复数，参加者) | attend (v.参加) | attended (v-ed过去式/过去分词)。",
            details: "for convention ________ who want accommodations... 中空格是 who 引导的关系从句的先行词，且 want 的主语必须是人；attendance 虽是名词但不指人，动词原形和过去式也不能作先行词。",
            cn: "由于位置距离达拉斯会展中心较近，Camel 酒店成了希望住在会场周边的参展者的最佳选择。",
            jp: "ダラス・コンベンションセンターの近くにあるホテル・キャメルは、会場の近くに宿泊したい会議参加者（attendees）にとって最適な選択です。"
        }
    },
    // [0184]
    {
        id: 14,
        target: "edited",
        category: "本番",
        stem: "Mr. Larsen's name, which appeared in the original movie, was mistakenly removed from the ________ version.",
        options: ["edit", "edited", "editing", "edits"],
        correct: "edited",
        explanations: {
            guide: "冠词和名词之间填作形容词的分词，version 与 edit 是被编辑关系，选过去分词 edited。",
            family: "edit (v.编辑) | edited (adj./v-ed，编辑过的) | editing (v-ing/动名词，编辑) | edits (v.第三人称单数)。",
            details: "removed from the ________ version 中 version 是中心词，空格作定语；版本是被编辑的一方，所以用过去分词，editing 会变成正在编辑的版本，意思不通，动词原形和第三人称单数也不能修饰名词。",
            cn: "拉森先生的名字曾出现在原版电影中，却被误从删减版中删除了。",
            jp: "オリジナル映画に登場していたラーセン氏の名前は、編集版（edited version）から誤って削除されていました。"
        }
    },
    // [0185]
    {
        id: 15,
        target: "foundation",
        category: "本番",
        stem: "Only one year after its ________, Denton Publishing was awarded the Prize for Exceptional Creativity at an international competition in Vienna.",
        options: ["found", "foundations", "founded", "foundation"],
        correct: "foundation",
        explanations: {
            guide: "所有格 its 后应填名词，表示创建时用不可数名词 foundation，选 foundation。",
            family: "found (v.创立) | foundations (n.复数，基础/基金) | founded (v-ed过去式/过去分词) | foundation (n.创建/基础)。",
            details: "one year after its ________ 中 its 后缺名词中心词；foundation 表示创建时是不可数名词，复数形式表示基础或基金，不符合创立仅 1 年的语境，动词原形和过去式也不能跟在所有格后。",
            cn: "创立仅 1 年后，丹顿出版社就在维也纳的国际竞赛中获得了优秀创意奖。",
            jp: "デントン出版社は設立（foundation）からわずか1年後、ウィーンの国際コンクールで優れた創造性に対する賞を受賞しました。"
        }
    },
    // [0186]
    {
        id: 16,
        target: "imaginative",
        category: "本番",
        stem: "Grape Computers is known for running ________ commercials to promote its innovative electronic devices.",
        options: ["imaginative", "imagination", "imagine", "imaginary"],
        correct: "imaginative",
        explanations: {
            guide: "空格后紧跟名词 commercials，应填修饰名词的形容词，结合句意选 imaginative（富有想象力的）。",
            family: "imaginative (adj.富有想象力的) | imagination (n.想象力) | imagine (v.想象) | imaginary (adj.想象中的)。",
            details: "running ________ commercials to promote... 中 commercials 是 running 的宾语中心词，空格作定语；名词和动词不能修饰 commercials，另一个形容词 imaginary 表示想象中的，与宣传真实产品的广告语境不符。promote 表示促销，imaginative 表示富有想象力的、独创的。",
            cn: "Grape Computers 公司以传播富有想象力的广告来推广其创新的电子设备而闻名。",
            jp: "グレープ・コンピュータズは、革新的な電子機器を宣伝するために想像力豊かな（imaginative）コマーシャルを流すことで知られています。"
        }
    },
    // [0187]
    {
        id: 17,
        target: "exceedingly",
        category: "本番",
        stem: "Original copies of Pirate Island are ________ rare, with only 18 copies in existence, of which 12 are in private hands.",
        options: ["excessive", "exceed", "excess", "exceedingly"],
        correct: "exceedingly",
        explanations: {
            guide: "去掉空格后句子仍成立，空格填修饰语；修饰形容词 rare 的是副词，选 exceedingly（非常）。",
            family: "excessive (adj.过剩的) | exceed (v.超过) | excess (n.过剩) | exceedingly (adv.非常)。",
            details: "Original copies are ________ rare 中主语、be 动词和表语 rare 已完整，空格说明 rare 的程度，只能用副词；形容词、动词和名词都不能修饰形容词 rare。",
            cn: "《海盗岛》的初版极为罕见，现存只有 18 部，其中 12 部为私人所有。",
            jp: "『パイレート・アイランド』の初版は非常に（exceedingly）珍しく、現存するのは18部のみで、そのうち12部は個人が所有しています。"
        }
    },
    // [0188]
    {
        id: 18,
        target: "noticeably",
        category: "本番",
        stem: "Most users agree that the new smartphone has a ________ better picture and sound quality.",
        options: ["notice", "noticeable", "noticeably", "noticing"],
        correct: "noticeably",
        explanations: {
            guide: "冠词与比较级形容词加名词的结构中，空格填修饰 better 的副词，选 noticeably（显著地）。",
            family: "notice (v.通知/n.告知) | noticeable (adj.显著的) | noticeably (adv.显著地) | noticing (v-ing/动名词，注意到)。",
            details: "has a ________ better picture and sound quality 中 better 已修饰后面的名词，空格修饰比较级 better，只能用副词；填形容词 noticeable 会使结构变成两个形容词并列修饰且句意不通，名词和动名词也不能修饰比较级。",
            cn: "这款新智能手机的图像和声音质量有了明显的改善，得到了大多数用户的认可。",
            jp: "ほとんどのユーザーは、新しいスマートフォンの画質と音質が目立って（noticeably）良くなったことに同意しています。"
        }
    },
    // [0189]
    {
        id: 19,
        target: "globally",
        category: "本番",
        stem: "While Fire Art's new video games have already been launched in Asia, they will not be available ________ anytime soon.",
        options: ["globe", "global", "globally", "globalization"],
        correct: "globally",
        explanations: {
            guide: "去掉空格后句子仍前后衔接，空格填修饰语；修饰动词部分的是副词，选 globally（在全球范围内）。",
            family: "globe (n.地球) | global (adj.全球的) | globally (adv.在全球范围内) | globalization (n.全球化)。",
            details: "they will not be available ________ anytime soon 中谓语和表语已完整，空格说明可获得的范围，只能用副词；两个名词和形容词都不能在此修饰 be available。",
            cn: "Fire Art 公司的新电子游戏已经在亚洲上市，但在世界范围内暂时还无法获得。",
            jp: "ファイア・アートの新しいビデオゲームはすでにアジアで発売されていますが、世界的に（globally）は当分入手できません。"
        }
    },
    // [0190]
    {
        id: 20,
        target: "demonstration",
        category: "本番",
        stem: "Presented by Whole Family Foods, the event will feature cooking ________ and activities for kids.",
        options: ["demonstrations", "demonstrates", "demonstrator", "demonstrated"],
        correct: "demonstrations",
        explanations: {
            guide: "cooking demonstrations 是复合名词，并与 and 后的复数名词 activities 并列，选 demonstrations。",
            family: "demonstrations (n.复数，演示) | demonstrates (v.第三人称单数，演示) | demonstrator (n.演示者) | demonstrated (v-ed过去式/过去分词)。",
            details: "feature cooking ________ and activities for kids 中 cooking 是动名词作定语，空格作 feature 的宾语并与复数名词 activities 构成并列结构；动词第三人称单数和过去分词不能作宾语，单数可数名词 demonstrator 需要冠词且语义不符。feature 表示以……为特色。",
            cn: "在全家福食品公司举办的活动上，特色项目是烹饪演示和儿童活动。",
            jp: "ホール・ファミリー・フーズ主催のイベントでは、料理の実演（demonstrations）と子ども向けアクティビティが目玉となります。"
        }
    }
];
