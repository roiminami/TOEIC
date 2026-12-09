// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1061-1070.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "due date",
        pos: "短",
        ipa: "/ˈduː deɪt/",
        cn: "截止日期，到期日（账单、作业、项目等）",
        jp: "支払期日、提出期限、締切日",
        family: "due / past due / overdue",
        tips: "财务账单与项目管理必考：payment due date（付款截止日），extend the project due date（延长项目截止日期）。",
        desc: "Please pay the invoice before the due date."
    },
    {
        word: "expiration date",
        pos: "短",
        ipa: "/ˌekspəˈreɪʃn deɪt/",
        cn: "有效期截止日，保质期，失效日期",
        jp: "有効期限、賞味期限、満了日",
        family: "expire / expired / expiration",
        tips: "食品日化与会员卡协议高频：check the expiration date（检查保质期/有效期），prior to the expiration date（在有效期截止前）。",
        desc: "Always check the expiration date on milk cartons."
    },
    {
        word: "fiscal year",
        pos: "短",
        ipa: "/ˈfɪskl jɪr/",
        cn: "财政年度，会计年度",
        jp: "会計年度、事業年度",
        family: "fiscal / fiscally / fiscal quarter",
        tips: "企业财报与预算规划必考：current fiscal year（本财年），end of the fiscal year（财年末）。",
        desc: "Our fiscal year ends on March 31."
    },
    {
        word: "flagship store",
        pos: "短",
        ipa: "/ˈflæɡʃɪp stɔːr/",
        cn: "旗舰店（品牌最大或最具代表性的门店）",
        jp: "旗艦店、フラッグシップストア",
        family: "flagship / flagship product / retail store",
        tips: "零售扩张与新品首发新闻高频：open a new flagship store in Tokyo（在东京开设新旗舰店），downtown flagship store（市中心旗舰店）。",
        desc: "The brand opened a flagship store in London."
    },
    {
        word: "for a while",
        pos: "短",
        ipa: "/fər ə waɪl/",
        cn: "一会儿，一段时间",
        jp: "しばらくの間、少しの間",
        family: "in a while / once in a while",
        tips: "日常办公与服务等候高频：wait for a while（等一会儿），out of service for a while（暂停服务一段时间）。",
        desc: "The elevator will be out of service for a while."
    },
    {
        word: "for immediate release",
        pos: "短",
        ipa: "/fər ɪˈmiːdiət rɪˈliːs/",
        cn: "供立即发布（新闻稿开头标准用语）",
        jp: "即時公開用、プレスリリース解禁",
        family: "press release / release / released",
        tips: "Part 7 新闻稿（Press Release）顶部标志性套语：FOR IMMEDIATE RELEASE（供立即发布/新闻通稿）。",
        desc: "The press release was marked for immediate release."
    },
    {
        word: "for instance",
        pos: "短",
        ipa: "/fər ˈɪnstəns/",
        cn: "例如，比如（同 for example）",
        jp: "例えば、一例として",
        family: "instance / in this instance",
        tips: "商务报告与说明文举例衔接必考：Many costs have risen; electricity, for instance, is up 15%.（许多成本都上涨了，例如电费上涨了15%。）",
        desc: "Many cities, for instance Tokyo, have fast trains."
    },
    {
        word: "get to work",
        pos: "短",
        ipa: "/ɡet tə wɜːrk/",
        cn: "开始工作，着手干活；上班（到达工作地点）",
        jp: "仕事に取りかかる、職場に着く",
        family: "get down to work / commute to work",
        tips: "职场日常与通勤高频：get to work on the budget（开始着手制定预算），takes 30 minutes to get to work（上班通勤需要30分钟）。",
        desc: "Let's get to work on the quarterly presentation."
    },
    {
        word: "go out of business",
        pos: "短",
        ipa: "/ɡoʊ aʊt əv ˈbɪznəs/",
        cn: "倒闭，停业，破产歇业",
        jp: "廃業する、倒産する、閉店する",
        family: "out of business / stay in business",
        tips: "商业财经新闻与市场竞争高频：force local shops to go out of business（迫使当地商店倒闭）。",
        desc: "Several small bookstores went out of business last year."
    },
    {
        word: "has yet to do",
        pos: "短",
        ipa: "/hæz jet tə duː/",
        cn: "尚未做某事，还没有……（正式书面语）",
        jp: "まだ〜していない",
        family: "have yet to do / yet",
        tips: "项目进展与新闻报道高阶句型：The committee has yet to announce the winner.（委员会尚未公布获奖者。）",
        desc: "The board has yet to approve the final budget."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "due date",
        category: "简单",
        stem: "To avoid incurring a late payment penalty, please ensure your utility bill is settled prior to the ________ printed on the statement.",
        options: ["due date", "expiration date", "fiscal year", "flagship store"],
        correct: "due date",
        explanations: {
            guide: "财务账单付款期限考点。avoid incurring a late payment penalty... settled prior to the ________ printed on the statement 结合为避免产生滞纳金请在账单上印明的“付款截止日”前结清电费账单，选 due date。",
            family: "due date (n.付款截止日/到期日) | expiration date (n.保质期/有效期) | fiscal year (n.财政年度) | flagship store (n.旗舰店)。",
            details: "prior to the due date 属于财务通知与账单催缴核心固定词组。expiration date 指商品保质期或证件有效期，不用于水电账单还款期限。",
            cn: "为避免产生滞纳金罚款，请确保在账单上印明的截止日期前结清您的公用事业账单。",
            jp: "延滞料金の発生を避けるため、明細書に印刷されている支払期日（due date）までに公共料金をお支払いください。"
        }
    },
    {
        id: 2,
        target: "expiration date",
        category: "简单",
        stem: "Pharmacy technicians must inspect all refrigerated vaccines weekly and discard any vials that have passed their ________.",
        options: ["expiration date", "due date", "fiscal year", "flagship store"],
        correct: "expiration date",
        explanations: {
            guide: "医药及商品保质有效期考点。discard any vials that have passed their ________ 结合药房技术员必须每周检查所有冷藏疫苗并丢弃任何已过“有效期/保质期”的药瓶，选 expiration date。",
            family: "expiration date (n.有效期/保质期) | due date (n.截止日期/到期日) | fiscal year (n.财政年度) | flagship store (n.旗舰店)。",
            details: "pass its expiration date 属于医药安全、食品零售及会员卡有效期管理最高频搭配。",
            cn: "药房技术员必须每周检查所有冷藏疫苗，并丢弃任何已过有效期的药瓶。",
            jp: "薬局の技術者は、すべての冷蔵ワクチンを毎週点検し、有効期限（expiration date）を過ぎたバイアル（小瓶）はすべて廃棄しなければなりません。"
        }
    },
    {
        id: 3,
        target: "fiscal year",
        category: "简单",
        stem: "The telecommunications conglomerate reported a 12 percent increase in net operating profit for the current ________.",
        options: ["fiscal year", "due date", "expiration date", "flagship store"],
        correct: "fiscal year",
        explanations: {
            guide: "企业财报周期名词考点。reported a 12 percent increase in net operating profit for the current ________ 结合该电信集团报告本“财政年度/会计年度”净营业利润增长12%，选 fiscal year。",
            family: "fiscal year (n.财政年度/会计年度) | due date (n.截止日期) | expiration date (n.有效期) | flagship store (n.旗舰店)。",
            details: "for the current fiscal year 属于企业年度财务报告与股东大会新闻核心词组。",
            cn: "该电信集团报告称，本财政年度的净营业利润增长了百分之十二。",
            jp: "その通信コングロマリットは、当会計年度（fiscal year）の純営業利益が12%増加したと報告しました。"
        }
    },
    {
        id: 4,
        target: "flagship store",
        category: "简单",
        stem: "The luxury watchmaker celebrated the grand opening of its three-story ________ on Fifth Avenue in downtown Manhattan.",
        options: ["flagship store", "fiscal year", "due date", "expiration date"],
        correct: "flagship store",
        explanations: {
            guide: "零售商业地标名词考点。celebrated the grand opening of its three-story ________ on Fifth Avenue 结合这家奢华制表商在曼哈顿市中心第五大道庆祝其三层楼“旗舰店”的盛大开业，选 flagship store。",
            family: "flagship store (n.旗舰店) | fiscal year (n.财政年度) | due date (n.截止日期) | expiration date (n.有效期)。",
            details: "grand opening of its flagship store 属于零售品牌扩张与商业地产新闻高频搭配。",
            cn: "这家奢华制表商在曼哈顿市中心第五大道庆祝了其三层楼旗舰店的盛大开业。",
            jp: "その高級時計メーカーは、マンハッタンのダウンタウンにある五番街に3階建ての旗艦店（flagship store）をグランドオープンしたことを祝いました。"
        }
    },
    {
        id: 5,
        target: "for immediate release",
        category: "简单",
        stem: "The corporate communications director marked the merger announcement ________ so journalists could publish the news right away.",
        options: ["for immediate release", "go out of business", "for a while", "get to work"],
        correct: "for immediate release",
        explanations: {
            guide: "新闻通稿标准用语考点。marked the merger announcement ________ so journalists could publish the news right away 结合企业传播总监将合并公告标注为“供立即发布”，以便记者能立刻刊发消息，选 for immediate release。",
            family: "for immediate release (供立即发布) | go out of business (倒闭) | for a while (一会儿) | get to work (开始工作)。",
            details: "marked for immediate release 属于公关媒体发布（Press Release）专有固定搭配。",
            cn: "企业传播总监将这份合并公告标注为“供立即发布”，以便记者能够立刻刊发该新闻。",
            jp: "企業広報ディレクターは、記者がすぐにニュースを公開できるよう、合併発表の資料に「即時公開用（for immediate release）」と記載しました。"
        }
    },
    {
        id: 6,
        target: "for instance",
        category: "简单",
        stem: "Several European branches have adopted flexible remote work policies; the Berlin office, ________, allows staff to work from home three days a week.",
        options: ["for instance", "for a while", "for immediate release", "has yet to do"],
        correct: "for instance",
        explanations: {
            guide: "举例说明衔接短语考点。Several European branches...; the Berlin office, ________, allows staff to work from home... 结合几家欧洲分公司已采用灵活的远程办公政策，“例如”柏林办事处允许员工每周居家办公三天，选 for instance。",
            family: "for instance (例如/比如) | for a while (一会儿) | for immediate release (供立即发布) | has yet to do (尚未做)。",
            details: "for instance 常置于双逗号之间作插入语，用于承接前文泛指概念并给出具体实例。",
            cn: "几家欧洲分公司已采用灵活的远程办公政策；例如，柏林办事处允许员工每周居家办公三天。",
            jp: "いくつかの欧州支社では柔軟なリモートワーク方針を採用しており、例えば（for instance）ベルリンオフィスでは従業員に週3日の在宅勤務を認めています。"
        }
    },
    {
        id: 7,
        target: "go out of business",
        category: "中等",
        stem: "Rising commercial rents and shifting consumer shopping habits caused dozens of independent neighborhood retailers to ________ last year.",
        options: ["go out of business", "get to work", "for a while", "has yet to do"],
        correct: "go out of business",
        explanations: {
            guide: "商业经营状态动词短语考点。caused dozens of independent neighborhood retailers to ________ last year 结合商业租金上涨和消费者购物习惯转变导致去年数十家社区独立零售商“倒闭/停业”，选 go out of business。",
            family: "go out of business (倒闭/停业) | get to work (开始工作) | for a while (一会儿) | has yet to do (尚未做)。",
            details: "cause retailers to go out of business 属于经济新闻与市场分析报道高频动词短语。",
            cn: "不断上涨的商业租金和消费者购物习惯的转变，导致去年数十家社区独立零售商倒闭停业。",
            jp: "商業用家賃の高騰と消費者の購買習慣の変化により、昨年、数十軒の地域の独立系小売店が廃業（go out of business）に追い込まれました。"
        }
    },
    {
        id: 8,
        target: "has yet to do",
        category: "中等",
        stem: "Although the architectural blueprints were submitted in May, the municipal planning board ________ issue a formal building permit.",
        options: ["has yet to", "for a while", "go out of business", "get to work"],
        correct: "has yet to",
        explanations: {
            guide: "正式书面语未完成时态搭配考点。the municipal planning board ________ issue a formal building permit 结构中，主语为单数机构，后接动词原形 issue，表达尽管建筑蓝图已于五月提交，市政规划委员会“尚未/仍未”签发正式建筑许可证，选 has yet to。",
            family: "has yet to (尚未/还没有，后接动词原形) | for a while (一会儿) | go out of business (倒闭) | get to work (开始工作)。",
            details: "has/have yet to + 动词原形 属于TOEIC Part 5/6/7 商务通知与新闻报道最高频高阶语法句式，等效于 has not issued ... yet。",
            cn: "尽管建筑蓝图已于五月份提交，但市政规划委员会尚未签发正式的建筑许可证。",
            jp: "建築設計図は5月に提出されましたが、市の計画委員会はまだ正式な建築許可証を発行していません（has yet to issue）。"
        }
    },
    {
        id: 9,
        target: "for a while",
        category: "中等",
        stem: "Maintenance technicians must shut down the main water valve ________ this afternoon while replacing corroded pipes in the basement.",
        options: ["for a while", "for instance", "for immediate release", "due date"],
        correct: "for a while",
        explanations: {
            guide: "时间持续短语考点。shut down the main water valve ________ this afternoon while replacing corroded pipes 结合维修技术人员今天下午在更换地下室锈蚀管道时必须将总水阀关闭“一段时间”，选 for a while。",
            family: "for a while (一会儿/一段时间) | for instance (例如) | for immediate release (供立即发布) | due date (n.截止日期)。",
            details: "shut down ... for a while 属于物业维修通知与设施维护公告高频时间状语。",
            cn: "维修技术人员今天下午在更换地下室锈蚀管道时，必须将总水阀关闭一段时间。",
            jp: "メンテナンス技術者は、本日午後、地下室の腐食したパイプを交換する間、しばらくの間（for a while）主水栓を閉めなければなりません。"
        }
    },
    {
        id: 10,
        target: "get to work",
        category: "中等",
        stem: "As soon as the quarterly sales figures are compiled, the financial analysts will ________ drafting the annual shareholder report.",
        options: ["get to work", "go out of business", "for a while", "has yet to"],
        correct: "get to work",
        explanations: {
            guide: "助动词后接动词短语考点。will ________ drafting the annual shareholder report 结构中，助动词 will 后接动词原形短语，表达季度销售数据一经汇总，财务分析师们就将“开始着手/投入工作”起草年度股东报告，选 get to work。",
            family: "get to work (开始工作/着手干活) | go out of business (倒闭) | for a while (一会儿) | has yet to (尚未做)。",
            details: "get to work (on) doing sth. 属于项目管理与任务推进高频表达，意为立即开始着手做某事。",
            cn: "季度销售数据一经汇总完毕，财务分析师们就将立即着手起草年度股东报告。",
            jp: "四半期の売上数値が集計され次第、財務アナリストたちは年次株主報告書の作成作業に取りかかります（get to work）。"
        }
    },
    {
        id: 11,
        target: "due date",
        category: "中等",
        stem: "Library patrons may renew borrowed reference materials online up to two times, provided there is no hold on the item before its ________.",
        options: ["due date", "expiration date", "fiscal year", "flagship store"],
        correct: "due date",
        explanations: {
            guide: "图书借阅归还期限名词考点。renew borrowed reference materials... before its ________ 结合图书馆读者可在网上将所借参考书最多续借两次，前提是在“应还截止日期”前无人预约该书，选 due date。",
            family: "due date (n.应还截止日期/到期日) | expiration date (n.商品保质期/证件有效期) | fiscal year (n.财政年度) | flagship store (n.旗舰店)。",
            details: "library book due date 属于图书馆借阅规则说明高频专有名词，专指借书应还日期。",
            cn: "图书馆读者最多可在网上将所借参考资料续借两次，前提是在其应还截止日期前无人预约该书。",
            jp: "図書館の利用者は、返却期限（due date）前にその資料に予約が入っていない場合に限り、借りた参考資料をオンラインで最大2回まで貸出延長できます。"
        }
    },
    {
        id: 12,
        target: "expiration date",
        category: "中等",
        stem: "Corporate travel vouchers must be redeemed for airline tickets prior to the ________ printed on the back of the certificate.",
        options: ["expiration date", "due date", "fiscal year", "flagship store"],
        correct: "expiration date",
        explanations: {
            guide: "代金券有效期截止日考点。redeemed for airline tickets prior to the ________ printed on the back of the certificate 结合企业差旅代金券必须在礼券背面印明的“有效期截止日”前兑换机票，选 expiration date。",
            family: "expiration date (n.有效期截止日/失效日期) | due date (n.账单付款日/还书日) | fiscal year (n.财政年度) | flagship store (n.旗舰店)。",
            details: "redeem vouchers prior to the expiration date 属于航空公司、酒店及零售礼品券使用条款核心搭配。",
            cn: "企业差旅代金券必须在礼券背面印明的有效期截止日之前兑换成机票。",
            jp: "法人向け旅行バウチャーは、券の裏面に印刷されている有効期限（expiration date）までに航空券と引き換える必要があります。"
        }
    },
    {
        id: 13,
        target: "expiration date",
        category: "困难",
        stem: "Drivers whose commercial licenses are scheduled to ________ within the next sixty days must submit medical renewal forms to the licensing bureau.",
        options: ["expire", "expiration", "expired", "expiring"],
        correct: "expire",
        explanations: {
            guide: "同根词不定式动词原形考点。are scheduled to ________ within the next sixty days 结构中，be scheduled to 后必须接动词原形，表达商业驾照预计将在未来六十天内“到期/失效”的驾驶员必须向发证局提交体检续期表，选 expire。",
            family: "expire (v.到期/失效/期满) | expiration (n.到期/期满) | expired (v-ed/adj.已过期的) | expiring (v-ing/adj.即将到期的)。",
            details: "be scheduled to expire 属于证件续期、合同终止及会员资格通知高频动词结构。expiration 是名词，不可跟在不定式符号 to 后面。",
            cn: "商业驾照将在未来六十天内到期的驾驶员，必须向发证机构提交体检续期表格。",
            jp: "今後60日以内に商用運転免許証の有効期限が切れる（expire）予定の運転手は、免許交付局に健康診断更新書類を提出しなければなりません。"
        }
    },
    {
        id: 14,
        target: "due date",
        category: "困难",
        stem: "Accounts that remain ________ for more than forty-five days will automatically be transferred to our corporate collections agency.",
        options: ["overdue", "due date", "duly", "dues"],
        correct: "overdue",
        explanations: {
            guide: "同根词系动词表语形容词考点。Accounts that remain ________ for more than forty-five days 结构中，系动词 remain 后接形容词作表语，overdue 意为“逾期的/未按期支付的”，表达“逾期”超过四十五天仍未结清的账户将自动移交催收机构，选 overdue。",
            family: "overdue (adj.逾期的/过期的/延误的) | due date (n.到期日) | duly (adv.适当地/按时地) | dues (n.会费/税费)。",
            details: "remain overdue for... days 属于财务催款信与图书馆逾期通知核心高频搭配。duly 是副词，dues 是名词，均不可作系动词 remain 的表语。",
            cn: "逾期超过四十五天仍未结清的账户，将自动移交至我们的企业催收机构处理。",
            jp: "45日以上延滞したまま（remain overdue）の口座は、自動的に当社の法人債権回収機関へ引き継がれます。"
        }
    },
    {
        id: 15,
        target: "for immediate release",
        category: "困难",
        stem: "The pharmaceutical research institute ________ its long-awaited clinical trial findings during an international medical symposium in Geneva.",
        options: ["released", "release", "releasing", "releases"],
        correct: "released",
        explanations: {
            guide: "一般过去时及物动词谓语考点。The pharmaceutical research institute ________ its long-awaited clinical trial findings during an international medical symposium 结构中，句子缺少谓语动词，结合在日内瓦国际医学研讨会上“发布了”期待已久的临床试验结果（已发生事件），选一般过去时 released。",
            family: "released (v-ed发布/公布/释放) | release (v.原形/n.发布) | releasing (v-ing) | releases (v-三单，主语为单数机构但句意叙述已完成的研讨会发布，且此处考查过去时态辨析)。",
            details: "release clinical trial findings 属于科研突破与企业公关新闻稿核心动宾搭配，考查 for immediate release 中 release 作及物动词“公开发布”的用法。",
            cn: "该药物研究所在日内瓦举行的国际医学研讨会上，发布了其备受期待的临床试验结果。",
            jp: "その製薬研究所は、ジュネーブで開催された国際医学シンポジウムにおいて、待望の臨床試験結果を公表しました（released）。"
        }
    },
    {
        id: 16,
        target: "fiscal year",
        category: "困难",
        stem: "Under the newly enacted ________ stimulus policy, small manufacturing firms qualify for accelerated equipment depreciation tax credits.",
        options: ["fiscal", "fiscally", "finance", "financially"],
        correct: "fiscal",
        explanations: {
            guide: "宏观经济复合名词前置定语考点。the newly enacted ________ stimulus policy 结构中，需要形容词修饰名词短语 stimulus policy，fiscal stimulus policy 为经济学与财经报道专有名词，意为“财政刺激政策”，选 fiscal。",
            family: "fiscal (adj.财政的/国库的/会计的) | fiscally (adv.财政上) | finance (n.金融/财务；v.提供资金) | financially (adv.财务上)。",
            details: "fiscal stimulus policy（财政刺激政策）与 fiscal year（财政年度）均为TOEIC商务财经高频固定搭配。fiscally 和 financially 是副词，不可修饰名词短语。",
            cn: "根据新颁布的财政刺激政策，小型制造企业有资格享受加速设备折旧税收抵免。",
            jp: "新たに制定された財政（fiscal）刺激策の下で、小規模製造企業は設備の加速度償却税額控除の対象となります。"
        }
    },
    {
        id: 17,
        target: "for instance",
        category: "困难",
        stem: "In this particular ________, the warranty does not cover water damage caused by improper installation of the dishwasher.",
        options: ["instance", "instances", "instant", "instantly"],
        correct: "instance",
        explanations: {
            guide: "固定介词短语单数名词词性考点。In this particular ________ 结构中，指示代词 this 与形容词 particular 提示后接单数可数名词，in this instance 意为“在这个具体情况下/在这一事例中”，选 instance。",
            family: "instance (n.情况/事例/实例) | instances (n.复数) | instant (adj.立即的/速溶的；n.瞬间) | instantly (adv.立即/马上)。",
            details: "in this particular instance 属于法律条款、售后保修说明及正式商务函件高阶书面表达，考查 for instance 中 instance 独立作“具体情况/事例”的用法。",
            cn: "在这一具体情况下，保修范围不涵盖因洗碗机安装不当造成的进水损坏。",
            jp: "この特定の事例（instance）においては、食器洗い機の不適切な設置によって生じた水濡れ損傷は保証の対象外となります。"
        }
    },
    {
        id: 18,
        target: "has yet to do",
        category: "困难",
        stem: "Senior executives from both pharmaceutical firms ________ finalize the cross-licensing agreement despite three rounds of intensive talks.",
        options: ["have yet to", "has yet to", "yet to", "are yet"],
        correct: "have yet to",
        explanations: {
            guide: "复数主语与正式否定句式主谓一致考点。Senior executives from both pharmaceutical firms ________ finalize... 结构中，核心主语为复数名词 Senior executives，后接动词原形 finalize，表达尽管进行了三轮密集会谈，两家制药公司的高管们“尚未”最终敲定交叉许可协议，选复数形式 have yet to。",
            family: "have yet to (复数主语，尚未做某事) | has yet to (单数主语，尚未做某事) | yet to (缺少助动词 have/has) | are yet (后接 to do 时习惯用 have/has yet to do 表尚未完成动作)。",
            details: "复数主语 + have yet to + 动词原形 vs. 单数主语 + has yet to + 动词原形，是TOEIC Part 5 高阶语法与固定句式双重考点。",
            cn: "尽管进行了三轮密集会谈，两家制药公司的高管们尚未最终敲定交叉许可协议。",
            jp: "3回にわたる集中的な協議にもかかわらず、両製薬会社の上級幹部たちはまだクロスライセンス契約を最終決定していません（have yet to finalize）。"
        }
    }
];