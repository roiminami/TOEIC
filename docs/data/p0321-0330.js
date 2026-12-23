// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0321-0330.js)
// 题目编号 0321-0330
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "accurately",
        pos: "副",
        ipa: "/ˈækjərətli/",
        cn: "准确地",
        jp: "正確に",
        family: "accurate / accuracy / accuracies",
        tips: "to more accurately display X（更准确地显示 X）中 accurately 插入不定式修饰 display。accurate 是形容词，accuracy 是名词。",
        desc: "Please measure the room accurately."
    },
    {
        word: "connection",
        pos: "名",
        ipa: "/kəˈnekʃn/",
        cn: "连接",
        jp: "接続",
        family: "connect / connecting / connections / connects",
        tips: "Internet connections（互联网连接）是复合名词，connections 为复数。connecting the Internet 才是动名词带宾语的形式。",
        desc: "The connection is very fast."
    },
    {
        word: "accomplished",
        pos: "形",
        ipa: "/əˈkʌmplɪʃt/",
        cn: "熟练的，有造诣的",
        jp: "熟練した、優れた",
        family: "accomplish / accomplishing / accomplishment",
        tips: "an accomplished musician（熟练的音乐家）中 accomplished 作形容词修饰名词。accomplishment 是名词“成就”。",
        desc: "She is an accomplished pianist."
    },
    {
        word: "attendance",
        pos: "名",
        ipa: "/əˈtendəns/",
        cn: "参加人数，出席",
        jp: "出席、参加者数",
        family: "attend / attendees / attending",
        tips: "Due to low attendance（由于参加人数少）中 attendance 表示人数。attendees 指参加者，需用 the low number of attendees。",
        desc: "Attendance at the meeting was high."
    },
    {
        word: "ideal",
        pos: "形",
        ipa: "/aɪˈdiːəl/",
        cn: "理想的",
        jp: "理想的な",
        family: "idealize / ideally / idealization",
        tips: "makes it ideal for X（使它成为 X 的理想选择）是 SVOC 句型，ideal 作补语。ideally 是副词“理想地”。",
        desc: "This is an ideal place to study."
    },
    {
        word: "used",
        pos: "形",
        ipa: "/juːzd/",
        cn: "用过的，二手的",
        jp: "使用済みの、中古の",
        family: "use / using / uses",
        tips: "used cooking oil（用过的食用油）中 used 作形容词修饰名词。using 表示主动“使用中”。",
        desc: "He bought a used car."
    },
    {
        word: "widening",
        pos: "名",
        ipa: "/ˈwaɪdənɪŋ/",
        cn: "拓宽，扩张",
        jp: "拡幅、拡張",
        family: "wide / widely / width",
        tips: "during the widening of the freeway（高速公路拓宽期间）中 widening 是动名词作名词。width 是“宽度”。",
        desc: "The widening of the road took a year."
    },
    {
        word: "participant",
        pos: "名",
        ipa: "/pɑːrˈtɪsɪpənt/",
        cn: "参加者",
        jp: "参加者",
        family: "participate / participation / participants",
        tips: "Seminar participants who...（研讨会参加者）中 participants 是复数名词作主语。participation 是“参加”这一行为。",
        desc: "Each participant received a certificate."
    },
    {
        word: "attentively",
        pos: "副",
        ipa: "/əˈtentɪvli/",
        cn: "仔细地，专注地",
        jp: "注意深く",
        family: "attentive / attention / most attentive / more attentively",
        tips: "examine trends more attentively（更仔细地分析趋势）中 attentively 修饰动词。attention 是名词“注意”。",
        desc: "Listen attentively to the instructions."
    },
    {
        word: "individual",
        pos: "名",
        ipa: "/ˌɪndɪˈvɪdʒuəl/",
        cn: "个人",
        jp: "個人",
        family: "individuals / individualistic / individualism",
        tips: "Each individual is asked...（每个人都被要求……）中 individual 是单数名词。individualism 是不可数名词“个人主义”。",
        desc: "Each individual has different needs."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0321]
    {
        id: 1,
        target: "accurately",
        category: "練習",
        stem: "The ________ of the survey data was questioned after several respondents reported that their answers had been recorded incorrectly by the new system.",
        options: ["accuracy", "accurate", "accurately", "accuracies"],
        correct: "accuracy",
        explanations: {
            guide: "句首 The ________ of the data 需要名词作主语，选 accuracy（准确性）。",
            family: "accuracy (n.准确性) | accurate (adj.准确的) | accurately (adv.准确地) | accuracies (n.复数准确性)。",
            details: "The ________ of the survey data was questioned 中空格是主语中心词，of 引出对象，需要单数名词；形容词和副词不能作主语中心词，复数形式与抽象概念的单数用法不合。",
            cn: "在多位受访者反映新系统错误记录了他们的回答后，调查数据的准确性受到了质疑。",
            jp: "複数の回答者が新しいシステムに回答を誤って記録されたと報告したため、調査データの正確さ（accuracy）が疑問視されました。"
        }
    },
    // [0322]
    {
        id: 2,
        target: "connection",
        category: "練習",
        stem: "The new booking system ________ all of our branch offices, so staff can check room availability without calling each hotel separately.",
        options: ["connects", "connect", "connecting", "connections"],
        correct: "connects",
        explanations: {
            guide: "主语 The new booking system 是单数且后接宾语，选第三人称单数 connects（连接）。",
            family: "connects (v.第三人称单数连接) | connect (v.连接) | connecting (v-ing/动名词连接) | connections (n.复数连接)。",
            details: "The new booking system ________ all of our branch offices 中主语为单数，空格处缺谓语动词并带宾语，需要第三人称单数形式；-ing 形式不能单独作谓语，名词和动词原形与单数主语不一致。",
            cn: "新的预订系统连接了我们所有的分店，因此员工无需逐一打电话给各家酒店就能查询房间空余情况。",
            jp: "新しい予約システムはすべての支店を接続する（connects）ため、スタッフは各ホテルに個別に電話しなくても空室状況を確認できます。"
        }
    },
    // [0323]
    {
        id: 3,
        target: "accomplished",
        category: "練習",
        stem: "Winning the national design award was a remarkable ________ for the young architect, whose firm had only been open for two years.",
        options: ["accomplishment", "accomplished", "accomplishing", "accomplish"],
        correct: "accomplishment",
        explanations: {
            guide: "a remarkable ________ 中冠词与形容词后需要名词，选 accomplishment（成就）。",
            family: "accomplishment (n.成就) | accomplished (adj.熟练的) | accomplishing (v-ing/动名词完成) | accomplish (v.完成)。",
            details: "was a remarkable ________ for the young architect 中空格是表语中心词，需要名词；动词和 -ing 形式不能作中心词，形容词 accomplished 表示“熟练的”，不能与 a remarkable 搭配指事件。",
            cn: "赢得全国设计奖对这位年轻建筑师来说是一项了不起的成就，他的事务所才开业两年。",
            jp: "全国デザイン賞の受賞は、事務所を開いてわずか2年の若い建築家にとって目覚ましい業績（accomplishment）でした。"
        }
    },
    // [0324]
    {
        id: 4,
        target: "attendance",
        category: "練習",
        stem: "More than 300 ________ from twelve countries registered for the conference, forcing the organizers to move it to a larger hall.",
        options: ["attending", "attendance", "attend", "attendees"],
        correct: "attendees",
        explanations: {
            guide: "More than 300 ________ 中数量后需要复数名词指人，选 attendees（参加者）。",
            family: "attending (v-ing/动名词参加) | attendance (n.参加人数) | attend (v.参加) | attendees (n.复数参加者)。",
            details: "More than 300 ________ from twelve countries registered 中空格是主语中心词，300 提示复数且 registered 的主语是人；attendance 表示人数概念，不能被 300 直接修饰指人，动词形式也不能作主语中心词。",
            cn: "来自12个国家的300多名参加者报名参加会议，迫使主办方将其移至更大的会场。",
            jp: "12か国から300人を超える参加者（attendees）が会議に登録したため、主催者はより大きなホールへ移すことを余儀なくされました。"
        }
    },
    // [0325]
    {
        id: 5,
        target: "ideal",
        category: "練習",
        stem: "________, the meeting should end by noon so that participants traveling from other cities can catch their afternoon trains.",
        options: ["idealize", "idealization", "ideally", "ideal"],
        correct: "ideally",
        explanations: {
            guide: "句首 ________, 后接完整句子，选副词 ideally（理想地）。",
            family: "idealize (v.理想化) | idealization (n.理想化) | ideally (adv.理想地) | ideal (adj.理想的)。",
            details: "空格位于句首并以逗号隔开，后面是完整句子 the meeting should end by noon，需要副词作状语表示理想情况；动词、名词和形容词都不能独立放在句首修饰整个句子。",
            cn: "理想情况下，会议应在中午前结束，以便从其他城市来的参加者能赶上下午的火车。",
            jp: "理想的には（Ideally）、他の都市から来る参加者が午後の列車に間に合うよう、会議は正午までに終わるべきです。"
        }
    },
    // [0326]
    {
        id: 6,
        target: "used",
        category: "練習",
        stem: "By ________ recycled paper for all internal documents, the office reduced its printing costs without lowering the quality of its reports.",
        options: ["uses", "use", "used", "using"],
        correct: "using",
        explanations: {
            guide: "By ________ recycled paper 中介词 By 后接动名词，选 using（使用）。",
            family: "uses (v.第三人称单数/n.复数使用/用途) | use (v./n.使用) | used (adj.用过的) | using (v-ing/动名词使用)。",
            details: "By ________ recycled paper for all internal documents 中 By 是介词，后面需要动名词短语作状语并带宾语 recycled paper；形容词不能带宾语，动词原形和第三人称单数也不能跟在介词后。",
            cn: "通过在所有内部文件中使用再生纸，该办公室在不降低报告质量的情况下降低了打印成本。",
            jp: "すべての社内文書に再生紙を使用すること（using）で、その事務所は報告書の質を下げずに印刷費を削減しました。"
        }
    },
    // [0327]
    {
        id: 7,
        target: "widening",
        category: "練習",
        stem: "The ________ of the hallway made it difficult for two people carrying boxes to pass each other during the office move.",
        options: ["widely", "width", "wide", "widening"],
        correct: "width",
        explanations: {
            guide: "The ________ of the hallway 中需要名词作主语且表示尺寸，选 width（宽度）。",
            family: "widely (adv.广泛地) | width (n.宽度) | wide (adj./adv.宽的/宽广地) | widening (v-ing/动名词拓宽)。",
            details: "The ________ of the hallway made it difficult 中空格是主语中心词，后文 difficult for two people to pass 提示走廊的尺寸，需要表示宽度的名词；拓宽这一动作与语义不合，形容词和副词不能作主语中心词。",
            cn: "走廊的宽度使得搬办公室时两个抱着箱子的人很难擦身而过。",
            jp: "廊下の幅（width）のため、事務所の引っ越しの間、箱を運ぶ2人がすれ違うのが難しかったです。"
        }
    },
    // [0328]
    {
        id: 8,
        target: "participant",
        category: "練習",
        stem: "________ in the training workshop is limited to twenty people, so employees who wish to attend should register as early as possible.",
        options: ["participants", "participation", "participate", "participant"],
        correct: "participation",
        explanations: {
            guide: "句首 ________ in the workshop 需要名词作主语且表示行为，选 participation（参加）。",
            family: "participants (n.复数参加者) | participation (n.参加) | participate (v.参加) | participant (n.参加者)。",
            details: "________ in the training workshop is limited 中谓语 is 为单数，空格是主语中心词，表示参加这一行为的名词与 limited to twenty people 语义相合；复数名词与 is 不一致，单数指人名词也不能被限制人数，动词不能作主语。",
            cn: "参加培训工作坊的人数限制为20人，因此希望参加的员工应尽早报名。",
            jp: "研修ワークショップへの参加（Participation）は20名に限られているため、参加希望の従業員はできるだけ早く登録すべきです。"
        }
    },
    // [0329]
    {
        id: 9,
        target: "attentively",
        category: "練習",
        stem: "Please pay close ________ to the safety instructions, especially the part about what to do if the alarm sounds during the tour.",
        options: ["attentive", "more attentively", "attention", "most attentive"],
        correct: "attention",
        explanations: {
            guide: "pay close ________ to X 中需要名词作宾语，选 attention（注意）。",
            family: "attentive (adj.注意的) | more attentively (adv.比较级更仔细地) | attention (n.注意) | most attentive (adj.最高级最注意的)。",
            details: "pay close ________ to the safety instructions 中空格是动词 pay 的宾语中心词，close 作定语修饰它，需要名词构成 pay attention to；形容词和副词比较级不能作宾语中心词。",
            cn: "请密切注意安全须知，尤其是关于参观期间警报响起时该如何处理的部分。",
            jp: "安全上の指示、特に見学中に警報が鳴った場合の対処に関する部分に十分注意（attention）してください。"
        }
    },
    // [0330]
    {
        id: 10,
        target: "individual",
        category: "練習",
        stem: "Each ________ who completes the safety training will receive a certificate that can be shown to clients visiting the construction site.",
        options: ["individuals", "individualistic", "individual", "individualism"],
        correct: "individual",
        explanations: {
            guide: "Each ________ who completes 中 Each 后需要单数名词指人，选 individual（个人）。",
            family: "individuals (n.复数个人) | individualistic (adj.个人主义的) | individual (n.个人) | individualism (n.个人主义)。",
            details: "Each ________ who completes the safety training will receive 中 Each 修饰单数可数名词，who 从句说明指的是人；复数名词与 Each 不合，形容词不能作主语中心词，表示个人主义的不可数名词也不能用 each 修饰。",
            cn: "每位完成安全培训的个人都将获得一份证书，可向参观施工现场的客户出示。",
            jp: "安全研修を修了した各個人（individual）は、建設現場を訪れる顧客に提示できる証明書を受け取ります。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0321]
    {
        id: 11,
        target: "accurately",
        category: "本番",
        stem: "OnePhone is getting ready to send a software update to its customers that will allow the device to more ________ display signal reception.",
        options: ["accurate", "accurately", "accuracy", "accuracies"],
        correct: "accurately",
        explanations: {
            guide: "to more ________ display X 中空格修饰动词 display，选副词 accurately（准确地）。",
            family: "accurate (adj.准确的) | accurately (adv.准确地) | accuracy (n.准确性) | accuracies (n.复数准确性)。",
            details: "空格位于不定式 to more ________ display X 中，more 后需要副词比较结构修饰 display；形容词不能修饰动词，名词也不能插入不定式作状语。原书提醒：不定式中加入副词修饰动词的题型在考试中也会出现。",
            cn: "OnePhone 公司正在准备向用户发送软件更新，这将使设备能够更准确地显示信号接收。",
            jp: "OnePhoneは、機器が信号受信をより正確に（accurately）表示できるようにするソフトウェア更新を顧客に送る準備をしています。"
        }
    },
    // [0322]
    {
        id: 12,
        target: "connection",
        category: "本番",
        stem: "A number of major airlines are planning to offer Internet ________ to passengers on international flights for a fee.",
        options: ["connect", "connecting", "connections", "connects"],
        correct: "connections",
        explanations: {
            guide: "offer Internet ________ 中需要名词补全复合名词，选 connections（连接）。",
            family: "connect (v.连接) | connecting (v-ing/动名词连接) | connections (n.复数连接) | connects (v.第三人称单数连接)。",
            details: "空格处填入名词后，可将动词 offer 的宾语 Internet connections 补充完整；动词原形和第三人称单数不能作宾语中心词，动名词形式应为 connecting the Internet，与句中词序不合。",
            cn: "很多大型航空公司正在计划在国际航班中为乘客提供付费的互联网连接。",
            jp: "多くの大手航空会社は、国際線の乗客に有料でインターネット接続（connections）を提供することを計画しています。"
        }
    },
    // [0323]
    {
        id: 13,
        target: "accomplished",
        category: "本番",
        stem: "Mr. Lydon is an ________ musician who has performed with several of the world's most famous symphonic orchestras.",
        options: ["accomplish", "accomplished", "accomplishing", "accomplishment"],
        correct: "accomplished",
        explanations: {
            guide: "an ________ musician 中冠词与名词之间需要形容词，选 accomplished（熟练的）。",
            family: "accomplish (v.完成) | accomplished (adj.熟练的) | accomplishing (v-ing/动名词完成) | accomplishment (n.成就)。",
            details: "在冠词与名词 musician 之间应填入形容词作定语；动词和名词不能修饰 musician，现在分词作定语会变成“正在完成的音乐家”，语意不通顺。原书提醒：accomplished 表示“娴熟的、熟悉的”，是高频形容词。",
            cn: "莱顿先生是一位熟练的音乐家，曾与全球最著名的几个交响乐团合作演出。",
            jp: "Lydon氏は、世界で最も有名な交響楽団のいくつかと共演した熟練した（accomplished）音楽家です。"
        }
    },
    // [0324]
    {
        id: 14,
        target: "attendance",
        category: "本番",
        stem: "Due to low ________ last year, it has been decided that this year's conference will be held in a smaller venue.",
        options: ["attend", "attendees", "attendance", "attending"],
        correct: "attendance",
        explanations: {
            guide: "Due to low ________ 中需要名词作介词宾语且表示人数，选 attendance（参加人数）。",
            family: "attend (v.参加) | attendees (n.复数参加者) | attendance (n.参加人数) | attending (v-ing/动名词参加)。",
            details: "空格中需要填入作为介词 to 宾语的名词，low 后接表示人数概念的 attendance 意思通顺；若用 attendees 表示参加者，则应改为 the low number of attendees。动词和 -ing 形式不能作介词宾语中心词。venue 意为“会场”。",
            cn: "由于去年的参加人数较少，因此今年的会议决定在较小的会场举行。",
            jp: "昨年の参加者数が少なかったため、今年の会議はより小さな会場で開かれることが決まりました。"
        }
    },
    // [0325]
    {
        id: 15,
        target: "ideal",
        category: "本番",
        stem: "Tropical Hotel's central location makes it ________ for business and leisure travelers who wish to stay in the hub of Melbourne.",
        options: ["ideal", "idealize", "ideally", "idealization"],
        correct: "ideal",
        explanations: {
            guide: "makes it ________ for X 中空格作宾语补语，选形容词 ideal（理想的）。",
            family: "ideal (adj.理想的) | idealize (v.理想化) | ideally (adv.理想地) | idealization (n.理想化)。",
            details: "题目中的谓语动词处于 SVOC 句型中，空格中需要补语，由于有宾语 it 等于补语这一层关系，应填修饰宾语 it（酒店）的形容词；名词作补语意思不通顺，动词和副词也不能作宾语补语。hub 意为“中心、核心”。",
            cn: "Tropical 酒店位于市中心，是希望逗留于墨尔本中心位置的商务和休闲旅客的理想选择。",
            jp: "Tropical Hotelの中心的な立地は、メルボルンの中心部に滞在したいビジネス客やレジャー客にとって理想的（ideal）です。"
        }
    },
    // [0326]
    {
        id: 16,
        target: "used",
        category: "本番",
        stem: "Many restaurants in the state have been selling their ________ cooking oil for use as an alternative fuel source.",
        options: ["use", "used", "using", "uses"],
        correct: "used",
        explanations: {
            guide: "their ________ cooking oil 中空格修饰名词词组，选形容词 used（用过的）。",
            family: "use (v./n.使用) | used (adj.用过的) | using (v-ing/动名词使用) | uses (v.第三人称单数/n.复数使用/用途)。",
            details: "所有格 their 和复合名词 cooking oil 之间应填入修饰名词的形容词；填入现在分词后，oil 会成为使用的一方，意思不通。动词原形和第三人称单数也不能作定语。alternative 意为“替代的”。",
            cn: "这个州的许多餐馆一直在出售使用过的食用油，用于替代燃料。",
            jp: "州内の多くのレストランは、代替燃料として使うために使用済みの（used）食用油を販売しています。"
        }
    },
    // [0327]
    {
        id: 17,
        target: "widening",
        category: "本番",
        stem: "Some delays can be expected during the ________ of the Southeast Freeway from two lanes to four.",
        options: ["widening", "wide", "widely", "width"],
        correct: "widening",
        explanations: {
            guide: "during the ________ of the freeway 中需要表示动作的名词，选 widening（拓宽）。",
            family: "widening (v-ing/动名词拓宽) | wide (adj./adv.宽的/宽广地) | widely (adv.广泛地) | width (n.宽度)。",
            details: "冠词与介词之间应填入名词，但表示横幅的 width 与表示时间的介词 during 搭配意思不通；动词 widen 的动名词 widening 表示拓宽这一工程，与 from two lanes to four 呼应。形容词和副词不能作介词宾语。lane 意为“车道”。",
            cn: "在东南高速公路从两车道拓宽到四车道的过程中，预计会出现一些延误。",
            jp: "南東高速道路を2車線から4車線へ拡幅する（widening）間、遅れが予想されます。"
        }
    },
    // [0328]
    {
        id: 18,
        target: "participant",
        category: "本番",
        stem: "Seminar ________ who filled in the survey on the last day were awarded a pen marked with the logo of the organizers.",
        options: ["participate", "participant", "participation", "participants"],
        correct: "participants",
        explanations: {
            guide: "Seminar ________ who... were 中需要复数名词指人作主语，选 participants（参加者）。",
            family: "participate (v.参加) | participant (n.参加者) | participation (n.参加) | participants (n.复数参加者)。",
            details: "空格中需要填入关系代词 who 的先行词，作为句子主语表示人的名词；谓语动词是 were，所以应为复数形式。单数形式与谓语不一致，动词不能作主语，表示行为的名词无法作为 who 的先行词。",
            cn: "在最后一天填写了调查问卷的研讨会参加者都获得了一支印有主办方标志的钢笔。",
            jp: "最終日にアンケートに記入したセミナー参加者（participants）は、主催者のロゴが入ったペンを授与されました。"
        }
    },
    // [0329]
    {
        id: 19,
        target: "attentively",
        category: "本番",
        stem: "Lucas Janssen has requested that the marketing department examine trends ________ when implementing promotional campaigns.",
        options: ["attentive", "attention", "most attentive", "more attentively"],
        correct: "more attentively",
        explanations: {
            guide: "examine trends ________ 中空格修饰动词 examine，选副词比较级 more attentively（更仔细地）。",
            family: "attentive (adj.注意的) | attention (n.注意) | most attentive (adj.最高级最注意的) | more attentively (adv.比较级更仔细地)。",
            details: "空格之前的内容 examine trends 本身也成立，因此在完整句子中修饰动词 examine 的副词比较级正确；形容词及其最高级不能修饰动词，名词也不能作状语。原书题干 implementing 一词在印刷中被断开，题干按完整单词转录。",
            cn: "卢卡斯·詹森要求营销部门在开展促销活动前更仔细地分析趋势。",
            jp: "Lucas Janssenは、販促キャンペーンを実施する際にマーケティング部が傾向をより注意深く（more attentively）調べるよう求めました。"
        }
    },
    // [0330]
    {
        id: 20,
        target: "individual",
        category: "本番",
        stem: "Each ________ is asked to fill out an evaluation form to provide comments and suggestions for improving the workshop.",
        options: ["individual", "individuals", "individualistic", "individualism"],
        correct: "individual",
        explanations: {
            guide: "Each ________ is 中空格作单数主语，选 individual（个人）。",
            family: "individual (n.个人) | individuals (n.复数个人) | individualistic (adj.个人主义的) | individualism (n.个人主义)。",
            details: "空格中填入的应是谓语动词 is 的主语，单数名词中符合句意的只有表示个人的 individual；表示个人主义的名词意思不通顺，而且不可数名词不能使用 each 修饰。复数名词与谓语不一致，形容词不能作主语中心词。evaluation 意为“评估、评价”。",
            cn: "每个人都被要求在评估表中填写意见和建议，以改善讲座。",
            jp: "各個人（individual）は、ワークショップを改善するためのコメントや提案を提供するため、評価フォームに記入するよう求められています。"
        }
    }
];
