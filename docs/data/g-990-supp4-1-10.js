// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1011-1020.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "a bit of",
        pos: "短",
        ipa: "/ə ˈbɪt əv/",
        cn: "一点儿，少量的（后接不可数名词）",
        jp: "少しの、少量の（不可算名詞を伴う）",
        family: "a little bit of / bit / bits",
        tips: "日常办公与进度沟通高频：a bit of time/patience/research（一点时间/耐心/调研），a bit of delay（一点延误）。",
        desc: "We need a bit of extra time."
    },
    {
        word: "a couple of",
        pos: "短",
        ipa: "/ə ˈkʌpl əv/",
        cn: "几个，两三个（后接可数名词复数）",
        jp: "2、3の、いくつかの（可算名詞の複数形を伴う）",
        family: "couple / couples / coupled with",
        tips: "日程安排与数量估算高频：a couple of days/weeks/hours（两三天/两三周/两三个小时），a couple of minor issues（几个小问题）。",
        desc: "The report will be ready in a couple of days."
    },
    {
        word: "a number of",
        pos: "短",
        ipa: "/ə ˈnʌmbər əv/",
        cn: "许多，若干（后接复数名词，谓语动词用复数；注意区分 the number of）",
        jp: "多数の、いくつかの（複数名詞を伴い、動詞も複数形になる）",
        family: "a large number of / a growing number of / the number of",
        tips: "语法主谓一致必考：a number of employees have...（许多员工已经……），a growing number of clients（越来越多的客户）。",
        desc: "A number of clients requested a refund."
    },
    {
        word: "a round of applause",
        pos: "短",
        ipa: "/ə ˌraʊnd əv əˈplɔːz/",
        cn: "一阵掌声，热烈的鼓掌",
        jp: "拍手喝采、ひとしきりの拍手",
        family: "applaud / applauded / applause",
        tips: "会议主持与颁奖典礼高频：give sb. a round of applause（给某人一阵掌声），receive a warm round of applause（赢得热烈掌声）。",
        desc: "Please give the speaker a round of applause."
    },
    {
        word: "above all",
        pos: "短",
        ipa: "/əˌbʌv ˈɔːl/",
        cn: "最重要的是，尤其是，首要的是",
        jp: "とりわけ、何よりもまず、最も重要なことに",
        family: "above all else / first of all",
        tips: "高管致辞与核心原则强调高频：Above all, safety comes first.（最重要的是，安全第一。）",
        desc: "Above all, we must prioritize customer satisfaction."
    },
    {
        word: "account balance",
        pos: "短",
        ipa: "/əˈkaʊnt ˈbæləns/",
        cn: "账户余额，账面结余",
        jp: "口座残高、勘定残高",
        family: "checking account balance / outstanding balance",
        tips: "银行金融与财务对账高频：check your account balance（查询您的账户余额），maintain a minimum account balance（保持最低账户余额）。",
        desc: "You can check your account balance online."
    },
    {
        word: "advance notice",
        pos: "短",
        ipa: "/ədˈvæns ˈnoʊtɪs/",
        cn: "事先通知，提前通知",
        jp: "事前通知、予告",
        family: "without advance notice / subject to change without notice",
        tips: "行政制度与合同变更高频：give two weeks' advance notice（提前两周通知），without advance notice（恕不另行通知）。",
        desc: "Please provide at least 24 hours' advance notice."
    },
    {
        word: "advanced degree",
        pos: "短",
        ipa: "/ədˈvænst dɪˈɡriː/",
        cn: "高等学位（如硕士或博士学位）",
        jp: "上級学位（修士号や博士号など）",
        family: "hold an advanced degree / master's degree",
        tips: "高端人才招聘启事高频：candidates with an advanced degree in engineering（拥有工程学高等学位的候选人）。",
        desc: "The research role requires an advanced degree."
    },
    {
        word: "after all",
        pos: "短",
        ipa: "/ˈæftər ɔːl/",
        cn: "毕竟，终究，归根结底",
        jp: "結局のところ、やはり、何といっても",
        family: "afterward / afterwards",
        tips: "商务论证与结果反转高频：decide to proceed after all（最终还是决定继续推进），After all, quality matters most.（毕竟品质最重要。）",
        desc: "The outdoor event was not canceled after all."
    },
    {
        word: "ahead of schedule",
        pos: "短",
        ipa: "/əˌhed əv ˈskedʒuːl/",
        cn: "提前，比原定计划早",
        jp: "予定より早く、スケジュールより前倒しで",
        family: "behind schedule / on schedule",
        tips: "工程竣工与物流交付高频：complete the project ahead of schedule（提前完成项目），arrive ahead of schedule（提前抵达）。",
        desc: "The construction crew finished ahead of schedule."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "ahead of schedule",
        category: "简单",
        stem: "Thanks to favorable weather conditions, the contractors completed the bridge renovation two weeks ________.",
        options: ["ahead of schedule", "after all", "above all", "a round of applause"],
        correct: "ahead of schedule",
        explanations: {
            guide: "工程进度短语考点。completed the bridge renovation two weeks ________ 结合得益于良好天气，承包商提前两周完成了桥梁翻新，选 ahead of schedule。",
            family: "ahead of schedule (提前于计划) | after all (毕竟/终究) | above all (最重要的是) | a round of applause (一阵掌声)。",
            details: "ahead of schedule 属于项目管理与施工汇报极高频搭配，常与时间段（two weeks）连用表示“比原计划早两周”。",
            cn: "得益于有利的天气条件，承包商提前两周完成了桥梁翻新工程。",
            jp: "天候に恵まれたおかげで、請負業者は予定より2週間早く（ahead of schedule）橋の改修工事を完了しました。"
        }
    },
    {
        id: 2,
        target: "account balance",
        category: "简单",
        stem: "Corporate cardholders can view their current ________ and download monthly statements through the mobile banking portal.",
        options: ["account balance", "advance notice", "advanced degree", "round of applause"],
        correct: "account balance",
        explanations: {
            guide: "银行金融复合名词考点。view their current ________ and download monthly statements 结合公司持卡人可通过手机银行查看当前“账户余额”并下载月度对账单，选 account balance。",
            family: "account balance (n.账户余额) | advance notice (n.提前通知) | advanced degree (n.高等学位) | round of applause (n.一阵掌声)。",
            details: "view/check account balance 属于银行业务与财务报销高频搭配。advance notice（提前通知）与下载银行对账单无关。",
            cn: "公司持卡人可以通过手机银行门户查看其当前账户余额并下载月度对账单。",
            jp: "法人カード所有者は、モバイルバンキングポータルを通じて現在の口座残高（account balance）を確認し、月次明細書をダウンロードできます。"
        }
    },
    {
        id: 3,
        target: "advance notice",
        category: "简单",
        stem: "Employees wishing to take personal leave must submit a written request to their supervisor with at least five days' ________.",
        options: ["advance notice", "account balance", "advanced degree", "a bit of"],
        correct: "advance notice",
        explanations: {
            guide: "企业请假制度固定搭配考点。with at least five days' ________ 结合希望休事假的员工必须至少提前五天向主管提交书面申请（事先通知），选 advance notice。",
            family: "advance notice (n.事先通知/提前通知) | account balance (n.账户余额) | advanced degree (n.高等学位) | a bit of (一点儿)。",
            details: "days'/weeks' advance notice 属于HR考勤与行政通知核心词组，意为“提前几天/几周通知”。",
            cn: "希望休事假的员工必须至少提前五天向其主管提交书面申请通知。",
            jp: "私用休暇の取得を希望する従業員は、少なくとも5日前の事前通知（advance notice）をもって上司に書面で申請書を提出しなければなりません。"
        }
    },
    {
        id: 4,
        target: "advanced degree",
        category: "简单",
        stem: "Applicants for the senior biochemist position must hold an ________ in molecular biology or a closely related scientific field.",
        options: ["advanced degree", "account balance", "advance notice", "a couple of"],
        correct: "advanced degree",
        explanations: {
            guide: "招聘学历要求名词短语考点。must hold an ________ in molecular biology 结合高级生物化学家职位的申请者必须拥有分子生物学或相关科学领域的“高等学位”，选 advanced degree。",
            family: "advanced degree (n.高等学位/硕博学位) | account balance (n.账户余额) | advance notice (n.提前通知) | a couple of (几个)。",
            details: "hold an advanced degree in... 属于高端研发岗位招聘启事固定表达。注意不定冠词 an 提示后接元音开头的 advanced degree。",
            cn: "高级生物化学家职位的申请者必须拥有分子生物学或密切相关科学领域的高等学位。",
            jp: "上級生化学者の職位への応募者は、分子生物学または密接に関連する科学分野の上級学位（advanced degree）を取得している必要があります。"
        }
    },
    {
        id: 5,
        target: "a round of applause",
        category: "简单",
        stem: "The conference moderator asked the audience to give Dr. Chen ________ following her inspiring keynote presentation.",
        options: ["a round of applause", "an account balance", "an advanced degree", "a bit of"],
        correct: "a round of applause",
        explanations: {
            guide: "会议致辞固定礼仪搭配考点。give Dr. Chen ________ following her keynote presentation 结合会议主持人在陈博士发表鼓舞人心的主旨演讲后请观众报以“一阵掌声”，选 a round of applause。",
            family: "a round of applause (一阵掌声) | an account balance (账户余额) | an advanced degree (高等学位) | a bit of (一点儿)。",
            details: "give sb. a round of applause 属于Part 3/4 会议介绍与颁奖发言必考固定习语。",
            cn: "在陈博士发表了鼓舞人心的主旨演讲后，会议主持人请现场观众报以热烈的掌声。",
            jp: "会議の司会者は、チェン博士の感動的な基調講演の後、聴衆に博士へ拍手喝采（a round of applause）を送るよう求めました。"
        }
    },
    {
        id: 6,
        target: "a couple of",
        category: "简单",
        stem: "The IT technician mentioned that resolving the server configuration error would only take ________ hours.",
        options: ["a couple of", "a bit of", "above all", "after all"],
        correct: "a couple of",
        explanations: {
            guide: "可数名词复数修饰限定词考点。only take ________ hours 结构中，hours 为可数名词复数，结合IT技术员提到解决服务器配置错误仅需“两三个”小时，选 a couple of。",
            family: "a couple of (几个/两三个，接可数复数) | a bit of (一点儿，接不可数名词) | above all (最重要的是) | after all (毕竟)。",
            details: "a couple of hours/days 属于日常工作时间预估高频短语，后接可数名词复数；a bit of 后必须接不可数名词。",
            cn: "IT技术员提到，解决服务器配置错误只需要两三个小时。",
            jp: "IT技術者は、サーバー構成エラーの解決には2、3（a couple of）時間しかかからないと述べました。"
        }
    },
    {
        id: 7,
        target: "a number of",
        category: "中等",
        stem: "________ international buyers have expressed strong interest in distributing our new line of eco-friendly packaging.",
        options: ["A number of", "A bit of", "Above all", "After all"],
        correct: "A number of",
        explanations: {
            guide: "主谓一致与复数修饰短语考点。________ international buyers have expressed... 结构中，谓语动词 have expressed 为复数形式，结合“许多”国际买家已表示出浓厚兴趣，选 A number of。",
            family: "A number of (许多/若干，谓语用复数) | A bit of (一点儿，接不可数名词) | Above all (最重要的是) | After all (毕竟)。",
            details: "a number of + 复数名词 + 复数谓语动词，属于TOEIC Part 5 语法核心高频考点。",
            cn: "许多国际买家已对分销我们新推出的环保包装系列产品表示出浓厚兴趣。",
            jp: "多くの（A number of）海外バイヤーが、当社の環境に優しい新パッケージラインの販売代理に強い関心を示しています。"
        }
    },
    {
        id: 8,
        target: "a bit of",
        category: "中等",
        stem: "Although the financial audit is nearly complete, the accounting team still needs ________ extra time to verify overseas invoices.",
        options: ["a bit of", "a couple of", "a number of", "a round of applause"],
        correct: "a bit of",
        explanations: {
            guide: "不可数名词修饰限定词考点。still needs ________ extra time 结构中，time 在此处表示时间长度，为不可数名词，结合会计团队仍需要“一点儿”额外时间核对海外发票，选 a bit of。",
            family: "a bit of (一点儿，接不可数名词) | a couple of (几个，接可数复数) | a number of (许多，接可数复数) | a round of applause (一阵掌声)。",
            details: "a bit of extra time/patience/help 属于职场沟通高频表达，注意区分 a bit of（接不可数名词）与 a couple of / a number of（接可数名词复数）。",
            cn: "尽管财务审计已接近尾声，会计团队仍需要一点额外时间来核实海外发票。",
            jp: "財務監査はほぼ完了していますが、経理チームは海外の請求書を確認するためにまだ少しの（a bit of）追加時間を必要としています。"
        }
    },
    {
        id: 9,
        target: "above all",
        category: "中等",
        stem: "When selecting a cloud storage vendor, enterprises should evaluate encryption standards, server uptime, and, ________, data privacy compliance.",
        options: ["above all", "after all", "ahead of schedule", "a bit of"],
        correct: "above all",
        explanations: {
            guide: "递进强调插入语考点。evaluate encryption standards, server uptime, and, ________, data privacy compliance 结合企业在选择云存储供应商时应评估加密标准、服务器运行时间，以及“最重要的”数据隐私合规性，选 above all。",
            family: "above all (最重要的是/首要的是) | after all (毕竟/终究) | ahead of schedule (提前) | a bit of (一点儿)。",
            details: "and, above all, ... 属于商务报告与高管决策分析高频插入语结构，用于引出最核心的考量因素。",
            cn: "在选择云存储供应商时，企业应评估加密标准、服务器正常运行时间，以及最重要的数据隐私合规性。",
            jp: "クラウドストレージベンダーを選定する際、企業は暗号化基準、サーバーの稼働時間、そして何よりもまず（above all）データプライバシーへの準拠を評価すべきです。"
        }
    },
    {
        id: 10,
        target: "after all",
        category: "中等",
        stem: "Despite initial concerns about shipping delays, the trade show promotional brochures arrived on time ________.",
        options: ["after all", "above all", "ahead of schedule", "advance notice"],
        correct: "after all",
        explanations: {
            guide: "句末转折归纳副词短语考点。Despite initial concerns..., the brochures arrived on time ________ 结合尽管最初担心运输延误，展会宣传册“终究/最终还是”准时送达了，选 after all。",
            family: "after all (终究/毕竟/最终还是) | above all (最重要的是) | ahead of schedule (提前于计划) | advance notice (事先通知)。",
            details: "after all 置于句末常表示“与先前的担忧或预期相反，最终还是发生了”，且句中已有 on time（准时），不可再接 ahead of schedule（提前）。",
            cn: "尽管最初担心运输延误，但展会宣传册最终还是准时送达了。",
            jp: "配送の遅延に対する当初の懸念にもかかわらず、展示会の販促パンフレットは結局のところ（after all）時間通りに到着しました。"
        }
    },
    {
        id: 11,
        target: "ahead of schedule",
        category: "中等",
        stem: "By streamlining the quality assurance workflow, the assembly plant delivered the entire export shipment ________.",
        options: ["ahead of schedule", "after all", "above all", "a round of applause"],
        correct: "ahead of schedule",
        explanations: {
            guide: "供应链交付状态状语考点。delivered the entire export shipment ________ 结合通过精简质检流程，装配厂“提前”交付了整批出口货物，选 ahead of schedule。",
            family: "ahead of schedule (提前/早于原定计划) | after all (毕竟) | above all (最重要的是) | a round of applause (一阵掌声)。",
            details: "deliver a shipment ahead of schedule 属于外贸物流与生产管理核心高频表达。",
            cn: "通过精简质量保证工作流程，该装配厂提前交付了整批出口货物。",
            jp: "品質保証のワークフローを合理化したことで、その組立工場は輸出貨物全体を予定より早く（ahead of schedule）納品しました。"
        }
    },
    {
        id: 12,
        target: "advance notice",
        category: "中等",
        stem: "Please note that scheduled maintenance on the corporate intranet will occur tonight, and all file transfers will be suspended without ________.",
        options: ["advance notice", "account balance", "advanced degree", "round of applause"],
        correct: "advance notice",
        explanations: {
            guide: "官方免责声明固定搭配考点。suspended without ________ 结合请注意企业内网今晚将进行例行维护，所有文件传输将暂停，恕不“另行通知/事先通知”，选 advance notice。",
            family: "advance notice (n.事先通知) | account balance (n.账户余额) | advanced degree (n.高等学位) | round of applause (n.一阵掌声)。",
            details: "without advance notice / without prior notice 属于IT公告、服务条款及交通时刻表极高频固定短语。",
            cn: "请注意，企业内网将于今晚进行例行维护，所有文件传输将暂停，恕不另行通知。",
            jp: "今夜、社内イントラネットの定期メンテナンスが実施されるため、すべてのファイル転送が事前通知（advance notice）なしに停止されますのでご注意ください。"
        }
    },
    {
        id: 13,
        target: "a number of",
        category: "困难",
        stem: "While ________ registered participants has doubled since last year, the total seating capacity of the auditorium remains unchanged.",
        options: ["the number of", "a number of", "a couple of", "a bit of"],
        correct: "the number of",
        explanations: {
            guide: "近形短语主谓一致深度辨析考点。While ________ registered participants has doubled since last year 结构中，从句谓语动词 has doubled 为单数第三人称形式，表达“……的数量”已比去年翻倍，必须选 the number of，而非接复数谓语的 a number of。",
            family: "the number of (……的数量，谓语用单数) | a number of (许多，谓语用复数) | a couple of (几个，谓语用复数) | a bit of (一点儿，接不可数名词)。",
            details: "the number of + 复数名词 + 单数谓语 vs. a number of + 复数名词 + 复数谓语，是TOEIC Part 5 经典高阶语法陷阱。",
            cn: "虽然注册参会者的数量自去年以来翻了一番，但礼堂的总座位数保持不变。",
            jp: "登録参加者の数（the number of）は昨年から倍増していますが、講堂の総座席数は変わっていません。"
        }
    },
    {
        id: 14,
        target: "a round of applause",
        category: "困难",
        stem: "The retiring chief financial officer was warmly ________ by over three hundred colleagues for her decades of dedicated service.",
        options: ["applauded", "applause", "applauding", "applauds"],
        correct: "applauded",
        explanations: {
            guide: "同根词被动语态动词分词考点。was warmly ________ by over three hundred colleagues 结构中，主语与动作之间为被动关系，需在助动词 was 和副词 warmly 后填入过去分词构成被动语态，表达即将退休的首席财务官受到三百多名同事的热烈“鼓掌致敬”，选 applauded。",
            family: "applauded (v-ed鼓掌/赞赏) | applause (n.掌声，不可数名词) | applauding (v-ing) | applauds (v-三单)。",
            details: "be warmly applauded by... 属于颁奖典礼与高管荣休报道高频被动句式。applause 是不可数名词，不能用于 was warmly ... by 的被动语态中。",
            cn: "即将退休的首席财务官因数十年的敬业奉献，受到了三百多名同事的热烈鼓掌致敬。",
            jp: "退職する最高財務責任者は、数十年にわたる献身的な貢献に対して300人以上の同僚から温かい拍手喝采を受けました（was warmly applauded）。"
        }
    },
    {
        id: 15,
        target: "advanced degree",
        category: "困难",
        stem: "The aerospace engineering division is actively recruiting software specialists with ________ training in machine learning algorithms.",
        options: ["advanced", "advance", "advancement", "advancing"],
        correct: "advanced",
        explanations: {
            guide: "同根词前置定语形容词考点。specialists with ________ training in machine learning algorithms 结构中，需要形容词修饰不可数名词 training，表达在机器学习算法方面受过“高级/高阶”训练的软件专家，选 advanced。",
            family: "advanced (adj.高级的/高阶的/先进的) | advance (n./v./adj.预先的/提前的) | advancement (n.晋升/进步) | advancing (v-ing/adj.前进中的)。",
            details: "advanced training / advanced degree（高阶培训/高等学位）中用 advanced（高级的）；注意区分 advance notice / advance payment（提前通知/预付款）中用 advance 作定语。",
            cn: "航空航天工程部门正在积极招聘在机器学习算法方面受过高级培训的软件专家。",
            jp: "航空宇宙エンジニアリング部門は、機械学習アルゴリズムの高度な（advanced）トレーニングを受けたソフトウェアスペシャリストを積極的に採用しています。"
        }
    },
    {
        id: 16,
        target: "account balance",
        category: "困难",
        stem: "Customers who fail to maintain the required minimum daily ________ will incur a monthly maintenance fee of fifteen dollars.",
        options: ["balance", "balanced", "balancing", "balances"],
        correct: "balance",
        explanations: {
            guide: "银行业务复合名词单数考点。the required minimum daily ________ 结构中，特指单个客户账户所需维持的最低日均“余额”，需用单数可数名词 balance 作宾语，选 balance。",
            family: "balance (n.余额/平衡) | balanced (adj.均衡的/v-ed) | balancing (v-ing/n.平衡) | balances (n.复数/v-三单)。",
            details: "minimum daily balance 属于银行开户协议与信用卡条款核心金融术语。balanced 为形容词，不可在 the required minimum daily 后作名词中心词。",
            cn: "未能维持规定最低日均余额的客户将被收取每月十五美元的账户管理费。",
            jp: "必要な最低日次残高（balance）を維持できない顧客には、月額15ドルの口座維持手数料が発生します。"
        }
    },
    {
        id: 17,
        target: "a couple of",
        category: "困难",
        stem: "Seamless cloud synchronization ________ with automated daily backups ensures that critical client records are never lost.",
        options: ["coupled", "couple", "coupling", "couples"],
        correct: "coupled",
        explanations: {
            guide: "同根词过去分词后置定语搭配考点。Seamless cloud synchronization ________ with automated daily backups ensures... 结构中，句子主干已有谓语动词 ensures，此处需用过去分词构成固定搭配 coupled with（加上/结合），表达无缝云同步“结合”每日自动备份，选 coupled。",
            family: "coupled (v-ed结合/搭配，coupled with) | couple (n.一对/几个；v.连接) | coupling (v-ing/n.联轴器) | couples (n.复数/v-三单)。",
            details: "A coupled with B 属于TOEIC高阶商业写作与产品介绍高频结构，意为“A加上B/A与B相结合”。couple 为动词原形，不能直接作后置定语修饰主语 synchronization。",
            cn: "无缝云同步结合每日自动备份，确保重要的客户记录永不丢失。",
            jp: "シームレスなクラウド同期と（coupled with）毎日の自動バックアップを組み合わせることで、重要な顧客記録が失われることは決してありません。"
        }
    },
    {
        id: 18,
        target: "advance notice",
        category: "困难",
        stem: "To secure discounted early-bird hotel rates for the annual symposium, delegates must submit their ________ reservations by October 15.",
        options: ["advance", "advanced", "advancement", "advancing"],
        correct: "advance",
        explanations: {
            guide: "形近词词义精准辨析考点。submit their ________ reservations by October 15 结构中，修饰名词 reservations（预订），表达代表们必须在10月15日前提交“提前/预先”预订，固定搭配为 advance reservations（提前预订），选 advance。",
            family: "advance (adj./n.提前的/预先的，advance notice/reservations) | advanced (adj.高级的/先进的，advanced degree) | advancement (n.晋升) | advancing (v-ing)。",
            details: "advance reservations/booking/payment/notice（提前预订/预付款/事先通知）固定使用不带 -d 的 advance 作前置定语，意为“提前的”；而 advanced（带 -d）意为“高级的/先进的”。这是TOEIC最高频易混词对。",
            cn: "为享受年度研讨会的早鸟优惠酒店房价，参会代表必须在10月15日前提交提前预订。",
            jp: "年次シンポジウムの割引早期予約ホテル料金を確保するため、参加者は10月15日までに事前（advance）予約を提出する必要があります。"
        }
    }
];