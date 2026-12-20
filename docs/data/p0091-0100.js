// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0091-0100.js)
// 题目编号 0091-0100
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "broad",
        pos: "形",
        ipa: "/brɔːd/",
        cn: "宽阔的；广泛的，各种各样的",
        jp: "広い；幅広い、さまざまな",
        family: "breadth / broaden / broadly",
        tips: "高频搭配 a broad variety of X（许多种类的 X），与 a wide variety of X 同义。冠词与名词之间的空格应填修饰名词的形容词。注意不要与名词 breadth（宽度）、动词 broaden（拓宽）和副词 broadly（总体上）混淆。",
        desc: "The road is very broad."
    },
    {
        word: "necessity",
        pos: "名",
        ipa: "/nɪˈsesəti/",
        cn: "必需品；必要性",
        jp: "必需品；必要性",
        family: "necessary / necessarily / necessitate / necessities",
        tips: "表示“必需品”时常用复数形式 necessities，作动词 buying 等的宾语。注意区分形容词 necessary（必要的）、副词 necessarily（必定）和动词 necessitate（使必要）。",
        desc: "Water is a necessity."
    },
    {
        word: "perfect",
        pos: "形",
        ipa: "/ˈpɜːrfɪkt/",
        cn: "完美的，理想的",
        jp: "完全な、完璧な",
        family: "perfectly / perfection / perfects",
        tips: "“冠词 + 空格 + 名词”结构中应填修饰名词的形容词 perfect。注意不要与副词 perfectly（完美地）、名词 perfection（完美）和动词第三人称单数 perfects（使完美）混淆。",
        desc: "It was a perfect day."
    },
    {
        word: "decision",
        pos: "名",
        ipa: "/dɪˈsɪʒn/",
        cn: "决定，决断",
        jp: "決定、決断",
        family: "decide / deciding / decided / decisions",
        tips: "名词后缀 -sion 是典型的名词标识。常见搭配 hiring decisions（雇用决定）。动名词 deciding 作主语时通常视为单数，且不能被前面的动名词 Hiring 直接修饰。",
        desc: "She made a good decision."
    },
    {
        word: "directly",
        pos: "副",
        ipa: "/dɪˈrektli/",
        cn: "直接地",
        jp: "直接に",
        family: "direct / direction / directing / directed",
        tips: "句子结构完整时，空格处常填修饰动词部分的副词。副词紧跟在被动语态后面（如 may be purchased directly from）也是高频题型。",
        desc: "Please call me directly."
    },
    {
        word: "brief",
        pos: "形",
        ipa: "/briːf/",
        cn: "简短的，短暂的",
        jp: "短い、簡潔な",
        family: "briefed / briefest / briefly / briefing",
        tips: "冠词与名词之间应填形容词，如 a brief survey（简短的问卷调查）。注意最高级 briefest 前的冠词是 the 不是 a；brief 作动词时意为“向……介绍情况”。",
        desc: "We had a brief meeting."
    },
    {
        word: "preventable",
        pos: "形",
        ipa: "/prɪˈventəbl/",
        cn: "可预防的，可以避免的",
        jp: "予防できる、防げる",
        family: "prevent / preventing / prevention",
        tips: "形容词后缀 -able 表示“可以……的”。be 动词后面作补语时，在形容词与名词之间结合句意判断：主语与名词不构成对等关系时通常选形容词。",
        desc: "This accident was preventable."
    },
    {
        word: "qualification",
        pos: "名",
        ipa: "/ˌkwɑːlɪfɪˈkeɪʃn/",
        cn: "资格，资历",
        jp: "資格、資質",
        family: "qualify / qualified / qualifications / qualifier",
        tips: "所有格 your 后面应填名词，常以复数形式 qualifications 表示“资格、资历”。注意区分动词 qualify（具有资格，qualify for X 为重要表达）、形容词 qualified（胜任的）和名词 qualifier（预选赛）。",
        desc: "She has a teaching qualification."
    },
    {
        word: "considerably",
        pos: "副",
        ipa: "/kənˈsɪdərəbli/",
        cn: "相当地，大幅地",
        jp: "かなり、大幅に",
        family: "consider / considerate / considerable",
        tips: "常修饰动词部分表示程度，如 has expanded considerably（大幅扩大）。注意区分 considerate（体贴的）与 considerable（相当大的），两者均为形容词。",
        desc: "Prices rose considerably."
    },
    {
        word: "vacant",
        pos: "形",
        ipa: "/ˈveɪkənt/",
        cn: "空的，空缺的",
        jp: "空いている、空の",
        family: "vacating / vacancy / vacantly",
        tips: "常作 be 动词的补语表示“空的”，如 has been vacant。名词 vacancy 指“（工作或房间的）空缺”，是可数名词，作补语时需要冠词，且与主语不构成对等关系时不选。",
        desc: "The seat is vacant."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0091]
    {
        id: 1,
        target: "broad",
        category: "練習",
        stem: "Reading newspapers every day will ________ your knowledge of business and help you understand changes in the market.",
        options: ["broad", "breadth", "broaden", "broadly"],
        correct: "broaden",
        explanations: {
            guide: "will 后接动词原形，宾语是 your knowledge，选 broaden（拓宽）。",
            family: "broad (adj.宽阔的/广泛的) | breadth (n.宽度) | broaden (v.拓宽) | broadly (adv.总体上)。",
            details: "will ________ your knowledge 中 will 后缺谓语原形；名词、形容词和副词都不能在 will 后带宾语作谓语。broaden one's knowledge 是常见搭配。",
            cn: "每天读报纸会拓宽你的商业知识，并帮助你理解市场变化。",
            jp: "毎日新聞を読むことで、ビジネスの知識を広げ（broaden）、市場の変化を理解するのに役立ちます。"
        }
    },
    // [0092]
    {
        id: 2,
        target: "necessity",
        category: "練習",
        stem: "It is ________ to book in advance during the holiday season because hotels in the area fill up quickly.",
        options: ["necessary", "necessarily", "necessitate", "necessities"],
        correct: "necessary",
        explanations: {
            guide: "It is ________ to do... 结构中空格作表语，需要形容词，选 necessary（必要的）。",
            family: "necessary (adj.必要的) | necessarily (adv.必定) | necessitate (v.使必要) | necessities (n.复数，必需品)。",
            details: "形式主语 It is 后接表语，再由 to book... 说明具体内容；副词不能作表语，动词和名词复数也不能进入 It is ___ to do 结构。",
            cn: "假日季有必要提前预订，因为该地区的酒店很快就会订满。",
            jp: "その地域のホテルはすぐに満室になるため、休暇シーズンには事前に予約することが必要（necessary）です。"
        }
    },
    // [0093]
    {
        id: 3,
        target: "perfect",
        category: "練習",
        stem: "Although the hotel is small, it is the ________ place for travelers who want to stay near the station without spending too much.",
        options: ["perfection", "perfectly", "perfect", "perfects"],
        correct: "perfect",
        explanations: {
            guide: "the 与名词 place 之间需要形容词，选 perfect（理想的）。",
            family: "perfection (n.完美) | perfectly (adv.完美地) | perfect (adj.完美的) | perfects (v.第三人称单数，使完美)。",
            details: "the ________ place for travelers 中 place 是中心名词，空格作定语；副词、名词和动词第三人称单数都不能修饰名词。",
            cn: "虽然这家酒店很小，但对于想住在车站附近又不想花太多钱的旅客来说，它是理想的住处。",
            jp: "そのホテルは小さいですが、あまりお金をかけずに駅の近くに泊まりたい旅行者にとって完璧な（perfect）場所です。"
        }
    },
    // [0094]
    {
        id: 4,
        target: "decision",
        category: "練習",
        stem: "After discussing the budget for two hours, the committee ________ to delay the project until next spring.",
        options: ["decisions", "to decide", "deciding", "decided"],
        correct: "decided",
        explanations: {
            guide: "主语 committee 后缺谓语，后面接 to delay，需要过去式动词，选 decided（决定）。",
            family: "decisions (n.复数，决定) | to decide (不定式，决定) | deciding (v-ing/动名词，决定) | decided (v-ed过去式/过去分词)。",
            details: "After discussing... 是状语，主句 the committee ________ to delay... 缺谓语；名词复数、不定式和动名词都不能作主句谓语，只有过去式 decided 与 decide to do 搭配成立。",
            cn: "在讨论了两个小时预算后，委员会决定将项目推迟到明年春天。",
            jp: "2時間予算について議論した後、委員会はプロジェクトを来春まで延期することを決定しました（decided）。"
        }
    },
    // [0095]
    {
        id: 5,
        target: "directly",
        category: "練習",
        stem: "The manager ________ the team to check all figures again before sending the report to the client.",
        options: ["directed", "directly", "direction", "directing"],
        correct: "directed",
        explanations: {
            guide: "主语 manager 后缺谓语，后接宾语 the team 和不定式，选 directed（指示）。",
            family: "directed (v-ed过去式/过去分词) | directly (adv.直接地) | direction (n.指示/方向) | directing (v-ing/动名词，使朝向)。",
            details: "The manager ________ the team to check... 是 direct somebody to do 结构，需要过去式作谓语；副词、名词和现在分词都不能在此作主句谓语。",
            cn: "经理指示团队在把报告发给客户前再次检查所有数字。",
            jp: "マネージャーは、報告書を顧客に送る前にすべての数字を再確認するようチームに指示しました（directed）。"
        }
    },
    // [0096]
    {
        id: 6,
        target: "brief",
        category: "練習",
        stem: "Before the meeting begins, the manager will give a ________ explanation of the changes so that everyone understands them.",
        options: ["briefest", "briefed", "brief", "briefly"],
        correct: "brief",
        explanations: {
            guide: "a 与名词 explanation 之间需要形容词，选 brief（简短的）。",
            family: "briefest (adj.最高级，最简短的) | briefed (v-ed过去式/过去分词，向……介绍情况) | brief (adj.简短的) | briefly (adv.简洁地)。",
            details: "give a ________ explanation of... 中 explanation 是宾语中心词，空格作定语；副词不能修饰名词，最高级前应用 the 而非 a，过去分词与 explanation 的语义关系也不成立。",
            cn: "会议开始前，经理将简要说明这些变化，以便所有人都能理解。",
            jp: "会議が始まる前に、マネージャーは全員が理解できるよう、変更について簡潔な（brief）説明をします。"
        }
    },
    // [0097]
    {
        id: 7,
        target: "preventable",
        category: "練習",
        stem: "Regular checks can ________ most errors before they affect customers who use the service every day.",
        options: ["preventable", "prevention", "preventing", "prevent"],
        correct: "prevent",
        explanations: {
            guide: "can 后接动词原形，宾语是 most errors，选 prevent（防止）。",
            family: "preventable (adj.可预防的) | prevention (n.防止) | preventing (v-ing/动名词，防止) | prevent (v.防止)。",
            details: "Regular checks can ________ most errors 中 can 后缺谓语原形；名词、动名词和形容词都不能跟在情态动词后带宾语。",
            cn: "定期检查可以在大多数错误影响每天使用该服务的客户之前防止它们发生。",
            jp: "定期的なチェックにより、ほとんどのエラーが毎日サービスを利用する顧客に影響する前に防ぐ（prevent）ことができます。"
        }
    },
    // [0098]
    {
        id: 8,
        target: "qualification",
        category: "練習",
        stem: "Only ________ applicants will be invited to an interview, so please check the requirements carefully before applying.",
        options: ["qualifier", "qualified", "qualify", "qualifications"],
        correct: "qualified",
        explanations: {
            guide: "空格修饰名词 applicants，表示具备资格，需要形容词，选 qualified（合格的）。",
            family: "qualifier (n.预选赛) | qualified (adj.胜任的) | qualify (v.具有资格) | qualifications (n.复数，资格)。",
            details: "Only ________ applicants will be invited... 中 applicants 是主语中心词，空格作定语；动词和名词不能修饰 applicants，qualifications 作定语也不合习惯，只有 qualified 表示“符合资格的申请人”。",
            cn: "只有合格的申请人才会被邀请参加面试，因此申请前请仔细查看要求。",
            jp: "資格のある（qualified）応募者だけが面接に招かれるため、応募前に要件をよく確認してください。"
        }
    },
    // [0099]
    {
        id: 9,
        target: "considerably",
        category: "練習",
        stem: "The company spent a ________ amount of money on training last year to help employees learn new skills.",
        options: ["considerable", "considerate", "consider", "considerably"],
        correct: "considerable",
        explanations: {
            guide: "a 与名词 amount 之间需要形容词，且 a considerable amount of 是固定搭配，选 considerable（相当大的）。",
            family: "considerable (adj.相当大的) | considerate (adj.体贴的) | consider (v.考虑) | considerably (adv.相当地)。",
            details: "spent a ________ amount of money 中 amount 是中心名词，空格作定语；副词和动词不能修饰名词，表示“体贴的”形容词与 amount 语义不搭。",
            cn: "该公司去年在培训上花了相当大一笔钱，以帮助员工学习新技能。",
            jp: "その会社は、従業員が新しいスキルを学べるよう、昨年研修にかなりの（considerable）金額を費やしました。"
        }
    },
    // [0100]
    {
        id: 10,
        target: "vacant",
        category: "練習",
        stem: "There is a ________ in the sales department, and applications will be accepted until the end of the month.",
        options: ["vacating", "vacant", "vacantly", "vacancy"],
        correct: "vacancy",
        explanations: {
            guide: "a 后需要可数名词单数，且 there is 结构表示存在，选 vacancy（空缺）。",
            family: "vacating (v-ing/动名词，腾出) | vacant (adj.空的) | vacantly (adv.空白地) | vacancy (n.空缺)。",
            details: "There is a ________ in the department 中 a 后缺名词中心词；形容词和副词不能作存在句的主语，动名词也不能跟在 a 后表示一个职位空缺。",
            cn: "销售部有一个空缺，申请将受理至本月底。",
            jp: "営業部に空き（vacancy）があり、応募は今月末まで受け付けられます。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0091]
    {
        id: 11,
        target: "broad",
        category: "本番",
        stem: "A ________ variety of amenities and services are provided by the newly opened Oakridge Hotel.",
        options: ["broad", "breadth", "broaden", "broadly"],
        correct: "broad",
        explanations: {
            guide: "冠词与名词之间填形容词，a broad variety of X 意为“许多种类的 X”，选 broad。",
            family: "broad (adj.宽阔的/广泛的) | breadth (n.宽度) | broaden (v.拓宽) | broadly (adv.总体上)。",
            details: "A ________ variety of amenities... 中 variety 是主语中心词，空格作定语；名词、动词和副词都不能修饰 variety。a wide variety of X 与此同义，都是高频表达。",
            cn: "新开的奥克里奇酒店提供各种各样的生活设施和服务。",
            jp: "新しくオープンしたオークリッジホテルでは、幅広い（broad）種類の設備とサービスが提供されています。"
        }
    },
    // [0092]
    {
        id: 12,
        target: "necessity",
        category: "本番",
        stem: "Consumers tend to prefer domestic brands when buying ________ like milk, medicines, or diapers.",
        options: ["necessitate", "necessary", "necessarily", "necessities"],
        correct: "necessities",
        explanations: {
            guide: "现在分词 buying 后需要名词作宾语，选 necessities（必需品）。",
            family: "necessitate (v.使必要) | necessary (adj.必要的) | necessarily (adv.必定) | necessities (n.复数，必需品)。",
            details: "when buying ________ like milk... 中 buying 缺宾语，like 后列举的都是物品，空格必须是名词；动词、形容词和副词都不能作 buying 的宾语。when 后省略了 they are。",
            cn: "当购买必需品，如牛奶、药品、尿布时，消费者更倾向于国产品牌。",
            jp: "牛乳、薬、おむつなどの必需品（necessities）を買うとき、消費者は国産ブランドを好む傾向があります。"
        }
    },
    // [0093]
    {
        id: 13,
        target: "perfect",
        category: "本番",
        stem: "Hareyama Flowers provides the ________ arrangements for any occasion including anniversaries, graduations, and weddings.",
        options: ["perfect", "perfectly", "perfects", "perfection"],
        correct: "perfect",
        explanations: {
            guide: "冠词与名词之间填形容词修饰 arrangements，选 perfect（完美的）。",
            family: "perfect (adj.完美的) | perfectly (adv.完美地) | perfects (v.第三人称单数，使完美) | perfection (n.完美)。",
            details: "provides the ________ arrangements for any occasion 中 arrangements 是宾语中心词，空格作定语；副词、名词和动词第三人称单数都不能修饰名词。",
            cn: "晴山花店为各种场合提供完美的布置，包括周年纪念日、毕业典礼、婚庆。",
            jp: "晴山フラワーズは、記念日、卒業式、結婚式など、あらゆる場面に完璧な（perfect）アレンジメントを提供します。"
        }
    },
    // [0094]
    {
        id: 14,
        target: "decision",
        category: "本番",
        stem: "Hiring ________ for the new board members will be announced at the meeting this afternoon.",
        options: ["deciding", "decisions", "decided", "to decide"],
        correct: "decisions",
        explanations: {
            guide: "Hiring 后缺主语中心词，需要名词，hiring decisions 意为“雇用决定”，选 decisions。",
            family: "deciding (v-ing/动名词，决定) | decisions (n.复数，决定) | decided (v-ed过去式/过去分词) | to decide (不定式，决定)。",
            details: "Hiring ________ will be announced... 中 Hiring 作定语修饰空格，空格作主语；动名词 deciding 不能被另一个动名词直接修饰且语义不合，过去式和不定式也不能作主语中心词。",
            cn: "新董事会成员的雇用决定将在今天下午的会议上宣布。",
            jp: "新しい取締役の採用決定（decisions）は、今日午後の会議で発表されます。"
        }
    },
    // [0095]
    {
        id: 15,
        target: "directly",
        category: "本番",
        stem: "The photographs featured on our Web site may be purchased ________ from the photographers using the links provided below.",
        options: ["direction", "directing", "directed", "directly"],
        correct: "directly",
        explanations: {
            guide: "句子结构完整时，空格常填副词修饰动词部分，选 directly（直接地）。",
            family: "direction (n.指示/方向) | directing (v-ing/动名词，使朝向) | directed (v-ed过去式/过去分词) | directly (adv.直接地)。",
            details: "may be purchased ________ from the photographers 中被动谓语已完整，空格说明购买方式，只能用副词；名词和分词形式都不能修饰 purchased。副词紧跟被动语态是高频位置。",
            cn: "通过下方提供的链接，就可以直接从摄影家那里购买我们网站上展出的摄影作品。",
            jp: "当ウェブサイトに掲載されている写真は、以下のリンクを使って写真家から直接（directly）購入できます。"
        }
    },
    // [0096]
    {
        id: 16,
        target: "brief",
        category: "本番",
        stem: "Attendees will be asked to complete a ________ survey at the beginning and end of the training program.",
        options: ["brief", "briefed", "briefest", "briefly"],
        correct: "brief",
        explanations: {
            guide: "冠词与名词之间填形容词修饰 survey，选 brief（简短的）。",
            family: "brief (adj.简短的) | briefed (v-ed过去式/过去分词，向……介绍情况) | briefest (adj.最高级，最简短的) | briefly (adv.简洁地)。",
            details: "complete a ________ survey 中 survey 是宾语中心词，空格作定语；副词不能修饰名词，最高级前应用 the 而非 a，过去分词 briefed 与 survey 构成“被介绍情况的调查”语义不通。",
            cn: "出席者需要在培训计划开始和结束时完成一项简短的问卷调查。",
            jp: "参加者は、研修プログラムの開始時と終了時に短い（brief）アンケートに回答するよう求められます。"
        }
    },
    // [0097]
    {
        id: 17,
        target: "preventable",
        category: "本番",
        stem: "Mr. Hamilton pointed out that most clerical errors are ________, and suggested a system of checks to resolve the problem.",
        options: ["preventable", "prevent", "preventing", "prevention"],
        correct: "preventable",
        explanations: {
            guide: "be 动词后作表语时，在形容词与名词之间结合主语判断，选 preventable（可预防的）。",
            family: "preventable (adj.可预防的) | prevent (v.防止) | preventing (v-ing/动名词，防止) | prevention (n.防止)。",
            details: "most clerical errors are ________ 中空格作表语；名词 prevention 与 errors 不构成对等关系，动词原形不能作表语，现在分词 preventing 会使 errors 变成“防止错误的一方”，语义反转。",
            cn: "汉密尔顿先生指出大多数笔误都是可以避免的，而且推荐了一个解决这些问题的检查系统。",
            jp: "ハミルトン氏は、ほとんどの事務的なミスは防げる（preventable）と指摘し、問題を解決するためのチェック体制を提案しました。"
        }
    },
    // [0098]
    {
        id: 18,
        target: "qualification",
        category: "本番",
        stem: "Urbandale City College provides several management courses that will improve your employment prospects and add to your ________.",
        options: ["qualify", "qualified", "qualifications", "qualifier"],
        correct: "qualifications",
        explanations: {
            guide: "所有格后填名词作所有物，qualifications 表示“资格、资历”，选 qualifications。",
            family: "qualify (v.具有资格) | qualified (adj.胜任的) | qualifications (n.复数，资格) | qualifier (n.预选赛)。",
            details: "add to your ________ 中 your 后缺宾语中心词，必须是名词；动词和形容词不能跟在所有格后作宾语，另一个名词 qualifier 指预选赛，与课程提升资历的语境不符。qualify for X 是重要表达。",
            cn: "Urbandale 城市学院提供几门可以帮你拓宽职业可能性和资历的管理课程。",
            jp: "アーバンデール・シティ・カレッジでは、就職の見通しを改善し、資格（qualifications）を高める経営学の講座をいくつか提供しています。"
        }
    },
    // [0099]
    {
        id: 19,
        target: "considerably",
        category: "本番",
        stem: "The use of recyclable materials has expanded ________ in the last few years, thanks to the conscientious effort of manufacturers.",
        options: ["consider", "considerate", "considerable", "considerably"],
        correct: "considerably",
        explanations: {
            guide: "句子完整时空格填副词修饰动词部分，has expanded considerably 表示“大幅扩大”，选 considerably。",
            family: "consider (v.考虑) | considerate (adj.体贴的) | considerable (adj.相当大的) | considerably (adv.相当地)。",
            details: "has expanded ________ in the last few years 中谓语已完整，空格说明扩大的程度；动词和形容词都不能修饰 has expanded。注意 considerate（体贴的）与 considerable（相当大的）不要混淆。",
            cn: "多亏了制造商的认真努力，在过去几年里可回收材料的使用大量增加。",
            jp: "メーカーの真摯な努力のおかげで、過去数年間でリサイクル可能な材料の使用は大幅に（considerably）拡大しました。"
        }
    },
    // [0100]
    {
        id: 20,
        target: "vacant",
        category: "本番",
        stem: "Torres Furniture's old location has been ________ since last February, when the store moved to 1630 Sherman Avenue.",
        options: ["vacant", "vacating", "vacancy", "vacantly"],
        correct: "vacant",
        explanations: {
            guide: "be 动词后作表语表示状态，选形容词 vacant（空的）。",
            family: "vacant (adj.空的) | vacating (v-ing/动名词，腾出) | vacancy (n.空缺) | vacantly (adv.空白地)。",
            details: "old location has been ________ since... 中空格作表语说明地点状态；名词 vacancy 与 location 不构成对等关系且可数名词需冠词，vacating 作及物动词的现在分词需要宾语，副词不能作表语。",
            cn: "自从去年 2 月搬到了谢尔曼大街 1630 号之后，托雷斯家具店的老地址就空了。",
            jp: "トーレス家具店の旧店舗は、昨年2月にシャーマン通り1630番地へ移転して以来、空いて（vacant）います。"
        }
    }
];
