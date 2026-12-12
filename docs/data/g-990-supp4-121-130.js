// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1131-1140.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "right away",
        pos: "短",
        ipa: "/ˌraɪt əˈweɪ/",
        cn: "立刻，马上，立即",
        jp: "すぐに、ただちに",
        family: "immediately / at once / straight away",
        tips: "客服响应与紧急处理必考：address the issue right away（立即处理该问题），ship the replacement right away（马上寄出替换品）。",
        desc: "Our technician will inspect the server right away."
    },
    {
        word: "run into",
        pos: "短",
        ipa: "/rʌn ˈɪntuː/",
        cn: "偶然遇见；遭遇，遇到（困难/问题）",
        jp: "（問題などに）直面する、ぶつかる；偶然出会う",
        family: "ran into / running into / encounter",
        tips: "项目风险与技术故障高频：run into technical difficulties/delays（遇到技术困难/延误），run into a former colleague（偶遇前同事）。",
        desc: "The engineering team ran into unexpected software bugs."
    },
    {
        word: "sales pitch",
        pos: "短",
        ipa: "/ˈseɪlz pɪtʃ/",
        cn: "推销辞，销售推介，商业游说",
        jp: "セールストーク、売り込み文句",
        family: "pitch / make a pitch / elevator pitch",
        tips: "市场营销与客户开发高频：deliver a persuasive sales pitch（发表有说服力的销售推介），refine the product sales pitch（打磨产品推销方案）。",
        desc: "The account executive delivered a convincing sales pitch."
    },
    {
        word: "savings account",
        pos: "短",
        ipa: "/ˈseɪvɪŋz əˌkaʊnt/",
        cn: "储蓄账户，存款账户",
        jp: "普通預金口座、貯蓄口座",
        family: "checking account / high-yield savings account",
        tips: "个人理财与商业银行服务必考：open a high-yield savings account（开立高收益储蓄账户），transfer funds to a savings account（将资金转入储蓄账户）。",
        desc: "You can earn higher interest with a savings account."
    },
    {
        word: "scavenger hunt",
        pos: "短",
        ipa: "/ˈskævɪndʒər hʌnt/",
        cn: "寻宝游戏（团队建设或社区活动常见）",
        jp: "借り物競走、スカベンジャーハント（宝探しゲーム）",
        family: "treasure hunt / team-building activity",
        tips: "企业团建与园区迎新活动高频：organize a city-wide scavenger hunt（组织全城寻宝游戏），participate in the orientation scavenger hunt（参加迎新寻宝活动）。",
        desc: "HR organized a fun scavenger hunt for new hires."
    },
    {
        word: "Should you have any questions",
        pos: "短",
        ipa: "/ʃʊd ju hæv ˈeni ˈkwestʃənz/",
        cn: "如果您有任何疑问（虚拟语气倒装正式套语，同 If you should have...）",
        jp: "万が一ご不明な点がございましたら、ご質問がございましたら",
        family: "If you have any questions / do not hesitate to contact",
        tips: "商务信函结尾与语法倒装必考：Should you have any questions, please contact our support team.（如果您有任何疑问，请联系我们的客服团队。）",
        desc: "Should you have any questions, please call our office."
    },
    {
        word: "sign up for",
        pos: "短",
        ipa: "/saɪn ʌp fɔːr/",
        cn: "报名参加，注册，订阅",
        jp: "〜に申し込む、登録する、加入する",
        family: "register for / enroll in / sign-up",
        tips: "员工培训与会员注册必考：sign up for a workshop/seminar（报名参加研讨会/讲座），sign up for our monthly newsletter（订阅我们的月度通讯）。",
        desc: "Employees can sign up for the training workshop online."
    },
    {
        word: "so far",
        pos: "短",
        ipa: "/ˌsoʊ ˈfɑːr/",
        cn: "迄今为止，到目前为止（常与现在完成时连用）",
        jp: "これまでのところ、今のところ",
        family: "thus far / to date / up to now",
        tips: "项目进度与销售业绩汇报必考：Sales have exceeded projections so far this quarter.（本季度迄今为止销售额已超出预期。）",
        desc: "We have received fifty applications so far."
    },
    {
        word: "Stay tuned",
        pos: "短",
        ipa: "/steɪ tuːnd/",
        cn: "敬请期待，持续关注，请勿走开",
        jp: "乞うご期待、引き続きご注目ください、チャンネルはそのままで",
        family: "tune in / stay updated",
        tips: "广播节目、新闻预告与品牌宣传结尾高频：Stay tuned for further announcements about our upcoming product launch.（敬请持续关注我们即将发布新品的后续公告。）",
        desc: "Stay tuned for more updates on our summer sale."
    },
    {
        word: "store credit",
        pos: "短",
        ipa: "/ˈstɔːr ˌkredɪt/",
        cn: "店内消费积分，商店抵用券，退货换购额度",
        jp: "ストアクレジット（店舗内でのみ使える返金用ポイント・商品券）",
        family: "credit / refund / exchange",
        tips: "零售退换货政策必考：issue store credit instead of a cash refund（发放店内消费抵用券而非现金退款），redeem store credit（使用店内积分抵扣）。",
        desc: "Items returned without a receipt receive store credit."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "Should you have any questions",
        category: "简单",
        stem: "________ regarding the updated employee health insurance policy, please contact the human resources benefits coordinator.",
        options: ["Should you have any questions", "Stay tuned", "Right away", "So far"],
        correct: "Should you have any questions",
        explanations: {
            guide: "商务信函条件倒装句首套语考点。________ regarding the updated employee health insurance policy, please contact... 结合“如果您对更新后的员工医疗保险政策有任何疑问”，请联系人力资源福利协调员，选 Should you have any questions。",
            family: "Should you have any questions (如果您有任何疑问) | Stay tuned (敬请期待) | Right away (立刻) | So far (迄今为止)。",
            details: "Should you have any questions regarding... 属于TOEIC Part 6/7 商务邮件与通知单最高频礼貌结尾/过渡句型。",
            cn: "如果您对更新后的员工医疗保险政策有任何疑问，请联系人力资源福利协调员。",
            jp: "更新された従業員健康保険制度に関してご不明な点・ご質問がございましたら（Should you have any questions）、人事部の福利厚生コーディネーターまでお問い合わせください。"
        }
    },
    {
        id: 2,
        target: "sign up for",
        category: "简单",
        stem: "Staff members who wish to ________ next month's leadership development seminar must submit their registration forms by Friday.",
        options: ["sign up for", "run into", "stay tuned", "right away"],
        correct: "sign up for",
        explanations: {
            guide: "不定式动词短语考点。who wish to ________ next month's leadership development seminar 结合希望“报名参加”下个月领导力发展研讨会的员工必须在周五前提交报名表，选 sign up for。",
            family: "sign up for (报名参加/注册) | run into (遇到/偶遇) | stay tuned (敬请期待) | right away (立刻)。",
            details: "sign up for a seminar/workshop/course 属于企业内部培训通知与活动报名最高频固定搭配。",
            cn: "希望报名参加下个月领导力发展研讨会的员工，必须在周五之前提交注册表。",
            jp: "来月のリーダーシップ開発セミナーへの参加申し込み（sign up for）を希望するスタッフは、金曜日までに登録フォームを提出しなければなりません。"
        }
    },
    {
        id: 3,
        target: "store credit",
        category: "简单",
        stem: "Merchandise returned after the thirty-day refund window may only be exchanged for ________ valid toward future purchases.",
        options: ["store credit", "savings account", "sales pitch", "scavenger hunt"],
        correct: "store credit",
        explanations: {
            guide: "零售退换货政策复合名词考点。exchanged for ________ valid toward future purchases 结合超过三十天退款期限退回的商品只能兑换为可用于未来购物的“店内消费积分/抵用券”，选 store credit。",
            family: "store credit (n.店内消费积分/抵用券) | savings account (n.储蓄账户) | sales pitch (n.推销辞) | scavenger hunt (n.寻宝游戏)。",
            details: "exchanged for store credit 属于百货商场与电商平台退换货条款核心专有名词。",
            cn: "超过三十天退款期限后退回的商品，仅可兑换为可用于日后购物的店内消费抵用券。",
            jp: "30日間の返金期限を過ぎて返品された商品は、次回以降のお買い物にご利用いただけるストアクレジット（store credit）との交換のみとなります。"
        }
    },
    {
        id: 4,
        target: "savings account",
        category: "简单",
        stem: "Clients can automatically transfer a fixed percentage of each paycheck into a high-yield ________ through our mobile banking app.",
        options: ["savings account", "store credit", "sales pitch", "scavenger hunt"],
        correct: "savings account",
        explanations: {
            guide: "银行业务复合名词考点。transfer a fixed percentage of each paycheck into a high-yield ________ 结合客户可通过我行手机银行应用自动将每笔薪水的固定比例转入高收益“储蓄账户”，选 savings account。",
            family: "savings account (n.储蓄账户) | store credit (n.店内积分) | sales pitch (n.推销辞) | scavenger hunt (n.寻宝游戏)。",
            details: "high-yield savings account 属于个人银行业务推广与金融理财说明高频搭配。",
            cn: "客户可以通过我们的手机银行应用程序，自动将每笔薪水的固定比例转入高收益储蓄账户。",
            jp: "お客様はモバイルバンキングアプリを通じて、毎回の給与の一定割合を高利回りの普通預金口座・貯蓄口座（savings account）へ自動的に振り替えることができます。"
        }
    },
    {
        id: 5,
        target: "right away",
        category: "简单",
        stem: "If you notice any discrepancies on your monthly billing statement, please notify our accounting department ________ so we can issue a corrected invoice.",
        options: ["right away", "so far", "sign up for", "run into"],
        correct: "right away",
        explanations: {
            guide: "时间副词短语修饰动词考点。please notify our accounting department ________ so we can issue a corrected invoice 结合如果您发现月度账单上有任何出入，请“立即/马上”通知我们的会计部门以便我们开具更正后的发票，选 right away。",
            family: "right away (立刻/马上) | so far (迄今为止) | sign up for (报名参加) | run into (遇到)。",
            details: "notify sb. right away 属于账单纠错、紧急故障报修及客户服务回复高频搭配。",
            cn: "如果您发现月度对账单上有任何出入，请立即通知我们的会计部门，以便我们开具更正后的发票。",
            jp: "月次請求書に不一致があることに気づかれた場合は、訂正済みの請求書を発行できるよう、すぐに（right away）経理部門までお知らせください。"
        }
    },
    {
        id: 6,
        target: "Stay tuned",
        category: "简单",
        stem: "________ to our corporate social media channels next week for exclusive behind-the-scenes previews of our upcoming autumn product line.",
        options: ["Stay tuned", "Sign up for", "Right away", "So far"],
        correct: "Stay tuned",
        explanations: {
            guide: "品牌宣传与预告祈使句考点。________ to our corporate social media channels next week for exclusive behind-the-scenes previews... 结合下周请“持续关注/敬请期待”我们的企业社交媒体频道，获取即将推出的秋季产品线的独家幕后抢先看，选 Stay tuned。",
            family: "Stay tuned (敬请期待/持续关注) | Sign up for (报名参加，不与 to 搭配) | Right away (立刻) | So far (迄今为止)。",
            details: "Stay tuned to... for... 属于广告宣传、电台广播及社交媒体营销结尾最高频习语。",
            cn: "下周请持续关注我们的企业社交媒体频道，获取即将推出的秋季产品线的独家幕后抢先预览。",
            jp: "来週発表予定の秋物製品ラインの限定舞台裏プレビューについては、当社の公式ソーシャルメディアチャンネルに引き続きご注目ください（Stay tuned）。"
        }
    },
    {
        id: 7,
        target: "so far",
        category: "中等",
        stem: "________ this fiscal quarter, the regional sales team has closed twelve enterprise software contracts, surpassing its target ahead of schedule.",
        options: ["So far", "Right away", "Stay tuned", "Run into"],
        correct: "So far",
        explanations: {
            guide: "现在完成时标志时间状语考点。________ this fiscal quarter, the regional sales team has closed twelve enterprise software contracts... 结构中，主句使用现在完成时 has closed，需要表达“迄今为止/到目前为止”的时间短语，选 So far。",
            family: "So far (迄今为止/到目前为止，常与现在完成时连用) | Right away (立刻) | Stay tuned (敬请期待) | Run into (遇到)。",
            details: "So far this quarter/year + 现在完成时（has/have done）属于商业财报与销售战报最高频时态搭配。",
            cn: "本财季迄今为止，区域销售团队已签下十二份企业软件合同，提前超额完成了目标。",
            jp: "今会計四半期はこれまでのところ（So far）、地域営業チームは12件の企業向けソフトウェア契約を締結し、予定より早く目標を上回っています。"
        }
    },
    {
        id: 8,
        target: "run into",
        category: "中等",
        stem: "Although the bridge construction crew initially ________ unexpected bedrock formations, revised drilling equipment kept the project on schedule.",
        options: ["ran into", "signed up for", "stayed tuned", "right away"],
        correct: "ran into",
        explanations: {
            guide: "一般过去时动词短语考点。Although the bridge construction crew initially ________ unexpected bedrock formations, revised drilling equipment kept... 结构中，从句缺少一般过去时谓语动词，表达尽管桥梁施工队最初“遇到/遭遇”了意想不到的基岩层，选 ran into。",
            family: "ran into (v-ed遭遇/遇到困难/偶遇) | signed up for (v-ed报名参加) | stayed tuned (保持关注) | right away (副词短语，立刻)。",
            details: "run into unexpected difficulties/obstacles 属于项目管理与工程施工风险汇报核心动词短语。",
            cn: "尽管桥梁施工队最初遭遇了意想不到的基岩层，但改进后的钻探设备确保了项目按计划推进。",
            jp: "橋梁建設作業員は当初、予期せぬ岩盤層に直面しました（ran into）が、改良された掘削機器のおかげでプロジェクトは予定通り進みました。"
        }
    },
    {
        id: 9,
        target: "sales pitch",
        category: "中等",
        stem: "During the regional marketing workshop, senior account executives practiced delivering a concise three-minute ________ for our new cloud security suite.",
        options: ["sales pitch", "savings account", "store credit", "scavenger hunt"],
        correct: "sales pitch",
        explanations: {
            guide: "销售培训复合名词考点。practiced delivering a concise three-minute ________ for our new cloud security suite 结合在区域营销研讨会上，高级客户经理们练习针对新款云安全套件发表简明扼要的三分钟“推销辞/商业推介”，选 sales pitch。",
            family: "sales pitch (n.推销辞/销售推介) | savings account (n.储蓄账户) | store credit (n.店内消费抵用券) | scavenger hunt (n.寻宝游戏)。",
            details: "deliver a concise sales pitch 属于销售培训与商务沟通场景核心词组。",
            cn: "在区域营销研讨会上，高级客户经理们练习针对我们新款云安全套件进行简明扼要的三分钟销售推介。",
            jp: "地域マーケティングワークショップの期間中、上級アカウントエグゼクティブたちは、新しいクラウドセキュリティスイートに関する簡潔な3分間のセールストーク（sales pitch）を行う練習をしました。"
        }
    },
    {
        id: 10,
        target: "scavenger hunt",
        category: "中等",
        stem: "To help incoming interns familiarize themselves with every department across the corporate campus, HR organized a lively afternoon ________.",
        options: ["scavenger hunt", "savings account", "sales pitch", "store credit"],
        correct: "scavenger hunt",
        explanations: {
            guide: "企业迎新团建活动名词考点。familiarize themselves with every department across the corporate campus, HR organized a lively afternoon ________ 结合为帮助新入职实习生熟悉公司园区的各个部门，人力资源部在下午组织了一场有趣的“寻宝游戏”，选 scavenger hunt。",
            family: "scavenger hunt (n.寻宝游戏) | savings account (n.储蓄账户) | sales pitch (n.推销辞) | store credit (n.店内消费积分)。",
            details: "organize a scavenger hunt for new hires/interns 属于企业内部文化活动与员工入职引导常见表达。",
            cn: "为帮助新入职的实习生熟悉公司园区的各个部门，人力资源部在下午组织了一场热闹有趣的寻宝游戏。",
            jp: "新入インターン生が企業キャンパス内のすべての部署に慣れ親しむのを助けるため、人事部は午後に活気ある宝探しゲーム（scavenger hunt）を企画しました。"
        }
    },
    {
        id: 11,
        target: "sign up for",
        category: "中等",
        stem: "Subscribers who ________ our digital newsletter before the end of the month will receive a complimentary e-book on sustainable supply chain management.",
        options: ["sign up for", "run into", "stay tuned", "so far"],
        correct: "sign up for",
        explanations: {
            guide: "定语从句谓语动词短语考点。Subscribers who ________ our digital newsletter before the end of the month 结构中，关系代词 who 指代复数名词 Subscribers，缺少一般现在时动词短语，表达在月底前“订阅/注册”我们数字通讯的订户将获赠免费电子书，选 sign up for。",
            family: "sign up for (订阅/注册/报名) | run into (偶遇/遭遇) | stay tuned (敬请期待) | so far (迄今为止)。",
            details: "sign up for a newsletter/alerts 属于网站用户转化与市场营销促销邮件高频搭配。",
            cn: "在本月底前订阅我们数字简报的用户，将获赠一本关于可持续供应链管理的免费电子书。",
            jp: "今月末までに当社のデジタルニュースレターにご登録（sign up for）いただいた購読者には、持続可能なサプライチェーン管理に関する無料の電子書籍が贈られます。"
        }
    },
    {
        id: 12,
        target: "store credit",
        category: "中等",
        stem: "If you received a defective kitchen appliance as a gift and do not have the original receipt, our customer service desk can still offer full ________.",
        options: ["store credit", "savings account", "sales pitch", "scavenger hunt"],
        correct: "store credit",
        explanations: {
            guide: "无小票退换货处理方案名词考点。do not have the original receipt, our customer service desk can still offer full ________ 结合如果您收到的厨房电器礼物有缺陷且没有原始购物小票，我们的客服台仍可提供全额“店内消费抵用券”，选 store credit。",
            family: "store credit (n.店内消费抵用券/积分) | savings account (n.储蓄账户) | sales pitch (n.推销辞) | scavenger hunt (n.寻宝游戏)。",
            details: "offer full store credit without a receipt 属于零售售后客服标准应对条款。",
            cn: "如果您收到的厨房电器礼物存在质量缺陷且没有原始购物小票，我们的客户服务台仍可为您提供全额店内消费抵用券。",
            jp: "贈り物として受け取ったキッチン家電に不具合があり、元のレシートをお持ちでない場合でも、カスタマーサービスデスクにて全額分のストアクレジット（store credit）をご提供できます。"
        }
    },
    {
        id: 13,
        target: "Should you have any questions",
        category: "困难",
        stem: "________ you require additional assistance with customs documentation, our international freight specialists are available twenty-four hours a day.",
        options: ["Should", "Had", "Were", "Unless"],
        correct: "Should",
        explanations: {
            guide: "虚拟条件句倒装助动词高阶语法考点。________ you require additional assistance with customs documentation, our international freight specialists are available... 结构中，主句为一般现在时陈述句（are available），从句谓语为动词原形 require，构成对将来或一般情况的礼貌假设倒装结构 Should + 主语 + 动词原形（等效于 If you should require...），选 Should。",
            family: "Should (用于虚拟条件句首倒装，后接主语+动词原形，表“万一/如果”) | Had (用于对过去虚拟倒装，后需接过去分词 required) | Were (系动词，不可接动词原形 require) | Unless (连词，不引发倒装且语义相反)。",
            details: "Should you require/need/have... 是TOEIC Part 5/6 最经典的虚拟条件倒装考题，看到“空格 + 主语 + 动词原形，主句祈使句或现在时/将来时”，直接锁定 Should。",
            cn: "如果您在海关单证方面需要任何额外协助，我们的国际货运专家全天24小时随时为您提供服务。",
            jp: "通関書類に関して追加のサポートが必要な場合（Should you require）は、当社の国際貨物スペシャリストが24時間体制で対応いたします。"
        }
    },
    {
        id: 14,
        target: "savings account",
        category: "困难",
        stem: "Consolidating regional distribution centers is projected to generate annual cost ________ of approximately two million dollars.",
        options: ["savings", "saving", "save", "saved"],
        correct: "savings",
        explanations: {
            guide: "财经专有名词复数形式考点。annual cost ________ of approximately two million dollars 结构中，cost savings 为商务英语与财务报告固定复数名词词组，意为“成本节约额/节省下来的资金”，选 savings。",
            family: "savings (n.节约额/储蓄，表“节省的资金/存款”时固定用复数形式) | saving (n.挽救/救助；v-ing) | save (v.节省/保存) | saved (v-ed过去式/分词)。",
            details: "annual cost savings of $2 million 属于企业并购与流程优化报告核心高频词汇，注意 savings 在表示“存款”和“节省的开支”时均固定使用复数形式。",
            cn: "整合区域分销中心预计每年将产生约两百万美元的成本节约。",
            jp: "地域配送センターを統合することで、年間約200万ドルのコスト削減（cost savings）が生み出される見込みです。"
        }
    },
    {
        id: 15,
        target: "sign up for",
        category: "困难",
        stem: "All visitors must present a government-issued photo ID and ________ the electronic visitor logbook at the lobby security desk.",
        options: ["sign", "signed", "signing", "signature"],
        correct: "sign",
        explanations: {
            guide: "情态动词后接并列动词原形考点。must present a government-issued photo ID and ________ the electronic visitor logbook 结构中，and 连接与动词原形 present 并列的及物动词原形，表达所有访客必须出示政府签发的带照片身份证件并在大厅安保台“签署/登记”电子访客日志，选 sign。",
            family: "sign (v.签署/登记；n.标志/迹象) | signed (v-ed过去式/分词) | signing (v-ing/n.签署) | signature (n.签名)。",
            details: "present an ID and sign the visitor logbook 属于办公大楼安保门禁须知高频平行结构，考查 sign up for 中 sign 作及物动词的用法。",
            cn: "所有访客必须在大厅安保服务台出示政府签发的带照片身份证件，并在电子访客登记簿上签名登记。",
            jp: "すべての訪問者は、ロビーの警備デスクで政府発行の写真付き身分証明書を提示し、電子訪問者記録簿に署名（sign）しなければなりません。"
        }
    },
    {
        id: 16,
        target: "sales pitch",
        category: "困难",
        stem: "Three venture capital firms invited the biotechnology startup to ________ its innovative diagnostic device at next month's investor showcase.",
        options: ["pitch", "pitched", "pitching", "pitches"],
        correct: "pitch",
        explanations: {
            guide: "熟词僻义不定式及物动词原形考点。invited the biotechnology startup to ________ its innovative diagnostic device at next month's investor showcase 结构中，invite sb. to do sth. 提示后接动词原形，pitch 在商业创投语境中作及物动词意为“推销/推介/路演展示”，选 pitch。",
            family: "pitch (v.推销/推介/搭设；n.推销辞/场地) | pitched (v-ed过去式/分词) | pitching (v-ing) | pitches (v-三单/n.复数)。",
            details: "pitch a product/idea to investors 属于商业路演、创业融资与市场推广高阶动词用法，直接对应名词短语 sales pitch。",
            cn: "三家风险投资公司邀请这家生物技术初创企业在明月的投资者展示会上推介其创新诊断设备。",
            jp: "3つのベンチャーキャピタル企業が、来月の投資家向けショーケースで革新的な診断機器を売り込む・プレゼンする（pitch）ようそのバイオテクノロジー系スタートアップを招待しました。"
        }
    },
    {
        id: 17,
        target: "store credit",
        category: "困难",
        stem: "Industry analysts ________ the software company's rapid global expansion to its flexible subscription pricing and localized customer support.",
        options: ["credit", "credited", "crediting", "creditor"],
        correct: "credit",
        explanations: {
            guide: "熟词僻义及物动词固定搭配考点。Industry analysts ________ the software company's rapid global expansion to its flexible subscription pricing... 结构中，credit A to B 为商务财经报道高阶固定搭配，意为“把A归功于B”，主语为复数名词 analysts，选一般现在时动词原形 credit。",
            family: "credit (v.把……归功于/记入贷方；n.信用/积分/学分) | credited (v-ed过去式/分词) | crediting (v-ing) | creditor (n.债权人)。",
            details: "credit A to B（等效于 attribute A to B）是TOEIC Part 5/7 商业分析文章高频核心动词搭配，考查 store credit 中 credit 的动词用法。",
            cn: "行业分析师将这家软件公司的全球快速扩张归功于其灵活的订阅定价和本地化的客户支持。",
            jp: "業界アナリストたちは、そのソフトウェア企業の急速なグローバル展開は、柔軟なサブスクリプション価格設定とローカライズされた顧客サポートのおかげだと評価しています（credit ... to）。"
        }
    },
    {
        id: 18,
        target: "Stay tuned",
        category: "困难",
        stem: "Audio engineers spent two hours ________ the auditorium's acoustic sound system prior to the symphony orchestra's evening rehearsal.",
        options: ["tuning", "tune", "tuned", "tunes"],
        correct: "tuning",
        explanations: {
            guide: "spend time doing 动名词与熟词僻义考点。spent two hours ________ the auditorium's acoustic sound system 结构中，spent + 时间段后必须接动名词，tune 作及物动词意为“调试/调音/校准”，表达音响工程师花了两个小时“调试校准”礼堂的声学音响系统，选 tuning。",
            family: "tuning (v-ing调试/调音/校准) | tune (v.调音/调整；n.曲调) | tuned (v-ed过去式/分词) | tunes (v-三单/n.复数)。",
            details: "spend hours tuning the sound system/engine 属于演出筹备与设备维护高阶动名词考点，考查 Stay tuned 中 tune 作及物动词“调试/校准”的用法。",
            cn: "在交响乐团晚间排练开始之前，音响工程师花了两个小时调试校准礼堂的声学音响系统。",
            jp: "交響楽団の夕方のリハーサルに先立ち、音響エンジニアは講堂の音響サウンドシステムを調整・チューニングする（tuning）のに2時間を費やしました。"
        }
    }
];