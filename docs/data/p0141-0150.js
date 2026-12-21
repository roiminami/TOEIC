// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0141-0150.js)
// 题目编号 0141-0150
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "increase",
        pos: "名",
        ipa: "/ˈɪŋkriːs/",
        cn: "增加，增长",
        jp: "増加、上昇",
        family: "increasing / increasingly / increased",
        tips: "an increase in salary 意为“加薪、工资的增加”。increase 作动词时意为“增加”，重音在后；作名词时重音在前。注意区分现在分词 increasing、副词 increasingly（越来越）和过去分词 increased。",
        desc: "There was an increase in sales."
    },
    {
        word: "qualified",
        pos: "形",
        ipa: "/ˈkwɑːlɪfaɪd/",
        cn: "有资格的，合适的",
        jp: "資格のある、適任の",
        family: "qualify / qualification / qualifies",
        tips: "the most qualified 是最高级形式，意为“最合适的”。be qualified for X 表示“有资格做 X、适合 X”。注意区分动词 qualify（取得资格）、名词 qualification（资格）和第三人称单数 qualifies。",
        desc: "She is qualified for the job."
    },
    {
        word: "competitive",
        pos: "形",
        ipa: "/kəmˈpetətɪv/",
        cn: "有竞争力的，不输给其他的",
        jp: "競争力のある",
        family: "compete / competitively / competition",
        tips: "remain competitive 表示“保持竞争力”，remain 后接形容词作补语。competitive prices 意为“有竞争力的价格”。注意区分动词 compete（竞争）、副词 competitively 和名词 competition（竞争）。",
        desc: "Our prices are competitive."
    },
    {
        word: "ideal",
        pos: "形",
        ipa: "/aɪˈdiːəl/",
        cn: "理想的",
        jp: "理想的な",
        family: "idea / ideally / idealistic",
        tips: "be ideal for X 意为“对 X 来说是理想的”。注意区分名词 idea（想法）、副词 ideally（理想地）和形容词 idealistic（理想主义的）。",
        desc: "This is an ideal place to study."
    },
    {
        word: "challenging",
        pos: "形",
        ipa: "/ˈtʃælɪndʒɪŋ/",
        cn: "有挑战性的",
        jp: "やりがいのある、困難な",
        family: "challenge / challenges / challenged",
        tips: "a challenging task 意为“有挑战性的工作”。challenging 是现在分词作形容词，修饰事物表示“令人感到有挑战的”；challenged 表示人感到困难或受到质疑，不要混淆。",
        desc: "It was a challenging project."
    },
    {
        word: "familiar",
        pos: "形",
        ipa: "/fəˈmɪliər/",
        cn: "熟悉的",
        jp: "よく知っている、なじみのある",
        family: "familiarize / familiarizing / familiarity",
        tips: "be familiar with X 意为“熟悉 X”，anyone familiar with X 中省略了 who is。注意区分动词 familiarize（使熟悉，familiarize oneself with X）和名词 familiarity（熟悉）。",
        desc: "I am familiar with this software."
    },
    {
        word: "training",
        pos: "名",
        ipa: "/ˈtreɪnɪŋ/",
        cn: "培训，训练",
        jp: "研修、訓練",
        family: "train / trainer / trainable",
        tips: "employee training 是复合名词，意为“员工培训”，作 undergo（经受、接受）的宾语。注意区分动词或名词 train（训练；火车）、名词 trainer（教练）和形容词 trainable（可训练的）。",
        desc: "Training starts next week."
    },
    {
        word: "committee",
        pos: "名",
        ipa: "/kəˈmɪti/",
        cn: "委员会",
        jp: "委員会",
        family: "committed / committing / commitment",
        tips: "finance committee 意为“财政委员会”，是复合名词。注意拼写中有双 m、双 t、双 e。不要与 commitment（承诺、投入）、committed（尽心尽力的）和 committing 混淆。",
        desc: "The committee met yesterday."
    },
    {
        word: "locally",
        pos: "副",
        ipa: "/ˈloʊkəli/",
        cn: "在当地",
        jp: "地元で、現地で",
        family: "local / locality / localize",
        tips: "locally grown vegetables 意为“当地栽培的蔬菜”，副词 locally 修饰过去分词 grown。注意区分形容词 local（当地的）、名词 locality（地区）和动词 localize（使本地化）。",
        desc: "The food is locally produced."
    },
    {
        word: "simple",
        pos: "形",
        ipa: "/ˈsɪmpl/",
        cn: "简单的，简朴的",
        jp: "シンプルな、簡単な",
        family: "simply / simplify / simplification",
        tips: "simple yet elegant 意为“简单而不失优雅”，yet 在这里是并列连词“然而”，前后应使用相同词性。注意区分副词 simply（简单地）、动词 simplify（使简化）和名词 simplification（简化）。",
        desc: "The design is simple."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0141]
    {
        id: 1,
        target: "increase",
        category: "練習",
        stem: "Demand for electric vehicles has grown ________ over the past few years, even though prices remain higher than those of gasoline cars.",
        options: ["increasing", "increased", "increase", "increasingly"],
        correct: "increasingly",
        explanations: {
            guide: "has grown 后句子结构已完整，空格修饰 grown 的程度，选副词 increasingly（越来越）。",
            family: "increasing (v-ing/动名词，增加) | increased (v-ed过去式/过去分词) | increase (n./v.增加) | increasingly (adv.越来越)。",
            details: "has grown ________ over the past few years 中谓语已完整，空格只能作状语；名词和分词形式都不能在 has grown 后修饰动词，increasingly 表示增长程度不断加深，与 over the past few years 呼应。",
            cn: "尽管价格仍高于汽油车，但过去几年对电动汽车的需求一直在不断增长。",
            jp: "価格はガソリン車より依然高いものの、電気自動車への需要は過去数年間でますます（increasingly）高まっています。"
        }
    },
    // [0142]
    {
        id: 2,
        target: "qualified",
        category: "練習",
        stem: "To ________ for the student discount, customers must show a valid school ID card at the register before paying.",
        options: ["qualified", "qualification", "qualifies", "qualify"],
        correct: "qualify",
        explanations: {
            guide: "To 后接动词原形构成不定式，qualify for X 意为“有资格享受 X”，选 qualify。",
            family: "qualified (adj.有资格的) | qualification (n.资格) | qualifies (v.第三人称单数) | qualify (v.取得资格)。",
            details: "To ________ for the student discount 中 To 后缺动词原形；形容词、名词和第三人称单数形式都不能跟在 To 后构成不定式。",
            cn: "要享受学生折扣，顾客必须在付款前在收银台出示有效的学生证。",
            jp: "学生割引の対象となる（qualify）には、支払い前にレジで有効な学生証を提示しなければなりません。"
        }
    },
    // [0143]
    {
        id: 3,
        target: "competitive",
        category: "練習",
        stem: "Strong ________ from online retailers has forced many local stores to lower their prices and improve their customer service.",
        options: ["competition", "competitive", "compete", "competitively"],
        correct: "competition",
        explanations: {
            guide: "Strong 后、from 前缺主语中心词，需要名词，选 competition（竞争）。",
            family: "competition (n.竞争) | competitive (adj.有竞争力的) | compete (v.竞争) | competitively (adv.有竞争力地)。",
            details: "Strong ________ from online retailers has forced... 中 Strong 作定语，空格作主语；形容词、动词和副词都不能作主语中心词，strong competition from X 是常见搭配。",
            cn: "来自网络零售商的激烈竞争迫使许多本地商店降低价格并改善客户服务。",
            jp: "オンライン小売業者との激しい競争（competition）により、多くの地元店舗は価格を下げ、顧客サービスを改善せざるを得なくなりました。"
        }
    },
    // [0144]
    {
        id: 4,
        target: "ideal",
        category: "練習",
        stem: "With its quiet rooms and fast Internet connection, the new library is ________ for students who need a place to concentrate for long hours.",
        options: ["idea", "ideally", "ideal", "idealistic"],
        correct: "ideal",
        explanations: {
            guide: "be 动词后作补语，be ideal for X 意为“对 X 来说是理想的”，选 ideal。",
            family: "idea (n.想法) | ideally (adv.理想地) | ideal (adj.理想的) | idealistic (adj.理想主义的)。",
            details: "the new library is ________ for students 中空格作表语说明图书馆的性质；名词 idea 与主语不构成对等关系，副词不能作表语，表示“理想主义的”形容词与场所语境不符。",
            cn: "新图书馆有安静的房间和快速的网络连接，对于需要长时间专注学习的学生来说是理想的场所。",
            jp: "静かな部屋と高速なインターネット接続を備えた新しい図書館は、長時間集中できる場所を必要とする学生にとって理想的（ideal）です。"
        }
    },
    // [0145]
    {
        id: 5,
        target: "challenging",
        category: "練習",
        stem: "The biggest ________ facing the new manager is rebuilding trust among employees who were disappointed by the previous leadership.",
        options: ["challenging", "challenge", "challenged", "challenges"],
        correct: "challenge",
        explanations: {
            guide: "The biggest 后缺主语中心词，且谓语是单数 is，选名词单数 challenge（挑战）。",
            family: "challenging (adj.有挑战性的) | challenge (n./v.挑战) | challenged (v-ed过去式/过去分词) | challenges (n.复数/v.第三人称单数)。",
            details: "The biggest ________ facing the new manager is... 中 biggest 作定语，空格作主语；形容词和过去分词不能作主语中心词，复数形式与单数谓语 is 不一致。",
            cn: "新经理面临的最大挑战是重建那些对前任领导层失望的员工之间的信任。",
            jp: "新しいマネージャーが直面する最大の課題（challenge）は、前任の経営陣に失望した従業員の信頼を再構築することです。"
        }
    },
    // [0146]
    {
        id: 6,
        target: "familiar",
        category: "練習",
        stem: "Before the tour begins, guides will ________ themselves with the new route so that they can answer visitors' questions confidently.",
        options: ["familiarity", "familiar", "familiarize", "familiarizing"],
        correct: "familiarize",
        explanations: {
            guide: "will 后接动词原形，familiarize oneself with X 意为“使自己熟悉 X”，选 familiarize。",
            family: "familiarity (n.熟悉) | familiar (adj.熟悉的) | familiarize (v.使熟悉) | familiarizing (v-ing/动名词，使熟悉)。",
            details: "guides will ________ themselves with the new route 中 will 后缺谓语原形，后面的反身代词 themselves 提示 familiarize oneself with 结构；名词、形容词和现在分词都不能跟在 will 后作谓语。",
            cn: "游览开始前，导游将熟悉新路线，以便能自信地回答游客的问题。",
            jp: "ツアーが始まる前に、ガイドは訪問者の質問に自信を持って答えられるよう、新しいルートに慣れておきます（familiarize）。"
        }
    },
    // [0147]
    {
        id: 7,
        target: "training",
        category: "練習",
        stem: "Experienced supervisors will ________ new employees on how to operate the machines safely before they start working on their own.",
        options: ["trainer", "train", "training", "trainable"],
        correct: "train",
        explanations: {
            guide: "will 后接动词原形，宾语是 new employees，选 train（培训）。",
            family: "trainer (n.教练) | train (v.训练/n.火车) | training (n.培训) | trainable (adj.可训练的)。",
            details: "supervisors will ________ new employees on how to operate... 中 will 后缺谓语原形；名词和形容词都不能带宾语作谓语，train somebody on something 表示就某事培训某人。",
            cn: "经验丰富的主管将在新员工独立工作前，培训他们如何安全操作机器。",
            jp: "経験豊富な監督者は、新入社員が一人で作業を始める前に、機械を安全に操作する方法を指導します（train）。"
        }
    },
    // [0148]
    {
        id: 8,
        target: "committee",
        category: "練習",
        stem: "Her ________ to quality is evident in the way she checks every product carefully before it leaves the factory.",
        options: ["committee", "committed", "commitment", "committing"],
        correct: "commitment",
        explanations: {
            guide: "所有格 Her 后缺主语中心词，commitment to X 意为“对 X 的投入”，选 commitment。",
            family: "committee (n.委员会) | committed (adj.尽心尽力的) | commitment (n.承诺/投入) | committing (v-ing/动名词，犯/承诺)。",
            details: "Her ________ to quality is evident 中 Her 后必须是名词中心词；形容词和动名词不能作主语，另一个名词 committee 与 to quality 的搭配和句意都不符。",
            cn: "她对质量的投入，从她在每个产品出厂前都仔细检查这一点上就能看出来。",
            jp: "品質への彼女のこだわり（commitment）は、製品が工場を出る前に一つひとつ丁寧に確認する姿勢に表れています。"
        }
    },
    // [0149]
    {
        id: 9,
        target: "locally",
        category: "練習",
        stem: "Many ________ businesses donated prizes for the charity event, which helped raise money for children in the community.",
        options: ["locally", "locality", "localize", "local"],
        correct: "local",
        explanations: {
            guide: "空格修饰名词 businesses，需要形容词，选 local（当地的）。",
            family: "locally (adv.在当地) | locality (n.地区) | localize (v.使本地化) | local (adj.当地的)。",
            details: "Many ________ businesses donated prizes 中 businesses 是主语中心词，空格作定语；副词、名词和动词都不能修饰 businesses，local businesses 是常见搭配。",
            cn: "许多当地企业为慈善活动捐赠了奖品，这有助于为社区的儿童筹集资金。",
            jp: "多くの地元（local）の企業がチャリティーイベントに賞品を寄付し、地域の子どもたちのための資金集めに貢献しました。"
        }
    },
    // [0150]
    {
        id: 10,
        target: "simple",
        category: "練習",
        stem: "The new software will ________ the process of booking meeting rooms, which used to require several phone calls and e-mails.",
        options: ["simply", "simplification", "simplify", "simple"],
        correct: "simplify",
        explanations: {
            guide: "will 后接动词原形，宾语是 the process，选 simplify（使简化）。",
            family: "simply (adv.简单地) | simplification (n.简化) | simplify (v.使简化) | simple (adj.简单的)。",
            details: "The new software will ________ the process of booking... 中 will 后缺谓语原形；副词、名词和形容词都不能跟在 will 后带宾语。",
            cn: "新软件将简化预订会议室的流程，而过去这需要打几个电话和发几封电子邮件。",
            jp: "新しいソフトウェアにより、以前は電話やメールが何度も必要だった会議室予約の手続きが簡素化されます（simplify）。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0141]
    {
        id: 11,
        target: "increase",
        category: "本番",
        stem: "After the six-month probationary period, new employees may be eligible for an ________ in salary.",
        options: ["increase", "increasing", "increasingly", "increased"],
        correct: "increase",
        explanations: {
            guide: "冠词与介词之间的空格应填名词，an increase in salary 意为“加薪”，选 increase。",
            family: "increase (n./v.增加) | increasing (v-ing/动名词，增加) | increasingly (adv.越来越) | increased (v-ed过去式/过去分词)。",
            details: "eligible for an ________ in salary 中 an 后、in 前缺名词中心词；副词和过去分词不能作 for 的宾语，表示行为的动名词不可数，不能加冠词 an。increase 作动词表示“增加”也很常见。",
            cn: "经过六个月的实习期，新员工们应该有资格要求涨工资了。",
            jp: "6か月の試用期間の後、新入社員は給与の増額（increase）の対象となる場合があります。"
        }
    },
    // [0142]
    {
        id: 12,
        target: "qualified",
        category: "本番",
        stem: "It took several days for the managers to decide on which applicant was the most ________ for the position.",
        options: ["qualify", "qualified", "qualification", "qualifies"],
        correct: "qualified",
        explanations: {
            guide: "空格处需要 be 动词 was 的补语，the most qualified 是最高级形式，选 qualified（有资格的）。",
            family: "qualify (v.取得资格) | qualified (adj.有资格的) | qualification (n.资格) | qualifies (v.第三人称单数)。",
            details: "which applicant was the most ________ for the position 中 the most 后需要形容词构成最高级作表语；动词原形和第三人称单数不能作表语，名词 qualification 虽可作补语，但与主语“申请人”不构成对等关系。",
            cn: "经理们花了几天的时间来决定哪个申请人最有资格得到这个岗位。",
            jp: "マネージャーたちは、どの応募者がその職位に最も適している（qualified）かを決めるのに数日かかりました。"
        }
    },
    // [0143]
    {
        id: 13,
        target: "competitive",
        category: "本番",
        stem: "In December, toy stores usually receive lots of shipments and prices remain ________ until after the holidays.",
        options: ["compete", "competitive", "competitively", "competition"],
        correct: "competitive",
        explanations: {
            guide: "remain 后需要接补语的 SVC 形式，符合句意的是形容词 competitive（有竞争力的）。",
            family: "compete (v.竞争) | competitive (adj.有竞争力的) | competitively (adv.有竞争力地) | competition (n.竞争)。",
            details: "prices remain ________ until after the holidays 中 remain 是系动词，空格作补语说明价格状态；动词和副词不能作补语，名词 competition 与主语“价格”不构成对等关系。",
            cn: "12 月，玩具店通常都会收到一大批货，直到假期结束，价格都非常有竞争力。",
            jp: "12月には玩具店に通常大量の入荷があり、価格は休暇が終わるまで競争力のある（competitive）水準に保たれます。"
        }
    },
    // [0144]
    {
        id: 14,
        target: "ideal",
        category: "本番",
        stem: "Because of its cool climate, the eastern region of Hokkaido is ________ for dairy farming.",
        options: ["ideal", "idea", "ideally", "idealistic"],
        correct: "ideal",
        explanations: {
            guide: "空格处需要 be 动词 is 的补语，符合“北海道东部是理想的……”句意的是 ideal（理想的）。",
            family: "ideal (adj.理想的) | idea (n.想法) | ideally (adv.理想地) | idealistic (adj.理想主义的)。",
            details: "the eastern region of Hokkaido is ________ for dairy farming 中空格作表语；副词不能作表语，名词 idea 与主语不构成对等关系，表示“理想主义的”形容词不符合句意，be ideal for X 是固定搭配。",
            cn: "由于气候凉爽，北海道东部是理想的乳品业农场。",
            jp: "涼しい気候のため、北海道東部は酪農に理想的（ideal）です。"
        }
    },
    // [0145]
    {
        id: 15,
        target: "challenging",
        category: "本番",
        stem: "Seth Greene agreed to undertake the ________ task of redesigning the mining equipment.",
        options: ["challenge", "challenges", "challenged", "challenging"],
        correct: "challenging",
        explanations: {
            guide: "冠词和名词之间的空格处应该填修饰名词的形容词，选 challenging（有挑战性的）。",
            family: "challenge (n.挑战/v.质疑) | challenges (n.复数/v.第三人称单数) | challenged (adj.有残疾的/v-ed) | challenging (adj.有挑战性的)。",
            details: "undertake the ________ task of redesigning... 中 task 是宾语中心词，空格作定语；名词及其复数形式不能修饰 task，表示“有残疾的”过去分词与 task 语义不通，只有现在分词作形容词时表示任务本身令人感到有挑战。",
            cn: "赛思·格林同意接受重新设计采矿设备这一具有挑战性的工作。",
            jp: "セス・グリーンは、採掘設備を再設計するというやりがいのある（challenging）仕事を引き受けることに同意しました。"
        }
    },
    // [0146]
    {
        id: 16,
        target: "familiar",
        category: "本番",
        stem: "Mr. Song was recently awarded a prestigious research grant, which should come as no surprise to anyone ________ with his work.",
        options: ["familiar", "familiarize", "familiarizing", "familiarity"],
        correct: "familiar",
        explanations: {
            guide: "空格后与 with 结合、修饰代词 anyone 的是形容词 familiar，anyone familiar with X 意为“任何熟悉 X 的人”。",
            family: "familiar (adj.熟悉的) | familiarize (v.使熟悉) | familiarizing (v-ing/动名词，使熟悉) | familiarity (n.熟悉)。",
            details: "anyone ________ with his work 中省略了 who is，空格作表语并与 with 搭配；动词原形不能作表语，现在分词 familiarizing 需要宾语，名词 familiarity 也不能进入这一结构。",
            cn: "宋先生最近得到了一项颇具权威的研究经费，然而对于任何熟知他的工作的人来说，这没什么值得惊讶的。",
            jp: "宋氏は最近、権威ある研究助成金を受けましたが、彼の仕事をよく知る（familiar）人にとっては驚くことではありません。"
        }
    },
    // [0147]
    {
        id: 17,
        target: "training",
        category: "本番",
        stem: "A week has been set aside in February for new and current staff to undergo employee ________.",
        options: ["train", "trainer", "trainable", "training"],
        correct: "training",
        explanations: {
            guide: "空格处填名词 training，就成了 employee training（员工培训）这一复合名词，作 undergo 的宾语。",
            family: "train (n.火车/v.训练) | trainer (n.教练) | trainable (adj.可训练的) | training (n.培训)。",
            details: "to undergo employee ________ 中 undergo 是及物动词，employee 作定语，空格必须是名词中心词；形容词不能作宾语，另一个名词 trainer 与句意不符且是可数名词需要冠词，train 作名词指火车也不合语境。",
            cn: "2 月份留出了一个星期，来为新老职员进行员工培训。",
            jp: "2月に1週間が確保され、新旧のスタッフが従業員研修（training）を受けることになっています。"
        }
    },
    // [0148]
    {
        id: 18,
        target: "committee",
        category: "本番",
        stem: "Members of the finance ________ have been in deliberations since 10 A.M., discussing the proposed budget cuts.",
        options: ["committed", "committing", "commitment", "committee"],
        correct: "committee",
        explanations: {
            guide: "主语 Members 后加上名词 committee，就成了 finance committee（财政委员会）这一复合名词，句意通顺。",
            family: "committed (adj.尽心尽力的) | committing (v-ing/动名词，犯/承诺) | commitment (n.承诺) | committee (n.委员会)。",
            details: "Members of the finance ________ have been in deliberations 中 finance 作定语，空格必须是名词中心词，Members of the finance committee 表示财政委员会的成员；形容词和动名词不能作 of 的宾语中心词，名词 commitment 与句意不通。",
            cn: "财政委员会的成员们自从上午 10 点就一直在讨论提出的预算削减。",
            jp: "財務委員会（committee）のメンバーは午前10時から、提案された予算削減について審議を続けています。"
        }
    },
    // [0149]
    {
        id: 19,
        target: "locally",
        category: "本番",
        stem: "Fujiyama Restaurant offers a variety of dishes made from fresh seasonal and ________ grown vegetables.",
        options: ["local", "locally", "locality", "localize"],
        correct: "locally",
        explanations: {
            guide: "空格填副词 locally（在当地），修饰 grown，意为“在当地栽培的蔬菜”，选 locally。",
            family: "local (adj.当地的) | locally (adv.在当地) | locality (n.地区) | localize (v.使本地化)。",
            details: "fresh seasonal and ________ grown vegetables 中 grown 是过去分词作定语，空格修饰 grown 说明栽培地点，只能用副词；若填形容词 local，则成了“当地的栽培蔬菜”，修饰关系不通，名词和动词也不能修饰 grown。",
            cn: "富士山餐厅提供由当地栽培的新鲜时令蔬菜制作的多种菜肴。",
            jp: "富士山レストランでは、新鮮な旬の野菜と地元で（locally）栽培された野菜を使ったさまざまな料理を提供しています。"
        }
    },
    // [0150]
    {
        id: 20,
        target: "simple",
        category: "本番",
        stem: "The tables at the banquet were prepared in a style that was ________ yet elegant.",
        options: ["simple", "simply", "simplify", "simplification"],
        correct: "simple",
        explanations: {
            guide: "空格处需要 be 动词 was 的补语，使句意通顺的是形容词 simple（简单的）。",
            family: "simple (adj.简单的) | simply (adv.简单地) | simplify (v.使简化) | simplification (n.简化)。",
            details: "a style that was ________ yet elegant 中空格作表语，yet 在这里是“然而”的意思，是并列连词，前后应是相同词性，elegant 也是形容词；副词和动词不能作表语，名词 simplification 与主语 style 不构成对等关系。",
            cn: "宴会上的宴席准备得简单而不失优雅。",
            jp: "宴会のテーブルは、シンプル（simple）でありながら優雅なスタイルで用意されていました。"
        }
    }
];
