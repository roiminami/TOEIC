// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0161-0170.js)
// 题目编号 0161-0170
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "management",
        pos: "名",
        ipa: "/ˈmænɪdʒmənt/",
        cn: "管理，经营",
        jp: "管理、経営",
        family: "manage / managed / manageable",
        tips: "project management（项目管理）是复合名词，作学科或领域名称时与并列的其他名词构成平行结构。注意区分动词 manage（管理）、过去分词 managed 和形容词 manageable（可处理的）。",
        desc: "Good management is important."
    },
    {
        word: "diagnostic",
        pos: "形",
        ipa: "/ˌdaɪəɡˈnɑːstɪk/",
        cn: "诊断的",
        jp: "診断の",
        family: "diagnose / diagnosed / diagnostically",
        tips: "diagnostic tools（诊断工具）中 diagnostic 是修饰名词的形容词。注意区分动词 diagnose（诊断）、过去分词 diagnosed 和副词 diagnostically（诊断地）。pinpoint 意为“准确指出（原因等）”。",
        desc: "This is a diagnostic test."
    },
    {
        word: "clearly",
        pos: "副",
        ipa: "/ˈklɪrli/",
        cn: "清晰地，清楚地",
        jp: "明確に、はっきりと",
        family: "clear / clarity / clearer",
        tips: "被动语态 is stated 后说明陈述方式时用副词 clearly，且 quite 修饰的正是这个副词。注意区分形容词 clear（明确的）、名词 clarity（清楚）和形容词比较级 clearer（更明确的）。",
        desc: "Please speak clearly."
    },
    {
        word: "strict",
        pos: "形",
        ipa: "/strɪkt/",
        cn: "严格的",
        jp: "厳しい、厳格な",
        family: "strictly / strictest / strictness",
        tips: "the strictest standards（最严格的标准）中最高级 strictest 修饰名词。according to X 意为“遵照 X”。注意区分副词 strictly（严格地）、副词比较级 more strictly 和名词 strictness（严格）。",
        desc: "Our teacher is strict."
    },
    {
        word: "distinct",
        pos: "形",
        ipa: "/dɪˈstɪŋkt/",
        cn: "截然不同的，有区别的",
        jp: "はっきり異なる、明確な",
        family: "distinguish / distinction / distinctly",
        tips: "be distinct from X 意为“与 X 截然不同”，空格作 be 动词的补语时用形容词。注意区分动词 distinguish（区别）、名词 distinction（差别）和副词 distinctly（明显地）。anticipated 意为“被期待的”，remarkable 意为“非凡的”。",
        desc: "The two styles are distinct."
    },
    {
        word: "competitively",
        pos: "副",
        ipa: "/kəmˈpetətɪvli/",
        cn: "有竞争力地",
        jp: "競争力のある価格で",
        family: "compete / competitive / competition",
        tips: "competitively priced merchandise 意为“价格有竞争力的商品”，副词修饰形容词 priced。注意区分动词 compete（竞争）、形容词 competitive（有竞争力的）和名词 competition（竞争）。faculty 指大学教职员。",
        desc: "The goods are competitively priced."
    },
    {
        word: "suited",
        pos: "形",
        ipa: "/ˈsuːtɪd/",
        cn: "合适的，适宜的",
        jp: "適した、ふさわしい",
        family: "suit / suiting / suits",
        tips: "be suited to X 意为“适合 X”，副词 perfectly 后作补语的是形容词 suited。注意区分动词 suit（适合）或名词 suit（西服）、现在分词 suiting 和第三人称单数 suits。maneuverable 意为“操纵灵活的”，lawnmower 意为“除草机”。",
        desc: "This job is suited to you."
    },
    {
        word: "consequently",
        pos: "副",
        ipa: "/ˈkɑːnsəkwentli/",
        cn: "因此，所以",
        jp: "その結果、したがって",
        family: "consequent / consequence / consequences",
        tips: "consequently 是连接前后因果关系的副词，常放在谓语动词之前。注意区分形容词 consequent（随之发生的）和名词 consequence / consequences（结果）。",
        desc: "He was ill and consequently stayed home."
    },
    {
        word: "assistance",
        pos: "名",
        ipa: "/əˈsɪstəns/",
        cn: "帮助，援助",
        jp: "援助、手助け",
        family: "assist / assisted / assists",
        tips: "require assistance（需要帮助）中 assistance 是及物动词 require 的宾语。句首的 Should you... 是省略 if 的倒装条件句，相当于 If you should...。注意区分动词 assist（帮助）、过去式 assisted 和第三人称单数 assists。",
        desc: "Thank you for your assistance."
    },
    {
        word: "appealing",
        pos: "形",
        ipa: "/əˈpiːlɪŋ/",
        cn: "有吸引力的",
        jp: "魅力的な、訴える力のある",
        family: "appeal / appealed / appealingly",
        tips: "冠词与名词之间的空格填形容词，如 an appealing design（有吸引力的设计）。not only ... but also ... 是固定搭配，not only 位于句首时其后倒装。注意区分动词或名词 appeal（申诉）、过去分词 appealed 和副词 appealingly。",
        desc: "The idea is appealing."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0161]
    {
        id: 1,
        target: "management",
        category: "練習",
        stem: "Although the team is small, the amount of work is still quite ________ if the tasks are divided carefully among its members.",
        options: ["managed", "management", "manageable", "manage"],
        correct: "manageable",
        explanations: {
            guide: "be 动词后作表语、且被 quite 修饰时需要形容词，选 manageable（可处理的）。",
            family: "managed (v-ed过去式/过去分词，管理) | management (n.管理) | manageable (adj.可处理的) | manage (v.管理)。",
            details: "the amount of work is still quite ________ if... 中空格说明工作量的状态，quite 只能修饰形容词或副词；名词和动词原形不能作表语，过去分词 managed 与 quite 搭配也不自然。",
            cn: "虽然团队很小，但如果任务在成员之间仔细分配，工作量仍然是完全可以应付的。",
            jp: "チームは小さいものの、作業をメンバー間で慎重に分担すれば、仕事量はまだ十分に管理可能な（manageable）範囲です。"
        }
    },
    // [0162]
    {
        id: 2,
        target: "diagnostic",
        category: "練習",
        stem: "Before replacing any expensive parts, technicians should first ________ the cause of the problem by checking the machine carefully.",
        options: ["diagnostic", "diagnose", "diagnostically", "diagnosed"],
        correct: "diagnose",
        explanations: {
            guide: "should 后接动词原形，宾语是 the cause，选 diagnose（诊断）。",
            family: "diagnostic (adj.诊断的) | diagnose (v.诊断) | diagnostically (adv.诊断地) | diagnosed (v-ed过去式/过去分词)。",
            details: "technicians should first ________ the cause of the problem 中 should 后缺谓语原形；形容词、副词和过去分词都不能在情态动词后带宾语作谓语。",
            cn: "在更换任何昂贵零件之前，技术人员应先仔细检查机器，诊断出问题的原因。",
            jp: "高価な部品を交換する前に、技術者はまず機械を慎重に点検して問題の原因を診断（diagnose）すべきです。"
        }
    },
    // [0163]
    {
        id: 3,
        target: "clearly",
        category: "練習",
        stem: "The explanation given at the beginning of the seminar was quite ________, so even beginners could follow the discussion without difficulty.",
        options: ["clearly", "clarity", "clear", "clearer"],
        correct: "clear",
        explanations: {
            guide: "be 动词后作表语、且被 quite 修饰时需要形容词原级，选 clear（明确的）。",
            family: "clearly (adv.清晰地) | clarity (n.清楚) | clear (adj.明确的) | clearer (adj.比较级，更明确的)。",
            details: "The explanation ... was quite ________ 中空格说明说明本身的性质；副词不能作表语，名词与 explanation 不构成对等关系，quite 也不能修饰比较级 clearer。",
            cn: "研讨会开始时给出的说明相当清楚，因此即使是初学者也能毫不费力地跟上讨论。",
            jp: "セミナーの冒頭で行われた説明はかなり明確（clear）だったため、初心者でも問題なく議論についていくことができました。"
        }
    },
    // [0164]
    {
        id: 4,
        target: "strict",
        category: "練習",
        stem: "Safety rules are applied very ________ in the laboratory, where even a small mistake could cause a serious accident.",
        options: ["strictly", "strictest", "strictness", "more strictly"],
        correct: "strictly",
        explanations: {
            guide: "very 后修饰被动谓语 are applied 需要副词原级，选 strictly（严格地）。",
            family: "strictly (adv.严格地) | strictest (adj.最高级，最严格的) | strictness (n.严格) | more strictly (adv.比较级，更严格地)。",
            details: "are applied very ________ in the laboratory 中谓语已完整，空格说明执行方式，very 只能修饰原级副词；形容词最高级和名词不能修饰 are applied，very 也不能修饰比较级 more strictly。",
            cn: "实验室里严格执行安全规则，因为在那里即使一个小错误也可能造成严重事故。",
            jp: "小さなミスでも重大な事故につながりかねない実験室では、安全規則が非常に厳格に（strictly）適用されています。"
        }
    },
    // [0165]
    {
        id: 5,
        target: "distinct",
        category: "練習",
        stem: "Customers who compare the two models side by side can easily ________ between the older design and the new one.",
        options: ["distinction", "distinctly", "distinguish", "distinct"],
        correct: "distinguish",
        explanations: {
            guide: "can 后接动词原形，distinguish between X and Y 意为“区分 X 和 Y”，选 distinguish。",
            family: "distinction (n.差别) | distinctly (adv.明显地) | distinguish (v.区别) | distinct (adj.截然不同的)。",
            details: "can easily ________ between the older design and the new one 中 can 后缺谓语原形，easily 修饰该动词；名词、副词和形容词都不能在此带 between 短语作谓语。",
            cn: "将两个型号并排比较的顾客可以很容易地区分旧设计和新设计。",
            jp: "2つのモデルを並べて比較する顧客は、旧デザインと新デザインを容易に区別（distinguish）できます。"
        }
    },
    // [0166]
    {
        id: 6,
        target: "competitively",
        category: "練習",
        stem: "Even after the recent increase in material costs, the company's prices remain ________ enough to attract customers from larger rivals.",
        options: ["competition", "competitively", "compete", "competitive"],
        correct: "competitive",
        explanations: {
            guide: "remain 后作表语、且后接 enough 时需要形容词，选 competitive（有竞争力的）。",
            family: "competition (n.竞争) | competitively (adv.有竞争力地) | compete (v.竞争) | competitive (adj.有竞争力的)。",
            details: "prices remain ________ enough to attract customers 中空格说明价格的状态，enough 跟在形容词之后；名词与 prices 不构成对等关系，动词和副词也不能作 remain 的补语。",
            cn: "即使最近材料成本上涨，该公司的价格仍具有足够竞争力，能从更大的竞争对手那里吸引顾客。",
            jp: "最近の材料費の上昇後も、同社の価格は大手の競合他社から顧客を引きつけるのに十分な競争力（competitive）を保っています。"
        }
    },
    // [0167]
    {
        id: 7,
        target: "suited",
        category: "練習",
        stem: "The new software package was designed for small businesses, so it will ________ the needs of companies that cannot afford a large system.",
        options: ["suiting", "suits", "suited", "suit"],
        correct: "suit",
        explanations: {
            guide: "will 后接动词原形，宾语是 the needs，选 suit（适合）。",
            family: "suiting (v-ing/动名词，适合) | suits (v.第三人称单数，适合) | suited (adj.合适的) | suit (v.适合)。",
            details: "it will ________ the needs of companies 中 will 后缺谓语原形；现在分词、第三人称单数和形容词都不能跟在 will 后带宾语作谓语。",
            cn: "这款新软件包是为小企业设计的，因此它将满足负担不起大型系统的公司的需求。",
            jp: "この新しいソフトウェアパッケージは中小企業向けに設計されているため、大規模なシステムを導入できない企業のニーズに合う（suit）でしょう。"
        }
    },
    // [0168]
    {
        id: 8,
        target: "consequently",
        category: "練習",
        stem: "Closing the local office could have several serious ________ for employees who would then have to travel much farther to work.",
        options: ["consequently", "consequence", "consequences", "consequent"],
        correct: "consequences",
        explanations: {
            guide: "several serious 后需要复数名词作宾语，选 consequences（结果）。",
            family: "consequently (adv.因此) | consequence (n.结果) | consequences (n.复数，结果) | consequent (adj.随之发生的)。",
            details: "could have several serious ________ for employees 中 have 缺宾语中心词，several 要求其后是复数名词；副词和形容词不能作宾语，单数形式也与 several 不一致。",
            cn: "关闭当地办事处可能会给员工带来几个严重后果，他们将不得不走更远的路去上班。",
            jp: "地元の事務所を閉鎖すると、はるかに遠くまで通勤しなければならなくなる従業員に、いくつかの深刻な結果（consequences）をもたらす可能性があります。"
        }
    },
    // [0169]
    {
        id: 9,
        target: "assistance",
        category: "練習",
        stem: "During the busy holiday season, extra staff will ________ customers who have difficulty finding the products they need.",
        options: ["assist", "assistance", "assisted", "assists"],
        correct: "assist",
        explanations: {
            guide: "will 后接动词原形，宾语是 customers，选 assist（帮助）。",
            family: "assist (v.帮助) | assistance (n.帮助) | assisted (v-ed过去式/过去分词) | assists (v.第三人称单数，帮助)。",
            details: "extra staff will ________ customers who... 中 will 后缺谓语原形；名词、过去式和第三人称单数都不能跟在 will 后带宾语作谓语。",
            cn: "在繁忙的假日季，额外的工作人员将帮助那些难以找到所需产品的顾客。",
            jp: "繁忙期の休暇シーズンには、追加のスタッフが必要な商品を見つけるのに苦労している顧客を支援（assist）します。"
        }
    },
    // [0170]
    {
        id: 10,
        target: "appealing",
        category: "練習",
        stem: "The colorful packaging is especially ________ to young customers who tend to choose products based on first impressions.",
        options: ["appealing", "appeal", "appealingly", "appealed"],
        correct: "appealing",
        explanations: {
            guide: "be 动词后作表语、且被 especially 修饰时需要形容词，选 appealing（有吸引力的）。",
            family: "appealing (adj.有吸引力的) | appeal (v./n.申诉) | appealingly (adv.有吸引力地) | appealed (v-ed过去式/过去分词)。",
            details: "packaging is especially ________ to young customers 中空格说明包装的性质，especially 修饰形容词；动词原形和副词不能作表语，过去分词 appealed 与 to young customers 的搭配也不成立。",
            cn: "色彩鲜艳的包装对倾向于凭第一印象选择产品的年轻顾客尤其有吸引力。",
            jp: "カラフルなパッケージは、第一印象で商品を選ぶ傾向のある若い顧客にとって特に魅力的（appealing）です。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0161]
    {
        id: 11,
        target: "management",
        category: "本番",
        stem: "The City University offers masters programs in civil engineering, construction, project ________, and information technology.",
        options: ["manage", "managed", "manageable", "management"],
        correct: "management",
        explanations: {
            guide: "并列的学科名称中空格应填名词，与 project 构成复合名词 project management（项目管理），选 management。",
            family: "manage (v.管理) | managed (v-ed过去式/过去分词) | manageable (adj.可处理的) | management (n.管理)。",
            details: "programs in civil engineering, construction, project ________, and information technology 是名词并列结构，空格必须是名词才能构成平行结构；动词、过去分词和形容词都会破坏并列关系。",
            cn: "那所市立大学提供土木工程、建设、项目管理和信息技术方面的硕士课程。",
            jp: "その市立大学では、土木工学、建設、プロジェクト管理（management）、情報技術の修士課程を提供しています。"
        }
    },
    // [0162]
    {
        id: 12,
        target: "diagnostic",
        category: "本番",
        stem: "Some contractors use special ________ tools to help pinpoint the source of common home problems.",
        options: ["diagnose", "diagnosed", "diagnostic", "diagnostically"],
        correct: "diagnostic",
        explanations: {
            guide: "空格修饰其后的名词 tools，需要形容词，选 diagnostic（诊断的）。",
            family: "diagnose (v.诊断) | diagnosed (v-ed过去式/过去分词) | diagnostic (adj.诊断的) | diagnostically (adv.诊断地)。",
            details: "use special ________ tools 中 tools 是宾语中心词，special 与空格共同作定语；动词和副词不能修饰名词，过去分词 diagnosed 表示“被诊断的”，与 tools 的语义关系不通。pinpoint 意为“准确指出（原因等）”。",
            cn: "一些承包商使用特殊的诊断工具来帮助确定常见的房屋问题。",
            jp: "一部の請負業者は、一般的な住宅の問題の原因を特定するために、特殊な診断（diagnostic）ツールを使用しています。"
        }
    },
    // [0163]
    {
        id: 13,
        target: "clearly",
        category: "本番",
        stem: "The policy that late fees are charged for books returned after the due date is stated quite ________ in the agreement.",
        options: ["clear", "clearly", "clarity", "clearer"],
        correct: "clearly",
        explanations: {
            guide: "空格修饰谓语动词 is stated，且被 quite 修饰，需要副词，选 clearly（清晰地）。",
            family: "clear (adj.明确的) | clearly (adv.清晰地) | clarity (n.清楚) | clearer (adj.比较级，更明确的)。",
            details: "The policy ... is stated quite ________ in the agreement 中主句谓语已完整，空格说明陈述的方式，quite 修饰的正是空格处；形容词、名词和比较级都不能修饰 is stated。",
            cn: "协议上清楚地写着，在期限日期后归还的图书需要缴纳滞纳金。",
            jp: "返却期限を過ぎて返却された本には延滞料がかかるという方針は、契約書にかなり明確に（clearly）記載されています。"
        }
    },
    // [0164]
    {
        id: 14,
        target: "strict",
        category: "本番",
        stem: "Tullox Shoes are constructed in South East Asia according to the ________ standards for durability and comfort.",
        options: ["strictly", "more strictly", "strictest", "strictness"],
        correct: "strictest",
        explanations: {
            guide: "冠词与名词之间的空格应填修饰 standards 的形容词，选项中只有最高级 strictest（最严格的）符合，选 strictest。",
            family: "strictly (adv.严格地) | more strictly (adv.比较级，更严格地) | strictest (adj.最高级，最严格的) | strictness (n.严格)。",
            details: "according to the ________ standards 中 standards 是中心名词，the 后需要形容词作定语；副词及其比较级不能修饰名词，名词 strictness 与 standards 并列也会使结构不通。according to 在这里是“根据（计划或规则等）”的意思，durability 意为“耐用性”，comfort 意为“舒适”。",
            cn: "Tullox 鞋在东南亚制造，并遵循有关耐用性和舒适度的最严格标准。",
            jp: "Tullox Shoesは東南アジアで製造され、耐久性と快適さに関する最も厳格な（strictest）基準に従っています。"
        }
    },
    // [0165]
    {
        id: 15,
        target: "distinct",
        category: "本番",
        stem: "The highly anticipated second album of William Roy is ________ from the first but no less remarkable.",
        options: ["distinct", "distinguish", "distinction", "distinctly"],
        correct: "distinct",
        explanations: {
            guide: "空格作 be 动词 is 的补语，能使句意通顺的是形容词 distinct（有区别的），选 distinct。",
            family: "distinct (adj.截然不同的) | distinguish (v.区别) | distinction (n.差别) | distinctly (adv.明显地)。",
            details: "album is ________ from the first 中空格说明专辑的状态；名词 distinction 虽可作补语，但与主语“专辑”不构成对等关系，句意也不通，动词和副词更不能作补语。anticipated 意为“被期待的”，remarkable 意为“非凡的”，distinct 在此意为“截然不同的”。",
            cn: "威廉·罗伊的第二张专辑被高度期待，虽和第一张截然不同，却毫不逊色。",
            jp: "ウィリアム・ロイの待望のセカンドアルバムは、ファーストアルバムとははっきり異なる（distinct）ものの、劣らず素晴らしいものです。"
        }
    },
    // [0166]
    {
        id: 16,
        target: "competitively",
        category: "本番",
        stem: "The mission of the university store is to provide a wide range of ________ priced merchandise to students and faculty members.",
        options: ["compete", "competitive", "competitively", "competition"],
        correct: "competitively",
        explanations: {
            guide: "空格修饰形容词 priced，需要副词，competitively priced 意为“价格有竞争力的”，选 competitively。",
            family: "compete (v.竞争) | competitive (adj.有竞争力的) | competitively (adv.有竞争力地) | competition (n.竞争)。",
            details: "a wide range of ________ priced merchandise 中 merchandise 是中心名词，priced 作定语，空格说明定价的方式，只能用副词修饰 priced；形容词 competitive 与 priced 并列修饰 merchandise 会使语义不通，动词和名词也不能修饰形容词。faculty 指大学教职员。",
            cn: "大学商店的责任就是为学生和教职员工提供多种价格有竞争力的商品。",
            jp: "大学の売店の使命は、学生と教職員に競争力のある価格（competitively priced）の商品を幅広く提供することです。"
        }
    },
    // [0167]
    {
        id: 17,
        target: "suited",
        category: "本番",
        stem: "Easy to handle, light, maneuverable, and powerful, the lawnmower is perfectly ________ to small lawns of up to 2,000 square feet.",
        options: ["suit", "suited", "suiting", "suits"],
        correct: "suited",
        explanations: {
            guide: "be 动词加副词 perfectly 之后的空格应填作补语的形容词 suited（合适的），选 suited。",
            family: "suit (v./n.适合/西服) | suited (adj.合适的) | suiting (v-ing/动名词，适合) | suits (v.第三人称单数/n.复数)。",
            details: "the lawnmower is perfectly ________ to small lawns 中空格作表语说明割草机的适用性；现在分词 suiting 虽可进入该位置，但 suit 是及物动词，其后需要作宾语的名词而非 to 短语，动词原形和第三人称单数也不能作补语。maneuverable 意为“操纵灵活的”，lawnmower 意为“除草机”。",
            cn: "这款除草机操作简单、轻巧灵活、动力强劲，非常适合 2000 平方英尺以下的小草坪。",
            jp: "この芝刈り機は扱いやすく、軽くて操作性に優れ、パワフルで、2,000平方フィートまでの小さな芝生に最適（suited）です。"
        }
    },
    // [0168]
    {
        id: 18,
        target: "consequently",
        category: "本番",
        stem: "Japanese cuisine has received a lot of attention in the last 10 years, and ________ has gained popularity all over the world.",
        options: ["consequent", "consequently", "consequence", "consequences"],
        correct: "consequently",
        explanations: {
            guide: "and 后省略了与前句相同的主语，空格修饰谓语 has gained 并表示因果，需要副词 consequently（因此），选 consequently。",
            family: "consequent (adj.随之发生的) | consequently (adv.因此) | consequence (n.结果) | consequences (n.复数，结果)。",
            details: "Japanese cuisine has received..., and ________ has gained popularity 中 and 连接两个谓语，第二个谓语的主语仍是 Japanese cuisine 并被省略，空格只能是修饰 has gained 的副词；若填名词作主语则句意不通，形容词也不能修饰谓语。",
            cn: "日本料理在过去 10 年中受到了极大的关注，并且风靡全球。",
            jp: "日本料理は過去10年間で大きな注目を集め、その結果（consequently）世界中で人気を博しています。"
        }
    },
    // [0169]
    {
        id: 19,
        target: "assistance",
        category: "本番",
        stem: "Should you require ________ with your selection of tools, please talk to one of our experienced advisors.",
        options: ["assist", "assisted", "assistance", "assists"],
        correct: "assistance",
        explanations: {
            guide: "空格作及物动词 require 的宾语，需要名词 assistance（帮助），选 assistance。",
            family: "assist (v./n.帮助/助攻) | assisted (v-ed过去式/过去分词) | assistance (n.帮助) | assists (v.第三人称单数/n.复数)。",
            details: "Should you require ________ with your selection 中 require 缺宾语，必须是名词；动词 assist 作名词时指体育方面的“助攻”，与句意不符，过去式和第三人称单数也不能作宾语。句首的 Should you... 是省略条件从句引导词 if 后的倒装形式，相当于 If you should require assistance...，should 出现在主语之前。",
            cn: "如果你选择工具时需要帮助，那么请咨询我们经验丰富的顾问。",
            jp: "工具の選択に援助（assistance）が必要な場合は、経験豊富なアドバイザーにご相談ください。"
        }
    },
    // [0170]
    {
        id: 20,
        target: "appealing",
        category: "本番",
        stem: "Not only does the new sedan have an ________ design, but it also offers its passengers more luggage room.",
        options: ["appeal", "appealed", "appealing", "appealingly"],
        correct: "appealing",
        explanations: {
            guide: "冠词和名词之间的空格应填形容词 appealing（有吸引力的），选 appealing。",
            family: "appeal (v./n.申诉) | appealed (v-ed过去式/过去分词) | appealing (adj.有吸引力的) | appealingly (adv.有吸引力地)。",
            details: "have an ________ design 中 design 是宾语中心词，空格作定语；动词或名词 appeal 和副词不能修饰 design，过去分词 appealed 需像 a design appealed to X 那样后置修饰名词。not only ... but also ... 是固定搭配，not only 位于句首时其后部分倒装。",
            cn: "这款新型轿车不仅在设计上很吸引人，而且为乘客提供了更多存放行李的空间。",
            jp: "この新型セダンは魅力的な（appealing）デザインであるだけでなく、乗客により広い荷物スペースも提供します。"
        }
    }
];
