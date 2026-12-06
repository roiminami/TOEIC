// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1021-1030.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "all sales are final",
        pos: "短",
        ipa: "/ɔːl seɪlz ɑːr ˈfaɪnl/",
        cn: "一经售出概不退换，所有销售均为最终交易",
        jp: "返品・交換不可、すべての販売は最終確定",
        family: "final sale / non-refundable",
        tips: "零售清仓与退换货政策高频：Clearance items are marked down, and all sales are final.（清仓商品降价出售，一经售出概不退换。）",
        desc: "All sales are final on clearance items."
    },
    {
        word: "along with",
        pos: "短",
        ipa: "/əˈlɔːŋ wɪð/",
        cn: "连同，随同，以及（注意就远原则主谓一致）",
        jp: "〜と一緒に、〜に加えて",
        family: "together with / accompanied by",
        tips: "商务信函附件与语法主谓一致必考：The manager, along with her assistants, is attending...（主语为单数 manager，谓语用单数）。",
        desc: "Please send the invoice along with your receipt."
    },
    {
        word: "among other things",
        pos: "短",
        ipa: "/əˈmʌŋ ˈʌðər θɪŋz/",
        cn: "除其他外，其中包括（用于列举部分重点）",
        jp: "とりわけ、他の事柄に加えて、中でも",
        family: "among others / in addition to",
        tips: "新闻报道与会议纪要高频：The agenda covers, among other things, budget cuts.（议程除其他事项外，还涵盖预算削减。）",
        desc: "The seminar covers, among other things, tax law."
    },
    {
        word: "an array of",
        pos: "短",
        ipa: "/ən əˈreɪ əv/",
        cn: "一系列，大批，各种各样的",
        jp: "ずらりと並んだ〜、多数の〜、多種多様な〜",
        family: "a wide array of / a vast array of",
        tips: "产品目录与展会宣传高频：a wide array of products/services/options（各种各样的产品/服务/选择）。",
        desc: "The store offers a wide array of electronics."
    },
    {
        word: "as a token of appreciation",
        pos: "短",
        ipa: "/æz ə ˈtoʊkən əv əˌpriːʃiˈeɪʃn/",
        cn: "作为感谢的表示，聊表谢意",
        jp: "感謝の印として",
        family: "token of gratitude / appreciative",
        tips: "客户答谢与员工福利信函高频：As a token of appreciation, please accept this gift card.（作为感谢的表示，请收下这张礼品卡。）",
        desc: "Accept this gift as a token of appreciation."
    },
    {
        word: "as early as",
        pos: "短",
        ipa: "/æz ˈɜːrli æz/",
        cn: "早在……时候，最早在……（强调时间之早）",
        jp: "早ければ〜にも、すでに〜から",
        family: "as late as / as soon as",
        tips: "项目上线与产品发售预告高频：available as early as next Monday（最早下周一即可供应/上线）。",
        desc: "The new model launches as early as Friday."
    },
    {
        word: "as of",
        pos: "短",
        ipa: "/æz əv/",
        cn: "自……起，截至……（后接具体日期或时间点）",
        jp: "〜付で、〜現在で",
        family: "effective as of / as of yet",
        tips: "人事任命与政策生效日期必考：effective as of October 1（自10月1日起生效），as of today（截至今日）。",
        desc: "The new policy takes effect as of Monday."
    },
    {
        word: "asking price",
        pos: "短",
        ipa: "/ˈæskɪŋ praɪs/",
        cn: "要价，开价，标价（卖方最初提出的价格）",
        jp: "言い値、希望販売価格、提示価格",
        family: "list price / retail price / selling price",
        tips: "商业地产与并购谈判高频：below/above the asking price（低于/高于要价），accept the full asking price（接受全额要价）。",
        desc: "The buyer accepted the seller's asking price."
    },
    {
        word: "assembly line",
        pos: "短",
        ipa: "/əˈsembli laɪn/",
        cn: "装配线，流水线",
        jp: "組み立てライン、流れ作業",
        family: "assemble / assembly plant / production line",
        tips: "制造业与工业自动化高频：automated assembly line（自动化装配线），work on the assembly line（在流水线上工作）。",
        desc: "Robots now operate on the assembly line."
    },
    {
        word: "at all times",
        pos: "短",
        ipa: "/æt ɔːl taɪmz/",
        cn: "始终，一直，在任何时候",
        jp: "常に、いつでも、いかなる時も",
        family: "at times / at any time",
        tips: "安全规程与门禁制度必考：wear safety goggles at all times（始终佩戴护目镜），keep ID badges visible at all times（始终保持工牌可见）。",
        desc: "Visitors must wear helmets at all times."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "as of",
        category: "简单",
        stem: "Please be advised that Ms. Takahashi will assume the role of Regional Director ________ November 1.",
        options: ["as of", "as early as", "along with", "at all times"],
        correct: "as of",
        explanations: {
            guide: "政策与人事生效日期介词短语考点。assume the role of Regional Director ________ November 1 结合高桥女士将“自11月1日起”担任区域总监，选 as of。",
            family: "as of (自……起/截至……) | as early as (早在……) | along with (连同) | at all times (始终)。",
            details: "as of + 具体日期 属于TOEIC商务通知与人事任命公告极高频固定搭配，表示某一新状态或规定正式生效的时间点。",
            cn: "敬请知悉，高桥女士将自11月1日起正式担任区域总监一职。",
            jp: "11月1日付で（as of）高橋氏が地域ディレクターに就任することをお知らせいたします。"
        }
    },
    {
        id: 2,
        target: "at all times",
        category: "简单",
        stem: "For security reasons, all laboratory personnel are required to wear their photographic identification badges ________.",
        options: ["at all times", "as of", "as early as", "among other things"],
        correct: "at all times",
        explanations: {
            guide: "企业安全规章固定状语考点。wear their photographic identification badges ________ 结合出于安全原因，所有实验室人员必须“始终/一直”佩戴带照片的身份工牌，选 at all times。",
            family: "at all times (始终/在任何时候) | as of (自……起) | as early as (早在……) | among other things (除其他外)。",
            details: "wear ID badges / safety gear at all times 属于工厂、实验室及办公大楼安全管理制度最高频句末状语。",
            cn: "出于安全原因，所有实验室人员在任何时候都必须佩戴其带照片的身份工牌。",
            jp: "セキュリティ上の理由から、すべての研究室スタッフは常に（at all times）顔写真付きの身分証明書を着用する必要があります。"
        }
    },
    {
        id: 3,
        target: "assembly line",
        category: "简单",
        stem: "The automotive manufacturer installed robotic welding arms along the ________ to increase daily vehicle output.",
        options: ["assembly line", "asking price", "array of", "token of appreciation"],
        correct: "assembly line",
        explanations: {
            guide: "制造业生产设施复合名词考点。installed robotic welding arms along the ________ 结合汽车制造商沿“装配线/流水线”安装了机械焊接臂以提高日产量，选 assembly line。",
            family: "assembly line (n.装配线/流水线) | asking price (n.要价) | array of (一系列) | token of appreciation (感谢的表示)。",
            details: "along the assembly line 属于工业制造与产能升级新闻高频词组。asking price（要价）与机械臂安装场景不符。",
            cn: "该汽车制造商沿装配线安装了机器人焊接臂，以提高每日的汽车产量。",
            jp: "その自動車メーカーは、1日の車両生産台数を増やすために組み立てライン（assembly line）に沿ってロボット溶接アームを設置しました。"
        }
    },
    {
        id: 4,
        target: "an array of",
        category: "简单",
        stem: "The renovated convention center features ________ modern amenities, including high-speed fiber internet and modular breakout rooms.",
        options: ["an array of", "an asking price", "an assembly line", "a token of appreciation"],
        correct: "an array of",
        explanations: {
            guide: "数量与种类修饰短语考点。features ________ modern amenities, including... 结合翻新后的会议中心配备了“一系列/各种各样的”现代化便利设施，选 an array of。",
            family: "an array of (一系列/各种各样的) | an asking price (一个要价) | an assembly line (一条装配线) | a token of appreciation (一份谢意)。",
            details: "an array of + 复数名词（amenities/services/products）属于场馆介绍与产品宣传高频表达。",
            cn: "翻新后的会议中心配备了一系列现代化便利设施，包括高速光纤网络和模块化分组讨论室。",
            jp: "改装されたコンベンションセンターには、高速光ファイバーインターネットやモジュール式の分科会室など、多種多様な（an array of）最新設備が備わっています。"
        }
    },
    {
        id: 5,
        target: "asking price",
        category: "简单",
        stem: "Because commercial real estate in the downtown district is in high demand, the warehouse sold for well above its initial ________.",
        options: ["asking price", "assembly line", "advance notice", "account balance"],
        correct: "asking price",
        explanations: {
            guide: "商业地产交易复合名词考点。sold for well above its initial ________ 结合由于市中心商业地产需求旺盛，该仓库以远高于初始“要价/开价”的价格成交，选 asking price。",
            family: "asking price (n.要价/开价) | assembly line (n.装配线) | advance notice (n.事先通知) | account balance (n.账户余额)。",
            details: "above/below the initial asking price 属于房地产买卖与资产收购高频金融词汇。",
            cn: "由于市中心区的商业地产需求旺盛，该仓库以远高于其初始要价的价格售出。",
            jp: "ダウンタウン地区の商業用不動産の需要が高いため、その倉庫は当初の提示価格・言い値（asking price）を大幅に上回る価格で売却されました。"
        }
    },
    {
        id: 6,
        target: "all sales are final",
        category: "简单",
        stem: "Customers should inspect discounted floor-model appliances carefully before purchasing, as ________ on clearance merchandise.",
        options: ["all sales are final", "as of today", "at all times", "among other things"],
        correct: "all sales are final",
        explanations: {
            guide: "零售退换货条款从句考点。as ________ on clearance merchandise 结合顾客购买打折样品家电前应仔细检查，因为清仓商品“一经售出概不退换”，选 all sales are final。",
            family: "all sales are final (一经售出概不退换) | as of today (截至今日) | at all times (始终) | among other things (除其他外)。",
            details: "all sales are final on clearance items 属于商场促销告示与购物小票必背固定条款，注意连词 as 后需接完整主谓结构。",
            cn: "顾客在购买打折样品家电前应仔细检查，因为清仓商品一经售出概不退换。",
            jp: "クリアランス商品は返品・交換不可（all sales are final）ですので、割引された展示品家電をご購入の際は事前によくお確かめください。"
        }
    },
    {
        id: 7,
        target: "along with",
        category: "中等",
        stem: "Applicants must submit a detailed research proposal ________ two letters of recommendation from former academic advisors.",
        options: ["along with", "as of", "as early as", "at all times"],
        correct: "along with",
        explanations: {
            guide: "复合介词连接并列宾语考点。submit a detailed research proposal ________ two letters of recommendation 结合申请者必须提交一份详细的研究计划书，“连同/随同”两封前学术导师的推荐信，选 along with。",
            family: "along with (连同/随同/以及) | as of (自……起) | as early as (早在……) | at all times (始终)。",
            details: "submit A along with B 属于招聘申请、报销提交及合同邮寄场景核心搭配。",
            cn: "申请者必须提交一份详细的研究计划书，连同两封前学术导师的推荐信。",
            jp: "応募者は、詳細な研究計画書を、以前の指導教官からの推薦状2通と合わせて（along with）提出しなければなりません。"
        }
    },
    {
        id: 8,
        target: "as a token of appreciation",
        category: "中等",
        stem: "________ for your continued loyalty over the past decade, we are pleased to offer you a complimentary upgrade to Platinum status.",
        options: ["As a token of appreciation", "All sales are final", "Ahead of schedule", "As early as"],
        correct: "As a token of appreciation",
        explanations: {
            guide: "客户答谢信函句首状语考点。________ for your continued loyalty over the past decade, we are pleased to offer... 结合“作为对您过去十年持续忠诚的感谢表示”，我们很高兴为您提供免费升级至白金会员，选 As a token of appreciation。",
            family: "As a token of appreciation (作为感谢的表示) | All sales are final (一经售出概不退换) | Ahead of schedule (提前) | As early as (早在)。",
            details: "As a token of appreciation for... 属于商务书信、VIP客户关怀及员工周年纪念信极高频礼貌套语。",
            cn: "为感谢您过去十年来一如既往的忠诚支持，我们很高兴为您提供免费升级至白金会员的礼遇。",
            jp: "過去10年間にわたる変わらぬご愛顧への感謝の印として（As a token of appreciation）、プラチナステータスへの無料アップグレードを進呈いたします。"
        }
    },
    {
        id: 9,
        target: "among other things",
        category: "中等",
        stem: "The quarterly shareholders' report highlights, ________, a 14 percent reduction in logistics expenses and record overseas revenue.",
        options: ["among other things", "at all times", "all sales are final", "as of"],
        correct: "among other things",
        explanations: {
            guide: "插入语列举重点短语考点。highlights, ________, a 14 percent reduction... 结合季度股东报告“除其他事项外”重点强调了物流费用降低14%以及创纪录的海外营收，选 among other things。",
            family: "among other things (除其他外/其中包括) | at all times (始终) | all sales are final (一经售出概不退换) | as of (自……起)。",
            details: "among other things 常置于双逗号之间作插入语，用于从众多内容中挑出几项代表性要点进行说明。",
            cn: "季度股东报告除其他事项外，重点强调了物流费用降低14%以及创纪录的海外营收。",
            jp: "四半期株主報告書では、とりわけ（among other things）、物流コストの14%削減と過去最高の海外収益が強調されています。"
        }
    },
    {
        id: 10,
        target: "as early as",
        category: "中等",
        stem: "According to the software engineering team, the beta version of the mobile payment application could be ready for testing ________ next Wednesday.",
        options: ["as early as", "as of", "along with", "at all times"],
        correct: "as early as",
        explanations: {
            guide: "强调时间之早的副词短语考点。could be ready for testing ________ next Wednesday 结合据软件工程团队透露，移动支付应用测试版“最早在”下周三即可准备好进行测试，选 as early as。",
            family: "as early as (早在……/最早在……) | as of (自……起/截至……) | along with (连同) | at all times (始终)。",
            details: "could/will be ready as early as + 将来时间点，突出进度快、比预期更早达成，区别于纯客观陈述生效日的 as of。",
            cn: "据软件工程团队透露，这款移动支付应用程序的测试版最早在下周三即可准备好进行测试。",
            jp: "ソフトウェアエンジニアリングチームによると、モバイル決済アプリケーションのベータ版は、早ければ（as early as）来週の水曜日にもテストの準備が整う可能性があります。"
        }
    },
    {
        id: 11,
        target: "assembly line",
        category: "中等",
        stem: "Production supervisors conduct hourly quality inspections at the end of the ________ to detect any defective electronic components.",
        options: ["assembly line", "asking price", "array of", "token of appreciation"],
        correct: "assembly line",
        explanations: {
            guide: "工厂质检位置名词考点。at the end of the ________ to detect any defective electronic components 结合生产主管在“装配线/流水线”末端每小时进行一次质量检查以发现任何有缺陷的电子元件，选 assembly line。",
            family: "assembly line (n.装配线/流水线) | asking price (n.要价) | array of (一系列) | token of appreciation (感谢的表示)。",
            details: "at the end of the assembly line 属于制造工厂运营与质量控制高频场景表达。",
            cn: "生产主管每小时在装配线末端进行一次质量检查，以检测出任何有缺陷的电子元件。",
            jp: "生産監督者は、欠陥のある電子部品を検出するために、組み立てライン（assembly line）の最後尾で1時間ごとに品質検査を実施しています。"
        }
    },
    {
        id: 12,
        target: "asking price",
        category: "中等",
        stem: "After reviewing independent property appraisals, the acquisition committee decided to negotiate a 10 percent discount off the seller's ________.",
        options: ["asking price", "assembly line", "advance notice", "all sales are final"],
        correct: "asking price",
        explanations: {
            guide: "商业并购议价名词考点。negotiate a 10 percent discount off the seller's ________ 结合在审阅独立房产评估报告后，收购委员会决定在卖方“要价/开价”基础上协商10%的折扣，选 asking price。",
            family: "asking price (n.要价/开价) | assembly line (n.装配线) | advance notice (n.事先通知) | all sales are final (一经售出概不退换)。",
            details: "negotiate a discount off the asking price 属于资产收购与商业谈判地道表达。",
            cn: "在审阅独立房产评估报告后，收购委员会决定在卖方要价的基础上协商争取10%的折扣。",
            jp: "独立した不動産鑑定評価を確認した後、買収委員会は売り手の提示価格・希望販売価格（asking price）から10%の割引を交渉することを決定しました。"
        }
    },
    {
        id: 13,
        target: "along with",
        category: "困难",
        stem: "The chief financial officer, along with three senior auditors from the external firm, ________ scheduled to review the merger documents tomorrow morning.",
        options: ["is", "are", "were", "have been"],
        correct: "is",
        explanations: {
            guide: "along with 主谓一致（就远原则）高阶语法考点。The chief financial officer, along with three senior auditors..., ________ scheduled... 结构中，真正的主语是单数名词 The chief financial officer，插入语 along with three senior auditors 不影响主语单复数，且句末 tomorrow morning 表明为一般现在时表将来安排，选单数谓语动词 is。",
            family: "is (单数现在时谓语) | are (复数现在时谓语) | were (复数过去时谓语) | have been (复数现在完成时谓语)。",
            details: "A, along with B, + 单数谓语（当A为单数时），是TOEIC Part 5 语法必考核心陷阱，考生极易被紧挨着空格的复数名词 auditors 误导而错选 are。",
            cn: "首席财务官连同外部事务所的三名高级审计师定于明天上午审阅并购文件。",
            jp: "最高財務責任者は、外部事務所の3人の上級監査人とともに、明日の朝に合併書類を審査する予定（is scheduled）です。"
        }
    },
    {
        id: 14,
        target: "assembly line",
        category: "困难",
        stem: "All precision optical lenses are carefully ________ in a dust-free cleanroom environment before being packaged for international export.",
        options: ["assembled", "assembly", "assembling", "assembler"],
        correct: "assembled",
        explanations: {
            guide: "同根词被动语态过去分词考点。All precision optical lenses are carefully ________ in a dust-free cleanroom 结构中，主语光学镜片与“组装/装配”之间为被动关系，需在助动词 are 和副词 carefully 后填入过去分词构成被动语态，选 assembled。",
            family: "assembled (v-ed组装/装配) | assembly (n.装配/集会) | assembling (v-ing) | assembler (n.装配工/汇编程序)。",
            details: "be carefully assembled 属于精密制造业产品说明高频被动结构。assembly 是名词，不可用于 are carefully ... 的被动语态中。",
            cn: "所有精密光学镜片在包装用于国际出口之前，均在无尘洁净室环境中进行精细组装。",
            jp: "すべての精密光学レンズは、国際輸出用に梱包される前に、ほこりのないクリーンルーム環境で慎重に組み立てられます（are carefully assembled）。"
        }
    },
    {
        id: 15,
        target: "as a token of appreciation",
        category: "困难",
        stem: "Long-term corporate sponsors received custom-engraved crystal plaques in ________ of their generous financial contributions to the symphony orchestra.",
        options: ["appreciation", "appreciative", "appreciatively", "appreciate"],
        correct: "appreciation",
        explanations: {
            guide: "固定介词短语中的抽象名词词性考点。in ________ of their generous financial contributions 结构中，介词 in 与 of 之间必须填入不可数名词构成固定搭配 in appreciation of（为感谢……），选 appreciation。",
            family: "appreciation (n.感谢/感激/赏识) | appreciative (adj.感激的) | appreciatively (adv.感激地) | appreciate (v.感谢/欣赏)。",
            details: "in appreciation of... / as a token of appreciation 属于答谢辞与捐赠表彰高频固定搭配。appreciative 为形容词，不可置于介词 in 和 of 之间。",
            cn: "长期企业赞助商收到了定制雕刻的水晶牌匾，以感谢他们对交响乐团慷慨的资金捐助。",
            jp: "長期的な企業スポンサーには、交響楽団への寛大な資金提供への感謝の意を表して（in appreciation of）、特注の刻印入りクリスタル盾が贈られました。"
        }
    },
    {
        id: 16,
        target: "an array of",
        category: "困难",
        stem: "Hundreds of colorful ceramic tiles were neatly ________ along the lobby wall to form an intricate geometric mosaic.",
        options: ["arrayed", "array", "arraying", "arrays"],
        correct: "arrayed",
        explanations: {
            guide: "熟词僻义动词被动语态考点。Hundreds of colorful ceramic tiles were neatly ________ along the lobby wall 结构中，array 作及物动词意为“排列/布置/陈列”，瓷砖与排列为被动关系，需在 were neatly 后填过去分词，选 arrayed。",
            family: "arrayed (v-ed排列/陈列) | array (n.一系列/阵列；v.排列) | arraying (v-ing) | arrays (n.复数/v-三单)。",
            details: "be neatly arrayed along... 属于建筑装潢与展览陈列高阶表达，考查名词 array（一系列）兼作及物动词“整齐排列”的被动用法。",
            cn: "数百块色彩斑斓的瓷砖沿大堂墙壁整齐排列，构成了一幅精美的几何马赛克图案。",
            jp: "何百枚ものカラフルなセラミックタイルがロビーの壁に沿って整然と並べられ（were neatly arrayed）、複雑な幾何学模様のモザイクを形成していました。"
        }
    },
    {
        id: 17,
        target: "all sales are final",
        category: "困难",
        stem: "Once the architectural blueprint has been ________ approved by the municipal zoning board, no further structural changes can be requested.",
        options: ["finally", "final", "finalize", "finality"],
        correct: "finally",
        explanations: {
            guide: "副词修饰被动语态动词分词考点。has been ________ approved by the municipal zoning board 结构中，助动词 has been 与过去分词 approved 之间需填入副词作状语，表达一旦建筑蓝图获得市政规划委员会“最终”批准，选 finally。",
            family: "finally (adv.最终地/最后) | final (adj.最终的/不可更改的) | finalize (v.最终确定) | finality (n.终局性)。",
            details: "has been finally approved 属于政府审批与项目管理高频被动语态搭配。final 为形容词，不可修饰过去分词 approved。",
            cn: "一旦建筑蓝图获得市政规划委员会的最终批准，便不可再申请任何进一步的结构修改。",
            jp: "建築設計図が市のゾーニング委員会によって最終的に（finally）承認されると、それ以上の構造変更を要求することはできなくなります。"
        }
    },
    {
        id: 18,
        target: "as of",
        category: "困难",
        stem: "________ the end of the third fiscal quarter, our cloud division had surpassed its annual subscriber target by nearly twenty percent.",
        options: ["As of", "Along with", "Among other things", "At all times"],
        correct: "As of",
        explanations: {
            guide: "过去完成时态时间基准点短语考点。________ the end of the third fiscal quarter, our cloud division had surpassed... 结构中，主句使用过去完成时 had surpassed，需要表示“截至”过去某一时间点（第三财季末）的介词短语，选 As of。",
            family: "As of (截至……/自……起) | Along with (连同) | Among other things (除其他外) | At all times (始终)。",
            details: "As of + 过去时间点 + 主句过去完成时（had done），是TOEIC高阶时态与介词搭配的经典组合，表示“截至过去某时，某动作已经完成”。",
            cn: "截至第三财季末，我们的云计算部门已超额完成年度订阅用户目标近百分之二十。",
            jp: "第3会計年度末の時点で（As of）、当社のクラウド部門は年間加入者目標を約20%上回っていました。"
        }
    }
];