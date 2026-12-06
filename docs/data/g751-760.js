// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data991-1000.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "botanical",
        pos: "形/名",
        ipa: "/bəˈtænɪkl/",
        cn: "植物学的，植物的；植物性药材/护肤成分",
        jp: "植物学の、植物性の；植物由来成分",
        family: "botany / botanist / botanically",
        tips: "环保旅游与日化成分高频：botanical garden（植物园），botanical extracts/ingredients（植物提取物/成分）。",
        desc: "We visited the city botanical garden."
    },
    {
        word: "simplify",
        pos: "動",
        ipa: "/ˈsɪmplɪfaɪ/",
        cn: "简化，使简易，精简（流程）",
        jp: "簡素化する、単純化する、分かりやすくする",
        family: "simplified / simplifying / simplification",
        tips: "流程优化与IT系统升级高频：simplify the application process（简化申请流程），simplify billing procedures（简化账单手续）。",
        desc: "The new software will simplify billing."
    },
    {
        word: "compliment",
        pos: "名/動",
        ipa: "/ˈkɑːmplɪmənt/",
        cn: "赞美，称赞，恭维；赞扬（注意区分 complement 补充）",
        jp: "賛辞、褒め言葉、お世辞；褒める",
        family: "complimentary / complimented / compliments",
        tips: "客户服务与酒店航空高频：pay a compliment to（称赞……），complimentary breakfast/upgrade（免费赠送的早餐/升舱）。",
        desc: "Guests complimented the attentive hotel staff."
    },
    {
        word: "premier",
        pos: "形/名",
        ipa: "/prɪˈmɪr/",
        cn: "首屈一指的，顶尖的，首要的；总理，首相",
        jp: "第一位の、最高級の、主要な；首相",
        family: "premiere / premiered / premieres",
        tips: "品牌定位与行业领军高频：premier destination/provider（首选目的地/顶尖供应商），world's premier conference（世界顶尖会议）。",
        desc: "It is a premier consulting firm."
    },
    {
        word: "bid",
        pos: "名/動",
        ipa: "/bɪd/",
        cn: "投标，出价，竞标；企图，努力争取",
        jp: "入札、値付け、試み；入札する",
        family: "bidding / bidder / bids",
        tips: "工程招标与商业并购高频：submit a competitive bid（提交有竞争力的标书），win/lose a bid（中标/落标），in a bid to（为了/企图……）。",
        desc: "Our firm submitted the lowest bid."
    },
    {
        word: "duration",
        pos: "名",
        ipa: "/duˈreɪʃn/",
        cn: "持续时间，期间，有效期",
        jp: "持続時間、期間、存続期間",
        family: "durable / durability / during",
        tips: "合同条款与交通公告高频：for the duration of（在……整个期间），the duration of the contract/flight（合同期/航程时间）。",
        desc: "Keep seatbelts fastened for the flight duration."
    },
    {
        word: "tuition",
        pos: "名",
        ipa: "/tuˈɪʃn/",
        cn: "学费，教学，讲授",
        jp: "授業料、学費、指導",
        family: "tutor / tutorial / tuition-free",
        tips: "企业员工福利与教育培训高频：tuition reimbursement/assistance（学费报销/资助计划），pay tuition fees（缴纳学费）。",
        desc: "The company offers tuition reimbursement."
    },
    {
        word: "wholesale",
        pos: "名/形/副",
        ipa: "/ˈhoʊlseɪl/",
        cn: "批发；批发的，大规模的；以批发方式",
        jp: "卸売、大量販売；卸売の；卸値で",
        family: "wholesaler / wholesaling / wholesales",
        tips: "供应链与B2B贸易高频：at wholesale prices（以批发价），wholesale distributor/supplier（批发分销商/供应商）。",
        desc: "We buy raw materials at wholesale prices."
    },
    {
        word: "ongoing",
        pos: "形",
        ipa: "/ˈɑːnɡoʊɪŋ/",
        cn: "持续存在的，进行中的，不间断的",
        jp: "進行中の、継続的な、絶え間ない",
        family: "go on / going",
        tips: "项目管理与售后支持高频：ongoing maintenance/support（持续维护/支持），ongoing negotiations/investigation（正在进行的谈判/调查）。",
        desc: "The system requires ongoing technical maintenance."
    },
    {
        word: "blueprint",
        pos: "名/動",
        ipa: "/ˈbluːprɪnt/",
        cn: "蓝图，设计图，行动计划；制定蓝图",
        jp: "青写真、設計図、詳細な計画",
        family: "blueprints / blueprinted / blueprinting",
        tips: "建筑工程与战略规划高频：architectural blueprints（建筑设计蓝图），a blueprint for economic recovery（经济复苏蓝图）。",
        desc: "The architect reviewed the building blueprints."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "simplify",
        category: "简单",
        stem: "The human resources department upgraded its online portal to ________ the onboarding process for newly hired employees.",
        options: ["simplify", "compliment", "bid", "botanical"],
        correct: "simplify",
        explanations: {
            guide: "流程优化动词不定式考点。to ________ the onboarding process 结合人力资源部升级线上门户以“简化”新员工入职流程，选 simplify。",
            family: "simplify (v.简化/精简) | compliment (v.赞美/n.称赞) | bid (v./n.投标/出价) | botanical (adj.植物学的)。",
            details: "simplify the process 属于职场IT与行政管理核心高频搭配。compliment（赞美）与入职流程逻辑不符，botanical 是形容词。",
            cn: "人力资源部升级了其在线门户网站，以简化新入职员工的入职办理流程。",
            jp: "人事部は、新規採用従業員の入社手続き（オンボーディングプロセス）を簡素化する（simplify）ためにオンラインポータルをアップグレードしました。"
        }
    },
    {
        id: 2,
        target: "premier",
        category: "简单",
        stem: "Vanguard Logistics is widely recognized as the region's ________ provider of temperature-controlled freight solutions.",
        options: ["premier", "ongoing", "botanical", "wholesale"],
        correct: "premier",
        explanations: {
            guide: "企业品牌定位修饰形容词。the region's ________ provider 结合先锋物流被公认为该地区“首屈一指的/顶尖的”温控货运方案供应商，选 premier。",
            family: "premier (adj.首屈一指的/顶尖的) | ongoing (adj.进行中的) | botanical (adj.植物学的) | wholesale (adj./n.批发的)。",
            details: "premier provider 属于商业介绍与广告宣传高频搭配，意为顶尖供应商。ongoing（持续进行中的）无法体现行业领军地位。",
            cn: "先锋物流被广泛公认为该地区首屈一指的温控货运解决方案供应商。",
            jp: "バンガード・ロジスティクスは、温度管理された貨物輸送ソリューションにおける地域最高の（premier）プロバイダーとして広く認められています。"
        }
    },
    {
        id: 3,
        target: "duration",
        category: "简单",
        stem: "Temporary visitor badges must be worn visibly on the lapel for the entire ________ of your stay at the research facility.",
        options: ["duration", "blueprint", "tuition", "bid"],
        correct: "duration",
        explanations: {
            guide: "固定介词短语搭配考点。for the entire ________ of your stay 结合访客在科研机构停留的“整个期间”必须佩戴临时访客证，选 duration。",
            family: "duration (n.持续时间/期间) | blueprint (n.蓝图/设计图) | tuition (n.学费) | bid (n.投标/出价)。",
            details: "for the duration of... 属于TOEIC阅读与听力必考固定搭配，意为“在……整个期间”。blueprint（蓝图）与 tuition（学费）均不表时间跨度。",
            cn: "在研究机构停留的整个期间，临时访客证必须明显地佩戴在翻领上。",
            jp: "研究施設に滞在する全期間（duration）を通じて、一時訪問者バッジを襟元に目立つように着用しなければなりません。"
        }
    },
    {
        id: 4,
        target: "tuition",
        category: "简单",
        stem: "Full-time staff members who complete job-related university courses are eligible for annual ________ reimbursement.",
        options: ["tuition", "wholesale", "blueprint", "duration"],
        correct: "tuition",
        explanations: {
            guide: "企业员工福利复合名词考点。annual ________ reimbursement 结合全职员工完成与工作相关的大学课程后可申请年度“学费”报销，选 tuition。",
            family: "tuition (n.学费/教学) | wholesale (n./adj.批发) | blueprint (n.蓝图) | duration (n.持续时间)。",
            details: "tuition reimbursement 属于公司福利制度极高频专有名词，意为学费报销。wholesale（批发）与大学课程费用无关。",
            cn: "完成与工作相关的大学课程的全职员工有资格获得年度学费报销。",
            jp: "業務に関連する大学のコースを修了したフルタイムのスタッフは、年間の授業料（tuition）払い戻しの対象となります。"
        }
    },
    {
        id: 5,
        target: "wholesale",
        category: "简单",
        stem: "By purchasing packaging supplies directly from the manufacturer at ________ prices, the bakery significantly lowered its operating costs.",
        options: ["wholesale", "botanical", "ongoing", "premier"],
        correct: "wholesale",
        explanations: {
            guide: "商业采购价格修饰词。at ________ prices 结合直接从制造商处以“批发”价采购包装耗材从而大幅降低运营成本，选 wholesale。",
            family: "wholesale (adj./n.批发的/批发) | botanical (adj.植物学的) | ongoing (adj.持续的) | premier (adj.顶尖的)。",
            details: "at wholesale prices 属于供应链与B2B采购高频短语，意为以批发价。botanical（植物学的）和 ongoing（持续的）不能修饰采购价格级别。",
            cn: "通过直接从制造商处以批发价采购包装用品，该烘焙坊大幅降低了运营成本。",
            jp: "メーカーから直接卸売（wholesale）価格で梱包資材を購入することで、そのベーカリーは運営コストを大幅に削減しました。"
        }
    },
    {
        id: 6,
        target: "blueprint",
        category: "简单",
        stem: "The lead civil engineer reviewed the revised architectural ________ before approving the structural modifications to the bridge.",
        options: ["blueprints", "compliments", "bids", "tuitions"],
        correct: "blueprints",
        explanations: {
            guide: "建筑工程名词宾语考点。reviewed the revised architectural ________ 结合首席土木工程师在批准桥梁结构修改前审阅修订后的建筑“蓝图/设计图”，选 blueprints。",
            family: "blueprints (n.蓝图/设计图复数) | compliments (n.赞美复数) | bids (n.投标复数) | tuitions (n.学费复数)。",
            details: "architectural blueprints 属于工程建设高频词组，意为建筑设计蓝图。compliments（赞美）与 bids（投标书）均非结构修改的技术图纸。",
            cn: "首席土木工程师在批准桥梁结构修改之前，审阅了修订后的建筑设计蓝图。",
            jp: "主任土木技師は、橋の構造変更を承認する前に、改訂された建築設計図（blueprints）を確認しました。"
        }
    },
    {
        id: 7,
        target: "botanical",
        category: "中等",
        stem: "The skincare company formulates its organic facial serums using sustainably harvested ________ extracts from tropical rainforests.",
        options: ["botanical", "premier", "ongoing", "wholesale"],
        correct: "botanical",
        explanations: {
            guide: "日化成分定语形容词。sustainably harvested ________ extracts 结合护肤品公司使用来自热带雨林的可持续采摘“植物”提取物配制有机精华液，选 botanical。",
            family: "botanical (adj.植物的/植物学的) | premier (adj.首屈一指的) | ongoing (adj.进行中的) | wholesale (adj.批发的)。",
            details: "botanical extracts 属于美妆日化与环保产品高频词组，意为植物提取物。premier（顶尖的）和 wholesale（批发的）无法体现提取物的植物属性。",
            cn: "这家护肤品公司采用来自热带雨林、经可持续采摘的植物提取物来配制其有机面部精华液。",
            jp: "そのスキンケア会社は、熱帯雨林から持続可能に収穫された植物（botanical）エキスを使用してオーガニック美容液を処方しています。"
        }
    },
    {
        id: 8,
        target: "compliment",
        category: "中等",
        stem: "Many conference attendees took the time to ________ the event organizers on the seamless coordination of the keynote sessions.",
        options: ["compliment", "simplify", "bid", "blueprint"],
        correct: "compliment",
        explanations: {
            guide: "固定动介搭配考点。________ the event organizers on... 结合参会者专门花时间就主旨演讲的无缝衔接向主办方表示“赞扬/称赞”，选 compliment。",
            family: "compliment (v.赞美/称赞) | simplify (v.简化) | bid (v.投标/出价) | blueprint (v./n.制定蓝图)。",
            details: "compliment sb. on sth. 属于商务社交与客户反馈高频固定搭配，意为就某事称赞某人。simplify（简化）与 bid（投标）均无此搭配与语义。",
            cn: "许多参会者特意花时间称赞活动主办方对主旨演讲环节的无缝统筹协调。",
            jp: "多くの会議参加者は、基調講演セッションのシームレスな進行についてイベント主催者を称賛する（compliment）時間を割きました。"
        }
    },
    {
        id: 9,
        target: "bid",
        category: "中等",
        stem: "Three international construction consortia have submitted competitive ________ to build the city's new high-speed rail terminal.",
        options: ["bids", "durations", "blueprints", "tuitions"],
        correct: "bids",
        explanations: {
            guide: "工程招投标核心名词考点。submitted competitive ________ to build... 结合三家国际建筑联合体已提交有竞争力的“标书/投标”以承建新高铁站，选 bids。",
            family: "bids (n.投标/出价复数) | durations (n.持续时间复数) | blueprints (n.蓝图复数) | tuitions (n.学费复数)。",
            details: "submit competitive bids 属于工程招标与商业采购高频搭配，意为提交有竞争力的标书。durations（时长）不能被 submitted（提交）。",
            cn: "三家国际建筑联合体已提交了具有竞争力的标书，以竞标承建该市的新高铁枢纽站。",
            jp: "3つの国際建設コンソーシアムが、市の新しい高速鉄道ターミナルを建設するための競争力のある入札書（bids）を提出しました。"
        }
    },
    {
        id: 10,
        target: "ongoing",
        category: "中等",
        stem: "Due to ________ negotiations with overseas suppliers, the procurement team has delayed finalizing next quarter's inventory budget.",
        options: ["ongoing", "botanical", "premier", "wholesale"],
        correct: "ongoing",
        explanations: {
            guide: "项目状态定语形容词。Due to ________ negotiations 结合由于与海外供应商的谈判“仍在进行中”，采购团队推迟敲定下季度库存预算，选 ongoing。",
            family: "ongoing (adj.进行中的/持续的) | botanical (adj.植物学的) | premier (adj.顶尖的) | wholesale (adj.批发的)。",
            details: "ongoing negotiations 属于商务谈判与项目汇报高频词组，意为正在进行的谈判。botanical（植物学的）与 premier（首要的）均不修饰未完结的谈判状态。",
            cn: "由于与海外供应商的谈判仍在进行中，采购团队推迟敲定下一季度的库存预算。",
            jp: "海外サプライヤーとの進行中の（ongoing）交渉のため、調達チームは来四半期の在庫予算の最終決定を延期しました。"
        }
    },
    {
        id: 11,
        target: "duration",
        category: "中等",
        stem: "Construction crews will close the eastbound lanes of Highway 40 for a ________ of six weeks to resurface the asphalt.",
        options: ["duration", "compliment", "bid", "wholesale"],
        correct: "duration",
        explanations: {
            guide: "时间长度名词考点。for a ________ of six weeks 结合施工队将封闭40号公路东行车道“为期”六周以重铺沥青路面，选 duration。",
            family: "duration (n.持续时间/期间) | compliment (n.赞美) | bid (n.投标) | wholesale (n.批发)。",
            details: "for a duration of + 时间段 属于正式公告与市政通知高频句型，意为“持续……时间”。compliment（赞美）与 bid（投标）均不能接 six weeks 表时间长度。",
            cn: "施工队伍将封闭40号高速公路东行车道为期六周，以重新铺设沥青路面。",
            jp: "建設作業員は、アスファルトを再舗装するために、6週間の期間（duration）にわたりハイウェイ40号線の東行き車線を閉鎖します。"
        }
    },
    {
        id: 12,
        target: "blueprint",
        category: "中等",
        stem: "The strategic task force drafted a comprehensive five-year ________ to guide the corporation's transition toward renewable energy.",
        options: ["blueprint", "tuition", "duration", "compliment"],
        correct: "blueprint",
        explanations: {
            guide: "商业战略引申义名词考点。a comprehensive five-year ________ to guide... 结合战略工作组起草了一份全面的五年“行动蓝图/规划”以指导企业向可再生能源转型，选 blueprint。",
            family: "blueprint (n.蓝图/行动计划) | tuition (n.学费) | duration (n.持续时间) | compliment (n.赞美)。",
            details: "blueprint 除了工程图纸外，在TOEIC商务语境中高频引申为“详细行动计划/发展蓝图”（a blueprint for/to...）。",
            cn: "战略工作组起草了一份全面的五年行动蓝图，以指导公司向可再生能源转型。",
            jp: "戦略タスクフォースは、再生可能エネルギーへの企業の移行を導くための包括的な5カ年計画（blueprint）を策定しました。"
        }
    },
    {
        id: 13,
        target: "compliment",
        category: "困难",
        stem: "All delegates attending the executive summit will receive a ________ digital subscription to the Global Business Review for one year.",
        options: ["complimentary", "compliment", "complimented", "complimenting"],
        correct: "complimentary",
        explanations: {
            guide: "词族词性与词义辨析考点。a ________ digital subscription 结构中，需要形容词修饰名词短语 digital subscription，表达出席峰会的代表将获得一年期“免费赠送的”数字版订阅，选 complimentary。",
            family: "complimentary (adj.免费赠送的/赞美的) | compliment (n./v.赞美) | complimented (v-ed过去式/分词) | complimenting (v-ing)。",
            details: "complimentary subscription/ticket/breakfast 属于TOEIC最高频商务词汇之一，注意 complimentary 除“赞美的”外，核心考义为“免费赠送的”。compliment 是名词或动词。",
            cn: "所有出席高管峰会的代表都将获得《全球商业评论》为期一年的免费数字版订阅。",
            jp: "エグゼクティブサミットに参加するすべての代表者には、「グローバル・ビジネス・レビュー」の1年間の無料（complimentary）デジタル購読権が贈られます。"
        }
    },
    {
        id: 14,
        target: "simplify",
        category: "困难",
        stem: "The recent ________ of the corporate tax filing interface has dramatically reduced accounting errors across all regional branches.",
        options: ["simplification", "simplify", "simplified", "simplifying"],
        correct: "simplification",
        explanations: {
            guide: "定冠词与介词之间的名词词性考点。The recent ________ of... 结构中，形容词 recent 后、介词 of 前必须填入名词作主语，表达企业报税界面的近期“简化”，选 simplification。",
            family: "simplification (n.简化/简易化) | simplify (v.原形) | simplified (adj./v-ed简化的) | simplifying (v-ing)。",
            details: "the simplification of... 属于典型词族派生名词考题。simplify 为动词原形，simplified 为过去分词/形容词，均不能在 the recent ... of 结构中充当中心主语名词。",
            cn: "近期对企业税务申报界面的简化大幅减少了所有地区分公司的会计差错。",
            jp: "最近の法人税申告インターフェースの簡素化（simplification）により、すべての地域支社における会計ミスが劇的に減少しました。"
        }
    },
    {
        id: 15,
        target: "bid",
        category: "困难",
        stem: "Several qualified contractors are currently ________ on the municipal contract to renovate the downtown public library.",
        options: ["bidding", "bid", "bidder", "bids"],
        correct: "bidding",
        explanations: {
            guide: "现在进行时态动词分词考点。are currently ________ on the municipal contract 结构中，助动词 are 与副词 currently 提示后接现在分词构成现在进行时，表达多家合格承包商目前正在“竞标”市政合同，选 bidding。",
            family: "bidding (v-ing投标/竞标) | bid (v.原形/n.投标) | bidder (n.投标人) | bids (v-三单/n.复数)。",
            details: "be bidding on a contract 属于工程招投标高频进行时态表达。bid 的过去式和过去分词也是 bid，但此处为主动语态“正在竞标”，必须用双写 d 的 bidding。",
            cn: "多家合格的承包商目前正在竞标翻新市中心公共图书馆的市政合同。",
            jp: "複数の適格な請負業者が現在、ダウンタウンの公共図書館を改修する自治体契約に入札（bidding）しています。"
        }
    },
    {
        id: 16,
        target: "duration",
        category: "困难",
        stem: "Outdoor patio furniture must be constructed from highly ________ materials capable of withstanding extreme humidity and sunlight.",
        options: ["durable", "duration", "durability", "during"],
        correct: "durable",
        explanations: {
            guide: "同根词词性辨析考点。highly ________ materials 结构中，副词 highly 修饰形容词作名词 materials 的前置定语，表达户外庭院家具必须采用高度“耐用的/经久耐磨的”材料制造，选 durable。",
            family: "durable (adj.耐用的/持久的) | duration (n.持续时间) | durability (n.耐用性) | during (prep.在……期间)。",
            details: "durable materials 属于制造业与家具采购高频搭配。duration（持续时间）和 durability（耐用性）均为名词，during 是介词，均不可被副词 highly 修饰并作前置定语。",
            cn: "户外庭院家具必须采用高度耐用的材料制造，以能够承受极端潮湿和阳光照射。",
            jp: "屋外パティオ用家具は、極端な湿度や日光に耐えられる非常に耐久性のある（durable）素材で作られなければなりません。"
        }
    },
    {
        id: 17,
        target: "wholesale",
        category: "困难",
        stem: "As a leading regional ________ of organic produce, GreenHarvest supplies fresh fruits and vegetables to over 300 grocery stores.",
        options: ["wholesaler", "wholesale", "wholesaling", "wholesales"],
        correct: "wholesaler",
        explanations: {
            guide: "表人/机构名词词性考点。As a leading regional ________ of organic produce 结构中，不定冠词 a 与形容词 leading regional 提示后接表示“批发商/批发企业”的单数可数名词，选 wholesaler。",
            family: "wholesaler (n.批发商/批发企业) | wholesale (n./adj./adv.批发) | wholesaling (n./v-ing批发业务) | wholesales (v-三单)。",
            details: "a leading wholesaler of... 属于B2B供应链与商贸企业介绍高频表达。wholesale 通常作不可数名词或定语形容词，指代具体的“批发商机构”需用 wholesaler。",
            cn: "作为地区领先的有机农产品批发商，绿丰公司向300多家杂货店供应新鲜水果和蔬菜。",
            jp: "オーガニック農産物の地域トップクラスの卸売業者（wholesaler）として、グリーンハーベスト社は300以上の食料品店に新鮮な果物や野菜を供給しています。"
        }
    },
    {
        id: 18,
        target: "premier",
        category: "困难",
        stem: "The documentary film about sustainable architecture will ________ at the international film festival in Zurich next month.",
        options: ["premiere", "premier", "premiering", "premieres"],
        correct: "premiere",
        explanations: {
            guide: "形近词词性与词义深度辨析考点。will ________ at the international film festival 结构中，助动词 will 后接动词原形，表达这部关于可持续建筑的纪录片将于下月在苏黎世国际电影节“首映”，选动词 premiere。",
            family: "premiere (v.首映/首次公演；n.首映式) | premier (adj.首屈一指的；n.总理) | premiering (v-ing) | premieres (v-三单)。",
            details: "premier（无词尾 e）仅作形容词“顶尖的”或名词“总理”，不可作动词；premiere（带词尾 e）作动词或名词，专指电影、戏剧等的“首映/首次公演”，是TOEIC Part 5/6 高阶形近词杀手。",
            cn: "这部关于可持续建筑的纪录片将于下个月在苏黎世国际电影节上首映。",
            jp: "持続可能な建築に関するそのドキュメンタリー映画は、来月チューリッヒ国際映画祭で初公開（premiere）されます。"
        }
    }
];