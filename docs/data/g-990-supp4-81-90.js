// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1091-1100.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "interest rate",
        pos: "短",
        ipa: "/ˈɪntrəst reɪt/",
        cn: "利率，利息率",
        jp: "金利、利率",
        family: "interest / interested / interesting",
        tips: "银行贷款与财经新闻必考：low/high interest rate（低/高利率），fixed/variable interest rate（固定/浮动利率）。",
        desc: "The central bank lowered the benchmark interest rate."
    },
    {
        word: "career fair",
        pos: "短",
        ipa: "/kəˈrɪr fer/",
        cn: "招聘会，职业博览会",
        jp: "就職説明会、キャリアフェア、合同企業説明会",
        family: "career / job fair / career path",
        tips: "校园招聘与人才引进高频：attend a career fair（参加招聘会），recruit graduates at the university career fair（在大学招聘会上招募毕业生）。",
        desc: "Our HR team will attend the spring career fair."
    },
    {
        word: "job opening",
        pos: "短",
        ipa: "/ˈdʒɑːb ˌoʊpənɪŋ/",
        cn: "职位空缺，招聘岗位",
        jp: "求人、空きポジション、欠員",
        family: "opening / vacant position / vacancy",
        tips: "企业内部推荐与招聘公告高频：fill a job opening（填补职位空缺），apply for a job opening（申请空缺职位）。",
        desc: "We have three job openings in the marketing department."
    },
    {
        word: "job posting",
        pos: "短",
        ipa: "/ˈdʒɑːb ˌpoʊstɪŋ/",
        cn: "招聘启事，职位发布信息",
        jp: "求人広告、求人情報",
        family: "post / posted / posting",
        tips: "求职申请与人事发布高频：respond to an online job posting（回应网上招聘启事），update the job posting（更新职位发布信息）。",
        desc: "The job posting lists all required qualifications."
    },
    {
        word: "just in case",
        pos: "短",
        ipa: "/ˌdʒʌst ɪn ˈkeɪs/",
        cn: "以防万一，万一（可作连词接从句或置于句末）",
        jp: "念のため、万が一に備えて",
        family: "in case / in case of",
        tips: "日常办公与差旅准备高频：bring an extra power adapter just in case（带一个备用电源适配器以防万一）。",
        desc: "Bring extra copies of your resume just in case."
    },
    {
        word: "just so you know",
        pos: "短",
        ipa: "/ˌdʒʌst soʊ ju ˈnoʊ/",
        cn: "顺便告诉你一下，谨告知你（口语与邮件提醒套语）",
        jp: "念のためお知らせしますが、ちょっと伝えておきますが",
        family: "for your information / let you know",
        tips: "Part 2/3 同事间日常沟通与内部邮件高频：Just so you know, the meeting room was moved to Floor 4.（顺便告诉你一下，会议室改到四楼了。）",
        desc: "Just so you know, tomorrow's briefing starts at nine."
    },
    {
        word: "lost and found",
        pos: "短",
        ipa: "/ˌlɔːst ən ˈfaʊnd/",
        cn: "失物招领处",
        jp: "遺失物取扱所、忘れ物センター",
        family: "lost-and-found desk / office",
        tips: "机场、酒店与商场公共服务高频：turn in a wallet to the lost and found（把钱包交到失物招领处），check with the lost and found（去失物招领处询问）。",
        desc: "Please take any unclaimed bags to the lost and found."
    },
    {
        word: "loyalty program",
        pos: "短",
        ipa: "/ˈlɔɪəlti ˌproʊɡræm/",
        cn: "客户忠诚度计划，会员积分奖励计划",
        jp: "ロイヤリティプログラム、ポイント会員制度",
        family: "loyal / loyalty / customer loyalty",
        tips: "航空、酒店与零售营销必考：enroll in a loyalty program（加入会员奖励计划），redeem loyalty program points（兑换会员积分）。",
        desc: "Members earn double points through our loyalty program."
    },
    {
        word: "money-back guarantee",
        pos: "短",
        ipa: "/ˈmʌni bæk ˌɡærənˈtiː/",
        cn: "退款保证（不满意全额退款承诺）",
        jp: "返金保証",
        family: "guarantee / guaranteed / warranty",
        tips: "产品广告与售后条款必考：30-day money-back guarantee（30天无理由退款保证），backed by a full money-back guarantee（享有全额退款保证）。",
        desc: "Every appliance comes with a 30-day money-back guarantee."
    },
    {
        word: "no later than",
        pos: "短",
        ipa: "/noʊ ˈleɪtər ðæn/",
        cn: "不迟于，最晚在……之前（后接具体时间点或日期）",
        jp: "遅くとも〜までに、〜を期限として",
        family: "at the latest / prior to",
        tips: "截止期限通知与报名表必考：register no later than Friday（最晚周五前报名），submit invoices no later than the 25th（不迟于25号提交发票）。",
        desc: "Please submit your travel receipts no later than Friday."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "no later than",
        category: "简单",
        stem: "All employees planning to attend the annual awards banquet must confirm their dietary preferences ________ October 20.",
        options: ["no later than", "just in case", "just so you know", "lost and found"],
        correct: "no later than",
        explanations: {
            guide: "截止日期时间介词短语考点。confirm their dietary preferences ________ October 20 结合所有计划出席年度颁奖晚宴的员工必须“不迟于/最晚在”10月20日前确认饮食偏好，选 no later than。",
            family: "no later than (不迟于/最晚在……之前) | just in case (以防万一) | just so you know (顺便告诉你) | lost and found (失物招领处)。",
            details: "no later than + 具体日期/时间点 属于活动报名、账单支付及材料提交最高频截止期限表达。",
            cn: "所有计划出席年度颁奖晚宴的员工，必须最晚在10月20日前确认其饮食偏好。",
            jp: "毎年恒例の表彰式晩餐会への出席を予定しているすべての従業員は、遅くとも10月20日までに（no later than）食事の希望を確認しなければなりません。"
        }
    },
    {
        id: 2,
        target: "interest rate",
        category: "简单",
        stem: "Small business owners can apply for a low ________ equipment loan through our commercial banking division to modernize their machinery.",
        options: ["interest rate", "career fair", "job posting", "loyalty program"],
        correct: "interest rate",
        explanations: {
            guide: "银行金融信贷复合名词考点。apply for a low ________ equipment loan through our commercial banking division 结合小企业主可通过我行商业银行部申请低“利率”设备贷款以更新机械，选 interest rate。",
            family: "interest rate (n.利率) | career fair (n.招聘会) | job posting (n.招聘启事) | loyalty program (n.会员积分计划)。",
            details: "low interest rate loan 属于银行金融广告与企业融资报道核心固定搭配。",
            cn: "小企业主可以通过我行的商业银行部门申请低利率设备贷款，以实现其机械设备的现代化升级。",
            jp: "中小企業の経営者は、機械設備を最新化するために、当行の法人営業部門を通じて低金利（interest rate）の設備融資を申し込むことができます。"
        }
    },
    {
        id: 3,
        target: "money-back guarantee",
        category: "简单",
        stem: "Every ergonomic office chair sold on our website is backed by a comprehensive 60-day ________ if you are not completely satisfied.",
        options: ["money-back guarantee", "loyalty program", "job opening", "career fair"],
        correct: "money-back guarantee",
        explanations: {
            guide: "电商售后保障复合名词考点。backed by a comprehensive 60-day ________ if you are not completely satisfied 结合我们网站销售的每把人体工学办公椅均享有全面的60天“退款保证”，选 money-back guarantee。",
            family: "money-back guarantee (n.退款保证) | loyalty program (n.忠诚度会员计划) | job opening (n.职位空缺) | career fair (n.招聘会)。",
            details: "backed by a 60-day money-back guarantee 属于产品营销页面与消费者权益声明最高频词组。",
            cn: "我们网站上销售的每一把人体工学办公椅均享有全面的60天退款保证，若您不完全满意可全额退款。",
            jp: "当社のウェブサイトで販売されているすべての人間工学に基づいたオフィスチェアには、完全にご満足いただけない場合の包括的な60日間返金保証（money-back guarantee）が付いています。"
        }
    },
    {
        id: 4,
        target: "career fair",
        category: "简单",
        stem: "Recruiters from over eighty multinational technology firms will set up booths at next week's metropolitan ________.",
        options: ["career fair", "lost and found", "interest rate", "money-back guarantee"],
        correct: "career fair",
        explanations: {
            guide: "人才招聘活动名词考点。Recruiters from over eighty multinational technology firms will set up booths at next week's metropolitan ________ 结合来自八十多家跨国科技公司的招聘人员将在下周的大都会“招聘会”上设立展位，选 career fair。",
            family: "career fair (n.招聘会/职业博览会) | lost and found (n.失物招领处) | interest rate (n.利率) | money-back guarantee (n.退款保证)。",
            details: "set up booths at the career fair 属于校园招聘与大型求职活动公告高频场景搭配。",
            cn: "来自八十多家跨国科技公司的招聘人员将在下周的大都会招聘会上设立展位。",
            jp: "80社以上の多国籍テクノロジー企業の採用担当者が、来週の大都市キャリアフェア・合同企業説明会（career fair）にブースを設置します。"
        }
    },
    {
        id: 5,
        target: "lost and found",
        category: "简单",
        stem: "Passengers who accidentally left personal belongings aboard the express commuter train should contact the central station ________ desk.",
        options: ["lost and found", "job posting", "interest rate", "loyalty program"],
        correct: "lost and found",
        explanations: {
            guide: "公共交通公共服务设施考点。accidentally left personal belongings aboard the express commuter train should contact the central station ________ desk 结合不慎将个人物品遗落在快线通勤列车上的乘客应联系中央车站“失物招领”服务台，选 lost and found。",
            family: "lost and found (n.失物招领处) | job posting (n.招聘启事) | interest rate (n.利率) | loyalty program (n.忠诚度会员计划)。",
            details: "lost and found desk/office 属于机场、火车站及购物中心广播通知必考服务设施。",
            cn: "不慎将个人物品遗忘在快线通勤列车上的乘客，请联系中央车站失物招领服务台。",
            jp: "急行通勤電車内に誤って私物を置き忘れた乗客は、中央駅の遺失物取扱（lost and found）デスクにお問い合わせください。"
        }
    },
    {
        id: 6,
        target: "loyalty program",
        category: "简单",
        stem: "Frequent flyers who join our airline's ________ earn complimentary priority boarding and discounted airport lounge access.",
        options: ["loyalty program", "job opening", "career fair", "lost and found"],
        correct: "loyalty program",
        explanations: {
            guide: "航空酒店会员体系名词考点。Frequent flyers who join our airline's ________ earn complimentary priority boarding 结合加入我司航空公司“常旅客忠诚度计划”的常飞旅客可享受免费优先登机，选 loyalty program。",
            family: "loyalty program (n.客户忠诚度计划/会员计划) | job opening (n.职位空缺) | career fair (n.招聘会) | lost and found (n.失物招领处)。",
            details: "join an airline's/hotel's loyalty program 属于商旅服务推广与客户维系高频词组。",
            cn: "加入我们航空公司常旅客忠诚度计划的常飞乘客，可享有免费优先登机和机场贵宾室折扣礼遇。",
            jp: "当社の航空会社のロイヤリティプログラム（loyalty program）にご入会いただいたマイレージ会員様は、無料の優先搭乗や空港ラウンジの割引利用を獲得できます。"
        }
    },
    {
        id: 7,
        target: "job opening",
        category: "中等",
        stem: "Before advertising the senior financial analyst ________ externally, the human resources team invited current employees to submit internal applications.",
        options: ["job opening", "interest rate", "loyalty program", "money-back guarantee"],
        correct: "job opening",
        explanations: {
            guide: "企业内部招聘名词考点。Before advertising the senior financial analyst ________ externally, the human resources team invited current employees... 结合在对外发布高级财务分析师“职位空缺”广告之前，人力资源团队先邀请现有员工提交内部申请，选 job opening。",
            family: "job opening (n.职位空缺/招聘岗位) | interest rate (n.利率) | loyalty program (n.忠诚度计划) | money-back guarantee (n.退款保证)。",
            details: "advertise a job opening externally 属于公司内部人事通知与招聘流程管理高频搭配。",
            cn: "在对外发布高级财务分析师这一职位空缺的招聘广告之前，人力资源团队先邀请现任员工提交内部申请。",
            jp: "上級財務アナリストの求人・空きポジション（job opening）を外部に公募する前に、人事チームは現職従業員に社内応募を募りました。"
        }
    },
    {
        id: 8,
        target: "job posting",
        category: "中等",
        stem: "According to the online ________, candidates must include a portfolio of three published architectural projects along with their resume.",
        options: ["job posting", "career fair", "lost and found", "interest rate"],
        correct: "job posting",
        explanations: {
            guide: "招聘公告信息名词考点。According to the online ________, candidates must include a portfolio... 结合根据网上“招聘启事”的要求，应聘者必须在提交简历的同时附带三项已发表建筑项目的作品集，选 job posting。",
            family: "job posting (n.招聘启事/职位发布信息) | career fair (n.招聘会) | lost and found (n.失物招领处) | interest rate (n.利率)。",
            details: "according to the online job posting 属于求职咨询邮件与面试前确认高频表达。",
            cn: "根据网上招聘启事的要求，应聘者在提交简历的同时必须附带包含三个已发布建筑项目的作品集。",
            jp: "オンラインの求人情報（job posting）によると、応募者は履歴書とともに公表された3つの建築プロジェクトのポートフォリオを提出しなければなりません。"
        }
    },
    {
        id: 9,
        target: "just in case",
        category: "中等",
        stem: "Although the venue provides wireless microphones for all presenters, the event coordinator packed two wired backups ________.",
        options: ["just in case", "no later than", "just so you know", "lost and found"],
        correct: "just in case",
        explanations: {
            guide: "预防措施句末短语考点。provides wireless microphones..., the event coordinator packed two wired backups ________ 结合尽管场馆为所有演讲者提供无线麦克风，活动协调员还是打包了两个有线备用麦克风“以防万一”，选 just in case。",
            family: "just in case (以防万一) | no later than (不迟于) | just so you know (顺便告诉你) | lost and found (失物招领处)。",
            details: "pack backups just in case 属于活动筹备、设备保障及差旅准备高频句末状语。",
            cn: "尽管场馆为所有演讲者提供了无线麦克风，但活动协调员还是额外打包了两个有线备用麦克风以防万一。",
            jp: "会場ではすべての発表者にワイヤレスマイクが用意されていますが、イベントコーディネーターは念のため（just in case）有線の予備マイクを2本梱包しました。"
        }
    },
    {
        id: 10,
        target: "just so you know",
        category: "中等",
        stem: "________, the building's main freight elevator will be closed for safety inspection tomorrow afternoon between 1:00 P.M. and 4:00 P.M.",
        options: ["Just so you know", "No later than", "Just in case", "Money-back guarantee"],
        correct: "Just so you know",
        explanations: {
            guide: "内部通知句首提醒套语考点。________, the building's main freight elevator will be closed for safety inspection tomorrow afternoon... 结合“顺便告知你一声/谨提醒你”，大楼的主货运电梯明天下午1点至4点将因安全检查而暂停使用，选 Just so you know。",
            family: "Just so you know (顺便告诉你一下/谨告知) | No later than (不迟于) | Just in case (以防万一) | Money-back guarantee (退款保证)。",
            details: "Just so you know, + 完整陈述句 属于职场同事间即时消息、内部邮件及口头提醒极高频开头套语。",
            cn: "谨提醒你一下，大楼的主货运电梯明天下午1:00至4:00期间将因安全检查而关闭。",
            jp: "念のためお知らせしますが（Just so you know）、ビルのメイン貨物用エレベーターは明日の午後1時から4時まで安全点検のため閉鎖されます。"
        }
    },
    {
        id: 11,
        target: "no later than",
        category: "中等",
        stem: "To qualify for the early-bird registration discount, conference delegates must complete online payment ________ Friday at 6:00 P.M.",
        options: ["no later than", "just in case", "just so you know", "lost and found"],
        correct: "no later than",
        explanations: {
            guide: "优惠截止时间介词短语考点。complete online payment ________ Friday at 6:00 P.M. 结合为享受早鸟注册折扣，参会代表必须“最晚在/不迟于”周五下午6点前完成网上支付，选 no later than。",
            family: "no later than (不迟于/最晚在) | just in case (以防万一) | just so you know (顺便告诉你) | lost and found (失物招领处)。",
            details: "complete payment no later than + 截止时间 属于会议注册与培训报名指南核心句型。",
            cn: "为享受早鸟注册折扣优惠，参会代表必须最晚在周五下午6:00前完成在线付款。",
            jp: "早期登録割引の対象となるには、会議の参加者は遅くとも（no later than）金曜日の午後6時までにオンライン決済を完了する必要があります。"
        }
    },
    {
        id: 12,
        target: "loyalty program",
        category: "中等",
        stem: "Retail analysts attribute the supermarket chain's high customer retention rate to its revamped mobile ________.",
        options: ["loyalty program", "job opening", "career fair", "lost and found"],
        correct: "loyalty program",
        explanations: {
            guide: "零售客户留存策略名词考点。attribute the supermarket chain's high customer retention rate to its revamped mobile ________ 结合零售分析师将该超市连锁店的高客户留存率归功于其改版后的移动端“会员忠诚度计划”，选 loyalty program。",
            family: "loyalty program (n.忠诚度会员计划) | job opening (n.职位空缺) | career fair (n.招聘会) | lost and found (n.失物招领处)。",
            details: "customer retention rate + loyalty program 属于商业案例分析与市场营销报告经典因果搭配。",
            cn: "零售分析师将该超市连锁店极高的客户留存率归功于其全新改版的移动端会员忠诚度计划。",
            jp: "小売アナリストたちは、そのスーパーマーケットチェーンの高い顧客維持率は、刷新されたモバイル版ロイヤリティプログラム（loyalty program）によるものだと分析しています。"
        }
    },
    {
        id: 13,
        target: "loyalty program",
        category: "困难",
        stem: "For more than three decades, our family-owned logistics firm has built a reputation for reliability and unwavering ________ to our regional clients.",
        options: ["loyalty", "loyal", "loyally", "loyalties"],
        correct: "loyalty",
        explanations: {
            guide: "同根词不可数抽象名词考点。reliability and unwavering ________ to our regional clients 结构中，and 连接与不可数名词 reliability 并列的抽象名词，形容词 unwavering 修饰名词，表达三十多年来我司建立了可靠以及对区域客户坚定不移的“忠诚度”，选 loyalty。",
            family: "loyalty (n.忠诚/忠实，不可数名词) | loyal (adj.忠诚的) | loyally (adv.忠诚地) | loyalties (n.复数形式极少用于此固定搭配)。",
            details: "unwavering loyalty to clients 属于企业品牌故事与商业合作致谢信高频搭配。loyal 是形容词，不可置于形容词 unwavering 之后作介词 for 的宾语。",
            cn: "三十多年来，我们这家家族经营的物流公司凭借可靠的服务以及对区域客户坚定不移的忠诚赢得了良好声誉。",
            jp: "30年以上にわたり、当社の家族経営の物流会社は、信頼性と地域のお客様に対する揺るぎない忠誠心（loyalty）によって評判を築いてきました。"
        }
    },
    {
        id: 14,
        target: "money-back guarantee",
        category: "困难",
        stem: "All refurbished enterprise laptops undergo a 40-point diagnostic inspection and are ________ against hardware defects for two full years.",
        options: ["guaranteed", "guarantee", "guaranteeing", "guarantor"],
        correct: "guaranteed",
        explanations: {
            guide: "同根词被动语态过去分词考点。are ________ against hardware defects for two full years 结构中，主语翻新企业笔记本电脑与“提供质保/担保”之间为被动关系，需在助动词 are 后填入过去分词构成被动语态，表达享有两年针对硬件缺陷的“保修/担保”，选 guaranteed。",
            family: "guaranteed (v-ed保证/担保/保修) | guarantee (n.保证/保修单；v.保证) | guaranteeing (v-ing) | guarantor (n.担保人)。",
            details: "be guaranteed against defects for... years 属于电子产品售后条款与工业设备质保声明高阶被动结构，考查 money-back guarantee 中 guarantee 作及物动词的用法。",
            cn: "所有翻新企业笔记本电脑均经过40项诊断检测，并享有整整两年的硬件缺陷保修服务。",
            jp: "すべての再生企業向けノートパソコンは40項目の診断検査を受けており、ハードウェアの欠陥に対して丸2年間保証されています（are guaranteed）。"
        }
    },
    {
        id: 15,
        target: "interest rate",
        category: "困难",
        stem: "Institutional investors are increasingly ________ in financing renewable energy microgrids across developing coastal regions.",
        options: ["interested", "interest", "interesting", "interestingly"],
        correct: "interested",
        explanations: {
            guide: "同根词情感分词形容词考点。Institutional investors are increasingly ________ in financing renewable energy microgrids 结构中，主语为有生命的人/机构主体（机构投资者），固定搭配 be interested in doing sth. 意为“对做某事感兴趣”，选 interested。",
            family: "interested (adj.感兴趣的，修饰人或机构主体) | interest (n.兴趣/利息；v.使感兴趣) | interesting (adj.令人感兴趣的，修饰事物) | interestingly (adv.有趣地)。",
            details: "be increasingly interested in... 属于财经投资报道核心语法考点，考查 interest rate 中 interest 的分词形容词辨析（-ed 修饰人，-ing 修饰物）。",
            cn: "机构投资者对资助发展中沿海地区的可再生能源微电网项目越来越感兴趣。",
            jp: "機関投資家は、発展途上の沿岸地域における再生可能エネルギーのマイクログリッドへの資金提供にますます関心を寄せています（are increasingly interested）。"
        }
    },
    {
        id: 16,
        target: "job posting",
        category: "困难",
        stem: "The updated employee shuttle timetable has been ________ on the corporate intranet as well as inside the main lobby reception area.",
        options: ["posted", "post", "posting", "posts"],
        correct: "posted",
        explanations: {
            guide: "现在完成时被动语态过去分词考点。The updated employee shuttle timetable has been ________ on the corporate intranet 结构中，主语班车时刻表与“张贴/发布”之间为被动关系，需在 has been 后填入过去分词构成被动语态，选 posted。",
            family: "posted (v-ed张贴/发布/邮寄) | post (v.发布/张贴；n.职位/邮件) | posting (v-ing/n.公告) | posts (n.复数/v-三单)。",
            details: "has been posted on the intranet 属于企业行政通告与信息发布最高频被动句式，考查 job posting 中 post 作及物动词“发布/张贴”的用法。",
            cn: "更新后的员工班车时刻表已发布在企业内网以及主大堂接待区。",
            jp: "更新された従業員シャトルバスの時刻表は、社内イントラネットおよびメインロビーの受付エリア内に掲示されています（has been posted）。"
        }
    },
    {
        id: 17,
        target: "job opening",
        category: "困难",
        stem: "During her ________ remarks at the annual technology summit, the chief operating officer outlined our roadmap for artificial intelligence integration.",
        options: ["opening", "open", "openly", "openness"],
        correct: "opening",
        explanations: {
            guide: "固定复合名词前置定语考点。During her ________ remarks at the annual technology summit 结构中，opening remarks 为国际会议与商务演讲专有名词，意为“开场白/开幕致辞”，选 opening。",
            family: "opening (adj./n.开场的/开幕的/空缺) | open (adj.开放的；v.打开) | openly (adv.公开地) | openness (n.开放性/坦率)。",
            details: "opening remarks / opening ceremony / opening session（开幕致辞/开幕式/开场会议）属于Part 3/4 会议致辞固定高频词组，考查 job opening 中 opening 兼作“开场的/开幕的”的用法。",
            cn: "首席运营官在年度科技峰会致开幕辞时，概述了我们在人工智能整合方面的发展路线图。",
            jp: "年次テクノロジーサミットの開会の挨拶（opening remarks）の中で、最高執行責任者はAI統合に向けた当社のロードマップの概要を説明しました。"
        }
    },
    {
        id: 18,
        target: "career fair",
        category: "困难",
        stem: "All imported agricultural goods must be inspected at the port of entry to ensure ________ trading practices and compliance with local health standards.",
        options: ["fair", "fairly", "fairness", "fairs"],
        correct: "fair",
        explanations: {
            guide: "熟词僻义前置定语形容词考点。to ensure ________ trading practices and compliance with local health standards 结构中，需要形容词修饰名词短语 trading practices，fair 在商业贸易语境中意为“公平的/公正的”，fair trading practices 意为“公平贸易惯例”，选 fair。",
            family: "fair (adj.公平的/公正的/晴朗的；n.博览会/集市) | fairly (adv.相当地/公平地) | fairness (n.公平性) | fairs (n.博览会复数)。",
            details: "fair trading practices（公平贸易惯例）与 career fair（职业博览会）是TOEIC商务英语中 fair 的两大核心义项（作形容词表“公平的”，作名词表“博览会”）。",
            cn: "所有进口农产品必须在入境口岸接受检查，以确保公平贸易惯例并符合当地卫生标准。",
            jp: "輸入されるすべての農産物は、公正な（fair）取引慣行および地域の衛生基準への準拠を確実にするため、入国港で検査されなければなりません。"
        }
    }
];