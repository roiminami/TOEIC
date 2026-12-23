// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0351-0360.js)
// 题目编号 0351-0360
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "fail",
        pos: "动",
        ipa: "/feɪl/",
        cn: "未能；失败",
        jp: "失敗する、～できない",
        family: "failing / was failing / has failed / fails",
        tips: "介词 for 后接动名词 failing；fail to do 表示“未能做某事”。criticize 意为“批评”。",
        desc: "He failed to arrive on time."
    },
    {
        word: "encourage",
        pos: "动",
        ipa: "/ɪnˈkɜːrɪdʒ/",
        cn: "鼓励",
        jp: "勧める、励ます",
        family: "encouraging / are encouraged / have encouraged",
        tips: "主语 Mail carriers 是被鼓励的对象，空格后没有宾语名词，用被动语态 are encouraged；这是 encourage O to do 的被动转换。",
        desc: "Teachers encourage students to read."
    },
    {
        word: "withstand",
        pos: "动",
        ipa: "/wɪðˈstænd/",
        cn: "承受，抵御",
        jp: "耐える",
        family: "withstood / withstanding / withstands",
        tips: "助动词 should 后接动词原形 withstand；being dropped 是动名词短语作宾语。",
        desc: "The bridge can withstand strong winds."
    },
    {
        word: "assist",
        pos: "动",
        ipa: "/əˈsɪst/",
        cn: "协助，帮助",
        jp: "手伝う、支援する",
        family: "assisted / assists / to assist",
        tips: "完整句 The manager hired additional employees 后，用不定式 to assist 表示目的；assisted 作过去分词会变成“被帮助的员工”，意思不通。",
        desc: "She assisted us with the project."
    },
    {
        word: "jeopardize",
        pos: "动",
        ipa: "/ˈdʒepərdaɪz/",
        cn: "危及",
        jp: "危うくする",
        family: "jeopardized / jeopardizing / will jeopardize",
        tips: "助动词 could 后接动词原形 jeopardize，不能重复使用助动词 will。dwindling 意为“减少的”。",
        desc: "Do not jeopardize your health."
    },
    {
        word: "complete",
        pos: "动",
        ipa: "/kəmˈpliːt/",
        cn: "完成，填写",
        jp: "完了する、記入する",
        family: "completed / completion / completely",
        tips: "please 后接动词原形 complete；complete 也可作形容词“完全的”，completion 是名词，completely 是副词。",
        desc: "Please complete the form."
    },
    {
        word: "confirm",
        pos: "动",
        ipa: "/kənˈfɜːrm/",
        cn: "确认，巩固",
        jp: "確認する、裏付ける",
        family: "confirms / confirmed / confirming / confirmation",
        tips: "谓语 experienced 已存在，空格带宾语 its leadership，用现在分词 confirming 构成分词结构；confirmed 表示被动且不接宾语。",
        desc: "Please confirm your reservation."
    },
    {
        word: "become",
        pos: "动",
        ipa: "/bɪˈkʌm/",
        cn: "变得，成为",
        jp: "～になる",
        family: "becomes / is becoming / becoming",
        tips: "Because 从句主语 personal computers 是复数，谓语用原形 become；become outdated 是 SVC 结构。outdated 意为“过时的”。",
        desc: "It became very popular."
    },
    {
        word: "promise",
        pos: "动",
        ipa: "/ˈprɑːmɪs/",
        cn: "承诺",
        jp: "約束する",
        family: "promised / promises / promising",
        tips: "has already 后接过去分词 promised 构成现在完成时；already 是副词，不能把 promise 看作 has 的宾语名词。resign 意为“辞职”，profitability 意为“盈利”。",
        desc: "He promised to help us."
    },
    {
        word: "expire",
        pos: "动",
        ipa: "/ɪkˈspaɪər/",
        cn: "到期，失效",
        jp: "期限が切れる",
        family: "is expiring / has expired / will expire / expires",
        tips: "空格后 already 常与完成时连用，主语 the warranty 已到期，用现在完成时 has expired。",
        desc: "Your passport will expire soon."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0351]
    {
        id: 1,
        target: "fail",
        category: "練習",
        stem: "The supplier ________ to deliver the parts on schedule twice this year, so the factory is looking for a more reliable partner.",
        options: ["fails", "failing", "has failed", "was failing"],
        correct: "has failed",
        explanations: {
            guide: "twice this year 表示今年至今的经历，主语单数，用 has failed。",
            family: "fails (v.第三人称单数/n.复数失败/不合格) | failing (v-ing/动名词未能) | has failed (v.现在完成时已失败) | was failing (v.过去进行时当时未能)。",
            details: "主语 The supplier 后缺谓语，twice this year 表示从年初到现在的经历，需要现在完成时；failing 不能单独作谓语，fails 与 twice this year 的完成语境不合，was failing 表示过去某时正在失败。",
            cn: "该供应商今年已两次未能按时交付零件，因此工厂正在寻找更可靠的合作伙伴。",
            jp: "その供給業者は今年すでに2回、部品を予定どおり納入できなかった（has failed）ため、工場はより信頼できるパートナーを探しています。"
        }
    },
    // [0352]
    {
        id: 2,
        target: "encourage",
        category: "練習",
        stem: "Managers at the company ________ employees to take regular breaks, believing that short rests improve concentration.",
        options: ["are encouraged", "have encouraged", "encouraging", "encourage"],
        correct: "encourage",
        explanations: {
            guide: "主语 Managers 是复数且主动鼓励 employees，用动词原形 encourage。",
            family: "are encouraged (v.被动语态被鼓励) | have encouraged (v.现在完成时已鼓励) | encouraging (v-ing/现在分词鼓励) | encourage (v.原形鼓励)。",
            details: "主语 Managers 后缺谓语并带宾语 employees to take...，believing 分词结构说明这是公司的一般做法，需要一般现在时；主语是复数，所以用 encourage，被动式 are encouraged 后不能带宾语，encouraging 不能单独作谓语。",
            cn: "该公司的经理鼓励员工定期休息，认为短暂休息能提高注意力。",
            jp: "その会社のマネージャーは、短い休息が集中力を高めると考え、従業員に定期的な休憩を取るよう勧めています（encourage）。"
        }
    },
    // [0353]
    {
        id: 3,
        target: "withstand",
        category: "練習",
        stem: "The new tent easily ________ heavy rain and strong winds, which makes it popular with campers who travel in winter.",
        options: ["withstanding", "withstands", "withstand", "withstood"],
        correct: "withstands",
        explanations: {
            guide: "主语 The new tent 是第三人称单数且表示一般性能，用 withstands。",
            family: "withstanding (v-ing/现在分词承受) | withstands (v.第三人称单数承受) | withstand (v.原形承受) | withstood (v-ed过去式/过去分词承受)。",
            details: "主语 The new tent 后缺谓语并带宾语 heavy rain and strong winds，easily 与后文 makes 都表示一般性能，需要一般现在时；主语是单数，所以用带三单现 s 的 withstands。",
            cn: "这款新帐篷能轻松抵御大雨和强风，因此深受冬季露营者的欢迎。",
            jp: "新しいテントは大雨や強風にも容易に耐える（withstands）ため、冬に旅行するキャンパーに人気があります。"
        }
    },
    // [0354]
    {
        id: 4,
        target: "assist",
        category: "練習",
        stem: "A trained volunteer ________ visitors at the information desk every weekend, answering questions about exhibitions and tickets.",
        options: ["to assist", "assists", "assist", "assisted"],
        correct: "assists",
        explanations: {
            guide: "主语 A trained volunteer 是第三人称单数，every weekend 表示习惯，用 assists。",
            family: "to assist (v.不定式协助) | assists (v.第三人称单数协助) | assist (v.原形协助) | assisted (v-ed过去式/过去分词协助)。",
            details: "主语 A trained volunteer 后缺谓语并带宾语 visitors，every weekend 与 answering 分词结构表示例行安排，需要一般现在时；主语是单数，所以用 assists，不定式和过去式都不能作此处谓语。",
            cn: "一名受过培训的志愿者每个周末都在咨询台协助访客，回答有关展览和门票的问题。",
            jp: "訓練を受けたボランティアが毎週末、案内デスクで来館者を手伝い（assists）、展示やチケットに関する質問に答えています。"
        }
    },
    // [0355]
    {
        id: 5,
        target: "jeopardize",
        category: "練習",
        stem: "If the company ignores the safety warnings, it ________ the trust of customers who have supported it for decades.",
        options: ["jeopardizing", "will jeopardize", "jeopardize", "jeopardized"],
        correct: "will jeopardize",
        explanations: {
            guide: "If 条件句主句表示将来结果，主语 it 后用 will jeopardize。",
            family: "jeopardizing (v-ing/现在分词危及) | will jeopardize (v.将来时会危及) | jeopardize (v.原形危及) | jeopardized (v-ed过去式/过去分词危及)。",
            details: "主句主语 it 后缺谓语并带宾语 the trust，If 条件句表示假设的将来后果，需要 will 加原形；jeopardize 原形与单数主语不一致，jeopardizing 不能单独作谓语，jeopardized 与条件句的将来语境不合。",
            cn: "如果该公司忽视安全警告，就会危及数十年来一直支持它的客户的信任。",
            jp: "その会社が安全警告を無視すれば、何十年も支えてきた顧客の信頼を危うくする（will jeopardize）でしょう。"
        }
    },
    // [0356]
    {
        id: 6,
        target: "complete",
        category: "練習",
        stem: "The new office building is almost ________ finished, and employees are expected to move in at the end of next month.",
        options: ["completion", "complete", "completed", "completely"],
        correct: "completely",
        explanations: {
            guide: "almost ________ finished 中空格修饰过去分词 finished，用副词 completely。",
            family: "completion (n.完成) | complete (v.原形完成/填写) | completed (v-ed过去式/过去分词完成) | completely (adv.完全地)。",
            details: "空格位于 almost 与 finished 之间，修饰 finished 的程度，需要副词 completely；complete 与 completed 是形容词或分词，不能修饰 finished，completion 是名词也不能放在此处。",
            cn: "新办公楼几乎已完全建成，员工预计将于下月底迁入。",
            jp: "新しいオフィスビルはほぼ完全に（completely）完成しており、従業員は来月末に入居する予定です。"
        }
    },
    // [0357]
    {
        id: 7,
        target: "confirm",
        category: "練習",
        stem: "Guests will receive a written ________ of their booking by e-mail within twenty-four hours of making a reservation.",
        options: ["confirming", "confirmation", "confirms", "confirmed"],
        correct: "confirmation",
        explanations: {
            guide: "a written ________ of... 中空格是名词中心词，用 confirmation。",
            family: "confirming (v-ing/现在分词确认) | confirmation (n.确认) | confirms (v.第三人称单数确认) | confirmed (v-ed过去式/过去分词确认)。",
            details: "空格位于 a written 与 of 之间作宾语中心词，需要名词 confirmation 表示“确认函、确认”；分词和动词形式不能作中心词，也不能与 a written 搭配。",
            cn: "客人将在预订后24小时内通过电子邮件收到预订的书面确认。",
            jp: "宿泊客は予約後24時間以内に、予約の書面による確認（confirmation）をメールで受け取ります。"
        }
    },
    // [0358]
    {
        id: 8,
        target: "become",
        category: "練習",
        stem: "As online shopping grows, home delivery ________ increasingly important to small retailers that cannot afford their own trucks.",
        options: ["becomes", "becoming", "is becoming", "become"],
        correct: "is becoming",
        explanations: {
            guide: "主语 home delivery 是单数，As 从句表示正在发展的趋势，用 is becoming。",
            family: "becomes (v.第三人称单数变得) | becoming (v-ing/现在分词变得) | is becoming (v.现在进行时正在变得) | become (v.原形/复数现在时变得)。",
            details: "主语 home delivery 后缺谓语并带补语 increasingly important，As online shopping grows 表示正在持续的趋势，需要现在进行时；主语是单数，所以用 is becoming，become 与单数主语不一致，becoming 不能单独作谓语。",
            cn: "随着网购的增长，送货上门对无力购买自有卡车的小零售商正变得越来越重要。",
            jp: "オンラインショッピングが成長するにつれ、宅配は自社のトラックを持てない小売業者にとってますます重要になっています（is becoming）。"
        }
    },
    // [0359]
    {
        id: 9,
        target: "promise",
        category: "練習",
        stem: "The manufacturer ________ that all replacement parts will remain available for at least ten years after each model is discontinued.",
        options: ["promised", "promising", "promise", "promises"],
        correct: "promises",
        explanations: {
            guide: "主语 The manufacturer 是第三人称单数且表示现行保证，用 promises。",
            family: "promised (v-ed过去式/过去分词承诺) | promising (v-ing/现在分词承诺) | promise (v.原形承诺) | promises (v.第三人称单数/n.复数承诺)。",
            details: "主语 The manufacturer 后缺谓语并带 that 从句，will remain 表示面向未来的现行保证，需要一般现在时；主语是单数，所以用带三单现 s 的 promises，promising 不能单独作谓语。",
            cn: "制造商承诺，每个型号停产后，所有替换零件至少在十年内仍可供应。",
            jp: "メーカーは、各モデルが生産中止になった後も少なくとも10年間、すべての交換部品を入手可能にすると約束しています（promises）。"
        }
    },
    // [0360]
    {
        id: 10,
        target: "expire",
        category: "練習",
        stem: "Members should renew their cards before the end of December, when the current membership ________ and access to the gym is suspended.",
        options: ["has expired", "expires", "is expiring", "will expire"],
        correct: "will expire",
        explanations: {
            guide: "when 从句指年底将发生的到期，主语 membership 单数，用 will expire。",
            family: "has expired (v.现在完成时已到期) | expires (v.第三人称单数到期) | is expiring (v.现在进行时正在到期) | will expire (v.将来时会到期)。",
            details: "when 从句主语 the current membership 后缺谓语，before the end of December 与 is suspended 说明到期发生在将来，需要将来时 will expire；has expired 与将来时间矛盾，expires 表示习惯性到期不如 will expire 符合单次期限语境。",
            cn: "会员应在12月底前续卡，届时当前会员资格将到期，健身房使用权将被暂停。",
            jp: "会員は12月末までにカードを更新すべきです。その時点で現在の会員資格が切れ（will expire）、ジムの利用が停止されます。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0351]
    {
        id: 11,
        target: "fail",
        category: "本番",
        stem: "A passenger criticized the travel agency for ________ to respond quickly to her request for discount tickets.",
        options: ["failing", "was failing", "has failed", "fails"],
        correct: "failing",
        explanations: {
            guide: "介词 for 后接动名词，fail to do 表示“未能做”，选 failing。",
            family: "failing (v-ing/动名词未能) | was failing (v.过去进行时当时未能) | has failed (v.现在完成时已失败) | fails (v.第三人称单数/n.复数失败/不合格)。",
            details: "空格前的介词 for 后面必须有作为宾语的名词或动名词，动词转换成动名词即可，所以选 failing。was failing、has failed、fails 都是谓语形式，不能用作介词宾语；fails 也有名词“不合格”的用法，但句意不通。criticize 意为“批评”。",
            cn: "一位乘客批评旅行社没有迅速回应她打折机票的请求。",
            jp: "ある乗客は、割引チケットの依頼に迅速に対応しなかった（failing）ことで旅行代理店を批判しました。"
        }
    },
    // [0352]
    {
        id: 12,
        target: "encourage",
        category: "本番",
        stem: "Mail carriers ________ to wear comfortable shoes as their work involves considerable walking.",
        options: ["encourage", "encouraging", "are encouraged", "have encouraged"],
        correct: "are encouraged",
        explanations: {
            guide: "主语 Mail carriers 是被鼓励的对象且空格后无宾语，用 are encouraged。",
            family: "encourage (v.原形鼓励) | encouraging (v-ing/现在分词鼓励) | are encouraged (v.被动语态被鼓励) | have encouraged (v.现在完成时已鼓励)。",
            details: "主语“邮递员”是 to 之后“被鼓励”的对象，正确答案是被动语态 are encouraged；空格后没有作为及物动词 encourage 宾语的名词，这也是选择被动语态的依据。本题是 encourage O to do 的转换，被动句中宾语出现在主语位置。carrier 意为“邮递员”，considerable 意为“许多、大量”。",
            cn: "建议邮递员穿舒适的鞋子，因为他们的工作要求走相当远的距离。",
            jp: "郵便配達員は仕事でかなり歩くため、快適な靴を履くよう勧められています（are encouraged）。"
        }
    },
    // [0353]
    {
        id: 13,
        target: "withstand",
        category: "本番",
        stem: "The DroidPhone 9000 is built for durability and should ________ being dropped from heights of up to seven meters.",
        options: ["withstand", "withstood", "withstanding", "withstands"],
        correct: "withstand",
        explanations: {
            guide: "助动词 should 后接动词原形 withstand。",
            family: "withstand (v.原形承受) | withstood (v-ed过去式/过去分词承受) | withstanding (v-ing/现在分词承受) | withstands (v.第三人称单数承受)。",
            details: "空格前有助动词 should，所以正确答案是动词原形 withstand；withstood 是过去式或过去分词，withstands 是第三人称单数现在时，都不能跟在 should 后。空格后的 being dropped 是动名词加过去分词形式的动名词短语，是 withstand 的宾语。",
            cn: "DroidPhone 9000的设计十分耐用，可以承受7米高空的跌落。",
            jp: "DroidPhone 9000は耐久性重視で作られており、高さ7メートルからの落下にも耐えられる（withstand）はずです。"
        }
    },
    // [0354]
    {
        id: 14,
        target: "assist",
        category: "本番",
        stem: "The manager hired additional employees ________ in the store during the busy summer months.",
        options: ["assist", "assisted", "assists", "to assist"],
        correct: "to assist",
        explanations: {
            guide: "完整句后用不定式 to assist 表示雇人的目的。",
            family: "assist (v.原形协助) | assisted (v-ed过去式/过去分词协助) | assists (v.第三人称单数协助) | to assist (v.不定式协助)。",
            details: "空格之前已有完整结构 The manager hired additional employees；填入不定式 to assist，可为前面的名词加上“新增雇员来帮忙”的补充信息。如果把 assisted 当过去分词填入，会变成“被帮助的员工”，没有意义。",
            cn: "在夏季繁忙的几个月里，经理雇用了新增雇员到店里帮忙。",
            jp: "マネージャーは忙しい夏の数か月間、店で手伝う（to assist）ために追加の従業員を雇いました。"
        }
    },
    // [0355]
    {
        id: 15,
        target: "jeopardize",
        category: "本番",
        stem: "Beyond the dwindling supply, the multinational oil giant is facing a growing number of risks that could ________ its future.",
        options: ["jeopardize", "jeopardized", "jeopardizing", "will jeopardize"],
        correct: "jeopardize",
        explanations: {
            guide: "助动词 could 后接动词原形 jeopardize。",
            family: "jeopardize (v.原形危及) | jeopardized (v-ed过去式/过去分词危及) | jeopardizing (v-ing/现在分词危及) | will jeopardize (v.将来时会危及)。",
            details: "空格前有助动词 could，所以填入的应是动词原形 jeopardize；因为不能重复使用助动词，will jeopardize 不正确，jeopardized 与 jeopardizing 也不能跟在 could 后。dwindling 意为“减少的”。",
            cn: "除了供应不断减少，这家跨国石油巨头还面临越来越多可能危及未来的风险。",
            jp: "供給の減少に加え、その多国籍石油大手は将来を危うくしかねない（jeopardize）ますます多くのリスクに直面しています。"
        }
    },
    // [0356]
    {
        id: 16,
        target: "complete",
        category: "本番",
        stem: "To help us assist your business further, please ________ a customer satisfaction survey.",
        options: ["complete", "completed", "completion", "completely"],
        correct: "complete",
        explanations: {
            guide: "please 后接动词原形 complete，complete a survey 表示“填写调查表”。",
            family: "complete (v.原形完成/填写) | completed (v-ed过去式/过去分词完成) | completion (n.完成) | completely (adv.完全地)。",
            details: "空格前有 please，所以正确答案是动词原形 complete；complete 经常作为形容词表示“完全的”，completed 是过去式或过去分词，completion 是名词，completely 是副词“完全地”。这种词性问题和动词问题混合的类型经常出现。",
            cn: "请填写客户满意度调查，以便我们更好地为您服务。",
            jp: "より良いサービスのため、顧客満足度調査にご記入ください（complete）。"
        }
    },
    // [0357]
    {
        id: 17,
        target: "confirm",
        category: "本番",
        stem: "Premium Luxury Products experienced another year of strong growth, ________ its leadership in the cosmetics industry.",
        options: ["confirms", "confirmed", "confirming", "confirmation"],
        correct: "confirming",
        explanations: {
            guide: "已有谓语 experienced，空格带宾语 its leadership，用现在分词 confirming。",
            family: "confirms (v.第三人称单数确认) | confirmed (v-ed过去式/过去分词确认) | confirming (v-ing/现在分词确认) | confirmation (n.确认)。",
            details: "谓语动词 experienced 已经存在，所以空格处应是分词；把空格后的名词 its leadership 作宾语，填入现在分词 confirming 就形成分词结构。过去分词 confirmed 表示被动意义，不接宾语；confirms 是谓语形式，confirmation 是名词。",
            cn: "Premium Luxury Products公司在再次经历了大幅增长的1年后，巩固了其化妆品行业领导者的地位。",
            jp: "Premium Luxury Productsは再び大幅な成長の1年を経験し、化粧品業界でのリーダーシップを裏付けました（confirming）。"
        }
    },
    // [0358]
    {
        id: 18,
        target: "become",
        category: "本番",
        stem: "Because personal computers ________ outdated so rapidly, many large companies are choosing to lease.",
        options: ["become", "becomes", "is becoming", "becoming"],
        correct: "become",
        explanations: {
            guide: "Because 从句主语 personal computers 是复数，谓语用 become。",
            family: "become (v.原形/复数现在时变得) | becomes (v.第三人称单数变得) | is becoming (v.现在进行时正在变得) | becoming (v-ing/现在分词变得)。",
            details: "空格处需要填入 Because 从句主语 personal computers 的谓语动词；主语是复数名词，所以与之对应的现在时 become 是正确答案。becomes 不需要三单现的 s，is becoming 的 be 动词应为 are，becoming 是现在分词或动名词，不作谓语。Because 从句的谓语 become 可用于 SVC 形式。outdated 意为“过时的”。",
            cn: "计算机的淘汰速度如此之快，许多大公司现在都采用租赁方式。",
            jp: "パソコンが非常に速く時代遅れになる（become）ため、多くの大企業はリースを選んでいます。"
        }
    },
    // [0359]
    {
        id: 19,
        target: "promise",
        category: "本番",
        stem: "The newly appointed president has already ________ to resign if the company does not reach profitability by the end of the year.",
        options: ["promise", "promised", "promises", "promising"],
        correct: "promised",
        explanations: {
            guide: "has already 后接过去分词 promised，构成现在完成时。",
            family: "promise (v.原形承诺) | promised (v-ed过去式/过去分词承诺) | promises (v.第三人称单数/n.复数承诺) | promising (v-ing/现在分词承诺)。",
            details: "空格前的 has already 是现在完成时的一部分，所以补入过去分词 promised 就能构成正确的句子；already 是副词，不能修饰后面的名词，因此把 promise 看作及物动词 has 的宾语名词而选 promise 或 promises 在语法上不恰当。resign 意为“辞职”，profitability 意为“盈利”。",
            cn: "新任命的总经理已经承诺，如果年底前不能盈利就辞职。",
            jp: "新任社長は、年末までに収益性に達しなければ辞任するとすでに約束しています（promised）。"
        }
    },
    // [0360]
    {
        id: 20,
        target: "expire",
        category: "本番",
        stem: "Because the warranty ________ already, the dealer will not be able to cover the repair cost.",
        options: ["is expiring", "has expired", "will expire", "expires"],
        correct: "has expired",
        explanations: {
            guide: "already 提示已完成，主语 the warranty 用现在完成时 has expired。",
            family: "is expiring (v.现在进行时正在到期) | has expired (v.现在完成时已到期) | will expire (v.将来时会到期) | expires (v.第三人称单数到期)。",
            details: "空格处填入 Because 从句主语 the warranty 的谓语动词；无法从主谓一致和语态解题，所以时态是关键。空格后有过去时和完成时态中使用的 already，所以现在完成时 has expired 是正确答案，其他选项时态不符。",
            cn: "由于产品质保已经到期，经销商无法承担修理费用。",
            jp: "保証がすでに切れている（has expired）ため、販売店は修理費用を負担できません。"
        }
    }
];
