// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1151-1160.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "To Whom It May Concern",
        pos: "短",
        ipa: "/tə huːm ɪt meɪ kənˈsɜːrn/",
        cn: "敬启者，致有关负责人（未知收信人姓名的正式公函开头）",
        jp: "関係者各位、ご担当者様",
        family: "concern / concerned / concerning",
        tips: "推荐信、证明信与正式声明开头必考：To Whom It May Concern: I am writing to verify...（敬启者：兹证明……）。",
        desc: "To Whom It May Concern: Please accept this letter of recommendation."
    },
    {
        word: "trade show",
        pos: "短",
        ipa: "/ˈtreɪd ʃoʊ/",
        cn: "贸易展览会，行业展销会",
        jp: "見本市、トレードショー、展示会",
        family: "trade fair / exhibition / booth",
        tips: "B2B市场推广与新品发布必考：exhibit at an international trade show（在国际贸易展览会上参展），trade show booth（展会展位）。",
        desc: "Our sales team will attend the annual trade show."
    },
    {
        word: "turnaround time",
        pos: "短",
        ipa: "/ˈtɜːrnəraʊnd taɪm/",
        cn: "周转时间，处理周期（从接收任务到交付完成的耗时）",
        jp: "所要時間、処理時間、ターンアラウンドタイム",
        family: "turnaround / fast turnaround / processing time",
        tips: "物流配送、维修服务与印刷定制必考：guaranteed 48-hour turnaround time（保证48小时处理周期），reduce turnaround time（缩短周转时间）。",
        desc: "Our print shop offers a 24-hour turnaround time."
    },
    {
        word: "up and running",
        pos: "短",
        ipa: "/ˌʌp ən ˈrʌnɪŋ/",
        cn: "正常运行，投入运转，顺利启动",
        jp: "順調に稼働して、運営が始まって",
        family: "get ... up and running / operational",
        tips: "IT系统上线、设备维修与新店开业必考：The new server will be up and running by Monday.（新服务器将于周一前投入正常运行。）",
        desc: "The upgraded billing system is now up and running."
    },
    {
        word: "up to",
        pos: "短",
        ipa: "/ˈʌp tuː/",
        cn: "多达，高达，至多；由……决定（be up to sb.）",
        jp: "最大〜まで、〜に至るまで；〜次第である",
        family: "up to date / be up to",
        tips: "促销折扣上限与设备承载量必考：save up to 40 percent（最高省40%），accommodate up to 200 guests（最多容纳200位宾客）。",
        desc: "Customers can save up to 30 percent this weekend."
    },
    {
        word: "used to do",
        pos: "短",
        ipa: "/ˈjuːst tə duː/",
        cn: "过去常常做某事（现在已不再如此，注意区分 be used to doing）",
        jp: "以前は〜したものだ（過去の習慣・状態）",
        family: "be used to doing / get used to doing",
        tips: "企业发展史与流程变革对比必考：We used to process invoices manually before adopting cloud software.（在采用云软件之前，我们过去常常手工处理发票。）",
        desc: "Our firm used to operate out of a small office."
    },
    {
        word: "Welcome aboard",
        pos: "短",
        ipa: "/ˈwelkəm əˈbɔːrd/",
        cn: "欢迎加入团队；欢迎登机/登船",
        jp: "ようこそチームへ（新入社員への歓迎）；ご搭乗ありがとうございます",
        family: "on board / aboard / welcome",
        tips: "新员工入职欢迎邮件结尾必考：Welcome aboard, and we look forward to working with you!（欢迎加入我们，期待与您共事！）",
        desc: "Welcome aboard, and best wishes in your new role!"
    },
    {
        word: "when it comes to",
        pos: "短",
        ipa: "/wen ɪt ˈkʌmz tuː/",
        cn: "当提到……时，就……而言（to 为介词，后接名词或动名词 doing）",
        jp: "〜のこととなると、〜に関しては",
        family: "regarding / concerning / with respect to",
        tips: "语法介词 to + doing 必考：When it comes to reducing energy costs, solar panels are ideal.（说到降低能源成本，太阳能电池板非常理想。）",
        desc: "When it comes to cybersecurity, we never compromise."
    },
    {
        word: "within walking distance",
        pos: "短",
        ipa: "/wɪˈðɪn ˈwɔːkɪŋ ˌdɪstəns/",
        cn: "在步行可达范围内，走几步就到",
        jp: "徒歩圏内に、歩いて行ける距離に",
        family: "within driving distance / walking distance of",
        tips: "酒店选址、商业地产租赁与会议交通指南必考：within walking distance of the subway station/convention center（在地铁站/会议中心步行范围内）。",
        desc: "The hotel is within walking distance of the station."
    },
    {
        word: "work ethic",
        pos: "短",
        ipa: "/ˈwɜːrk ˌeθɪk/",
        cn: "职业道德，敬业精神，工作态度",
        jp: "労働倫理、仕事に対する姿勢・勤勉さ",
        family: "ethical / ethically / ethics",
        tips: "员工推荐信与绩效评价高频：strong work ethic（强烈的敬业精神），commend her dedication and work ethic（赞扬她的奉献精神和职业操守）。",
        desc: "Mr. Chen is praised for his strong work ethic."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "trade show",
        category: "简单",
        stem: "Our robotics division will showcase its latest automated warehouse equipment at next month's international ________ in Munich.",
        options: ["trade show", "turnaround time", "work ethic", "within walking distance"],
        correct: "trade show",
        explanations: {
            guide: "B2B行业展会名词考点。showcase its latest automated warehouse equipment at next month's international ________ in Munich 结合我们的机器人部门将在下月慕尼黑国际“贸易展览会/展销会”上展示最新自动化仓储设备，选 trade show。",
            family: "trade show (n.贸易展览会) | turnaround time (n.周转时间) | work ethic (n.职业道德) | within walking distance (在步行范围内)。",
            details: "showcase equipment at an international trade show 属于市场营销与参展通知核心搭配。",
            cn: "我们的机器人部门将在下个月于慕尼黑举办的国际贸易展览会上展示其最新的自动化仓储设备。",
            jp: "当社のロボティクス部門は、来月ミュンヘンで開催される国際見本市（trade show）で最新の自動倉庫機器を展示します。"
        }
    },
    {
        id: 2,
        target: "within walking distance",
        category: "简单",
        stem: "Visiting delegates can easily dine out after evening sessions because dozens of restaurants are located ________ of the convention hotel.",
        options: ["within walking distance", "up and running", "when it comes to", "used to do"],
        correct: "within walking distance",
        explanations: {
            guide: "地理位置距离短语考点。dozens of restaurants are located ________ of the convention hotel 结合数十家餐厅位于会议酒店的“步行可达范围内”，参会代表晚间会议后可轻松外出就餐，选 within walking distance。",
            family: "within walking distance (在步行可达范围内) | up and running (正常运行) | when it comes to (当提到……时) | used to do (过去常常)。",
            details: "located within walking distance of... 属于酒店介绍、会展指南及商业地产租赁最高频表达。",
            cn: "来访的参会代表在晚间会议结束后可以轻松外出就餐，因为会议酒店步行范围内就有数十家餐厅。",
            jp: "コンベンションホテルの徒歩圏内（within walking distance）に数十軒のレストランが位置しているため、来訪した代表者は夜のセッション後に気軽に外食できます。"
        }
    },
    {
        id: 3,
        target: "up and running",
        category: "简单",
        stem: "Network engineers worked throughout the night to ensure the upgraded cloud payroll system would be ________ before Monday morning.",
        options: ["up and running", "within walking distance", "up to", "used to"],
        correct: "up and running",
        explanations: {
            guide: "IT系统正常运转表语考点。ensure the upgraded cloud payroll system would be ________ before Monday morning 结合网络工程师通宵工作以确保升级后的云端薪资系统在周一上午前“投入正常运行”，选 up and running。",
            family: "up and running (正常运行/投入运转) | within walking distance (在步行范围内) | up to (多达) | used to (过去常常)。",
            details: "system/machinery will be up and running 属于IT维护通告与新生产线投产新闻核心习语。",
            cn: "网络工程师们通宵工作，以确保升级后的云端薪资系统在周一上午之前投入正常运行。",
            jp: "ネットワークエンジニアは夜通し作業を行い、アップグレードされたクラウド給与システムが月曜日の朝までに順調に稼働する（up and running）ようにしました。"
        }
    },
    {
        id: 4,
        target: "turnaround time",
        category: "简单",
        stem: "By installing high-speed digital presses, the commercial printing facility reduced its average ________ for custom brochures from five days to 48 hours.",
        options: ["turnaround time", "trade show", "work ethic", "within walking distance"],
        correct: "turnaround time",
        explanations: {
            guide: "订单处理周期复合名词考点。reduced its average ________ for custom brochures from five days to 48 hours 结合通过安装高速数字印刷机，该商业印刷厂将定制宣传册的平均“周转时间/交货周期”从五天缩短至48小时，选 turnaround time。",
            family: "turnaround time (n.周转时间/处理周期) | trade show (n.贸易展览会) | work ethic (n.职业道德) | within walking distance (在步行范围内)。",
            details: "reduce turnaround time from... to... 属于物流配送、印刷服务及售后维修宣传核心词汇。",
            cn: "通过安装高速数字印刷机，这家商业印刷厂将定制宣传册的平均周转时间从五天缩短到了48小时。",
            jp: "高速デジタル印刷機を導入することで、その商業印刷施設は特注パンフレットの平均所要時間・納期（turnaround time）を5日間から48時間に短縮しました。"
        }
    },
    {
        id: 5,
        target: "work ethic",
        category: "简单",
        stem: "Throughout her internship in the accounting department, Ms. Park demonstrated an exceptional ________ and remarkable attention to detail.",
        options: ["work ethic", "trade show", "turnaround time", "up and running"],
        correct: "work ethic",
        explanations: {
            guide: "员工职业素养复合名词考点。demonstrated an exceptional ________ and remarkable attention to detail 结合在会计部实习期间，朴女士展现出了卓越的“职业道德/敬业精神”和对细节的非凡关注，选 work ethic。",
            family: "work ethic (n.职业道德/敬业精神) | trade show (n.贸易展览会) | turnaround time (n.周转时间) | up and running (正常运行)。",
            details: "demonstrate an exceptional/strong work ethic 属于员工推荐信与绩效考核评语最高频词组。",
            cn: "在会计部门实习期间，朴女士展现出了卓越的敬业精神以及对细节的非凡关注。",
            jp: "経理部門でのインターンシップ期間中、パク氏は卓越した労働倫理・仕事への姿勢（work ethic）と細部への驚くべき配慮を示しました。"
        }
    },
    {
        id: 6,
        target: "up to",
        category: "简单",
        stem: "During our annual warehouse clearance event, corporate buyers can save ________ 45 percent on ergonomic office furniture.",
        options: ["up to", "used to", "up and running", "when it comes to"],
        correct: "up to",
        explanations: {
            guide: "折扣幅度上限限定短语考点。can save ________ 45 percent on ergonomic office furniture 结合在年度仓库清仓活动期间，企业买家购买人体工学办公家具“最高/多达”可节省45%，选 up to。",
            family: "up to (多达/高达/至多) | used to (过去常常) | up and running (正常运行) | when it comes to (当提到……时)。",
            details: "save up to + 百分比 属于零售促销广告与企业采购优惠通告核心搭配。",
            cn: "在我们的年度仓库清仓活动期间，企业买家购买人体工学办公家具最高可节省百分之四十五。",
            jp: "毎年恒例の倉庫クリアランスイベント期間中、法人バイヤーは人間工学に基づいたオフィス家具を最大（up to）45%割引でご購入いただけます。"
        }
    },
    {
        id: 7,
        target: "To Whom It May Concern",
        category: "中等",
        stem: "________: Please accept this official letter as verification that Mr. David Chen has been employed full-time as a Senior Systems Architect since 2021.",
        options: ["To Whom It May Concern", "Welcome aboard", "When it comes to", "Up and running"],
        correct: "To Whom It May Concern",
        explanations: {
            guide: "正式公函开场称呼语考点。________: Please accept this official letter as verification that Mr. David Chen has been employed... 结合“敬启者/致有关负责人”：请接受此正式函件作为大卫·陈先生自2021年起全职担任高级系统架构师的在职证明，选 To Whom It May Concern。",
            family: "To Whom It May Concern (敬启者/致有关负责人) | Welcome aboard (欢迎加入) | When it comes to (当提到……时) | Up and running (正常运行)。",
            details: "To Whom It May Concern: 后接冒号，专用于未知具体收信人姓名的在职证明、推荐信或官方声明开头。",
            cn: "敬启者：请接受本正式函件作为大卫·陈先生自2021年以来一直全职担任高级系统架构师的在职证明。",
            jp: "関係者各位（To Whom It May Concern）：デビッド・チェン氏が2021年よりシニアシステムアーキテクトとして常勤雇用されていることを証明する公式書簡としてお受け取りください。"
        }
    },
    {
        id: 8,
        target: "when it comes to",
        category: "中等",
        stem: "________ negotiating international freight contracts, our procurement director brings more than twenty years of global logistics expertise.",
        options: ["When it comes to", "To Whom It May Concern", "Welcome aboard", "Up and running"],
        correct: "When it comes to",
        explanations: {
            guide: "介词短语接动名词考点。________ negotiating international freight contracts, our procurement director brings... 结构中，空格后直接接动名词 negotiating，构成固定搭配 when it comes to doing sth.（当提到做某事时/在……方面），选 When it comes to。",
            family: "When it comes to (当提到……时/就……而言，to 为介词后接 doing) | To Whom It May Concern (敬启者) | Welcome aboard (欢迎加入) | Up and running (正常运行)。",
            details: "When it comes to + doing/名词 属于TOEIC Part 5 必考介词 to 陷阱结构，考生易误以为 to 后只能接动词原形。",
            cn: "在谈判国际货运合同方面，我们的采购总监拥有二十多年的全球物流专业经验。",
            jp: "国際貨物契約の交渉のこととなると（When it comes to）、当社の調達ディレクターは20年以上のグローバル物流の専門知識を持っています。"
        }
    },
    {
        id: 9,
        target: "used to do",
        category: "中等",
        stem: "Prior to implementing automated barcode scanners, warehouse associates ________ spend several hours each evening manually counting inventory.",
        options: ["used to", "up to", "up and running", "welcome aboard"],
        correct: "used to",
        explanations: {
            guide: "过去习惯状态助动词短语考点。Prior to implementing automated barcode scanners, warehouse associates ________ spend several hours each evening manually counting inventory 结合在引入自动条码扫描仪之前，仓库员工“过去常常”每晚花几个小时手工盘点库存，选 used to。",
            family: "used to (过去常常，后接动词原形 spend) | up to (多达) | up and running (正常运行) | welcome aboard (欢迎加入)。",
            details: "used to + 动词原形 对比现在自动化流程与过去手工操作，是企业数字化转型案例分析高频句型。",
            cn: "在引入自动条形码扫描仪之前，仓库员工过去常常每天晚上花费数小时人工盘点库存。",
            jp: "自動バーコードスキャナーを導入する前は、倉庫スタッフは毎晩数時間を費やして手作業で在庫を数えていたものでした（used to）。"
        }
    },
    {
        id: 10,
        target: "Welcome aboard",
        category: "中等",
        stem: "We are thrilled to have you join our product engineering group in Seattle—________, and please do not hesitate to ask if you need anything during your first week!",
        options: ["welcome aboard", "within walking distance", "turnaround time", "work ethic"],
        correct: "welcome aboard",
        explanations: {
            guide: "新员工入职欢迎套语考点。thrilled to have you join our product engineering group in Seattle—________, and please do not hesitate to ask... 结合我们非常高兴您加入西雅图的产品工程团队——“欢迎加入我们”，入职第一周如有任何需要请随时开口，选 welcome aboard。",
            family: "welcome aboard (欢迎加入团队/欢迎登机) | within walking distance (在步行范围内) | turnaround time (周转时间) | work ethic (职业道德)。",
            details: "Welcome aboard! 属于人力资源欢迎邮件（Welcome Email）与团队内部介绍信经典高频表达。",
            cn: "我们非常高兴您加入我们西雅图的产品工程团队——欢迎加入，入职第一周如有任何需要请随时提出！",
            jp: "シアトルの製品エンジニアリンググループにご参加いただき大変嬉しく思います——ようこそチームへ（welcome aboard）。最初の1週間で何か必要なことがあれば遠慮なくお尋ねください！"
        }
    },
    {
        id: 11,
        target: "up to",
        category: "中等",
        stem: "Whether the regional branch chooses to lease additional warehouse space or outsource fulfillment is entirely ________ the operations manager.",
        options: ["up to", "used to", "up and running", "within walking distance"],
        correct: "up to",
        explanations: {
            guide: "固定表语搭配考点。is entirely ________ the operations manager 结合区域分部是选择租赁额外仓库空间还是外包订单履行，完全“取决于/由……决定”运营经理，选 up to。",
            family: "up to (由……决定，be up to sb.；多达) | used to (过去常常) | up and running (正常运行) | within walking distance (在步行范围内)。",
            details: "be entirely up to sb. 考查 up to 的另一大高频考义（除了表数量上限“多达”之外，作表语表“由某人决定”）。",
            cn: "区域分部是选择租赁额外的仓库空间还是外包订单履行，完全由运营经理决定。",
            jp: "地域支社が追加の倉庫スペースを借りるか、それともフルフィルメントを外部委託するかは、完全にオペレーションマネージャー次第です（is entirely up to）。"
        }
    },
    {
        id: 12,
        target: "trade show",
        category: "中等",
        stem: "Marketing representatives collected over four hundred qualified sales leads while staffing our company's booth at the Frankfurt ________.",
        options: ["trade show", "turnaround time", "work ethic", "within walking distance"],
        correct: "trade show",
        explanations: {
            guide: "展会营销复盘名词考点。while staffing our company's booth at the Frankfurt ________ 结合市场代表在法兰克福“贸易展览会”负责公司展位期间收集了四百多条优质销售线索，选 trade show。",
            family: "trade show (n.贸易展览会) | turnaround time (n.周转时间) | work ethic (n.职业道德) | within walking distance (在步行范围内)。",
            details: "staffing our company's booth at the trade show 属于市场部展会总结报告高频搭配。",
            cn: "市场代表在法兰克福贸易展览会负责公司展位期间，收集了四百多条优质销售线索。",
            jp: "マーケティング担当者は、フランクフルトの見本市（trade show）で自社ブースを担当している間に、400件以上の有望な営業リードを獲得しました。"
        }
    },
    {
        id: 13,
        target: "work ethic",
        category: "困难",
        stem: "All financial advisors employed by our wealth management firm must adhere strictly to ________ investment guidelines and client confidentiality rules.",
        options: ["ethical", "ethic", "ethically", "ethics"],
        correct: "ethical",
        explanations: {
            guide: "同根词前置定语形容词考点。adhere strictly to ________ investment guidelines and client confidentiality rules 结构中，需要形容词修饰名词短语 investment guidelines，ethical 意为“符合职业道德的/伦理的”，表达受雇于我司财富管理公司的所有财务顾问必须严格遵守“符合道德规范的”投资准则，选 ethical。",
            family: "ethical (adj.道德的/伦理的/合规的) | ethic (n.道德准则/行为规范) | ethically (adv.道德上/伦理上) | ethics (n.伦理学/道德规范)。",
            details: "ethical investment guidelines / ethical business practices 属于金融合规与企业社会责任报告高阶词汇，考查 work ethic 中 ethic 的形容词形式 ethical。",
            cn: "受雇于我们财富管理公司的所有财务顾问，都必须严格遵守符合职业道德的投资准则和客户保密规定。",
            jp: "当社の資産運用会社に雇用されているすべてのファイナンシャルアドバイザーは、倫理的な（ethical）投資ガイドラインと顧客の機密保持規則を厳格に遵守しなければなりません。"
        }
    },
    {
        id: 14,
        target: "To Whom It May Concern",
        category: "困难",
        stem: "Several shareholders voiced serious ________ regarding the proposed acquisition's impact on short-term dividend payouts.",
        options: ["concerns", "concerned", "concerning", "concern"],
        correct: "concerns",
        explanations: {
            guide: "可数名词复数词性考点。voiced serious ________ regarding the proposed acquisition's impact 结构中，形容词 serious 后需填入可数名词复数作宾语，voice concerns regarding... 为商业新闻与股东大会报道核心固定搭配，意为“对……表示担忧/关切”，选 concerns。",
            family: "concerns (n.担忧/关切复数；v-三单) | concerned (adj.担心的/有关的) | concerning (prep.关于；v-ing) | concern (n.担忧单数/公司；v.涉及)。",
            details: "voice serious concerns regarding... 属于财经新闻与董事会报告高频搭配，考查 To Whom It May Concern 中 concern 作可数名词“担忧/关切”的复数用法。",
            cn: "几名股东就拟议收购案对短期股息派发的影响表达了严重担忧。",
            jp: "数人の株主が、提案されている買収が短期的な配当支払いに与える影響について深刻な懸念を表明しました（voiced serious concerns）。"
        }
    },
    {
        id: 15,
        target: "used to do",
        category: "困难",
        stem: "Newly hired air traffic controllers undergo six months of intensive simulator training so they quickly get used to ________ high-volume flight schedules.",
        options: ["managing", "manage", "managed", "manages"],
        correct: "managing",
        explanations: {
            guide: "get used to + 动名词高阶语法辨析考点。so they quickly get used to ________ high-volume flight schedules 结构中，get used to 意为“习惯于……”，其中 to 为介词，后面必须接动名词 doing，与 used to do（过去常常做）形成对比，选 managing。",
            family: "managing (v-ing管理/应对，接在介词 to 后) | manage (v.原形，用于 used to do) | managed (v-ed过去式/分词) | manages (v-三单)。",
            details: "对比 used to do（过去常常做）与 be/get used to doing（习惯于做某事），是TOEIC Part 5 语法必考重难点辨析。",
            cn: "新聘用的空中交通管制员要接受六个月的高强度模拟器培训，以便迅速习惯于应对大流量的航班时刻表。",
            jp: "新規採用された航空管制官は6ヶ月間の集中的なシミュレータートレーニングを受け、過密なフライトスケジュールを管理することに素早く慣れる（get used to managing）ようにします。"
        }
    },
    {
        id: 16,
        target: "up and running",
        category: "困难",
        stem: "Once the regional distribution center becomes fully ________ next quarter, delivery times across the Midwest will be cut in half.",
        options: ["operational", "operate", "operation", "operationally"],
        correct: "operational",
        explanations: {
            guide: "同义词系动词表语形容词高阶替换考点。becomes fully ________ next quarter 结构中，系动词 becomes 后接程度副词 fully 修饰形容词作表语，operational 意为“可运行的/投入运营的”（即 up and running 的正式书面同义词），选 operational。",
            family: "operational (adj.可运行的/投入运营的/操作的) | operate (v.操作/运营) | operation (n.运营/手术) | operationally (adv.运营上)。",
            details: "become fully operational 属于基建竣工、新工厂投产及IT系统上线新闻稿高阶替换词汇，直接对应习语 up and running。",
            cn: "一旦区域分销中心在下季度全面投入运营，整个中西部地区的配送时间将缩短一半。",
            jp: "来四半期に地域配送センターが完全に稼働状態（fully operational）になれば、中西部全域の配送時間は半分に短縮されます。"
        }
    },
    {
        id: 17,
        target: "turnaround time",
        category: "困难",
        stem: "Despite a sluggish first half of the fiscal year, the electronics retailer achieved a remarkable financial ________ during the fourth quarter.",
        options: ["turnaround", "turnarounds", "turning", "turned"],
        correct: "turnaround",
        explanations: {
            guide: "商务财经专有名词单数考点。achieved a remarkable financial ________ during the fourth quarter 结构中，不定冠词 a 与形容词 remarkable financial 提示后接单数可数名词，financial turnaround 意为“财务好转/业绩扭亏为盈”，选 turnaround。",
            family: "turnaround (n.好转/扭亏为盈/周转，financial turnaround) | turnarounds (n.复数) | turning (n./v-ing转弯) | turned (v-ed)。",
            details: "achieve a financial/business turnaround 属于财经报道与年度财报分析高阶核心词汇，考查 turnaround time 中 turnaround 独立作“业绩好转/局面扭转”的用法。",
            cn: "尽管本财年上半年表现低迷，但该电子产品零售商在第四季度实现了显著的财务好转。",
            jp: "会計年度の上半期は低迷していたにもかかわらず、その家電小売業者は第4四半期に目覚ましい業績の好転（financial turnaround）を達成しました。"
        }
    },
    {
        id: 18,
        target: "when it comes to",
        category: "困难",
        stem: "All enterprise software licenses must be kept ________ with the latest security patches to prevent unauthorized network intrusions.",
        options: ["up to date", "up to", "used to", "welcome aboard"],
        correct: "up to date",
        explanations: {
            guide: "固定表语形容词短语辨析考点。must be kept ________ with the latest security patches 结构中，keep sth. up to date with... 为IT运维与信息安全管理核心固定搭配，意为“使……保持最新状态/及时更新”，选 up to date。",
            family: "up to date (最新的/紧跟时代的，keep ... up to date) | up to (多达/由……决定，不与 keep ... with 搭配表“保持最新”) | used to (过去常常) | welcome aboard (欢迎加入)。",
            details: "keep software/records up to date with... 属于企业IT安全规范与行政档案管理最高频词组，考查由 up to 延伸出的核心短语 up to date。",
            cn: "所有企业软件许可证都必须及时更新最新的安全补丁，以防止未经授权的网络入侵。",
            jp: "不正なネットワーク侵入を防ぐため、すべての企業向けソフトウェアライセンスは最新のセキュリティパッチで常に最新の状態（up to date）に保たれなければなりません。"
        }
    }
];