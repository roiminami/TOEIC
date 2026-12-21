// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0151-0160.js)
// 题目编号 0151-0160
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "arriving",
        pos: "形",
        ipa: "/əˈraɪvɪŋ/",
        cn: "到达的，到场的",
        jp: "到着する、来場する",
        family: "arrive / arrives / arrival",
        tips: "现在分词 arriving 可作形容词修饰人，如 arriving guests（到场的宾客）。注意 arrival 虽以 -al 结尾，却是名词“到达”，不是形容词；有 arrival time（到达时间）这样的复合名词，但 arrival 不修饰人。",
        desc: "The arriving train is full."
    },
    {
        word: "accurately",
        pos: "副",
        ipa: "/ˈækjərətli/",
        cn: "正确地，准确地",
        jp: "正確に",
        family: "accurate / accuracy / accuracies",
        tips: "被动语态 was estimated 后需要副词说明估计的方式，常与 extremely 等程度副词连用，如 extremely accurately。注意区分形容词 accurate（正确的）和名词 accuracy（正确性）。",
        desc: "She answered accurately."
    },
    {
        word: "brightly",
        pos: "副",
        ipa: "/ˈbraɪtli/",
        cn: "鲜明地，明亮地",
        jp: "鮮やかに、明るく",
        family: "brighten / brightened / brightness",
        tips: "副词 brightly 可修饰形容词 colored，构成 brightly colored packages（色彩鲜明的包装）。注意区分动词 brighten（使明亮）和名词 brightness（明亮）。",
        desc: "The sun shines brightly."
    },
    {
        word: "growing",
        pos: "形",
        ipa: "/ˈɡroʊɪŋ/",
        cn: "正在成长的，增长中的",
        jp: "成長している、増加している",
        family: "grow / grew / growth",
        tips: "现在分词 growing 可作形容词修饰名词，如 the fastest growing distributors（成长最快的分销商）。注意区分动词 grow（成长）、过去式 grew 和名词 growth（成长）。",
        desc: "It is a growing company."
    },
    {
        word: "producer",
        pos: "名",
        ipa: "/prəˈduːsər/",
        cn: "生产者，生产商",
        jp: "生産者、メーカー",
        family: "produce / produced / production",
        tips: "the leading producer of X 表示“X 的领先生产商”，空格处与主语公司构成对等关系时选表示人的名词 producer。注意 produce 除动词“生产”外也有名词“农产品”的用法，production 是“生产”。",
        desc: "Japan is a car producer."
    },
    {
        word: "correspondingly",
        pos: "副",
        ipa: "/ˌkɔːrəˈspɑːndɪŋli/",
        cn: "相应地",
        jp: "それに応じて",
        family: "correspond / corresponding / correspondence",
        tips: "副词 correspondingly 可修饰形容词比较级，如 a correspondingly higher rate（相应更高的价格）。注意区分动词 correspond（相一致）、形容词 corresponding（相应的）和名词 correspondence（信件，通信）。",
        desc: "Prices rose correspondingly."
    },
    {
        word: "commendably",
        pos: "副",
        ipa: "/kəˈmendəbli/",
        cn: "出色地，值得称赞地",
        jp: "見事に、立派に",
        family: "commend / commendable / commended",
        tips: "句子成分完整时，句尾空格常填修饰动词的副词，如 organized a campaign commendably。注意区分动词 commend（表扬）和形容词 commendable（值得称赞的）。",
        desc: "He acted commendably."
    },
    {
        word: "architect",
        pos: "名",
        ipa: "/ˈɑːrkɪtekt/",
        cn: "建筑师",
        jp: "建築家",
        family: "architecture / architectural / architecturally",
        tips: "an 后需要可数名词，指人时选 architect（建筑师）。注意区分名词 architecture（建筑风格）、形容词 architectural（建筑学的）和副词 architecturally（建筑上地）。",
        desc: "She is an architect."
    },
    {
        word: "efficiently",
        pos: "副",
        ipa: "/ɪˈfɪʃntli/",
        cn: "有效地，高效地",
        jp: "効率的に",
        family: "efficient / more efficient / more efficiently",
        tips: "than 前需要比较级；修饰动词 run（经营）时用副词比较级 more efficiently，much 可加强比较级。注意区分形容词 efficient（有效的）及其比较级 more efficient。",
        desc: "We work efficiently."
    },
    {
        word: "prominent",
        pos: "形",
        ipa: "/ˈprɑːmɪnənt/",
        cn: "杰出的，著名的",
        jp: "著名な、目立つ",
        family: "more prominent / most prominent / more prominently / most prominently",
        tips: "some of the most prominent lecturers 表示“最著名的演讲者中的一些”，冠词与名词之间填形容词最高级。注意副词 prominently（显著地）不修饰名词。",
        desc: "He is a prominent writer."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0151]
    {
        id: 1,
        target: "arriving",
        category: "練習",
        stem: "The ________ of the guest speakers was delayed by heavy snow, so the opening ceremony started thirty minutes later than planned.",
        options: ["arriving", "arrival", "arrive", "arrives"],
        correct: "arrival",
        explanations: {
            guide: "The 与 of 之间需要名词作主语中心词，选 arrival（到达）。",
            family: "arriving (adj./现在分词，到达的) | arrival (n.到达) | arrive (v.到达) | arrives (v.第三人称单数)。",
            details: "The ________ of the guest speakers was delayed 中谓语 was delayed 已有，空格作主语；分词和动词形式都不能跟在 The 后作主语中心词。注意 arrival 虽以 -al 结尾，却是名词。",
            cn: "嘉宾演讲者的到达因大雪而延误，因此开幕式比原定时间晚了三十分钟开始。",
            jp: "ゲストスピーカーの到着（arrival）が大雪で遅れたため、開会式は予定より30分遅れて始まりました。"
        }
    },
    // [0152]
    {
        id: 2,
        target: "accurately",
        category: "練習",
        stem: "The ________ of the sales forecast surprised managers who had expected a much larger error in the final figures.",
        options: ["accurate", "accuracies", "accuracy", "accurately"],
        correct: "accuracy",
        explanations: {
            guide: "The 与 of 之间需要名词作主语，选 accuracy（准确性）。",
            family: "accurate (adj.正确的) | accuracies (n.复数，正确性) | accuracy (n.正确性) | accurately (adv.正确地)。",
            details: "The ________ of the sales forecast surprised managers 中空格作主语中心词；形容词和副词不能作主语，复数形式与单数概念的 forecast 的准确性也不合习惯。",
            cn: "销售预测的准确性让原本预计最终数字会有大得多的误差的管理者们感到惊讶。",
            jp: "売上予測の正確さ（accuracy）は、最終的な数字にもっと大きな誤差があると予想していた管理者たちを驚かせました。"
        }
    },
    // [0153]
    {
        id: 3,
        target: "brightly",
        category: "練習",
        stem: "The ________ of the new display lights makes the products near the entrance look fresher than those at the back of the store.",
        options: ["brightness", "brighten", "brightened", "brightly"],
        correct: "brightness",
        explanations: {
            guide: "The 与 of 之间需要名词作主语，选 brightness（明亮）。",
            family: "brightness (n.明亮) | brighten (v.使明亮) | brightened (v-ed过去式/过去分词) | brightly (adv.鲜明地)。",
            details: "The ________ of the new display lights makes... 中 makes 是谓语，空格作主语中心词；动词、过去分词和副词都不能在此作主语。",
            cn: "新展示灯的明亮度使入口附近的商品看起来比商店后部的商品更新鲜。",
            jp: "新しいディスプレイ照明の明るさ（brightness）により、入口近くの商品は店の奥の商品より新鮮に見えます。"
        }
    },
    // [0154]
    {
        id: 4,
        target: "growing",
        category: "練習",
        stem: "The rapid ________ of online sales has forced the distributor to hire more staff for its warehouses in three cities.",
        options: ["grow", "growth", "grew", "growing"],
        correct: "growth",
        explanations: {
            guide: "形容词 rapid 与 of 之间需要名词，选 growth（成长，增长）。",
            family: "grow (v.成长) | growth (n.成长) | grew (v.过去式) | growing (adj./现在分词，正在成长的)。",
            details: "The rapid ________ of online sales has forced... 中 rapid 作定语，空格作主语中心词；动词原形、过去式和现在分词都不能被 rapid 修饰作主语。",
            cn: "在线销售的快速增长迫使该分销商为其在三个城市的仓库雇用更多员工。",
            jp: "オンライン販売の急速な成長（growth）により、その販売業者は3つの都市の倉庫でより多くのスタッフを雇わざるを得なくなりました。"
        }
    },
    // [0155]
    {
        id: 5,
        target: "producer",
        category: "練習",
        stem: "The ________ of innovative fabrics requires special machines that can handle materials thinner than ordinary cotton.",
        options: ["producer", "production", "produce", "produced"],
        correct: "production",
        explanations: {
            guide: "The 与 of 之间需要名词，且 requires 的主语是生产活动，选 production（生产）。",
            family: "producer (n.生产者) | production (n.生产) | produce (v.生产/n.农产品) | produced (v-ed过去式/过去分词)。",
            details: "The ________ of innovative fabrics requires special machines 中空格作主语；表示人的名词与 requires special machines 的语义关系不如生产活动自然，动词和过去分词也不能作主语中心词。",
            cn: "创新面料的生产需要能够处理比普通棉布更薄的材料的特殊机器。",
            jp: "革新的な生地の生産（production）には、通常の綿より薄い素材を扱える特別な機械が必要です。"
        }
    },
    // [0156]
    {
        id: 6,
        target: "correspondingly",
        category: "練習",
        stem: "All ________ regarding the reservation should be sent to the front desk so that the staff can reply without delay.",
        options: ["correspondence", "correspond", "correspondingly", "corresponding"],
        correct: "correspondence",
        explanations: {
            guide: "All 后需要名词作主语，regarding 说明其内容，选 correspondence（信件，通信）。",
            family: "correspondence (n.信，通信) | correspond (v.相一致) | correspondingly (adv.相应地) | corresponding (adj.相应的)。",
            details: "All ________ regarding the reservation should be sent... 中空格作主语中心词，后面的 regarding 短语作定语；动词、副词和形容词都不能在此作主语。",
            cn: "所有关于预订的信件都应送到前台，以便工作人员能立即回复。",
            jp: "予約に関するすべての連絡（correspondence）は、スタッフが遅滞なく返信できるようフロントに送ってください。"
        }
    },
    // [0157]
    {
        id: 7,
        target: "commendably",
        category: "練習",
        stem: "Her ________ effort to finish the report before the deadline impressed the manager, who had expected it next week.",
        options: ["commendable", "commend", "commendably", "commended"],
        correct: "commendable",
        explanations: {
            guide: "所有格与名词 effort 之间需要形容词，选 commendable（值得称赞的）。",
            family: "commendable (adj.值得称赞的) | commend (v.表扬) | commendably (adv.出色地) | commended (v-ed过去式/过去分词)。",
            details: "Her ________ effort to finish the report 中 effort 是主语中心词，空格作定语；动词和副词不能修饰名词，过去分词与 effort 构成被表扬的努力语义不合。",
            cn: "她在截止日期前完成报告的值得称赞的努力给原本预计下周才完成的经理留下了深刻印象。",
            jp: "締め切り前に報告書を仕上げようとする彼女の立派な（commendable）努力は、来週になると予想していたマネージャーに感銘を与えました。"
        }
    },
    // [0158]
    {
        id: 8,
        target: "architect",
        category: "練習",
        stem: "The ________ design of the new library, with its wide windows and open stairs, has attracted praise from local residents.",
        options: ["architecture", "architectural", "architect", "architecturally"],
        correct: "architectural",
        explanations: {
            guide: "The 与名词 design 之间需要形容词，选 architectural（建筑学的）。",
            family: "architecture (n.建筑风格) | architectural (adj.建筑学的) | architect (n.建筑师) | architecturally (adv.建筑上地)。",
            details: "The ________ design of the new library 中 design 是主语中心词，空格作定语；两个名词和副词都不能在此修饰 design 并表达建筑设计之意。",
            cn: "新图书馆的建筑设计，配有宽大的窗户和开放式楼梯，受到了当地居民的称赞。",
            jp: "広い窓と開放的な階段を備えた新図書館の建築デザイン（architectural design）は、地元住民から称賛を受けています。"
        }
    },
    // [0159]
    {
        id: 9,
        target: "efficiently",
        category: "練習",
        stem: "The new system is much ________ than the old one, although it costs more to maintain each month.",
        options: ["efficiently", "more efficient", "efficient", "more efficiently"],
        correct: "more efficient",
        explanations: {
            guide: "be 动词后作表语且有 than，需要形容词比较级，选 more efficient（更有效的）。",
            family: "efficiently (adv.有效地) | more efficient (adj.比较级，更有效的) | efficient (adj.有效的) | more efficiently (adv.比较级，更有效地)。",
            details: "The new system is much ________ than the old one 中空格作表语说明 system，much 加强比较级；副词及其比较级不能作表语，原级形容词也不能与 than 连用。",
            cn: "新系统比旧系统有效得多，尽管它每月的维护成本更高。",
            jp: "新しいシステムは、毎月の維持費は高くなりますが、旧システムよりはるかに効率的（more efficient）です。"
        }
    },
    // [0160]
    {
        id: 10,
        target: "prominent",
        category: "練習",
        stem: "Of all the designers who entered the competition, Ms. Park is one of the ________ in the industry, which is why her work was placed at the entrance.",
        options: ["most prominent", "more prominent", "most prominently", "more prominently"],
        correct: "most prominent",
        explanations: {
            guide: "one of the 后需要形容词最高级，选 most prominent（最杰出的）。",
            family: "most prominent (adj.最高级，最杰出的) | more prominent (adj.比较级，更杰出的) | most prominently (adv.最高级，最显著地) | more prominently (adv.比较级，更显著地)。",
            details: "one of the ________ in the industry 中空格作表语的一部分，范围是整个行业，需要最高级；比较级缺少比较对象，副词形式也不能作表语说明人。",
            cn: "在所有参加比赛的设计师中，朴女士是业内最杰出的人士之一，这就是她的作品被放在入口处的原因。",
            jp: "コンペに参加したすべてのデザイナーの中で、パーク氏は業界で最も著名な（most prominent）一人であり、そのため彼女の作品が入口に置かれました。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0151]
    {
        id: 11,
        target: "arriving",
        category: "本番",
        stem: "Conference organizers made arrangements for all ________ guests to be presented with an information package.",
        options: ["arrive", "arrives", "arrival", "arriving"],
        correct: "arriving",
        explanations: {
            guide: "空格修饰其后名词 guests，需要作形容词用的现在分词，选 arriving（到达的）。",
            family: "arrive (v.到达) | arrives (v.第三人称单数) | arrival (n.到达) | arriving (adj./现在分词，到达的)。",
            details: "for all ________ guests to be presented... 中 guests 是介词 for 的宾语中心词，空格作定语；动词和第三人称单数不能修饰名词，arrival 虽以 -al 结尾却是名词，有 arrival time 这样的复合名词，但 arrival 不修饰人。",
            cn: "会议组织者安排向所有到场的宾客提供一份资料。",
            jp: "会議の主催者は、来場する（arriving）すべてのゲストに情報パッケージが渡されるよう手配しました。"
        }
    },
    // [0152]
    {
        id: 12,
        target: "accurately",
        category: "本番",
        stem: "The number of orders for the month of May was estimated extremely ________ resulting in a substantial reduction in waste.",
        options: ["accurate", "accurately", "accuracy", "accuracies"],
        correct: "accurately",
        explanations: {
            guide: "被动语态 was estimated 后需要副词说明方式，选 accurately（正确地）。",
            family: "accurate (adj.正确的) | accurately (adv.正确地) | accuracy (n.正确性) | accuracies (n.复数，正确性)。",
            details: "was estimated extremely ________ 中被动句已经成立，extremely 修饰空格，空格再修饰谓语 was estimated，只能用副词；形容词和名词都不能修饰动词。",
            cn: "由于相当正确地估算了5月份的订单数，所以大幅减少了资源浪费。",
            jp: "5月の注文数が非常に正確に（accurately）見積もられたため、無駄が大幅に削減されました。"
        }
    },
    // [0153]
    {
        id: 13,
        target: "brightly",
        category: "本番",
        stem: "The store display attracted a lot of attention from customers with its ________ colored packages and entertaining animated mannequins.",
        options: ["brighten", "brightly", "brightened", "brightness"],
        correct: "brightly",
        explanations: {
            guide: "空格修饰形容词 colored，需要副词，选 brightly（鲜明地）。",
            family: "brighten (v.使明亮) | brightly (adv.鲜明地) | brightened (v-ed过去式/过去分词) | brightness (n.明亮)。",
            details: "with its ________ colored packages 中 colored 修饰 packages，空格说明颜色的鲜明程度，只能用副词；动词和名词不能修饰 colored，过去分词作定语时语义也不通。",
            cn: "那家商店的展览靠着色彩鲜明的包装和栩栩如生的人形模特吸引了许多顾客的注意。",
            jp: "その店のディスプレイは、鮮やかに（brightly）色付けされたパッケージと楽しいアニメーションのマネキンで多くの顧客の注目を集めました。"
        }
    },
    // [0154]
    {
        id: 14,
        target: "growing",
        category: "本番",
        stem: "As one of the fastest ________ distributors in the country, Falcon Supply Inc., is known for its commitment to quality.",
        options: ["grow", "grew", "growing", "growth"],
        correct: "growing",
        explanations: {
            guide: "最高级副词 fastest 与名词 distributors 之间需要形容词，选 growing（正在成长的）。",
            family: "grow (v.成长) | grew (v.过去式) | growing (adj./现在分词，正在成长的) | growth (n.成长)。",
            details: "one of the fastest ________ distributors 中 distributors 是中心名词，空格作定语并受 fastest 修饰；动词原形、过去式和名词都不能在此作定语。",
            cn: "作为国内成长最快的分销商之一，Falcon Supply 公司因其质量承诺而出名。",
            jp: "国内で最も急速に成長している（growing）販売業者の一つとして、Falcon Supply Inc. は品質へのこだわりで知られています。"
        }
    },
    // [0155]
    {
        id: 15,
        target: "producer",
        category: "本番",
        stem: "Crown Corporation has been the leading ________ of innovative fabrics for over 25 years.",
        options: ["produce", "produced", "production", "producer"],
        correct: "producer",
        explanations: {
            guide: "冠词加形容词与介词 of 之间的空格应填名词，且与公司构成对等关系，选 producer（生产者）。",
            family: "produce (v.生产/n.农产品) | produced (v-ed过去式/过去分词) | production (n.生产) | producer (n.生产者)。",
            details: "has been the leading ________ of innovative fabrics 中空格作表语中心词；produce 作名词指农产品，与句意不符，production 指生产活动，与主语公司不构成对等关系，过去分词也不能作表语中心词。fabric 指布料、织物。",
            cn: "皇冠公司25年来一直是引领革新型布料的生产商。",
            jp: "クラウン社は25年以上にわたり、革新的な生地の主要な生産者（producer）であり続けています。"
        }
    },
    // [0156]
    {
        id: 16,
        target: "correspondingly",
        category: "本番",
        stem: "If all single rooms are already booked, guests will be offered a double room for single use at a ________ higher rate.",
        options: ["correspond", "corresponding", "correspondingly", "correspondence"],
        correct: "correspondingly",
        explanations: {
            guide: "冠词与形容词比较级加名词之间可填副词修饰比较级，选 correspondingly（相应地）。",
            family: "correspond (v.相一致) | corresponding (adj.相应的) | correspondingly (adv.相应地) | correspondence (n.信，通信)。",
            details: "at a ________ higher rate 中 higher 修饰 rate，空格说明价格高出的相应程度，只能用副词；形容词放在此处语义不通，动词和名词也不能修饰 higher。",
            cn: "在所有的单间都已被预订的情况下，客人将会被提供双人间当作单间使用，而价格也会相应地提高。",
            jp: "シングルルームがすべて予約済みの場合、ゲストにはシングル利用のダブルルームが、それに応じて（correspondingly）高い料金で提供されます。"
        }
    },
    // [0157]
    {
        id: 17,
        target: "commendably",
        category: "本番",
        stem: "Dylan Clarke has been promoted to the position of marketing manager because he organized a national campaign ________.",
        options: ["commend", "commendable", "commendably", "commended"],
        correct: "commendably",
        explanations: {
            guide: "完整句子的句尾修饰动词的是副词，选 commendably（出色地）。",
            family: "commend (v.表扬) | commendable (adj.值得称赞的) | commendably (adv.出色地) | commended (v-ed过去式/过去分词)。",
            details: "because he organized a national campaign ________ 中主语、谓语和宾语已经齐全，空格说明组织活动的方式，只能用副词；动词、形容词和过去分词都不能在此修饰 organized。",
            cn: "迪兰·克拉克因为出色地组织了一项全国性竞赛而晋升为市场经理。",
            jp: "ディラン・クラークは、全国キャンペーンを見事に（commendably）組織したため、マーケティングマネージャーに昇進しました。"
        }
    },
    // [0158]
    {
        id: 18,
        target: "architect",
        category: "本番",
        stem: "Although construction has already been approved, the city is still looking for an ________ to coordinate the project.",
        options: ["architect", "architecture", "architectural", "architecturally"],
        correct: "architect",
        explanations: {
            guide: "an 后需要可数名词，且后接 to coordinate 说明是能协调项目的人，选 architect（建筑师）。",
            family: "architect (n.建筑师) | architecture (n.建筑风格) | architectural (adj.建筑学的) | architecturally (adv.建筑上地)。",
            details: "looking for an ________ to coordinate the project 中空格作介词 for 的宾语中心词，并作不定式 to coordinate 的逻辑主语，必须是表示人的名词；另一个名词指建筑风格，与句意不符，形容词和副词也不能跟在 an 后作宾语。",
            cn: "尽管建设工程已经被批准，但该市依然在寻找一名能协调项目的建筑师。",
            jp: "建設はすでに承認されていますが、市はプロジェクトを調整する建築家（architect）をまだ探しています。"
        }
    },
    // [0159]
    {
        id: 19,
        target: "efficiently",
        category: "本番",
        stem: "Since his appointment as CEO, Nathan Lee has been running the company much ________ than his predecessor.",
        options: ["efficient", "efficiently", "more efficient", "more efficiently"],
        correct: "more efficiently",
        explanations: {
            guide: "than 前需要比较级，修饰动词 running 的是副词比较级，选 more efficiently（更有效地）。",
            family: "efficient (adj.有效的) | efficiently (adv.有效地) | more efficient (adj.比较级，更有效的) | more efficiently (adv.比较级，更有效地)。",
            details: "has been running the company much ________ than his predecessor 中句子要素完整，much 加强比较级，空格修饰 running；形容词及其比较级不能修饰动词，副词原级也不能与 than 连用。appointment 指任命，run 在此指经营，predecessor 指前辈、前任。",
            cn: "自从 Nathan Lee 被任命为首席执行官以来，纳森·李就一直比前任首席执行官更高效地运营着公司。",
            jp: "CEOに任命されて以来、ネイサン・リーは前任者よりもはるかに効率的に（more efficiently）会社を経営しています。"
        }
    },
    // [0160]
    {
        id: 20,
        target: "prominent",
        category: "本番",
        stem: "The Independent School Association has welcomed some of the ________ lecturers, authors, and performing artists in California.",
        options: ["more prominent", "most prominent", "more prominently", "most prominently"],
        correct: "most prominent",
        explanations: {
            guide: "冠词和名词之间的空格处应填形容词，且 some of the 后用最高级，选 most prominent（最著名的）。",
            family: "more prominent (adj.比较级，更著名的) | most prominent (adj.最高级，最著名的) | more prominently (adv.比较级，更显著地) | most prominently (adv.最高级，最显著地)。",
            details: "some of the ________ lecturers, authors, and performing artists 中空格作定语，范围是加利福尼亚州，需要最高级；比较级在句中没有比较对象，副词形式不修饰名词。",
            cn: "独立学校协会请来了一些加州最有名的演说家、作者和表演艺术家。",
            jp: "独立学校協会は、カリフォルニアで最も著名な（most prominent）講師、作家、舞台芸術家の一部を迎えました。"
        }
    }
];
