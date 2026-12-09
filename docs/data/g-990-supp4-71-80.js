// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1081-1090.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "in progress",
        pos: "短",
        ipa: "/ɪn ˈprɑːɡres/",
        cn: "正在进行中，在推进中",
        jp: "進行中で、作業中で",
        family: "progress / progressive / make progress",
        tips: "项目进度与施工提示必考：work/maintenance/construction in progress（施工/维护/建设正在进行中），negotiations are currently in progress（谈判目前正在进行中）。",
        desc: "Road repairs are currently in progress."
    },
    {
        word: "in return",
        pos: "短",
        ipa: "/ɪn rɪˈtɜːrn/",
        cn: "作为回报，作为交换",
        jp: "お返しに、見返りとして",
        family: "in return for / return",
        tips: "商务互惠与调研激励高频：offer a discount voucher in return（作为回报提供一张折扣券），in return for your feedback（作为对您反馈的感谢回报）。",
        desc: "We offer a gift card in return for feedback."
    },
    {
        word: "in short",
        pos: "短",
        ipa: "/ɪn ʃɔːrt/",
        cn: "简而言之，总而言之，概括地说",
        jp: "要するに、手短に言えば、つまり",
        family: "shortly / shorten / in brief",
        tips: "高管总结与报告结语高频：In short, the new strategy doubled our profit margin.（简而言之，新战略使我们的利润率翻了一番。）",
        desc: "In short, the merger will boost annual profits."
    },
    {
        word: "in stock",
        pos: "短",
        ipa: "/ɪn stɑːk/",
        cn: "有现货，有库存（反义词：out of stock）",
        jp: "在庫があって、手持ちがあって",
        family: "out of stock / stock / restock",
        tips: "电商零售与仓储查询必考：keep popular items in stock（保持畅销商品有现货），back in stock next week（下周重新到货）。",
        desc: "All laptop models are currently in stock."
    },
    {
        word: "in the long run",
        pos: "短",
        ipa: "/ɪn ðə ˈlɔːŋ rʌn/",
        cn: "从长远来看，终究",
        jp: "長い目で見れば、長期的には",
        family: "in the short run / long-term",
        tips: "企业战略与设备投资评估高频：save money in the long run（从长远来看省钱），pay off in the long run（从长远来看会取得回报）。",
        desc: "Solar panels save money in the long run."
    },
    {
        word: "in the meantime",
        pos: "短",
        ipa: "/ɪn ðə ˈmiːntaɪm/",
        cn: "在此期间，与此同时",
        jp: "その間に、当分の間、一方で",
        family: "meanwhile / meantime",
        tips: "系统维护与流程衔接过渡高频：In the meantime, please contact support by phone.（在此期间，请通过电话联系客服。）",
        desc: "The website is down; in the meantime, call us."
    },
    {
        word: "in the process of",
        pos: "短",
        ipa: "/ɪn ðə ˈprɑːses əv/",
        cn: "正在……的过程中（后接动名词 doing 或名词）",
        jp: "〜している最中で、〜の過程で",
        family: "process / processed / processing",
        tips: "企业重组与系统升级必考：in the process of renovating/upgrading/hiring（正在翻新/升级/招聘的过程中）。",
        desc: "We are in the process of upgrading our servers."
    },
    {
        word: "in time for",
        pos: "短",
        ipa: "/ɪn taɪm fɔːr/",
        cn: "及时赶上……，来得及参加……",
        jp: "〜に間に合って",
        family: "on time / in time / timely",
        tips: "差旅交通与物流交付高频：arrive just in time for the keynote speech（恰好及时赶上主旨演讲），deliver in time for the holiday rush（及时在假日高峰前送达）。",
        desc: "The shipment arrived just in time for the expo."
    },
    {
        word: "in writing",
        pos: "短",
        ipa: "/ɪn ˈraɪtɪŋ/",
        cn: "以书面形式（非口头）",
        jp: "書面で、文書で",
        family: "written / write / put in writing",
        tips: "合同变更、辞职与投诉索赔必考：submit cancellation requests in writing（以书面形式提交取消申请），confirm the agreement in writing（以书面形式确认协议）。",
        desc: "Please submit all refund requests in writing."
    },
    {
        word: "information packet",
        pos: "短",
        ipa: "/ˌɪnfərˈmeɪʃn ˈpækɪt/",
        cn: "资料袋，信息手册包，宣传资料套装",
        jp: "案内資料一式、インフォメーションパケット",
        family: "inform / informative / welcome packet",
        tips: "会议签到、入职培训与展会接待高频：pick up an information packet at registration（在签到处领取资料袋），mail a welcome information packet（邮寄欢迎资料包）。",
        desc: "Each attendee received an information packet."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "in stock",
        category: "简单",
        stem: "Customers can check our website in real time to verify whether specific replacement parts are currently ________ at their nearest retail branch.",
        options: ["in stock", "in writing", "in progress", "in short"],
        correct: "in stock",
        explanations: {
            guide: "零售库存状态表语考点。verify whether specific replacement parts are currently ________ at their nearest retail branch 结合客户可实时查询网站以核实特定替换零件目前在最近门店是否“有现货”，选 in stock。",
            family: "in stock (有现货/有库存) | in writing (以书面形式) | in progress (正在进行中) | in short (简而言之)。",
            details: "are currently in stock 属于零售商店查询与电商库存系统提示最高频词组。",
            cn: "客户可以实时查看我们的网站，以核实特定的替换零件目前在距离其最近的零售分店是否有现货。",
            jp: "お客様は当社のウェブサイトをリアルタイムで確認し、特定の交換部品が最寄りの小売支店に現在在庫がある（in stock）かどうかを確かめることができます。"
        }
    },
    {
        id: 2,
        target: "in writing",
        category: "简单",
        stem: "To cancel a gym membership without incurring next month's billing charge, members must notify the front desk ________ at least ten days in advance.",
        options: ["in writing", "in stock", "in short", "in return"],
        correct: "in writing",
        explanations: {
            guide: "正式通知方式状语考点。must notify the front desk ________ at least ten days in advance 结合为取消健身房会员资格而不产生下月账单费用，会员必须至少提前十天“以书面形式”通知前台，选 in writing。",
            family: "in writing (以书面形式) | in stock (有现货) | in short (简而言之) | in return (作为回报)。",
            details: "notify/submit/confirm in writing 属于合同条款、退订流程及行政规章核心固定搭配。",
            cn: "为取消健身房会员资格并避免产生下月扣费，会员必须至少提前十天以书面形式通知前台。",
            jp: "翌月の請求料金を発生させずにジムの会員資格を解約するには、会員は少なくとも10日前までに書面で（in writing）フロントに通知しなければなりません。"
        }
    },
    {
        id: 3,
        target: "in progress",
        category: "简单",
        stem: "Please use the side entrance on Elm Street this week, as lobby floor resurfacing work is currently ________.",
        options: ["in progress", "in stock", "in writing", "in return"],
        correct: "in progress",
        explanations: {
            guide: "施工状态表语短语考点。as lobby floor resurfacing work is currently ________ 结合本周请使用榆树街侧门，因为大堂地面翻新工程目前“正在进行中”，选 in progress。",
            family: "in progress (正在进行中) | in stock (有现货) | in writing (以书面形式) | in return (作为回报)。",
            details: "work/maintenance is currently in progress 属于物业公告、交通改道及项目进展汇报高频搭配。",
            cn: "本周请使用榆树街的侧门进出，因为大堂地面翻新工程目前正在进行中。",
            jp: "現在ロビーの床の再舗装作業が進行中（in progress）ですので、今週はエルム通りの通用口をご利用ください。"
        }
    },
    {
        id: 4,
        target: "information packet",
        category: "简单",
        stem: "Upon checking in at the conference registration desk, every attendee will receive a complimentary tote bag containing an ________ and a name badge.",
        options: ["information packet", "in the meantime", "in the long run", "in time for"],
        correct: "information packet",
        explanations: {
            guide: "会议签到物品复合名词考点。containing an ________ and a name badge 结构中，不定冠词 an 提示后接元音开头的单数名词短语，表达每位参会者将收到一个装有“资料袋/信息手册包”和胸牌的免费手提袋，选 information packet。",
            family: "information packet (n.资料袋/信息手册包) | in the meantime (在此期间) | in the long run (从长远来看) | in time for (及时赶上)。",
            details: "receive an information packet 属于大型峰会、研讨会及新生/新员工报到指南高频词组。",
            cn: "在会议签到处办理报到时，每位参会者都将获赠一个免费手提袋，内装一份资料包和一枚胸牌。",
            jp: "会議の受付デスクでチェックインすると、すべての参加者に案内資料一式（information packet）と名札が入った無料のトートバッグが贈られます。"
        }
    },
    {
        id: 5,
        target: "in time for",
        category: "简单",
        stem: "Despite heavy morning traffic on the interstate highway, the visiting executives arrived at the corporate headquarters ________ the opening briefing.",
        options: ["in time for", "in the process of", "in return", "in stock"],
        correct: "in time for",
        explanations: {
            guide: "时间衔接介词短语考点。arrived at the corporate headquarters ________ the opening briefing 结合尽管州际公路早高峰交通拥堵，来访高管们仍“及时赶上了”开场简报会，选 in time for。",
            family: "in time for (及时赶上……) | in the process of (正在……的过程中) | in return (作为回报) | in stock (有现货)。",
            details: "arrive in time for + 活动/事件 属于差旅出行、物流配送及会议准点汇报高频搭配。",
            cn: "尽管州际公路早间交通拥堵，来访的高管们还是及时赶到了公司总部参加开场简报会。",
            jp: "州間高速道路の朝の激しい渋滞にもかかわらず、来訪した幹部たちは開始のブリーフィングに間に合うように（in time for）本社に到着しました。"
        }
    },
    {
        id: 6,
        target: "in the long run",
        category: "简单",
        stem: "Although installing energy-efficient LED lighting requires a higher initial investment, it significantly reduces electricity bills ________.",
        options: ["in the long run", "in the meantime", "in writing", "in stock"],
        correct: "in the long run",
        explanations: {
            guide: "长期效益时间状语考点。requires a higher initial investment, it significantly reduces electricity bills ________ 结合尽管安装节能LED照明需要较高的初始投资，但“从长远来看”它能大幅降低电费账单，选 in the long run。",
            family: "in the long run (从长远来看) | in the meantime (在此期间) | in writing (以书面形式) | in stock (有现货)。",
            details: "initial investment vs. in the long run 属于企业设备升级、环保改造及财务决策分析经典对比逻辑。",
            cn: "尽管安装节能LED照明系统需要较高的初期投资，但从长远来看，它能显著降低电费支出。",
            jp: "省エネ型LED照明の導入には高い初期投資が必要ですが、長い目で見れば（in the long run）電気代を大幅に削減できます。"
        }
    },
    {
        id: 7,
        target: "in the process of",
        category: "中等",
        stem: "The regional bank is currently ________ migrating all customer checking accounts onto a more secure cloud banking platform.",
        options: ["in the process of", "in time for", "in the long run", "in return"],
        correct: "in the process of",
        explanations: {
            guide: "进行状态介词短语接动名词考点。is currently ________ migrating all customer checking accounts 结构中，空格后接动名词 migrating，表达该地区银行目前“正在……的过程中”将所有客户支票账户迁移至更安全的云银行平台，选 in the process of。",
            family: "in the process of (正在……的过程中，接动名词) | in time for (及时赶上) | in the long run (从长远来看) | in return (作为回报)。",
            details: "be in the process of doing sth. 属于企业IT升级、公司重组及流程变更公告最高频句型。",
            cn: "该区域银行目前正处于将所有客户支票账户迁移至更安全的云端银行平台的过程中。",
            jp: "その地域銀行は現在、すべての顧客の当座預金口座をより安全なクラウドバンキングプラットフォームへ移行している最中（in the process of）です。"
        }
    },
    {
        id: 8,
        target: "in the meantime",
        category: "中等",
        stem: "Our primary technical support hotline is undergoing scheduled maintenance until 2:00 P.M.; ________, clients may submit inquiries via live chat.",
        options: ["in the meantime", "in the long run", "in short", "in stock"],
        correct: "in the meantime",
        explanations: {
            guide: "过渡期衔接副词短语考点。undergoing scheduled maintenance until 2:00 P.M.; ________, clients may submit inquiries via live chat 结合我们的主要技术支持热线在下午2点前正在进行例行维护；“在此期间”，客户可以通过在线聊天提交咨询，选 in the meantime。",
            family: "in the meantime (在此期间/与此同时) | in the long run (从长远来看) | in short (简而言之) | in stock (有现货)。",
            details: "分号后接 in the meantime, + 替代方案，属于IT运维公告、施工通知及客服回复极高频过渡衔接结构。",
            cn: "我们的主要技术支持热线在下午2点前正进行例行维护；在此期间，客户可通过在线客服提交咨询。",
            jp: "当社の主要なテクニカルサポート専用回線は午後2時まで定期メンテナンスを行っております。その間（in the meantime）、お客様はライブチャットでお問い合わせいただけます。"
        }
    },
    {
        id: 9,
        target: "in return",
        category: "中等",
        stem: "Participants who complete the twenty-minute product usability interview will receive a fifty-dollar digital gift voucher ________.",
        options: ["in return", "in progress", "in writing", "in short"],
        correct: "in return",
        explanations: {
            guide: "互惠回报句末状语考点。will receive a fifty-dollar digital gift voucher ________ 结合完成二十分钟产品易用性访谈的参与者将获得一张50美元数字礼品券“作为回报”，选 in return。",
            family: "in return (作为回报/作为交换) | in progress (正在进行中) | in writing (以书面形式) | in short (简而言之)。",
            details: "receive a gift voucher in return 属于市场调研招募、问卷调查及客户答谢信高频句末状语。",
            cn: "完成二十分钟产品易用性访谈的参与者将获得一张五十美元的数字礼品券作为回报。",
            jp: "20分間の製品ユーザビリティインタビューを完了した参加者には、お返しとして（in return）50ドルのデジタルギフト券が贈られます。"
        }
    },
    {
        id: 10,
        target: "in short",
        category: "中等",
        stem: "The revised inventory software eliminates duplicate data entry, accelerates order fulfillment, and lowers warehousing costs; ________, it streamlines our entire supply chain.",
        options: ["in short", "in stock", "in writing", "in progress"],
        correct: "in short",
        explanations: {
            guide: "总结归纳衔接短语考点。eliminates..., accelerates..., and lowers...; ________, it streamlines our entire supply chain 结合新版库存软件消除了重复数据录入、加快了订单履行并降低了仓储成本；“简而言之/总而言之”，它精简了我们的整个供应链，选 in short。",
            family: "in short (简而言之/总而言之) | in stock (有现货) | in writing (以书面形式) | in progress (正在进行中)。",
            details: "分号后接 in short, + 高度概括性结论，属于商业分析报告与高管总结发言核心逻辑衔接词。",
            cn: "修订后的库存软件消除了重复数据录入、加快了订单履行速度并降低了仓储成本；简而言之，它精简了我们的整个供应链。",
            jp: "改訂された在庫管理ソフトウェアは、重複したデータ入力を排除し、注文処理を迅速化し、倉庫コストを削減します。要するに（in short）、サプライチェーン全体を合理化するのです。"
        }
    },
    {
        id: 11,
        target: "in writing",
        category: "中等",
        stem: "Any modifications to the original architectural floor plan must be approved ________ by both the lead engineer and the property owner.",
        options: ["in writing", "in stock", "in return", "in progress"],
        correct: "in writing",
        explanations: {
            guide: "审批形式状语考点。must be approved ________ by both the lead engineer and the property owner 结合对原始建筑平面图的任何修改都必须获得首席工程师和业主双方的“书面”批准，选 in writing。",
            family: "in writing (以书面形式) | in stock (有现货) | in return (作为回报) | in progress (正在进行中)。",
            details: "be approved in writing by... 属于工程合同、采购审批及法律免责声明高频被动搭配。",
            cn: "对原始建筑平面图的任何修改，都必须获得首席工程师和业主双方的书面批准。",
            jp: "当初の建築平面図に対するいかなる変更も、主任技師と不動産所有者の双方から書面で（in writing）承認されなければなりません。"
        }
    },
    {
        id: 12,
        target: "in time for",
        category: "中等",
        stem: "Air freight carriers worked through the weekend to ensure the seasonal apparel shipment reached department stores ________ the holiday sale.",
        options: ["in time for", "in the process of", "in the long run", "in the meantime"],
        correct: "in time for",
        explanations: {
            guide: "物流准点赶上节点考点。reached department stores ________ the holiday sale 结合航空货运承运商整个周末加班加点以确保应季服装货物“及时赶上”假日促销活动送达百货商店，选 in time for。",
            family: "in time for (及时赶上……) | in the process of (正在……的过程中) | in the long run (从长远来看) | in the meantime (在此期间)。",
            details: "reach stores in time for the holiday sale 属于供应链物流与零售促销季筹备经典搭配。",
            cn: "航空货运承运商整个周末加班加点，以确保应季服装货物及时赶在假日促销前送达各大百货商店。",
            jp: "航空貨物運送業者は週末を通して作業を行い、季節物のアパレル貨物がホリデーセールに間に合うように（in time for）百貨店に届くよう手配しました。"
        }
    },
    {
        id: 13,
        target: "in progress",
        category: "困难",
        stem: "The software engineering team has made remarkable ________ toward eliminating latency issues in the mobile trading application.",
        options: ["progress", "progressive", "progressively", "progressed"],
        correct: "progress",
        explanations: {
            guide: "固定动宾搭配不可数名词考点。made remarkable ________ toward eliminating latency issues 结构中，形容词 remarkable 后必须填入不可数名词构成固定搭配 make progress toward（在……方面取得进展），选 progress。",
            family: "progress (n.进展/进步，不可数名词；v.前进) | progressive (adj.逐步的/先进的) | progressively (adv.逐步地) | progressed (v-ed过去式/分词)。",
            details: "make remarkable progress toward doing sth. 属于项目季度汇报与研发总结最高频搭配。progressive 是形容词，不可作动词 made 的宾语中心词。",
            cn: "软件工程团队在消除移动交易应用程序延迟问题方面取得了显著进展。",
            jp: "ソフトウェアエンジニアリングチームは、モバイル取引アプリケーションの遅延問題を解消する上で目覚ましい進歩（progress）を遂げました。"
        }
    },
    {
        id: 14,
        target: "in the process of",
        category: "困难",
        stem: "All expense reimbursement claims ________ after 5:00 P.M. on Friday will be included in the following week's payroll cycle.",
        options: ["processed", "process", "processing", "processes"],
        correct: "processed",
        explanations: {
            guide: "过去分词作后置定语被动语态考点。All expense reimbursement claims ________ after 5:00 P.M. on Friday will be included... 结构中，句子主干谓语为 will be included，空格处需用分词作后置定语修饰 claims（报销申请），报销申请与“处理/审核”之间为被动关系，选过去分词 processed。",
            family: "processed (v-ed处理/审核/加工) | process (n.过程；v.处理) | processing (v-ing/n.处理) | processes (n.复数/v-三单)。",
            details: "claims processed after 5:00 P.M.（下午5点后处理的报销申请）属于财务与行政流程通知高频后置定语结构，考查 in the process of 中 process 兼作及物动词“处理/审核”的用法。",
            cn: "周五下午5点之后处理的所有费用报销申请，将计入下周的薪资发放周期。",
            jp: "金曜日の午後5時以降に処理された（processed）すべての経費精算申請は、翌週の給与計算サイクルに含まれます。"
        }
    },
    {
        id: 15,
        target: "in short",
        category: "困难",
        stem: "Due to an unexpected semiconductor ________ across global assembly plants, the automaker temporarily scaled back vehicle production.",
        options: ["shortage", "short", "shorten", "shortly"],
        correct: "shortage",
        explanations: {
            guide: "同根词名词词性考点。Due to an unexpected semiconductor ________ across global assembly plants 结构中，不定冠词 an 与形容词 unexpected 提示后接单数可数名词，shortage 意为“短缺/不足”，表达由于全球装配厂出现意外的半导体“短缺”，该汽车制造商暂时缩减了汽车产量，选 shortage。",
            family: "shortage (n.短缺/不足) | short (adj.短的/缺乏的) | shorten (v.缩短) | shortly (adv.不久/立刻)。",
            details: "semiconductor/labor/supply shortage 属于制造业供应链危机新闻核心高频词汇。short 是形容词，shorten 是动词，均不可跟在 an unexpected semiconductor 后作宾语名词。",
            cn: "由于全球装配厂出现意外的半导体短缺，该汽车制造商暂时缩减了汽车产量。",
            jp: "世界中の組立工場で予期せぬ半導体不足（shortage）が発生したため、その自動車メーカーは一時的に車両生産を縮小しました。"
        }
    },
    {
        id: 16,
        target: "in stock",
        category: "困难",
        stem: "Online shoppers can select the express courier option at checkout if all ordered items are currently ________ at our regional fulfillment center.",
        options: ["stocked", "stock", "stocking", "stocks"],
        correct: "stocked",
        explanations: {
            guide: "被动语态过去分词考点。if all ordered items are currently ________ at our regional fulfillment center 结构中，主语所订购的商品与“备货/存储”之间为被动关系，需在助动词 are 与副词 currently 后填入过去分词构成被动语态，选 stocked。",
            family: "stocked (v-ed备货/储备/有库存) | stock (n.库存/股票；v.储备) | stocking (v-ing/n.进货) | stocks (n.复数/v-三单)。",
            details: "items are currently stocked at... 属于仓储物流与零售供应说明高阶被动结构，考查 in stock 中 stock 兼作及物动词“备货/存储”的用法。",
            cn: "如果所有订购商品目前在我们的区域配送中心均有备货，网购消费者即可在结账时选择特快专递选项。",
            jp: "注文されたすべての商品が現在当社の地域物流センターに保管・在庫されている（are currently stocked）場合、オンライン購入者はチェックアウト時に速達便オプションを選択できます。"
        }
    },
    {
        id: 17,
        target: "in time for",
        category: "困难",
        stem: "Providing ________ feedback on employee performance helps team members adjust their workflow before annual evaluations take place.",
        options: ["timely", "time", "timing", "times"],
        correct: "timely",
        explanations: {
            guide: "同根词前置定语形容词考点。Providing ________ feedback on employee performance 结构中，需要形容词修饰不可数名词 feedback，timely 以 -ly 结尾但词性为形容词，意为“及时的/适时的”，表达提供“及时的”员工绩效反馈有助于团队成员在年度评估前调整工作流程，选 timely。",
            family: "timely (adj.及时的/适时的) | time (n.时间；v.计时) | timing (n.时机/时间安排) | times (n.次数/时代)。",
            details: "timely feedback/delivery/manner（及时的反馈/交付/方式）是TOEIC最经典的“以 -ly 结尾的形容词”陷阱词（类似 friendly, costly, orderly），考生极易误判为副词而排除。",
            cn: "提供及时的员工绩效反馈，有助于团队成员在年度考核举行之前调整工作流程。",
            jp: "従業員のパフォーマンスに関するタイムリーな・適時の（timely）フィードバックを提供することで、チームメンバーは年次評価が行われる前にワークフローを調整することができます。"
        }
    },
    {
        id: 18,
        target: "information packet",
        category: "困难",
        stem: "The keynote presentation was both engaging and highly ________, offering practical strategies for reducing commercial energy consumption.",
        options: ["informative", "information", "inform", "informant"],
        correct: "informative",
        explanations: {
            guide: "同根词系动词并列表语形容词考点。was both engaging and highly ________ 结构中，both ... and ... 连接两个并列形容词作系动词 was 的表语，副词 highly 修饰形容词，informative 意为“提供有用信息的/内容丰富的/富有教育意义的”，选 informative。",
            family: "informative (adj.内容丰富的/提供有益信息的) | information (n.信息，不可数名词) | inform (v.通知/告知) | informant (n.提供消息者/线人)。",
            details: "both engaging and highly informative 属于会议评价、培训课程总结及讲座反馈最高频形容词搭配。information 是不可数名词，不可被副词 highly 修饰作表语。",
            cn: "这场主旨演讲既引人入胜又内容丰富，为降低商业能源消耗提供了切实可行的策略。",
            jp: "その基調講演は魅力的であると同時に非常に有益な情報に富んでおり（informative）、商業用エネルギー消費を削減するための実践的な戦略を提供してくれました。"
        }
    }
];