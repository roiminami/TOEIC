// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1031-1040.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "at least",
        pos: "短",
        ipa: "/æt liːst/",
        cn: "至少，起码，不少于",
        jp: "少なくとも、最低でも",
        family: "least / at the very least",
        tips: "门槛要求与时间限制高频：at least two years of experience（至少两年工作经验），at least 24 hours in advance（至少提前24小时）。",
        desc: "Applicants need at least three years of experience."
    },
    {
        word: "at most",
        pos: "短",
        ipa: "/æt moʊst/",
        cn: "至多，最多，不超过",
        jp: "せいぜい、多くても、最大で",
        family: "most / mostly",
        tips: "人数上限与预算封顶高频：accommodate at most 50 guests（最多容纳50位宾客），take at most two days（最多花费两天）。",
        desc: "The small meeting room holds at most ten people."
    },
    {
        word: "at the latest",
        pos: "短",
        ipa: "/æt ðə ˈleɪtɪst/",
        cn: "最迟，最晚（常置于句末）",
        jp: "遅くとも、どんなに遅くても",
        family: "late / later / latest",
        tips: "截止期限（Deadline）必考：submit the proposal by Friday at the latest（最迟周五前提交提案），arrive by 5:00 P.M. at the latest（最晚下午5点到达）。",
        desc: "Please submit your expense report by Friday at the latest."
    },
    {
        word: "at the moment",
        pos: "短",
        ipa: "/æt ðə ˈmoʊmənt/",
        cn: "目前，此刻，眼下（常与现在进行时或一般现在时连用）",
        jp: "今のところ、現在、ただいま",
        family: "moment / momentarily",
        tips: "客服回复与库存状态高频：out of stock at the moment（目前缺货），unavailable at the moment（此刻不在/暂不可用）。",
        desc: "The manager is in a meeting at the moment."
    },
    {
        word: "at your earliest convenience",
        pos: "短",
        ipa: "/æt jʊr ˈɜːrliəst kənˈviːniəns/",
        cn: "在您方便的时候尽早，请尽快",
        jp: "ご都合がつき次第なるべく早く、お早めにご都合の良い時に",
        family: "convenient / convenience / conveniently",
        tips: "商务邮件礼貌催办必背：Please reply/contact us at your earliest convenience.（请您在方便时尽早回复/联系我们。）",
        desc: "Please sign and return the form at your earliest convenience."
    },
    {
        word: "baggage claim area",
        pos: "短",
        ipa: "/ˈbæɡɪdʒ kleɪm ˈeriə/",
        cn: "（机场）行李提取处",
        jp: "手荷物受取所",
        family: "baggage / luggage / claim",
        tips: "机场广播与差旅接机高频：proceed to the baggage claim area（前往行李提取处），meet the driver near the baggage claim area（在行李提取处附近与司机碰面）。",
        desc: "Passengers can collect suitcases at the baggage claim area."
    },
    {
        word: "banquet hall",
        pos: "短",
        ipa: "/ˈbæŋkwɪt hɔːl/",
        cn: "宴会厅",
        jp: "宴会場、バンケットホール",
        family: "banquet / reception hall",
        tips: "酒店场地预订与企业年会高频：reserve the grand banquet hall（预订大宴会厅），host the annual awards dinner in the banquet hall（在宴会厅举办年度颁奖晚宴）。",
        desc: "The company booked the hotel's grand banquet hall."
    },
    {
        word: "behind schedule",
        pos: "短",
        ipa: "/bɪˈhaɪnd ˈskedʒuːl/",
        cn: "落后于预定计划，延误，晚点",
        jp: "予定より遅れて、スケジュールに遅れて",
        family: "ahead of schedule / on schedule",
        tips: "项目风险汇报与航班延误高频：fall/run behind schedule（进度落后/延误），two weeks behind schedule（比原计划晚两周）。",
        desc: "Bad weather put the construction project behind schedule."
    },
    {
        word: "benefits package",
        pos: "短",
        ipa: "/ˈbenɪfɪts ˈpækɪdʒ/",
        cn: "（员工）一揽子福利待遇，福利方案",
        jp: "福利厚生パッケージ、福利厚生制度",
        family: "benefit / beneficial / beneficiary",
        tips: "招聘启事与录用通知（Offer）必考：comprehensive/competitive benefits package（全面的/有竞争力的福利待遇），health insurance and benefits package（医疗保险及福利方案）。",
        desc: "The job includes a comprehensive benefits package."
    },
    {
        word: "best of all",
        pos: "短",
        ipa: "/best əv ɔːl/",
        cn: "最重要的是，最棒的是（用于引出最大亮点）",
        jp: "何よりも良いことに、一番素晴らしいことに",
        family: "above all / first of all",
        tips: "产品促销广告与会员权益宣传高频：Best of all, shipping is completely free.（最棒的是，完全免运费。）",
        desc: "Best of all, the software upgrade is completely free."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "at your earliest convenience",
        category: "简单",
        stem: "Please review the attached consulting agreement and return a signed copy ________.",
        options: ["at your earliest convenience", "at the moment", "at most", "best of all"],
        correct: "at your earliest convenience",
        explanations: {
            guide: "商务邮件礼貌催办句末状语考点。return a signed copy ________ 结合请审阅所附咨询协议并“在您方便时尽早”寄回签字副本，选 at your earliest convenience。",
            family: "at your earliest convenience (请尽早/在您方便时尽快) | at the moment (目前) | at most (至多) | best of all (最棒的是)。",
            details: "Please sign and return ... at your earliest convenience 属于TOEIC Part 6/7 商务信函最高频结尾套语。",
            cn: "请审阅随附的咨询协议，并在您方便的时候尽早寄回一份签署后的副本。",
            jp: "添付のコンサルティング契約書をご確認の上、ご都合がつき次第なるべく早く（at your earliest convenience）署名済みのコピーをご返送ください。"
        }
    },
    {
        id: 2,
        target: "baggage claim area",
        category: "简单",
        stem: "Upon disembarking from the international flight, travelers should proceed directly to the ________ to retrieve their checked suitcases.",
        options: ["baggage claim area", "banquet hall", "benefits package", "behind schedule"],
        correct: "baggage claim area",
        explanations: {
            guide: "机场差旅场景名词考点。proceed directly to the ________ to retrieve their checked suitcases 结合下国际航班后旅客应直接前往“行李提取处”领取托运行李箱，选 baggage claim area。",
            family: "baggage claim area (n.行李提取处) | banquet hall (n.宴会厅) | benefits package (n.福利待遇) | behind schedule (落后于计划)。",
            details: "retrieve checked suitcases at the baggage claim area 属于航空旅行与接机指南高频表达。banquet hall（宴会厅）与机场托运行李无关。",
            cn: "走下国际航班后，旅客应直接前往行李提取处领取托运的行李箱。",
            jp: "国際線から降機した旅行者は、受託手荷物のスーツケースを受け取るために手荷物受取所（baggage claim area）へ直接お進みください。"
        }
    },
    {
        id: 3,
        target: "banquet hall",
        category: "简单",
        stem: "The hospitality coordinator reserved the hotel's grand ________ to accommodate 400 guests for the annual charity gala.",
        options: ["banquet hall", "baggage claim area", "benefits package", "at the moment"],
        correct: "banquet hall",
        explanations: {
            guide: "酒店活动场地复合名词考点。reserved the hotel's grand ________ to accommodate 400 guests for the annual charity gala 结合接待协调员预订了酒店的大“宴会厅”以容纳400位宾客参加年度慈善晚宴，选 banquet hall。",
            family: "banquet hall (n.宴会厅) | baggage claim area (n.行李提取处) | benefits package (n.福利待遇) | at the moment (目前)。",
            details: "reserve the grand banquet hall 属于酒店餐饮与企业年会筹备高频词组。",
            cn: "接待协调员预订了酒店的大宴会厅，以便容纳400位宾客出席年度慈善晚宴。",
            jp: "ホスピタリティコーディネーターは、毎年恒例のチャリティーガラに400人のゲストを収容するため、ホテルの大宴会場（banquet hall）を予約しました。"
        }
    },
    {
        id: 4,
        target: "benefits package",
        category: "简单",
        stem: "In addition to a competitive base salary, the corporation offers a comprehensive ________ that includes dental coverage and paid parental leave.",
        options: ["benefits package", "banquet hall", "baggage claim area", "at the latest"],
        correct: "benefits package",
        explanations: {
            guide: "企业招聘福利待遇名词考点。offers a comprehensive ________ that includes dental coverage and paid parental leave 结合除具竞争力的基本薪资外，公司还提供包含牙科保险和带薪育儿假的全面“福利待遇”，选 benefits package。",
            family: "benefits package (n.一揽子福利待遇) | banquet hall (n.宴会厅) | baggage claim area (n.行李提取处) | at the latest (最迟)。",
            details: "a comprehensive benefits package 属于招聘广告与录用通知（Job Offer）核心高频词组。",
            cn: "除了具有竞争力的基本薪资外，该公司还提供包括牙科保险和带薪育儿假在内的全面福利待遇。",
            jp: "競争力のある基本給に加えて、同社は歯科保険や有給の育児休暇を含む包括的な福利厚生パッケージ（benefits package）を提供しています。"
        }
    },
    {
        id: 5,
        target: "at the latest",
        category: "简单",
        stem: "All department heads must submit their finalized Q4 budget proposals to the finance director by Tuesday at 5:00 P.M. ________.",
        options: ["at the latest", "at the moment", "best of all", "behind schedule"],
        correct: "at the latest",
        explanations: {
            guide: "截止期限强调短语考点。by Tuesday at 5:00 P.M. ________ 结合所有部门负责人必须“最迟”在周二下午5点前向财务总监提交最终版第四季度预算提案，选 at the latest。",
            family: "at the latest (最迟/最晚) | at the moment (目前/此刻) | best of all (最重要的是) | behind schedule (落后于计划)。",
            details: "by + 具体时间点 + at the latest 属于职场任务催交与截止日期通知极高频固定结构。",
            cn: "所有部门负责人必须最迟在周二下午5点前向财务总监提交最终定稿的第四季度预算提案。",
            jp: "すべての部門長は、遅くとも（at the latest）火曜日の午後5時までに、確定した第4四半期の予算案を財務ディレクターに提出しなければなりません。"
        }
    },
    {
        id: 6,
        target: "behind schedule",
        category: "简单",
        stem: "Severe winter storms delayed steel shipments, pushing the stadium construction project three weeks ________.",
        options: ["behind schedule", "at the moment", "at most", "best of all"],
        correct: "behind schedule",
        explanations: {
            guide: "工程进度延误短语考点。delayed steel shipments, pushing the stadium construction project three weeks ________ 结合严冬暴风雪延误了钢材运输，导致体育场建设项目“比原计划落后/延误”三周，选 behind schedule。",
            family: "behind schedule (落后于计划/延误) | at the moment (目前) | at most (至多) | best of all (最棒的是)。",
            details: "push/fall behind schedule 属于工程建设与供应链风险汇报核心搭配，与 ahead of schedule（提前）互为反义。",
            cn: "严酷的冬季暴风雪延误了钢材运输，使体育场建设项目比原定计划推迟了三周。",
            jp: "激しい冬の嵐により鉄鋼の出荷が遅れ、スタジアムの建設プロジェクトは予定より3週間遅れる（behind schedule）ことになりました。"
        }
    },
    {
        id: 7,
        target: "at least",
        category: "中等",
        stem: "To qualify for the senior logistics manager role, candidates must possess ________ seven years of international supply chain experience.",
        options: ["at least", "at most", "at the moment", "at the latest"],
        correct: "at least",
        explanations: {
            guide: "招聘最低门槛限定短语考点。must possess ________ seven years of international supply chain experience 结合要符合高级物流经理职位的资格，候选人必须具备“至少”七年国际供应链经验，选 at least。",
            family: "at least (至少/不少于) | at most (至多/不超过) | at the moment (目前) | at the latest (最迟)。",
            details: "possess at least + 年限/学历 属于招聘启事最低任职资格描述高频搭配。at most（至多）与岗位资历要求逻辑相反。",
            cn: "要符合高级物流经理职位的任职资格，候选人必须拥有至少七年的国际供应链管理经验。",
            jp: "上級ロジスティクスマネージャーの職位の資格を得るには、候補者は少なくとも（at least）7年間の国際サプライチェーンの経験を有している必要があります。"
        }
    },
    {
        id: 8,
        target: "at most",
        category: "中等",
        stem: "Due to fire code regulations, the executive boardroom can accommodate ________ twenty-four participants during any single session.",
        options: ["at most", "at least", "at the moment", "best of all"],
        correct: "at most",
        explanations: {
            guide: "场地人数上限限定短语考点。Due to fire code regulations, the executive boardroom can accommodate ________ twenty-four participants 结合根据消防法规，行政董事会会议室单场会议“最多/至多”容纳24名与会者，选 at most。",
            family: "at most (至多/最多/不超过) | at least (至少) | at the moment (目前) | best of all (最棒的是)。",
            details: "Due to fire code regulations（消防规定）明确提示此处为最大承载人数上限，必须选 at most，区别于表下限的 at least。",
            cn: "根据消防法规，行政董事会会议室在任何单场会议期间最多只能容纳二十四名与会者。",
            jp: "消防法の規制により、役員会議室は1回のセッションで最大でも（at most）24人の参加者しか収容できません。"
        }
    },
    {
        id: 9,
        target: "at the moment",
        category: "中等",
        stem: "All customer support representatives are assisting other callers ________, so please remain on the line or leave a callback number.",
        options: ["at the moment", "at the latest", "at your earliest convenience", "best of all"],
        correct: "at the moment",
        explanations: {
            guide: "当前状态时间状语考点。All customer support representatives are assisting other callers ________ 结合所有客服代表“此刻/目前”正在接听其他来电，请保持在线或留下回电号码，选 at the moment。",
            family: "at the moment (目前/此刻) | at the latest (最迟) | at your earliest convenience (在您方便时尽早) | best of all (最棒的是)。",
            details: "are assisting ... at the moment 属于客服电话语音提示与现在进行时态高频搭配。",
            cn: "所有客户支持代表目前正在接听其他来电，请保持通话或留下您的回电号码。",
            jp: "ただいま（at the moment）すべてのカスタマーサポート担当者が他のお客様の対応をしておりますので、そのままお待ちいただくか折り返し先の番号をお残しください。"
        }
    },
    {
        id: 10,
        target: "best of all",
        category: "中等",
        stem: "The upgraded enterprise CRM suite automates client invoicing, tracks sales leads in real time, and, ________, requires zero additional licensing fees.",
        options: ["best of all", "behind schedule", "at the latest", "at most"],
        correct: "best of all",
        explanations: {
            guide: "产品优势递进强调短语考点。automates client invoicing, tracks sales leads in real time, and, ________, requires zero additional licensing fees 结合升级版企业CRM套件自动开具发票、实时追踪销售线索，“最棒的是”无需额外许可费用，选 best of all。",
            family: "best of all (最棒的是/最重要的是) | behind schedule (落后于计划) | at the latest (最迟) | at most (至多)。",
            details: "and, best of all, ... 属于产品营销文案、软件发布宣传与促销通知高频插入语，用于引出最吸引客户的卖点。",
            cn: "升级后的企业客户关系管理套件可自动开具客户发票、实时追踪销售线索，最棒的是，它无需任何额外的许可费用。",
            jp: "アップグレードされた企業向けCRMスイートは、顧客への請求書発行を自動化し、営業リードをリアルタイムで追跡し、何よりも素晴らしいことに（best of all）、追加のライセンス料が一切かかりません。"
        }
    },
    {
        id: 11,
        target: "behind schedule",
        category: "中等",
        stem: "To prevent the software migration from falling further ________, the IT director authorized overtime pay for the engineering team.",
        options: ["behind schedule", "at the moment", "at your earliest convenience", "best of all"],
        correct: "behind schedule",
        explanations: {
            guide: "固定动介搭配考点。from falling further ________ 结合为防止软件迁移进度进一步“落后于计划”，IT总监批准了工程团队的加班费，选 behind schedule。",
            family: "behind schedule (落后于计划/延误) | at the moment (目前) | at your earliest convenience (请尽早) | best of all (最棒的是)。",
            details: "fall further behind schedule 属于项目管理与危机应对高频固定搭配，意为进一步落后于预定进度。",
            cn: "为防止软件迁移项目进度进一步滞后，IT总监批准向工程团队支付加班费。",
            jp: "ソフトウェアの移行が予定よりさらに遅れる（falling further behind schedule）のを防ぐため、ITディレクターはエンジニアリングチームへの残業代支給を承認しました。"
        }
    },
    {
        id: 12,
        target: "banquet hall",
        category: "中等",
        stem: "Catering staff spent the entire afternoon arranging floral centerpieces and audio equipment inside the main ________.",
        options: ["banquet hall", "baggage claim area", "benefits package", "at least"],
        correct: "banquet hall",
        explanations: {
            guide: "会务布置场所名词考点。arranging floral centerpieces and audio equipment inside the main ________ 结合餐饮工作人员整个下午都在主“宴会厅”内布置桌面花艺和音响设备，选 banquet hall。",
            family: "banquet hall (n.宴会厅) | baggage claim area (n.行李提取处) | benefits package (n.福利待遇) | at least (至少)。",
            details: "inside the main banquet hall 属于酒店会展服务与宴会筹备场景高频表达。",
            cn: "餐饮服务人员整个下午都在主宴会厅内布置桌面花艺和音响设备。",
            jp: "ケータリングスタッフは午後いっぱいかけて、メインの宴会場（banquet hall）内にテーブル装花と音響機器を配置しました。"
        }
    },
    {
        id: 13,
        target: "at your earliest convenience",
        category: "困难",
        stem: "Because our regional headquarters is ________ located near the central train station, visiting clients can reach our offices within minutes.",
        options: ["conveniently", "convenience", "convenient", "conveniences"],
        correct: "conveniently",
        explanations: {
            guide: "同根词副词修饰过去分词考点。is ________ located near the central train station 结构中，助动词 is 与过去分词 located 之间需填入副词作状语，表达区域总部“交通便利地/方便地”位于中央火车站附近，选 conveniently。",
            family: "conveniently (adv.便利地/方便地) | convenience (n.便利/方便) | convenient (adj.方便的) | conveniences (n.便利设施复数)。",
            details: "be conveniently located near... 属于商业地产租赁、酒店宣传及公司简介最高频被动搭配。convenient 是形容词，不可修饰过去分词 located。",
            cn: "由于我们的区域总部地理位置便利，毗邻中央火车站，来访客户只需几分钟即可抵达办公室。",
            jp: "当社の地域本社は中央駅の近くに便利に（conveniently）位置しているため、来訪されるお客様は数分でオフィスに到着できます。"
        }
    },
    {
        id: 14,
        target: "benefits package",
        category: "困难",
        stem: "Merging the two regional logistics networks will prove mutually ________ to both companies by cutting cross-border freight costs in half.",
        options: ["beneficial", "benefit", "beneficiary", "beneficially"],
        correct: "beneficial",
        explanations: {
            guide: "同根词系动词表语形容词考点。will prove mutually ________ to both companies 结构中，系动词 prove 后接副词 mutually 修饰形容词作表语，表达合并两个区域物流网络将被证明对两家公司“互利/有益”，选 beneficial。",
            family: "beneficial (adj.有益的/有利的) | benefit (n.利益/福利；v.有益于) | beneficiary (n.受益人) | beneficially (adv.有益地)。",
            details: "prove mutually beneficial to... 属于企业并购与战略合作新闻高频固定表达。benefit 为名词或动词，beneficiary 指“受益人”，均不可被副词 mutually 修饰作表语。",
            cn: "合并这两个区域物流网络将跨境货运成本减半，事实将证明这对两家公司互利共赢。",
            jp: "2つの地域物流ネットワークを統合することで国境を越えた貨物輸送コストが半減し、両社にとって相互に有益（beneficial）であることが証明されるでしょう。"
        }
    },
    {
        id: 15,
        target: "baggage claim area",
        category: "困难",
        stem: "Passengers whose luggage was delayed during transit must file a formal ________ with the airline service desk before leaving the terminal.",
        options: ["claim", "claimed", "claiming", "claimant"],
        correct: "claim",
        explanations: {
            guide: "熟词僻义单数名词词性考点。must file a formal ________ with the airline service desk 结构中，不定冠词 a 与形容词 formal 提示后接单数可数名词，file a claim 意为“提交索赔/申报单”，表达行李延误的旅客必须在离开航站楼前向航空服务台提交正式“申报/索赔”，选 claim。",
            family: "claim (n.索赔/声明/认领；v.声称/认领) | claimed (v-ed过去式/分词) | claiming (v-ing) | claimant (n.索赔人)。",
            details: "file a claim with... 属于航空理赔、保险理赔及售后维权高频固定搭配，考查 baggage claim（行李认领）中 claim 兼作“索赔/申报”名词的用法。",
            cn: "在转机过程中行李延误的旅客，必须在离开航站楼前向航空公司服务台提交正式申报。",
            jp: "輸送中に手荷物が遅延した乗客は、ターミナルを出る前に航空会社のサービスデスクに正式な申し立て・請求（claim）を提出しなければなりません。"
        }
    },
    {
        id: 16,
        target: "at the moment",
        category: "困难",
        stem: "The keynote speaker paused ________ to allow the audience time to examine the quarterly revenue chart displayed on the screen.",
        options: ["momentarily", "moment", "momentary", "moments"],
        correct: "momentarily",
        explanations: {
            guide: "同根词副词修饰不及物动词考点。paused ________ to allow the audience time... 结构中，需要副词修饰过去式动词 paused，表达主讲人“短暂地/片刻地”停顿了一下以便观众查看屏幕上的季度营收图表，选 momentarily。",
            family: "momentarily (adv.短暂地/片刻地/很快) | moment (n.时刻/瞬间) | momentary (adj.瞬间的/短暂的) | moments (n.复数)。",
            details: "pause momentarily 属于演讲描述与会议记录高阶词汇用法。momentary 是形容词，moment 是名词，均不可直接修饰动词 paused。",
            cn: "主旨演讲嘉宾短暂地停顿了一下，以便让观众有时间查看屏幕上显示的季度营收图表。",
            jp: "基調講演者は、スクリーンに表示された四半期収益チャートを聴衆が確認する時間を与えるため、一瞬・短時間（momentarily）話を止めました。"
        }
    },
    {
        id: 17,
        target: "behind schedule",
        category: "困难",
        stem: "Due to unexpected customs clearance bottlenecks, the arrival of the imported turbine components has been ________ until next Thursday.",
        options: ["rescheduled", "schedule", "scheduling", "scheduler"],
        correct: "rescheduled",
        explanations: {
            guide: "同根词被动语态过去分词考点。the arrival ... has been ________ until next Thursday 结构中，助动词 has been 后需填入过去分词构成现在完成时被动语态，表达由于意外的清关瓶颈，进口涡轮机部件的到货时间已被“重新安排/改期”至下周四，选 rescheduled。",
            family: "rescheduled (v-ed重新安排/改期) | schedule (n.时间表；v.安排) | scheduling (v-ing/n.排程) | scheduler (n.调度员/日程软件)。",
            details: "has been rescheduled until... 属于物流延误与会议改期通知最高频被动结构。schedule 为原形，不可用于 has been ... 的被动语态中。",
            cn: "由于意外的清关瓶颈，进口涡轮机部件的到货时间已改期至下周四。",
            jp: "予期せぬ通関手続きのボトルネックにより、輸入タービン部品の到着は来週の木曜日まで日程変更（rescheduled）されました。"
        }
    },
    {
        id: 18,
        target: "at most",
        category: "困难",
        stem: "The newly launched enterprise cloud platform consists ________ of automated data analytics modules designed for retail chains.",
        options: ["mostly", "most", "at most", "almost"],
        correct: "mostly",
        explanations: {
            guide: "副词修饰动词短语词义与词性辨析考点。consists ________ of automated data analytics modules 结构中，动词 consists 与介词 of 之间需填入副词修饰动词，表达新推出的企业云平台“主要/大部分”由专为零售连锁店设计的自动化数据分析模块组成，选 mostly。",
            family: "mostly (adv.主要地/多半/大部分) | most (adj./pron./adv.最/大多数) | at most (短语，至多) | almost (adv.几乎，不与 consist of 搭配表“主要由……组成”)。",
            details: "consist mostly of... 属于产品架构介绍与报告分析高频固定搭配（意为“主要由……组成”）。at most 意为“至多/不超过数量上限”，不能修饰 consist of。",
            cn: "新推出的企业云平台主要由专为零售连锁店设计的自动化数据分析模块组成。",
            jp: "新しくリリースされた企業向けクラウドプラットフォームは、主に（mostly）小売チェーン向けに設計された自動データ分析モジュールで構成されています。"
        }
    }
];