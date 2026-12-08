// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1051-1060.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "company retreat",
        pos: "短",
        ipa: "/ˈkʌmpəni rɪˈtriːt/",
        cn: "公司团建活动，企业集体静修/外出研修",
        jp: "社員研修旅行、オフサイトミーティング、社内リトリート",
        family: "retreat / executive retreat / annual retreat",
        tips: "企业文化与团队建设高频：annual company retreat（年度公司团建），organize a weekend company retreat（组织周末团建活动）。",
        desc: "Our annual company retreat takes place next month."
    },
    {
        word: "concession stand",
        pos: "短",
        ipa: "/kənˈseʃn stænd/",
        cn: "（体育场、剧院、游乐园等的）小吃摊，小卖部，特许经营摊位",
        jp: "（劇場・競技場などの）売店、軽食スタンド",
        family: "concession / concessions / snack stand",
        tips: "文娱场馆与赛事服务高频：buy refreshments at the concession stand（在小吃摊购买茶点），operate a concession stand（经营特许售货亭）。",
        desc: "Snacks are available at the lobby concession stand."
    },
    {
        word: "conference call",
        pos: "短",
        ipa: "/ˈkɑːnfərəns kɔːl/",
        cn: "电话会议，多方通话",
        jp: "電話会議、カンファレンスコール",
        family: "video conference / teleconference",
        tips: "跨国办公与远程沟通高频：join/participate in a conference call（参加电话会议），schedule a conference call with overseas clients（安排与海外客户的电话会议）。",
        desc: "We have a conference call with Tokyo at noon."
    },
    {
        word: "construction site",
        pos: "短",
        ipa: "/kənˈstrʌkʃn saɪt/",
        cn: "建筑工地，施工现场",
        jp: "建設現場、工事現場",
        family: "construct / construction / building site",
        tips: "基建工程与安全规范高频：inspect the construction site（视察建筑工地），hard hats required on the construction site（施工现场必须佩戴安全帽）。",
        desc: "All visitors must wear helmets at the construction site."
    },
    {
        word: "cordially invite",
        pos: "短",
        ipa: "/ˈkɔːrdʒəli ɪnˈvaɪt/",
        cn: "诚挚邀请，热情邀请（正式邀请函高频套语）",
        jp: "心よりご招待する、謹んでご案内申し上げる",
        family: "cordial / cordially / invitation",
        tips: "官方请柬与典礼公告必考：You are cordially invited to attend...（诚挚邀请您出席……），cordially invite all members（诚邀全体会员）。",
        desc: "You are cordially invited to our annual gala."
    },
    {
        word: "could use",
        pos: "短",
        ipa: "/kʊd juːz/",
        cn: "需要，正需要，用得着（口语及日常职场表达需求）",
        jp: "〜が必要だ、〜があると助かる",
        family: "could really use / use",
        tips: "Part 2/3 职场对话高频：I could use some help with these boxes.（我正需要有人帮我搬一下这些箱子。）",
        desc: "The warehouse team could use some extra help today."
    },
    {
        word: "currency exchange",
        pos: "短",
        ipa: "/ˈkɜːrənsi ɪksˈtʃeɪndʒ/",
        cn: "货币兑换，外币兑换处",
        jp: "外貨両替、通貨交換",
        family: "foreign currency / exchange rate",
        tips: "国际差旅与金融服务高频：currency exchange counter/desk（外币兑换柜台），check the currency exchange rate（查询货币汇率）。",
        desc: "There is a currency exchange counter near Gate 4."
    },
    {
        word: "customer satisfaction",
        pos: "短",
        ipa: "/ˈkʌstəmər ˌsætɪsˈfækʃn/",
        cn: "客户满意度，顾客满意",
        jp: "顧客満足度",
        family: "satisfy / satisfactory / satisfaction survey",
        tips: "售后服务与市场调研必考：customer satisfaction survey（客户满意度调查），improve/ensure customer satisfaction（提高/确保客户满意度）。",
        desc: "Please complete our brief customer satisfaction survey."
    },
    {
        word: "depend on",
        pos: "短",
        ipa: "/dɪˈpend ɑːn/",
        cn: "取决于，视……而定；依赖，依靠",
        jp: "〜次第である、〜に依存する、〜を当てにする",
        family: "dependent / independent / depending on",
        tips: "报价评估与物流时效高频：Delivery times depend on the destination.（送达时间取决于目的地。）",
        desc: "Shipping rates depend on the package weight."
    },
    {
        word: "dress code",
        pos: "短",
        ipa: "/ˈdres koʊd/",
        cn: "着装要求，着装规定",
        jp: "ドレスコード、服装規定",
        family: "business casual / formal dress code",
        tips: "员工手册与晚宴邀请函高频：strict dress code（严格的着装规定），business casual dress code（商务休闲着装要求）。",
        desc: "The company has a business casual dress code."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "construction site",
        category: "简单",
        stem: "Safety regulations require all engineers and inspectors to wear steel-toed boots and hard hats while visiting the ________.",
        options: ["construction site", "concession stand", "conference call", "currency exchange"],
        correct: "construction site",
        explanations: {
            guide: "工程安全场景名词考点。wear steel-toed boots and hard hats while visiting the ________ 结合安全规章要求所有工程师和检查员在视察“建筑工地”时佩戴安全帽和钢头鞋，选 construction site。",
            family: "construction site (n.建筑工地) | concession stand (n.小吃摊) | conference call (n.电话会议) | currency exchange (n.货币兑换)。",
            details: "construction site 属于土木施工与职场安全规范核心高频词汇。concession stand（小吃摊）与佩戴安全帽无关。",
            cn: "安全法规要求所有工程师和检查员在视察建筑工地时必须穿钢头靴并佩戴安全帽。",
            jp: "安全規則により、すべてのエンジニアと検査官は建設現場（construction site）を訪問する際、つま先に鉄芯の入った靴とヘルメットを着用する必要があります。"
        }
    },
    {
        id: 2,
        target: "conference call",
        category: "简单",
        stem: "Because our regional sales directors are based in four different countries, we hold a weekly ________ every Monday morning.",
        options: ["conference call", "company retreat", "concession stand", "dress code"],
        correct: "conference call",
        explanations: {
            guide: "跨国远程办公复合名词考点。regional sales directors are based in four different countries, we hold a weekly ________ 结合由于区域销售总监分布四个国家，我们每周一上午举行一次“电话会议”，选 conference call。",
            family: "conference call (n.电话会议) | company retreat (n.公司团建) | concession stand (n.小吃摊) | dress code (n.着装规定)。",
            details: "hold a weekly conference call 属于跨国企业日常办公与团队协作高频词组。",
            cn: "由于我们的区域销售总监分驻在四个不同的国家，我们每周一上午都会举行一次电话会议。",
            jp: "当社の地域営業ディレクターは4つの異なる国に拠点を置いているため、毎週月曜日の朝に定例の電話会議（conference call）を行っています。"
        }
    },
    {
        id: 3,
        target: "currency exchange",
        category: "简单",
        stem: "International travelers arriving at Terminal 2 can convert foreign banknotes into local funds at the 24-hour ________ booth.",
        options: ["currency exchange", "customer satisfaction", "construction site", "company retreat"],
        correct: "currency exchange",
        explanations: {
            guide: "机场金融服务复合名词考点。convert foreign banknotes into local funds at the 24-hour ________ booth 结合抵达2号航站楼的国际旅客可在24小时“货币兑换”亭将外币纸币兑换成当地货币，选 currency exchange。",
            family: "currency exchange (n.货币兑换) | customer satisfaction (n.客户满意度) | construction site (n.建筑工地) | company retreat (n.公司团建)。",
            details: "currency exchange booth/counter 属于国际差旅与机场服务指南核心搭配。",
            cn: "抵达2号航站楼的国际旅客可在24小时营业的货币兑换亭将外币现钞兑换成当地货币。",
            jp: "第2ターミナルに到着する海外旅行者は、24時間営業の外貨両替（currency exchange）ブースで外国紙幣を現地通貨に両替できます。"
        }
    },
    {
        id: 4,
        target: "customer satisfaction",
        category: "简单",
        stem: "After speaking with a technical support specialist, clients receive an automated email inviting them to complete a ________ survey.",
        options: ["customer satisfaction", "currency exchange", "dress code", "concession stand"],
        correct: "customer satisfaction",
        explanations: {
            guide: "售后服务调研复合名词考点。inviting them to complete a ________ survey 结合在与技术支持专员通话后，客户会收到邀请填写“客户满意度”调查问卷的自动邮件，选 customer satisfaction。",
            family: "customer satisfaction (n.客户满意度) | currency exchange (n.货币兑换) | dress code (n.着装要求) | concession stand (n.小吃摊)。",
            details: "customer satisfaction survey 属于售后客服与市场调研最高频固定词组。",
            cn: "在与技术支持专员沟通后，客户会收到一封自动发送的电子邮件，邀请他们填写一份客户满意度调查问卷。",
            jp: "テクニカルサポートの担当者と話した後、顧客には顧客満足度（customer satisfaction）調査への回答を案内する自動メールが届きます。"
        }
    },
    {
        id: 5,
        target: "dress code",
        category: "简单",
        stem: "Although the office permits casual attire on Fridays, employees must follow a formal business ________ when meeting with external clients.",
        options: ["dress code", "company retreat", "conference call", "construction site"],
        correct: "dress code",
        explanations: {
            guide: "企业职场着装制度考点。permits casual attire on Fridays, employees must follow a formal business ________ 结合尽管周五允许穿休闲装，但员工会见外部客户时必须遵守正式的商务“着装规定”，选 dress code。",
            family: "dress code (n.着装要求/规定) | company retreat (n.公司团建) | conference call (n.电话会议) | construction site (n.建筑工地)。",
            details: "follow a formal business dress code 属于员工手册与内部通知高频搭配。",
            cn: "尽管办公室允许员工在周五穿休闲装，但在会见外部客户时必须遵守正式的商务着装规定。",
            jp: "オフィスでは金曜日のカジュアルな服装が許可されていますが、外部の顧客と面会する際、従業員はフォーマルなビジネスドレスコード（dress code）に従わなければなりません。"
        }
    },
    {
        id: 6,
        target: "depend on",
        category: "简单",
        stem: "The exact shipping fee for oversized industrial equipment will ________ the total weight and final delivery destination.",
        options: ["depend on", "cordially invite", "could use", "dress code"],
        correct: "depend on",
        explanations: {
            guide: "助动词后接动词短语考点。will ________ the total weight and final delivery destination 结合超大工业设备的确切运费将“取决于”总重量和最终送货目的地，选 depend on。",
            family: "depend on (取决于/视……而定) | cordially invite (诚挚邀请) | could use (需要) | dress code (n.着装规定)。",
            details: "rates/fees depend on... 属于物流报价与商业条款说明核心高频动词短语。",
            cn: "超大件工业设备的具体运费将取决于总重量和最终送货目的地。",
            jp: "大型産業機器の正確な配送料は、総重量と最終的な配送先によって決まります（depend on）。"
        }
    },
    {
        id: 7,
        target: "cordially invite",
        category: "中等",
        stem: "The board of trustees would like to ________ all benefactors and community leaders to the grand opening of the new maritime museum.",
        options: ["cordially invite", "depend on", "could use", "company retreat"],
        correct: "cordially invite",
        explanations: {
            guide: "正式邀请函动词短语考点。would like to ________ all benefactors... to the grand opening 结合董事会谨“诚挚邀请”所有捐赠人和社区领袖出席新海事博物馆的盛大开幕式，选 cordially invite。",
            family: "cordially invite (诚挚邀请) | depend on (取决于) | could use (需要) | company retreat (n.公司团建)。",
            details: "cordially invite sb. to... 属于官方请柬、酒会通知及典礼公告最高频礼貌搭配。",
            cn: "董事会谨诚挚邀请所有捐赠人和社区领袖出席新海事博物馆的盛大开幕典礼。",
            jp: "理事会は、すべての支援者および地域のリーダーの皆様を、新しい海洋博物館のグランドオープンに心よりご招待（cordially invite）申し上げます。"
        }
    },
    {
        id: 8,
        target: "company retreat",
        category: "中等",
        stem: "Human resources has booked a lakeside mountain resort for next month's annual ________ to foster cross-departmental teamwork.",
        options: ["company retreat", "concession stand", "construction site", "currency exchange"],
        correct: "company retreat",
        explanations: {
            guide: "企业团队建设活动复合名词考点。booked a lakeside mountain resort for next month's annual ________ to foster cross-departmental teamwork 结合人力资源部已预订了一家湖畔山间度假村用于下个月的年度“公司团建活动”以促进跨部门团队合作，选 company retreat。",
            family: "company retreat (n.公司团建活动/集体研修) | concession stand (n.小吃摊) | construction site (n.建筑工地) | currency exchange (n.货币兑换)。",
            details: "annual company retreat 属于企业内部通知与HR活动安排高频词组。",
            cn: "人力资源部已预订了一家湖畔山间度假村，用于举办下个月的年度公司团建活动，以促进跨部门团队协作。",
            jp: "人事部は、部門間のチームワークを促進するため、来月の年次社員研修旅行（company retreat）の会場として湖畔の山岳リゾートを予約しました。"
        }
    },
    {
        id: 9,
        target: "concession stand",
        category: "中等",
        stem: "During the twenty-minute intermission, theatergoers can purchase bottled water, coffee, and pastries at the mezzanine ________.",
        options: ["concession stand", "construction site", "currency exchange", "conference call"],
        correct: "concession stand",
        explanations: {
            guide: "剧场餐饮售卖点名词考点。purchase bottled water, coffee, and pastries at the mezzanine ________ 结合在二十分钟的中场休息期间，观众可在夹层的“小吃摊/小卖部”购买瓶装水、咖啡和糕点，选 concession stand。",
            family: "concession stand (n.小吃摊/小卖部) | construction site (n.建筑工地) | currency exchange (n.货币兑换) | conference call (n.电话会议)。",
            details: "at the concession stand 属于剧院、音乐厅及体育馆场馆服务广播高频词组。",
            cn: "在二十分钟的中场休息期间，观众可以在夹层的小吃摊购买瓶装水、咖啡和糕点。",
            jp: "20分間の休憩時間中、観劇客は中2階の売店（concession stand）でボトルウォーター、コーヒー、ペストリーを購入できます。"
        }
    },
    {
        id: 10,
        target: "could use",
        category: "中等",
        stem: "With three major product launches scheduled this quarter, the graphic design team ________ an additional freelance illustrator.",
        options: ["could use", "depend on", "cordially invite", "dress code"],
        correct: "could use",
        explanations: {
            guide: "职场人员需求动词短语考点。With three major product launches scheduled this quarter, the graphic design team ________ an additional freelance illustrator 结合本季度有三款主要产品计划发布，平面设计团队“正需要/用得着”一名额外的自由插画师，选 could use。",
            family: "could use (需要/正需要) | depend on (取决于，主语为单数团队时一般现在时需加 s) | cordially invite (诚挚邀请) | dress code (n.着装规定)。",
            details: "sb./a team could use sth. 属于TOEIC职场邮件与对话中地道表达“急需某物/某人协助”的高频短语。",
            cn: "鉴于本季度安排了三款主要产品的发布，平面设计团队正需要一名额外的自由插画师。",
            jp: "今四半期に3つの主要製品の発売が予定されているため、グラフィックデザインチームは追加のフリーランスイラストレーターを1名必要としています（could use）。"
        }
    },
    {
        id: 11,
        target: "depend on",
        category: "中等",
        stem: "Whether the outdoor architectural tour proceeds on Saturday morning will largely ________ the regional weather forecast.",
        options: ["depend on", "could use", "cordially invite", "company retreat"],
        correct: "depend on",
        explanations: {
            guide: "主语从句搭配动词短语考点。Whether the outdoor architectural tour proceeds... will largely ________ the regional weather forecast 结合周六上午的户外建筑导览活动是否照常进行将很大程度上“取决于”地区天气预报，选 depend on。",
            family: "depend on (取决于/视……而定) | could use (需要) | cordially invite (诚挚邀请) | company retreat (n.公司团建)。",
            details: "will largely depend on... 属于活动通知与应急预案说明高频搭配。",
            cn: "周六上午的户外建筑导览活动是否照常进行，将在很大程度上取决于当地的天气预报。",
            jp: "土曜日の朝の屋外建築ツアーが予定通り実施されるかどうかは、地域の天気予報に大きく左右されます（depend on）。"
        }
    },
    {
        id: 12,
        target: "customer satisfaction",
        category: "中等",
        stem: "By streamlining its online return policy and offering instant refunds, the retailer boosted ________ scores by eighteen percent.",
        options: ["customer satisfaction", "currency exchange", "construction site", "concession stand"],
        correct: "customer satisfaction",
        explanations: {
            guide: "零售绩效指标复合名词考点。boosted ________ scores by eighteen percent 结合通过精简在线退货政策并提供即时退款，该零售商将“客户满意度”评分提高了百分之十八，选 customer satisfaction。",
            family: "customer satisfaction (n.客户满意度) | currency exchange (n.货币兑换) | construction site (n.建筑工地) | concession stand (n.小吃摊)。",
            details: "boost customer satisfaction scores 属于企业年度报告与服务质量改进新闻高频搭配。",
            cn: "通过简化在线退货政策并提供即时退款，该零售商将客户满意度评分提高了百分之十八。",
            jp: "オンライン返品ポリシーを合理化し即時返金を提供することで、その小売業者は顧客満足度（customer satisfaction）スコアを18%向上させました。"
        }
    },
    {
        id: 13,
        target: "cordially invite",
        category: "困难",
        stem: "We have received an official ________ from the chamber of commerce to deliver a keynote speech at next month's economic forum.",
        options: ["invitation", "invite", "invited", "inviting"],
        correct: "invitation",
        explanations: {
            guide: "同根词单数名词词性考点。received an official ________ from the chamber of commerce 结构中，不定冠词 an 与形容词 official 提示后接单数可数名词作宾语，表达我们已收到商会发来的正式“邀请函”，选 invitation。",
            family: "invitation (n.邀请/请柬) | invite (v.邀请) | invited (v-ed过去式/分词) | inviting (v-ing/adj.诱人的)。",
            details: "receive an official invitation from... 属于商务礼仪与活动通告高频搭配。invite 为动词原形，不能跟在 an official 后面作名词中心词。",
            cn: "我们已收到商会发来的正式邀请函，请我们在下个月的经济论坛上发表主旨演讲。",
            jp: "来月の経済フォーラムで基調講演を行うよう、商工会議所から公式の招待状（invitation）を受け取りました。"
        }
    },
    {
        id: 14,
        target: "depend on",
        category: "困难",
        stem: "Our logistics partners provide ________, same-day freight delivery even during severe winter weather conditions.",
        options: ["dependable", "depend", "dependence", "dependably"],
        correct: "dependable",
        explanations: {
            guide: "同根词前置定语形容词考点。provide ________, same-day freight delivery 结构中，需要形容词修饰名词短语 freight delivery，表达我们的物流合作伙伴即使在恶劣冬季天气下也能提供“可靠的/值得信赖的”当日货运配送，选 dependable。",
            family: "dependable (adj.可靠的/可信赖的) | depend (v.依靠/取决于) | dependence (n.依赖/信任) | dependably (adv.可靠地)。",
            details: "dependable delivery/service 属于物流企业宣传与供应商评估核心高频词汇。dependence 是名词，dependably 是副词，均不可直接作名词短语的前置定语。",
            cn: "即使在恶劣的冬季天气条件下，我们的物流合作伙伴也能提供可靠的当日货运配送服务。",
            jp: "当社の物流パートナーは、厳しい冬の天候下であっても信頼できる（dependable）当日貨物配送を提供しています。"
        }
    },
    {
        id: 15,
        target: "customer satisfaction",
        category: "困难",
        stem: "All warranty repair work must be completed ________ before the regional quality inspector signs off on the final invoice.",
        options: ["satisfactorily", "satisfactory", "satisfaction", "satisfy"],
        correct: "satisfactorily",
        explanations: {
            guide: "同根词副词修饰被动语态动词分词考点。must be completed ________ 结构中，句末需要副词修饰被动语态动词 must be completed，表达所有保修维修工作必须“令人满意地/合格地”完成后区域质量检查员才能签字确认最终发票，选 satisfactorily。",
            family: "satisfactorily (adv.令人满意地/圆满地) | satisfactory (adj.令人满意的) | satisfaction (n.满意) | satisfy (v.使满意)。",
            details: "be completed satisfactorily 属于工程验收与售后质检高阶动副搭配。satisfactory 为形容词，satisfaction 为名词，均不可修饰动词分词 completed。",
            cn: "在区域质量检查员签署最终发票之前，所有保修维修工作都必须令人满意地完成。",
            jp: "地域の品質検査官が最終請求書に承認サインをする前に、すべての保証修理作業が満足のいく形で（satisfactorily）完了していなければなりません。"
        }
    },
    {
        id: 16,
        target: "construction site",
        category: "困难",
        stem: "The newly ________ solar power plant is expected to supply clean electricity to over 40,000 residential households.",
        options: ["constructed", "construction", "construct", "constructive"],
        correct: "constructed",
        explanations: {
            guide: "同根词副词修饰过去分词作前置定语考点。The newly ________ solar power plant 结构中，副词 newly 后接过去分词修饰名词 solar power plant，表达“新建成的”太阳能发电厂预计将为四万多户家庭提供清洁电力，选 constructed。",
            family: "constructed (v-ed建造/修建) | construction (n.建设/施工) | construct (v.建造) | constructive (adj.建设性的)。",
            details: "the newly constructed plant/facility 属于基建新闻稿最高频搭配。construction 是名词，constructive 意为“建设性的（意见/批评）”，不可修饰发电厂实体。",
            cn: "新建成的太阳能发电厂预计将为超过四万户居民家庭提供清洁电力。",
            jp: "新しく建設された（constructed）太陽光発電所は、4万世帯以上の一般家庭にクリーンな電力を供給する見込みです。"
        }
    },
    {
        id: 17,
        target: "concession stand",
        category: "困难",
        stem: "After protracted union negotiations, management agreed to make several wage ________ to prevent a factory-wide strike.",
        options: ["concessions", "concede", "concessive", "conceding"],
        correct: "concessions",
        explanations: {
            guide: "熟词僻义复数名词考点。agreed to make several wage ________ to prevent a factory-wide strike 结构中，make concessions 为劳资谈判与商业并购核心固定搭配，意为“作出让步/妥协”，表达经过漫长的工会谈判后管理层同意在薪资方面作出若干“让步”以避免全厂罢工，选 concessions。",
            family: "concessions (n.让步/特许经营权复数) | concede (v.让步/承认) | concessive (adj.让步的) | conceding (v-ing)。",
            details: "make wage/price concessions 属于TOEIC劳资纠纷与商务谈判高阶核心表达，考查 concession stand（特许小吃摊）中核心词 concession 兼作“让步/妥协”的另一大高频考义。",
            cn: "经过漫长的工会谈判后，管理层同意在薪资方面作出若干让步，以防止发生全厂罢工。",
            jp: "長引いた労働組合との交渉の末、経営陣は工場全体のストライキを防ぐため、賃金面でいくつかの譲歩（concessions）を行うことに合意しました。"
        }
    },
    {
        id: 18,
        target: "currency exchange",
        category: "困难",
        stem: "The retail chain allows customers to ________ unopened merchandise for store credit or an item of equal value within thirty days.",
        options: ["exchange", "exchanged", "exchanging", "exchanges"],
        correct: "exchange",
        explanations: {
            guide: "及物动词原形固定搭配考点。allows customers to ________ unopened merchandise for store credit 结构中，allow sb. to do sth. 提示后接动词原形，exchange A for B 意为“用A换取B”，表达该零售连锁店允许顾客在三十天内将未拆封商品“调换/兑换”为店内积分或等值商品，选 exchange。",
            family: "exchange (v.调换/兑换；n.交换/兑换) | exchanged (v-ed过去式/分词) | exchanging (v-ing) | exchanges (v-三单/n.复数)。",
            details: "exchange merchandise for store credit 属于零售退换货政策说明高频搭配，考查 currency exchange 中 exchange 作及物动词的用法。",
            cn: "该零售连锁店允许顾客在三十天内将未拆封的商品调换为店内消费积分或同等价值的商品。",
            jp: "その小売チェーンでは、顧客が30日以内であれば未開封の商品をストアクレジットまたは同等の価値のある商品と交換する（exchange）ことを認めています。"
        }
    }
];