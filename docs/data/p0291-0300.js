// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0291-0300.js)
// 题目编号 0291-0300
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "additional",
        pos: "形",
        ipa: "/əˈdɪʃənl/",
        cn: "额外的，附加的",
        jp: "追加の、付加的な",
        family: "additive / additionally / addition",
        tips: "an additional 10 percent discount（额外九折优惠）中 additional 修饰名词。additionally 是副词，意为“此外”；additive 是名词，意为“添加剂”。",
        desc: "We need additional time."
    },
    {
        word: "originally",
        pos: "副",
        ipa: "/əˈrɪdʒənəli/",
        cn: "起初，原来",
        jp: "もともと、当初",
        family: "original / originate / origin",
        tips: "later than originally scheduled（比原定时间晚）中 originally 修饰过去分词 scheduled。original 作形容词意为“原来的”，作名词意为“原件”；origin 是名词“起源”。",
        desc: "The meeting was originally planned for May."
    },
    {
        word: "doubtful",
        pos: "形",
        ipa: "/ˈdaʊtfl/",
        cn: "不确定的，怀疑的",
        jp: "疑わしい、不確かな",
        family: "doubt / doubted / doubtfully",
        tips: "be doubtful that... 表示“不确定……”，空格作 be 动词补语并接 that 从句。doubt 作动词意为“怀疑”，作名词意为“疑惑”；doubtfully 是副词。",
        desc: "I am doubtful about the plan."
    },
    {
        word: "timely",
        pos: "形",
        ipa: "/ˈtaɪmli/",
        cn: "及时的，适时的",
        jp: "時宜にかなった、タイムリーな",
        family: "time / timing / timeliness",
        tips: "in a timely fashion（用及时的方法）中 timely 虽以 -ly 结尾，但词性是形容词。in a timely manner 是高频词组。timing 是动名词/现在分词，timeliness 是名词。",
        desc: "Thank you for your timely reply."
    },
    {
        word: "complaint",
        pos: "名",
        ipa: "/kəmˈpleɪnt/",
        cn: "投诉，抱怨",
        jp: "苦情、文句",
        family: "complains / complainer / complaining / complaints",
        tips: "fewer complaints from shoppers（来自顾客的更少投诉）中 fewer 修饰复数名词。complainer 指“发牢骚的人”，是单数名词，不能接 fewer。",
        desc: "We received a complaint about the noise."
    },
    {
        word: "regarding",
        pos: "介",
        ipa: "/rɪˈɡɑːrdɪŋ/",
        cn: "关于",
        jp: "～に関して",
        family: "regard / regarded / regards",
        tips: "inquiries regarding X（关于 X 的咨询）中 regarding 是介词，修饰 inquiries。regard 作动词意为“把……视为”，作名词意为“注意”；direct 意为“（将书信）送往”。",
        desc: "Regarding your question, please see the attached file."
    },
    {
        word: "comprehensive",
        pos: "形",
        ipa: "/ˌkɑːmprɪˈhensɪv/",
        cn: "综合的，全面的",
        jp: "包括的な、総合的な",
        family: "comprehensively / more comprehensively / comprehensiveness",
        tips: "a comprehensive two-year warranty（两年的综合保修）中 comprehensive 修饰 warranty。come with 表示“附带”；comprehensiveness 是名词，意为“综合性”。",
        desc: "The report gives a comprehensive review."
    },
    {
        word: "pointless",
        pos: "形",
        ipa: "/ˈpɔɪntləs/",
        cn: "无意义的，无用的",
        jp: "無意味な、無駄な",
        family: "point / pointing / pointed",
        tips: "negotiations became pointless（谈判变得无意义）中 pointless 作补语。pointed 是形容词，意为“尖的，尖刻的”；change hands 表示“所有权易主”。",
        desc: "It is pointless to argue about it."
    },
    {
        word: "actively",
        pos: "副",
        ipa: "/ˈæktɪvli/",
        cn: "积极地，活跃地",
        jp: "積極的に、活発に",
        family: "active / activate / activity",
        tips: "teachers actively engage in discussions（教师积极参与讨论）中 actively 修饰 engage。engage in X 表示“参加 X”；active 是形容词，activity 是名词。",
        desc: "She actively participates in class."
    },
    {
        word: "considerably",
        pos: "副",
        ipa: "/kənˈsɪdərəbli/",
        cn: "大幅地，相当地",
        jp: "かなり、大幅に",
        family: "considerable / consideration / considerate",
        tips: "taken on considerably more responsibilities（承担大幅增加的责任）中 considerably 修饰 more。considerate 意为“考虑周到的”，与 considerable“相当多的”意思不同；municipal 意为“地方政府的”，take on X 意为“承担 X”。",
        desc: "Prices have risen considerably."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0291]
    {
        id: 1,
        target: "additional",
        category: "練習",
        stem: "________, the hotel offers free parking for guests who book directly through its website instead of using a travel agency.",
        options: ["additional", "addition", "additionally", "additive"],
        correct: "additionally",
        explanations: {
            guide: "句首 ________, 后接完整句子补充信息，选副词 additionally（此外）。",
            family: "additional (adj.额外的) | addition (n.加法/添加物) | additionally (adv.此外/另外) | additive (n.添加剂)。",
            details: "空格位于句首并以逗号与后面的完整句子隔开，是补充前文信息的状语，需要副词；形容词和名词不能独立放在句首修饰整个句子。",
            cn: "此外，通过酒店网站直接预订而非通过旅行社预订的客人可享受免费停车。",
            jp: "さらに（Additionally）、旅行代理店ではなくホテルのウェブサイトから直接予約する宿泊客には無料駐車場が提供されます。"
        }
    },
    // [0292]
    {
        id: 2,
        target: "originally",
        category: "練習",
        stem: "Please send the ________ document, not a copy, to the head office so that the signature can be checked before the contract is approved.",
        options: ["originally", "originate", "origin", "original"],
        correct: "original",
        explanations: {
            guide: "the ________ document 中空格修饰名词 document，选形容词 original（原件的/原来的）。",
            family: "originally (adv.起初) | originate (v.起源) | origin (n.起源) | original (adj./n.原来的/原件)。",
            details: "send the ________ document, not a copy 中空格位于冠词与名词之间，需要形容词修饰 document，后文 not a copy 也提示是原件；副词不能修饰名词，动词和名词 origin 放在此处语义不合。",
            cn: "请将原件而非复印件寄到总部，以便在合同获批前核对签名。",
            jp: "契約が承認される前に署名を確認できるよう、コピーではなく原本の（original）書類を本社へ送ってください。"
        }
    },
    // [0293]
    {
        id: 3,
        target: "doubtful",
        category: "練習",
        stem: "The director ________ that the project could be finished by Friday, so she asked the team to prepare a backup plan in case of delays.",
        options: ["doubted", "doubtful", "doubtfully", "doubt"],
        correct: "doubted",
        explanations: {
            guide: "主语 The director 是单数且叙述过去，后接 that 从句，选动词过去式 doubted（怀疑）。",
            family: "doubted (v-ed过去式/过去分词怀疑) | doubtful (adj.不确定的) | doubtfully (adv.怀疑地) | doubt (v./n.怀疑/疑惑)。",
            details: "The director ________ that... 中主语后缺谓语动词并带 that 宾语从句；形容词和副词不能作谓语，doubt 作动词原形与单数主语 The director 不一致，应使用过去式 doubted。",
            cn: "主任怀疑该项目能在周五前完成，因此要求团队准备一份备用计划，以防延误。",
            jp: "責任者はプロジェクトが金曜日までに終わるかどうか疑っていた（doubted）ため、遅れに備えてチームに予備計画を用意するよう求めました。"
        }
    },
    // [0294]
    {
        id: 4,
        target: "timely",
        category: "練習",
        stem: "The ________ of the announcement surprised investors, who had expected the company to wait until after the holiday season to reveal its plans.",
        options: ["timely", "timeliness", "time", "timing"],
        correct: "timing",
        explanations: {
            guide: "The ________ of the announcement 中冠词后需要名词作主语，选 timing（时机）。",
            family: "timely (adj.及时的) | timeliness (n.适时/及时) | time (n./v.时间/选择时机) | timing (v-ing/动名词选择时机)。",
            details: "The ________ of the announcement surprised investors 中空格是主语中心词，需要名词，of 说明对象；形容词不能作主语中心词，time 表示“时间”与后文 expected to wait 的“时机”语义不合，timeliness 表示“适时性”也不如 timing 贴切。",
            cn: "公告发布的时机令投资者感到意外，他们原以为公司会等到假期之后才公布计划。",
            jp: "発表のタイミング（timing）は、会社が計画を明らかにするまで休暇シーズン後まで待つと予想していた投資家を驚かせました。"
        }
    },
    // [0295]
    {
        id: 5,
        target: "complaint",
        category: "練習",
        stem: "Mr. Lee is known as a frequent ________ who calls the office whenever a delivery is even a few minutes late.",
        options: ["complaints", "complainer", "complaining", "complains"],
        correct: "complainer",
        explanations: {
            guide: "a frequent ________ 中冠词与形容词后需要单数名词且指人，选 complainer（爱抱怨的人）。",
            family: "complaints (n.复数投诉) | complainer (n.发牢骚的人) | complaining (v-ing/动名词抱怨) | complains (v.第三人称单数抱怨)。",
            details: "known as a frequent ________ who calls... 中 a frequent 后缺单数名词中心词，who 从句说明指的是人；复数名词与 a 不合，动词形式不能作中心词。",
            cn: "李先生以经常抱怨而闻名，每当送货哪怕晚几分钟，他就会打电话到办公室。",
            jp: "Lee氏は、配達が数分でも遅れると事務所に電話する、頻繁に文句を言う人（complainer）として知られています。"
        }
    },
    // [0296]
    {
        id: 6,
        target: "regarding",
        category: "練習",
        stem: "The manager asked the team to ________ the survey results as a starting point for discussion rather than as a final decision.",
        options: ["regarding", "regards", "regard", "regarded"],
        correct: "regard",
        explanations: {
            guide: "asked the team to 后接动词原形，regard X as Y 表示“把 X 视为 Y”，选 regard。",
            family: "regarding (prep.关于) | regards (v.第三人称单数/n.复数视为/问候) | regard (v./n.视为/注意) | regarded (v-ed过去式/过去分词视为)。",
            details: "asked the team to ________ the survey results as... 中不定式 to 后缺动词原形作谓语，as 提示固定搭配 regard...as；介词、第三人称单数和过去分词都不能跟在 to 后带宾语。",
            cn: "经理要求团队将调查结果视为讨论的起点，而不是最终决定。",
            jp: "マネージャーはチームに、調査結果を最終決定ではなく議論の出発点としてみなす（regard）よう求めました。"
        }
    },
    // [0297]
    {
        id: 7,
        target: "comprehensive",
        category: "練習",
        stem: "The inspector checked the factory ________, examining every machine and record before writing the final report for the head office.",
        options: ["comprehensiveness", "more comprehensively", "comprehensive", "comprehensively"],
        correct: "comprehensively",
        explanations: {
            guide: "checked the factory ________ 中空格修饰动词 checked，选副词 comprehensively（全面地）。",
            family: "comprehensiveness (n.综合性) | more comprehensively (adv.比较级更全面地) | comprehensive (adj.综合的) | comprehensively (adv.全面地)。",
            details: "checked the factory ________, examining... 中句子成分已完整，空格说明检查方式，需要副词；形容词和名词不能修饰动词，比较级形式缺少比较对象。",
            cn: "检查员全面检查了工厂，检查了每一台机器和记录，然后为总部撰写最终报告。",
            jp: "検査官は工場を包括的に（comprehensively）確認し、すべての機械と記録を調べた後、本社向けの最終報告書を作成しました。"
        }
    },
    // [0298]
    {
        id: 8,
        target: "pointless",
        category: "練習",
        stem: "During the interview, the reporter asked several ________ questions about the budget, and the director had to explain where the money had gone.",
        options: ["pointless", "point", "pointed", "pointing"],
        correct: "pointed",
        explanations: {
            guide: "several ________ questions 中空格修饰名词 questions，选形容词 pointed（尖刻的）。",
            family: "pointless (adj.无意义的) | point (n.点) | pointed (adj.尖刻的) | pointing (v-ing/动名词指向)。",
            details: "asked several ________ questions about the budget 中空格位于数量词与名词之间，需要形容词修饰 questions，后文要求解释资金去向，提示问题尖锐；名词和 -ing 形式不能作定语，pointless 表示“无意义的”与后文语义不合。",
            cn: "采访中，记者就预算提出了几个尖锐的问题，主任不得不解释资金的去向。",
            jp: "インタビューで記者は予算について鋭い（pointed）質問をいくつかし、責任者はお金がどこへ行ったか説明しなければなりませんでした。"
        }
    },
    // [0299]
    {
        id: 9,
        target: "actively",
        category: "練習",
        stem: "Even after the long workshop had ended, the instructor ________ encouraged participants to keep asking questions through the online forum.",
        options: ["actively", "active", "activate", "activity"],
        correct: "actively",
        explanations: {
            guide: "instructor ________ encouraged 中空格修饰动词 encouraged，选副词 actively（积极地）。",
            family: "actively (adv.积极地) | active (adj.活跃的) | activate (v.激活) | activity (n.活动)。",
            details: "the instructor ________ encouraged participants 中句子成分已完整，空格修饰谓语 encouraged，需要副词；形容词不能修饰动词，动词原形会使句中有两个谓语，名词也不能作状语。",
            cn: "即使漫长的工作坊已经结束，讲师仍积极鼓励参与者通过在线论坛继续提问。",
            jp: "長いワークショップが終わった後も、講師は参加者にオンラインフォーラムで質問を続けるよう積極的に（actively）促しました。"
        }
    },
    // [0300]
    {
        id: 10,
        target: "considerably",
        category: "練習",
        stem: "The company spent a ________ amount of money on new equipment last year, hoping to increase production without hiring many more workers.",
        options: ["considerable", "considerably", "considerate", "consideration"],
        correct: "considerable",
        explanations: {
            guide: "a ________ amount of money 中空格修饰名词 amount，选形容词 considerable（相当多的）。",
            family: "considerable (adj.相当多的) | considerably (adv.大幅地) | considerate (adj.考虑周到的) | consideration (n.考虑/顾及)。",
            details: "spent a ________ amount of money 中空格位于冠词与名词之间，需要形容词修饰 amount；副词不能修饰名词，considerate 表示“考虑周到的”不能修饰 amount，名词 consideration 放在此处语义不合。",
            cn: "该公司去年在新设备上花了相当多的钱，希望在不雇用更多工人的情况下提高产量。",
            jp: "その会社は、多くの労働者を雇わずに生産を増やすことを期待して、昨年新しい設備にかなりの（considerable）金額を費やしました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0291]
    {
        id: 11,
        target: "additional",
        category: "本番",
        stem: "An ________ 10 percent discount is available to shoppers who show their loyalty card to staff at the register.",
        options: ["additive", "additional", "additionally", "addition"],
        correct: "additional",
        explanations: {
            guide: "An ________ 10 percent discount 中空格修饰名词，选形容词 additional（附加的）。",
            family: "additive (n.添加剂) | additional (adj.额外的) | additionally (adv.此外/另外) | addition (n.加法/添加物)。",
            details: "空格位于冠词 An 与名词词组 10 percent discount 之间，需要形容词修饰后面的名词；副词 additionally 一般以句首形式补充前文信息，不能修饰名词，additive 和 addition 都是名词，放在此处语义不合。loyalty card 是积分卡、会员卡。",
            cn: "顾客在收银台向工作人员出示会员卡，可额外再享九折优惠。",
            jp: "レジでスタッフにロイヤルティカードを見せる買い物客には、追加の（additional）10パーセント割引が適用されます。"
        }
    },
    // [0292]
    {
        id: 12,
        target: "originally",
        category: "本番",
        stem: "The seminar started about 30 minutes later than ________ scheduled, as many of those who had signed up were delayed by the weather.",
        options: ["original", "originally", "originate", "origin"],
        correct: "originally",
        explanations: {
            guide: "later than ________ scheduled 中空格修饰过去分词 scheduled，选副词 originally（起初）。",
            family: "original (adj./n.原来的/原件) | originally (adv.起初) | originate (v.起源) | origin (n.起源)。",
            details: "去掉空格后 later than scheduled 搭配成立，空格是修饰语，能修饰过去分词 scheduled 的只有副词；形容词不能修饰过去分词，动词和名词也不能放在 than 与 scheduled 之间。",
            cn: "受天气的影响，许多之前报名参加研讨会的人都迟到了，所以研讨会的开始时间比预定的晚了大约 30 分钟。",
            jp: "申し込んだ多くの人が天候で遅れたため、セミナーは当初（originally）予定されていた時刻より約30分遅く始まりました。"
        }
    },
    // [0293]
    {
        id: 13,
        target: "doubtful",
        category: "本番",
        stem: "Professor Santiago is ________ that he can find a qualified assistant by the end of the month.",
        options: ["doubt", "doubted", "doubtful", "doubtfully"],
        correct: "doubtful",
        explanations: {
            guide: "is ________ that... 中空格作补语并接 that 从句，选形容词 doubtful（不确定的）。",
            family: "doubt (v./n.怀疑/疑惑) | doubted (v-ed过去式/过去分词怀疑) | doubtful (adj.不确定的) | doubtfully (adv.怀疑地)。",
            details: "空格处的单词不仅要作 be 动词 is 的补语，后面还要接 that 从句，所以需要形容词；动词原形不能作补语，过去分词构成的被动语态不接 that 从句，副词也不能作补语。",
            cn: "圣地亚哥教授不确定是否能在本月底之前找到一名合适的助手。",
            jp: "Santiago教授は、月末までに資格のある助手を探せるかどうか疑わしく（doubtful）思っています。"
        }
    },
    // [0294]
    {
        id: 14,
        target: "timely",
        category: "本番",
        stem: "Barrow Construction is committed to providing the highest quality service to our customers in a ________ and efficient fashion.",
        options: ["time", "timely", "timing", "timeliness"],
        correct: "timely",
        explanations: {
            guide: "in a ________ and efficient fashion 中空格与形容词 efficient 并列，选形容词 timely（及时的）。",
            family: "time (n./v.时间/选择时机) | timely (adj.及时的) | timing (v-ing/动名词选择时机) | timeliness (n.适时/及时)。",
            details: "句型结构为空格 + and + 形容词，空格处应为形容词与 efficient 并列修饰 fashion；虽然 timely 词尾是 -ly，但词性是形容词。名词和动名词放在此处语义不通。in a timely fashion 可参考固定搭配 in a timely manner。",
            cn: "巴罗建设公司用及时高效的方法，竭尽全力为顾客提供最优质的服务。",
            jp: "Barrow Constructionは、タイムリーで（timely）効率的な方法で、お客様に最高品質のサービスを提供することに取り組んでいます。"
        }
    },
    // [0295]
    {
        id: 15,
        target: "complaint",
        category: "本番",
        stem: "Now that Alex Gupta has hired additional sales clerks for the store, he hopes that there will be fewer ________ from shoppers.",
        options: ["complains", "complainer", "complaining", "complaints"],
        correct: "complaints",
        explanations: {
            guide: "fewer ________ from shoppers 中 fewer 修饰复数名词，选 complaints（投诉）。",
            family: "complains (v.第三人称单数抱怨) | complainer (n.发牢骚的人) | complaining (v-ing/动名词抱怨) | complaints (n.复数投诉)。",
            details: "空格中需要填入 will be 的补语以及比较级形容词 fewer 可修饰的复数名词；动词第三人称单数和 -ing 形式不能被 fewer 修饰，指人的单数名词也不能接 fewer。",
            cn: "亚历克斯·古普塔为店里雇用了新的销售员，他希望可以因此减少顾客的投诉。",
            jp: "Alex Guptaが店に追加の販売員を雇ったので、買い物客からの苦情（complaints）が減ることを望んでいます。"
        }
    },
    // [0296]
    {
        id: 16,
        target: "regarding",
        category: "本番",
        stem: "All inquiries ________ the Orange Appliance returns policy should be directed to the e-mail address provided on the warranty form.",
        options: ["regard", "regarding", "regarded", "regards"],
        correct: "regarding",
        explanations: {
            guide: "All inquiries ________ the policy 中需要介词连接名词，选 regarding（关于）。",
            family: "regard (v./n.视为/注意) | regarding (prep.关于) | regarded (v-ed过去式/过去分词视为) | regards (v.第三人称单数/n.复数视为/问候)。",
            details: "空格中填入介词 regarding 后，可将 All inquiries regarding X 这一主语补充完整；动词原形、过去分词和第三人称单数都不能连接 inquiries 与 the policy 作后置修饰语。",
            cn: "关于所有 Orange 设备公司退货政策的咨询，请发送至保修卡中的邮件地址。",
            jp: "Orange Applianceの返品ポリシーに関する（regarding）すべての問い合わせは、保証書に記載されたメールアドレスへ送ってください。"
        }
    },
    // [0297]
    {
        id: 17,
        target: "comprehensive",
        category: "本番",
        stem: "All car batteries sold at Oil World come with a ________ two-year warranty.",
        options: ["comprehensive", "comprehensively", "more comprehensively", "comprehensiveness"],
        correct: "comprehensive",
        explanations: {
            guide: "a ________ two-year warranty 中空格修饰名词词组，选形容词 comprehensive（综合的）。",
            family: "comprehensive (adj.综合的) | comprehensively (adv.全面地) | more comprehensively (adv.比较级更全面地) | comprehensiveness (n.综合性)。",
            details: "冠词 + 空格 + 形容词 + 名词 的空格中只能填入形容词或名词；填入形容词后可将“两年的综合保修”补充完整。副词及其比较级修饰形容词时语义不自然，名词 comprehensiveness 放在此处也不合。",
            cn: "Oil World 公司销售的汽车电池都有两年的综合保修。",
            jp: "Oil Worldで販売されるすべてのカーバッテリーには、2年間の包括的な（comprehensive）保証が付いています。"
        }
    },
    // [0298]
    {
        id: 18,
        target: "pointless",
        category: "本番",
        stem: "All of the negotiations that had been held between the two companies became ________ after ownership changed hands this month.",
        options: ["point", "pointing", "pointed", "pointless"],
        correct: "pointless",
        explanations: {
            guide: "became ________ 中空格作补语且语义与谈判相符，选 pointless（无意义的）。",
            family: "point (n.点) | pointing (v-ing/动名词指向) | pointed (adj.尖刻的) | pointless (adj.无意义的)。",
            details: "空格前的谓语动词 became 用于 SVC 句型，空格中需要填入补语；四个选项都可作补语，从句意来看形容词 pointless 正确。表示“点”的名词、-ing 形式和表示“尖刻的”形容词都与主语“谈判”意思不符。",
            cn: "本月，在所有权易手之后，两家公司之间进行过的所有谈判都变得毫无意义了。",
            jp: "今月所有権が移った後、2社間で行われていたすべての交渉は無意味（pointless）になりました。"
        }
    },
    // [0299]
    {
        id: 19,
        target: "actively",
        category: "本番",
        stem: "Breakthrough Business School is rated highly among students as its teachers ________ engage in discussions with students before and after classes.",
        options: ["active", "actively", "activate", "activity"],
        correct: "actively",
        explanations: {
            guide: "teachers ________ engage 中空格修饰谓语动词 engage，选副词 actively（积极地）。",
            family: "active (adj.活跃的) | actively (adv.积极地) | activate (v.激活) | activity (n.活动)。",
            details: "即使去掉空格，its teachers engage in... 也成立，因此空格中应填入修饰语；修饰谓语动词 engage 的应是副词。形容词不能修饰动词，动词原形会使句中有两个谓语，名词也不能作状语。",
            cn: "Breakthrough Business School 在学生中的评价很高，因为这里的老师在课前和课后都积极与学生进行讨论。",
            jp: "Breakthrough Business Schoolは、教師が授業の前後に学生と積極的に（actively）議論に参加するため、学生の間で高く評価されています。"
        }
    },
    // [0300]
    {
        id: 20,
        target: "considerably",
        category: "本番",
        stem: "In recent years, municipal governments have taken on ________ more responsibilities for social services and community development than in the past.",
        options: ["considerable", "consideration", "considerate", "considerably"],
        correct: "considerably",
        explanations: {
            guide: "taken on ________ more responsibilities 中空格修饰 more，选副词 considerably（大幅地）。",
            family: "considerable (adj.相当多的) | consideration (n.考虑/顾及) | considerate (adj.考虑周到的) | considerably (adv.大幅地)。",
            details: "在空格中填入副词 considerably 后，可修饰形容词 more，使“大幅增加的责任和义务”意思通顺；填入形容词 considerable 后意思变为“相当多的增加了的责任”，不自然。consideration 是名词，considerate 是形容词但意为“考虑周到的”，与 considerable 意思不同。",
            cn: "近年来，地方政府在社会服务和社区发展上，承担了比过去更多的责任和义务。",
            jp: "近年、地方自治体は社会サービスと地域開発について、過去よりもかなり（considerably）多くの責任を引き受けています。"
        }
    }
];
