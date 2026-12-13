// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1141-1150.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "street stalls",
        pos: "短",
        ipa: "/striːt stɔːlz/",
        cn: "街头摊位，路边摊",
        jp: "屋台、露天商、ストリートストール",
        family: "stall / market stall / vendor",
        tips: "市集节庆与旅游导览高频：browse local street stalls（逛当地街头摊位），food and craft street stalls（美食和手工艺品路边摊）。",
        desc: "Tourists enjoyed browsing the local street stalls."
    },
    {
        word: "stuck in traffic",
        pos: "短",
        ipa: "/stʌk ɪn ˈtræfɪk/",
        cn: "堵车，陷入交通拥堵",
        jp: "渋滞に巻き込まれて、交通渋滞にはまって",
        family: "get stuck in traffic / heavy traffic",
        tips: "差旅迟到与物流延误必考：be stuck in rush-hour traffic（在早晚高峰期堵车），delayed after getting stuck in traffic（因堵车而延误）。",
        desc: "The delivery van is currently stuck in traffic."
    },
    {
        word: "take advantage of",
        pos: "短",
        ipa: "/teɪk ədˈvæntɪdʒ əv/",
        cn: "利用，抓住（机会/优惠）",
        jp: "〜を利用する、〜の機会を生かす",
        family: "advantage / advantageous / advantageously",
        tips: "促销广告与员工福利宣传必考：take advantage of our seasonal discount/early-bird rate（享受我们的季节性折扣/早鸟优惠价）。",
        desc: "Customers can take advantage of free shipping today."
    },
    {
        word: "take effect",
        pos: "短",
        ipa: "/teɪk ɪˈfekt/",
        cn: "生效，开始实施，起作用",
        jp: "発効する、実施される、効力を生じる",
        family: "effective / effectively / come into effect",
        tips: "新规发布与费率调整必考：The new parking rates will take effect on Monday.（新停车费率将于周一生效。）",
        desc: "The updated security policy will take effect next week."
    },
    {
        word: "take part in",
        pos: "短",
        ipa: "/teɪk pɑːrt ɪn/",
        cn: "参加，参与（活动/调查/项目）",
        jp: "〜に参加する、加わる",
        family: "participate in / participant / participation",
        tips: "市场调研与员工活动高频：take part in a customer survey/training workshop（参加客户调查/培训研讨会）。",
        desc: "Over two hundred employees took part in the charity run."
    },
    {
        word: "take turns",
        pos: "短",
        ipa: "/teɪk tɜːrnz/",
        cn: "轮流，依次（后接 doing 或 in doing）",
        jp: "交代する、順番に〜する",
        family: "in turn / turn / take turns doing",
        tips: "排班轮值与团队协作高频：Staff members take turns covering the reception desk.（员工们轮流值守前台。）",
        desc: "Team members take turns leading the weekly briefing."
    },
    {
        word: "terms and conditions",
        pos: "短",
        ipa: "/ˌtɜːrmz ən kənˈdɪʃnz/",
        cn: "条款和条件（合同、服务协议或促销细则）",
        jp: "利用規約、契約条件",
        family: "term / condition / conditional",
        tips: "服务协议与会员章程必考：agree to the terms and conditions（同意条款和条件），subject to standard terms and conditions（受标准条款约束）。",
        desc: "Please read the terms and conditions before signing."
    },
    {
        word: "that means",
        pos: "短",
        ipa: "/ðæt miːnz/",
        cn: "这意味着，也就是说（用于解释前文结果或推论）",
        jp: "つまり、それは〜を意味する",
        family: "meaning / meaningful / meant",
        tips: "口语对话与内部通知解释说明高频：The express train is canceled; that means we must take the bus.（快线列车取消了，这意味着我们必须改乘公交。）",
        desc: "The deadline moved up; that means we must start today."
    },
    {
        word: "time sheet",
        pos: "短",
        ipa: "/ˈtaɪm ʃiːt/",
        cn: "工时表，考勤记录表",
        jp: "タイムシート、出勤簿、勤務時間表",
        family: "timesheet / overtime / payroll",
        tips: "薪资核算与小时工考勤必考：submit weekly time sheets by Friday（周五前提交每周工时表），approve employee time sheets（审批员工工时表）。",
        desc: "All hourly workers must submit their time sheets Friday."
    },
    {
        word: "to this end",
        pos: "短",
        ipa: "/tə ðɪs end/",
        cn: "为此，为了达到这一目的（正式书面衔接短语）",
        jp: "この目的のために、そのために",
        family: "in order to / with this goal in mind",
        tips: "企业战略规划与新闻通稿高阶衔接必考：We aim to cut carbon emissions by half; to this end, we are installing solar panels.（我们旨在将碳排放减半；为此，我们正在安装太阳能电池板。）",
        desc: "We want to boost efficiency; to this end, we upgraded our IT."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "take effect",
        category: "简单",
        stem: "According to the human resources memo, the revised remote work guidelines will officially ________ on the first day of next month.",
        options: ["take effect", "take turns", "take part in", "take advantage of"],
        correct: "take effect",
        explanations: {
            guide: "规章制度生效动词短语考点。the revised remote work guidelines will officially ________ on the first day of next month 结合根据人力资源部备忘录，修订后的远程办公指南将于下月第一天正式“生效/实施”，选 take effect。",
            family: "take effect (生效/实施) | take turns (轮流) | take part in (参加) | take advantage of (利用)。",
            details: "will officially take effect on + 具体日期 属于企业政策变更与法律条款发布最高频搭配。",
            cn: "根据人力资源部备忘录，修订后的远程办公指南将于下月第一天正式生效。",
            jp: "人事部のメモによると、改訂されたリモートワークガイドラインは来月の1日に正式に発効・実施されます（take effect）。"
        }
    },
    {
        id: 2,
        target: "take advantage of",
        category: "简单",
        stem: "All registered conference attendees are encouraged to ________ the complimentary shuttle bus service running between the airport and the convention hotel.",
        options: ["take advantage of", "take part in", "take effect", "take turns"],
        correct: "take advantage of",
        explanations: {
            guide: "利用便利服务动词短语考点。encouraged to ________ the complimentary shuttle bus service 结合鼓励所有注册参会者“充分利用/享受”往返于机场和会议酒店之间的免费班车服务，选 take advantage of。",
            family: "take advantage of (利用/享受) | take part in (参加活动) | take effect (生效，不及物短语) | take turns (轮流)。",
            details: "take advantage of complimentary services/discounts 属于会务指南与零售促销通知核心搭配。",
            cn: "鼓励所有注册参会者充分利用往返于机场和会议酒店之间的免费班车服务。",
            jp: "登録されたすべての会議参加者は、空港とコンベンションホテル間を運行する無料シャトルバスサービスをぜひご利用（take advantage of）ください。"
        }
    },
    {
        id: 3,
        target: "terms and conditions",
        category: "简单",
        stem: "Before activating your corporate credit card account online, please review the full ________ governing international transaction fees.",
        options: ["terms and conditions", "street stalls", "time sheets", "take turns"],
        correct: "terms and conditions",
        explanations: {
            guide: "金融合同协议复合名词考点。review the full ________ governing international transaction fees 结合在网上激活公司信用卡账户前，请审阅关于国际交易手续费的完整“条款和条件”，选 terms and conditions。",
            family: "terms and conditions (n.条款和条件) | street stalls (n.街头摊位) | time sheets (n.工时表) | take turns (轮流)。",
            details: "review/accept the terms and conditions 属于银行开户协议、软件许可及促销细则必考专有名词。",
            cn: "在在线激活您的公司信用卡账户之前，请仔细审阅有关国际交易手续费的完整条款和条件。",
            jp: "法人クレジットカード口座をオンラインで有効化する前に、国際取引手数料に関する完全な利用規約（terms and conditions）をご確認ください。"
        }
    },
    {
        id: 4,
        target: "time sheet",
        category: "简单",
        stem: "All part-time administrative assistants must have their weekly ________ signed by a department supervisor before submitting them to payroll.",
        options: ["time sheets", "street stalls", "terms and conditions", "stuck in traffic"],
        correct: "time sheets",
        explanations: {
            guide: "薪资考勤单据复合名词考点。have their weekly ________ signed by a department supervisor before submitting them to payroll 结合所有兼职行政助理在提交给薪资部门前，必须让部门主管签署每周的“工时表”，选 time sheets。",
            family: "time sheets (n.工时表/考勤表复数) | street stalls (n.街头摊位) | terms and conditions (n.条款和条件) | stuck in traffic (堵车)。",
            details: "weekly time sheets signed by a supervisor 属于企业考勤管理与薪资发放流程核心词汇。",
            cn: "所有兼职行政助理在将每周工时表提交给薪资部门之前，必须先由部门主管签字确认。",
            jp: "すべてのパートタイム事務アシスタントは、給与計算部門に提出する前に、毎週のタイムシート（time sheets）に部門の上司の署名をもらう必要があります。"
        }
    },
    {
        id: 5,
        target: "take part in",
        category: "简单",
        stem: "More than five hundred regional buyers and manufacturers will ________ next week's sustainable packaging exposition in Osaka.",
        options: ["take part in", "take effect", "take turns", "stuck in traffic"],
        correct: "take part in",
        explanations: {
            guide: "参与展会活动动词短语考点。More than five hundred regional buyers and manufacturers will ________ next week's sustainable packaging exposition 结合五百多家地区买家和制造商将“参加/参与”下周在大阪举办的可持续包装博览会，选 take part in。",
            family: "take part in (参加/参与) | take effect (生效，不及物短语) | take turns (轮流，不直接接活动名词) | stuck in traffic (堵车)。",
            details: "take part in an exposition/conference/survey 属于商务会展与市场调研高频动词短语。",
            cn: "五百多家地区买家和制造商将参加下周在大阪举行的可持续包装博览会。",
            jp: "500社以上の地域バイヤーおよびメーカーが、来週大阪で開催される持続可能なパッケージング博覧会に参加（take part in）します。"
        }
    },
    {
        id: 6,
        target: "stuck in traffic",
        category: "简单",
        stem: "The keynote speaker called to inform us that his airport taxi is currently ________ on the downtown expressway due to a minor collision.",
        options: ["stuck in traffic", "take effect", "to this end", "that means"],
        correct: "stuck in traffic",
        explanations: {
            guide: "交通延误状态表语考点。his airport taxi is currently ________ on the downtown expressway due to a minor collision 结合主旨演讲嘉宾来电告知其机场出租车因一起轻微碰撞事故目前在市中心高速公路上“堵车/陷入交通拥堵”，选 stuck in traffic。",
            family: "stuck in traffic (堵车/陷入交通拥堵) | take effect (生效) | to this end (为此) | that means (这意味着)。",
            details: "is currently stuck in traffic on the expressway 属于Part 2/3/4 差旅延迟与会议改期场景核心表达。",
            cn: "主旨演讲嘉宾来电告知我们，由于发生了一起轻微碰撞事故，他乘坐的机场出租车目前正堵在市中心高速公路上。",
            jp: "基調講演者から電話があり、軽微な衝突事故のため、乗っている空港タクシーが現在ダウンタウンの高速道路で渋滞にはまっている（stuck in traffic）との連絡がありました。"
        }
    },
    {
        id: 7,
        target: "street stalls",
        category: "中等",
        stem: "During the annual harbor festival, local artisans and food vendors set up dozens of colorful ________ along the waterfront promenade.",
        options: ["street stalls", "time sheets", "terms and conditions", "take turns"],
        correct: "street stalls",
        explanations: {
            guide: "户外市集设施复合名词考点。local artisans and food vendors set up dozens of colorful ________ along the waterfront promenade 结合在一年一度的海港节期间，当地手工艺人和食品摊贩沿滨水长廊搭建了数十个色彩缤纷的“街头摊位”，选 street stalls。",
            family: "street stalls (n.街头摊位/路边摊复数) | time sheets (n.工时表) | terms and conditions (n.条款和条件) | take turns (轮流)。",
            details: "set up street stalls along the promenade 属于地方旅游推广、文化节庆公告及社区新闻常见场景词汇。",
            cn: "在一年一度的海港节期间，当地手工艺人和食品摊贩沿着滨水长廊搭建了数十个色彩缤纷的街头摊位。",
            jp: "毎年恒例のハーバーフェスティバルの期間中、地元の職人や食品販売業者がウォーターフロントの遊歩道沿いに色鮮やかな屋台（street stalls）を数十軒設置します。"
        }
    },
    {
        id: 8,
        target: "take turns",
        category: "中等",
        stem: "To ensure continuous customer service coverage during the lunch hour, administrative coordinators ________ staffing the main reception desk.",
        options: ["take turns", "take effect", "take part in", "take advantage of"],
        correct: "take turns",
        explanations: {
            guide: "轮流值班动词短语接动名词考点。administrative coordinators ________ staffing the main reception desk 结构中，空格后直接接动名词 staffing，表达为确保午餐时间客服不间断，行政协调员们“轮流”在主前台值班，选 take turns。",
            family: "take turns (轮流，后接 doing) | take effect (生效，不接动名词) | take part in (参加，后接活动名词) | take advantage of (利用，后接名词)。",
            details: "take turns doing sth.（轮流做某事）属于办公室排班制度与团队分工说明固定搭配。",
            cn: "为确保午餐时间客户服务不间断，行政协调员们轮流在主接待台值班。",
            jp: "昼休み中も途切れることなく顧客対応を行えるよう、事務コーディネーターたちが交代で（take turns）メイン受付デスクを担当しています。"
        }
    },
    {
        id: 9,
        target: "to this end",
        category: "中等",
        stem: "The telecommunications firm is committed to achieving carbon neutrality by 2030; ________, it has invested heavily in regional wind farms.",
        options: ["to this end", "that means", "stuck in traffic", "take effect"],
        correct: "to this end",
        explanations: {
            guide: "书面正式目的衔接短语考点。committed to achieving carbon neutrality by 2030; ________, it has invested heavily in regional wind farms 结合该电信公司致力于在2030年前实现碳中和；“为此/为了实现这一目标”，公司已向区域风电场投入巨资，选 to this end。",
            family: "to this end (为此/为了达到这一目的) | that means (这意味着，表推论结果而非目的措施) | stuck in traffic (堵车) | take effect (生效)。",
            details: "目的/愿景; to this end, + 具体行动措施，属于企业ESG报告、战略规划书及新闻稿高阶逻辑衔接句型。",
            cn: "该电信公司致力于在2030年前实现碳中和；为此，公司已向区域风力发电场投入了大量资金。",
            jp: "その通信会社は2030年までにカーボンニュートラルを達成することに取り組んでおり、この目的のために（to this end）、地域の風力発電所に多額の投資を行っています。"
        }
    },
    {
        id: 10,
        target: "that means",
        category: "中等",
        stem: "The express cargo ferry has been delayed by four hours due to dense coastal fog; ________ our perishable produce shipment will miss the morning auction.",
        options: ["that means", "to this end", "take effect", "terms and conditions"],
        correct: "that means",
        explanations: {
            guide: "因果推论衔接短语考点。delayed by four hours due to dense coastal fog; ________ our perishable produce shipment will miss the morning auction 结合由于沿海大雾，快运货轮延误了四小时；“这意味着”我们的易腐农产品货物将错过早间拍卖，选 that means。",
            family: "that means (这意味着/也就是说，引出客观后果) | to this end (为此，引出主动目的行动) | take effect (生效) | terms and conditions (条款和条件)。",
            details: "对比 that means（客观事件导致的必然推论结果）与 to this end（为达成目标而采取的措施）：轮船延误导致错过拍卖是客观结果，必须选 that means。",
            cn: "由于沿海浓雾，快运货轮已延误四个小时；这意味着我们的易腐农产品货物将错过早间拍卖。",
            jp: "沿岸の濃霧により高速貨物フェリーが4時間遅延しており、つまり（that means）当社の生鮮農産物貨物は朝の競りに間に合わないことになります。"
        }
    },
    {
        id: 11,
        target: "take advantage of",
        category: "中等",
        stem: "Small business owners can ________ free one-on-one tax consultations hosted by certified accountants at the municipal commerce center.",
        options: ["take advantage of", "take effect", "take turns", "stuck in traffic"],
        correct: "take advantage of",
        explanations: {
            guide: "情态动词后接动词短语考点。Small business owners can ________ free one-on-one tax consultations 结合小企业主可以“充分利用/享受”市立商业中心由注册会计师主持的免费一对一税务咨询，选 take advantage of。",
            family: "take advantage of (利用/享受机会) | take effect (生效) | take turns (轮流) | stuck in traffic (堵车)。",
            details: "can take advantage of free consultations 属于商会宣传单与社区商业扶持公告核心搭配。",
            cn: "小企业主可以充分利用市立商业中心由注册会计师主持的免费一对一税务咨询服务。",
            jp: "中小企業の経営者は、市商業センターで公認会計士が主催する無料の1対1税務相談を利用する（take advantage of）ことができます。"
        }
    },
    {
        id: 12,
        target: "take part in",
        category: "中等",
        stem: "Customers who ________ our online product feedback study will be entered into a drawing for a five-hundred-dollar travel voucher.",
        options: ["take part in", "take effect", "take turns", "to this end"],
        correct: "take part in",
        explanations: {
            guide: "定语从句谓语动词短语考点。Customers who ________ our online product feedback study 结合“参与/参加”我们在线产品反馈调研的客户将自动获得价值五百美元旅行代金券的抽奖资格，选 take part in。",
            family: "take part in (参加/参与) | take effect (生效) | take turns (轮流) | to this end (为此)。",
            details: "Customers who take part in our feedback study 属于市场调研邀请函与客户激励活动高频句式。",
            cn: "参与我们在线产品反馈调研的客户，将获得价值五百美元旅行代金券的抽奖资格。",
            jp: "当社のオンライン製品フィードバック調査にご参加（take part in）いただいたお客様は、500ドル分の旅行バウチャーが当たる抽選に応募されます。"
        }
    },
    {
        id: 13,
        target: "take effect",
        category: "困难",
        stem: "Consolidating our regional customer support centers into a single multilingual hub proved highly ________ in reducing response times.",
        options: ["effective", "effect", "effectively", "effectiveness"],
        correct: "effective",
        explanations: {
            guide: "同根词系动词表语形容词考点。proved highly ________ in reducing response times 结构中，系动词 proved 后接程度副词 highly 修饰形容词作表语，effective 意为“有效的/卓有成效的”，表达将区域客服中心整合为单一多语种中心被证明在缩短响应时间方面非常“有效”，选 effective。",
            family: "effective (adj.有效的/生效的) | effect (n.效果/影响；v.实现) | effectively (adv.有效地) | effectiveness (n.有效性)。",
            details: "prove highly effective in doing sth. 属于企业管理复盘与项目评估报告最高频系表搭配，考查 take effect 中 effect 的形容词派生词 effective。",
            cn: "事实证明，将我们的区域客户支持中心整合为单一的多语种中心，在缩短响应时间方面非常有效。",
            jp: "地域のカスタマーサポートセンターを単一の多言語ハブに統合したことは、応答時間の短縮において非常に効果的である（proved highly effective）ことが証明されました。"
        }
    },
    {
        id: 14,
        target: "take part in",
        category: "困难",
        stem: "Active employee ________ in workplace safety workshops has helped our manufacturing plant achieve zero lost-time accidents this year.",
        options: ["participation", "participate", "participant", "participating"],
        correct: "participation",
        explanations: {
            guide: "同义词族不可数抽象名词考点。Active employee ________ in workplace safety workshops has helped... 结构中，形容词 Active 与名词定语 employee 后需填入不可数抽象名词作主语中心词，participation 意为“参与”（对应 take part in 的名词化表达），选 participation。",
            family: "participation (n.参与/参加，不可数名词) | participate (v.参与) | participant (n.参与者，可数名词，表“员工参与度”这一抽象概念时不用 participant) | participating (v-ing)。",
            details: "Active employee participation in... 属于企业安全报告与人力资源培训总结高频名词化结构，考查 take part in 的同义高阶替换词族 participate/participation。",
            cn: "员工对工作场所安全研讨会的积极参与，帮助我们的制造工厂在今年实现了零误工工伤事故。",
            jp: "職場の安全ワークショップへの従業員の積極的な参加（participation）により、当社の製造工場は今年、休業災害ゼロを達成することができました。"
        }
    },
    {
        id: 15,
        target: "take advantage of",
        category: "困难",
        stem: "Establishing a regional distribution warehouse near the international seaport will give our export division a significant competitive ________.",
        options: ["advantage", "advantageous", "advantageously", "advantages"],
        correct: "advantage",
        explanations: {
            guide: "单数可数名词词性考点。a significant competitive ________ 结构中，不定冠词 a 与形容词 significant competitive 提示后接单数可数名词作宾语，competitive advantage 为商业战略核心专有名词，意为“竞争优势”，选 advantage。",
            family: "advantage (n.优势/有利条件) | advantageous (adj.有利的) | advantageously (adv.有利地) | advantages (n.复数)。",
            details: "a significant competitive advantage 属于商业分析、并购报告及企业战略书高频核心词组，考查 take advantage of 中 advantage 独立作单数可数名词的用法。",
            cn: "在国际海港附近建立区域分销仓库，将为我们的出口部门带来显著的竞争优势。",
            jp: "国際海港の近くに地域配送倉庫を設立することで、当社の輸出部門に大きな競争上の優位性（competitive advantage）がもたらされます。"
        }
    },
    {
        id: 16,
        target: "terms and conditions",
        category: "困难",
        stem: "Approval of the commercial mortgage loan is ________ upon the applicant providing three years of audited corporate tax returns.",
        options: ["conditional", "condition", "conditionally", "conditions"],
        correct: "conditional",
        explanations: {
            guide: "同根词系动词表语形容词固定搭配考点。Approval ... is ________ upon the applicant providing... 结构中，be conditional upon... 为金融信贷与合同法律条款高阶固定搭配，意为“以……为条件/取决于……”，选 conditional。",
            family: "conditional (adj.有条件的/附带条件的，conditional upon/on) | condition (n.条件/状况) | conditionally (adv.有条件地) | conditions (n.复数)。",
            details: "be conditional upon/on... 属于银行贷款审批、商业并购协议及录用通知（Job Offer）高阶正式用语，考查 terms and conditions 中 condition 的形容词派生词 conditional。",
            cn: "商业抵押贷款的批准取决于申请人能否提供三年的经审计公司纳税申报表。",
            jp: "商業用不動産ローンの承認は、申請者が3年分の監査済み法人税申告書を提出することを条件としています（is conditional upon）。"
        }
    },
    {
        id: 17,
        target: "take turns",
        category: "困难",
        stem: "Stronger domestic consumer spending boosted retail sales, which in ________ encouraged manufacturers to increase factory production.",
        options: ["turn", "turns", "turning", "turned"],
        correct: "turn",
        explanations: {
            guide: "固定介词短语单数名词考点。which in ________ encouraged manufacturers to increase factory production 结构中，in turn 为商务财经报道最高频固定衔接短语，意为“反过来/继而/相应地”，固定使用单数名词 turn，选 turn。",
            family: "turn (n.次序/转变，in turn 继而/反过来；v.转动) | turns (n.复数，用于 take turns) | turning (v-ing/n.转弯处) | turned (v-ed)。",
            details: "对比 take turns（轮流，固定用复数 turns）与 in turn（继而/反过来，固定用单数 turn），这是TOEIC Part 5/6 高阶短语辨析经典考点。",
            cn: "国内消费支出的增强提振了零售额，继而促使制造商提高工厂产量。",
            jp: "国内の個人消費の伸びが小売売上高を押し上げ、それがひいては（in turn）メーカーに工場の生産増を促しました。"
        }
    },
    {
        id: 18,
        target: "that means",
        category: "困难",
        stem: "The architectural design studio creates ________ workspaces that adapt seamlessly to the evolving needs of hybrid corporate teams.",
        options: ["meaningful", "mean", "meaningfully", "meanings"],
        correct: "meaningful",
        explanations: {
            guide: "同根词前置定语形容词考点。creates ________ workspaces that adapt seamlessly to... 结构中，需要形容词修饰复数名词 workspaces，meaningful 意为“有意义的/实用且富价值的”，表达该建筑设计工作室打造出能无缝适应混合办公团队不断变化需求的“实用且富有意义的”办公空间，选 meaningful。",
            family: "meaningful (adj.有意义的/富有价值的) | mean (v.意味着；adj.平均的/吝啬的) | meaningfully (adv.有意义地) | meanings (n.含义复数)。",
            details: "meaningful workspaces/improvements/feedback 属于现代企业文化与设计类文章高频形容词搭配，考查 that means 中 mean 的形容词派生词 meaningful。",
            cn: "该建筑设计工作室打造出富有实用意义的办公空间，能够无缝适应混合办公团队不断变化的需求。",
            jp: "その建築設計スタジオは、ハイブリッド型企業チームの進化するニーズにシームレスに適応する、意義のある（meaningful）ワークスペースを創出しています。"
        }
    }
];