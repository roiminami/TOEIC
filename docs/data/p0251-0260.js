// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0251-0260.js)
// 题目编号 0251-0260
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "requirement",
        pos: "名",
        ipa: "/rɪˈkwaɪərmənt/",
        cn: "要求，条件",
        jp: "要件、条件",
        family: "require / requirements / requires",
        tips: "eligibility requirements 表示“资格要求”，all 修饰可数名词复数。require 是动词，requires 是第三人称单数。",
        desc: "Check the requirements first."
    },
    {
        word: "advance",
        pos: "名",
        ipa: "/ədˈvæns/",
        cn: "进步，发展",
        jp: "進歩、発展",
        family: "advances / advancing / advanced",
        tips: "make advances 表示“取得进步”，advance 指进步时是可数名词，单数须加冠词。advanced 意为“高级的”，advancing 是现在分词。",
        desc: "We made great advances."
    },
    {
        word: "production",
        pos: "名",
        ipa: "/prəˈdʌkʃn/",
        cn: "生产",
        jp: "生産",
        family: "product / produced / produce",
        tips: "aircraft production 表示“飞机生产”，production 与前面的名词构成复合名词。product 指产品，是可数名词；produce 可作动词或名词“农产品”。",
        desc: "Production starts in January."
    },
    {
        word: "purchase",
        pos: "名",
        ipa: "/ˈpɜːrtʃəs/",
        cn: "购买的东西，购买",
        jp: "購入品、購入",
        family: "purchases / purchased / purchasing",
        tips: "furniture purchases 表示“购买的家具”，purchase 指购买的东西时是可数名词。purchased 是过去分词，purchasing 是现在分词/动名词。",
        desc: "Keep your receipt for the purchase."
    },
    {
        word: "registering",
        pos: "动名词",
        ipa: "/ˈredʒɪstərɪŋ/",
        cn: "登记，注册",
        jp: "登録すること",
        family: "register / registered / registrar",
        tips: "prior to registering for X 表示“在注册 X 之前”，介词 to 后用动名词。registrar 指登记员，register 可作名词“登记簿”。",
        desc: "Registering online is easy."
    },
    {
        word: "anticipated",
        pos: "形",
        ipa: "/ænˈtɪsɪpeɪtɪd/",
        cn: "预期的",
        jp: "予想された",
        family: "anticipate / anticipation / anticipating",
        tips: "than anticipated 表示“超出预期”，是 than they were anticipated 的省略形式。anticipation 是名词，anticipate 是动词。",
        desc: "Sales were higher than anticipated."
    },
    {
        word: "excluding",
        pos: "介",
        ipa: "/ɪkˈskluːdɪŋ/",
        cn: "除……之外，不包括",
        jp: "〜を除いて、〜を含まない",
        family: "exclude / excluded / excludes",
        tips: "excluding taxes 表示“不含税”，excluding 是介词，后接名词。excluded 是过去分词，excludes 是第三人称单数。",
        desc: "The price is $100 excluding tax."
    },
    {
        word: "information",
        pos: "名",
        ipa: "/ˌɪnfərˈmeɪʃn/",
        cn: "信息",
        jp: "情報",
        family: "informed / informative / informatively",
        tips: "patient information 表示“患者信息”，information 是不可数名词。informative 意为“有用的、信息丰富的”，informed 是过去分词。",
        desc: "We need more information."
    },
    {
        word: "encouraging",
        pos: "形",
        ipa: "/ɪnˈkɜːrɪdʒɪŋ/",
        cn: "令人鼓舞的",
        jp: "励みになる、希望が持てる",
        family: "encourage / encouraged / encourages",
        tips: "an encouraging sign 表示“令人鼓舞的迹象”，sign 是发出鼓舞的一方，用现在分词作形容词。encouraged 表示被鼓舞。",
        desc: "The results are encouraging."
    },
    {
        word: "booked",
        pos: "形",
        ipa: "/bʊkt/",
        cn: "预订的",
        jp: "予約された",
        family: "book / books / booking",
        tips: "rooms booked through this Web site 表示“通过该网站预订的房间”，booked 是过去分词作后置定语。booking 指预订，books 是第三人称单数或名词复数。",
        desc: "The room is booked."
    }
];

// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0251]
    {
        id: 1,
        target: "requirement",
        category: "練習",
        stem: "A valid driver's license is a basic ________ for this job, because employees must travel to client sites several times a week.",
        options: ["requirement", "requirements", "require", "requires"],
        correct: "requirement",
        explanations: {
            guide: "a basic ________ 中冠词与形容词后需要单数名词，选 requirement（要求）。",
            family: "requirement (n.要求) | requirements (n.复数，要求) | require (v.需要) | requires (v.第三人称单数)。",
            details: "is a basic ________ for this job 中 a basic 后缺单数名词中心词作表语；复数形式与 a 不合，动词形式不能作表语中心词。",
            cn: "有效的驾驶执照是这份工作的基本要求，因为员工每周必须几次前往客户现场。",
            jp: "従業員は週に数回顧客先へ行かなければならないため、有効な運転免許証がこの仕事の基本的な要件（requirement）です。"
        }
    },
    // [0252]
    {
        id: 2,
        target: "advance",
        category: "練習",
        stem: "Students who have already completed the basic course may enroll in an ________ class on data analysis this fall.",
        options: ["advanced", "advances", "advance", "advancing"],
        correct: "advanced",
        explanations: {
            guide: "an ________ class 中空格修饰名词 class，需要形容词，选 advanced（高级的）。",
            family: "advanced (adj.高级的) | advances (n.复数，进步) | advance (n.进步) | advancing (v-ing，前进)。",
            details: "enroll in an ________ class on data analysis 中空格作定语，且与前文 basic course 形成基础与高级的对比，需要形容词；名词复数和现在分词不能修饰 class，名词 advance 作定语语义不合。",
            cn: "已经完成基础课程的学生今年秋天可以报名参加数据分析高级班。",
            jp: "基礎コースをすでに修了した学生は、今秋データ分析の上級（advanced）クラスに登録できます。"
        }
    },
    // [0253]
    {
        id: 3,
        target: "production",
        category: "練習",
        stem: "The new factory will ________ more than 500 cars a month once it reaches full capacity early next year.",
        options: ["production", "product", "produce", "produced"],
        correct: "produce",
        explanations: {
            guide: "will 后接动词原形，宾语是 more than 500 cars，选 produce（生产）。",
            family: "production (n.生产) | product (n.产品) | produce (v.生产) | produced (v-ed，生产的)。",
            details: "will ________ more than 500 cars a month 中情态动词后缺谓语原形并带宾语；名词和过去分词都不能跟在 will 后带宾语。",
            cn: "新工厂在明年初达到满负荷后，每月将生产500多辆汽车。",
            jp: "新しい工場は来年初めにフル稼働に達すれば、月に500台以上の車を生産（produce）します。"
        }
    },
    // [0254]
    {
        id: 4,
        target: "purchase",
        category: "練習",
        stem: "Tickets ________ online can be printed at home, while those bought at the box office must be picked up in person.",
        options: ["purchasing", "purchases", "purchased", "purchase"],
        correct: "purchased",
        explanations: {
            guide: "空格修饰 Tickets，票是被购买的一方，用过去分词作后置定语，选 purchased。",
            family: "purchasing (v-ing，购买) | purchases (n.复数，购买的东西) | purchased (v-ed，购买的) | purchase (n.购买的东西)。",
            details: "Tickets ________ online can be printed at home 中空格作后置定语，相当于 which are purchased online，票与购买之间是被动关系；现在分词表示主动购买，与 Tickets 的关系不合，名词不能作后置定语。",
            cn: "网上购买的票可以在家打印，而在售票处购买的票必须亲自领取。",
            jp: "オンラインで購入された（purchased）チケットは自宅で印刷できますが、窓口で買ったものは直接受け取らなければなりません。"
        }
    },
    // [0255]
    {
        id: 5,
        target: "registering",
        category: "練習",
        stem: "Please contact the ________'s office if your name is spelled incorrectly on your student ID card or course records.",
        options: ["registrar", "registered", "registering", "register"],
        correct: "registrar",
        explanations: {
            guide: "the ________'s office 中空格表示负责登记的人，选 registrar（登记员）。",
            family: "registrar (n.登记员) | registered (v-ed，登记的) | registering (动名词，登记) | register (v./n.登记/登记簿)。",
            details: "contact the ________'s office 中空格作所有格修饰 office，后文涉及学生证和课程记录，需要指负责登记事务的人的名词；动名词和过去分词不能作所有格，指登记簿的名词与 office 搭配语义不合。",
            cn: "如果你的学生证或课程记录上的名字拼写错误，请联系登记处。",
            jp: "学生証や履修記録で名前のつづりが間違っている場合は、登録担当者（registrar）のオフィスに連絡してください。"
        }
    },
    // [0256]
    {
        id: 6,
        target: "anticipated",
        category: "練習",
        stem: "In ________ of heavy traffic on the highway, the team left the hotel two hours earlier than originally planned.",
        options: ["anticipated", "anticipating", "anticipation", "anticipate"],
        correct: "anticipation",
        explanations: {
            guide: "in anticipation of 表示“预料到……”，介词之间需要名词，选 anticipation。",
            family: "anticipated (v-ed，预期的) | anticipating (v-ing，预期) | anticipation (n.预期) | anticipate (v.预期)。",
            details: "In ________ of heavy traffic 中 in 与 of 之间缺名词中心词构成固定短语；过去分词、现在分词和动词原形都不能作介词宾语中心词。",
            cn: "预料到高速公路交通拥堵，该团队比原计划提前两小时离开了酒店。",
            jp: "高速道路の渋滞を予想（anticipation）して、チームは当初の計画より2時間早くホテルを出ました。"
        }
    },
    // [0257]
    {
        id: 7,
        target: "excluding",
        category: "練習",
        stem: "Service charges are ________ from the price shown on the menu, so customers should check the final bill carefully.",
        options: ["excluded", "excluding", "excludes", "exclude"],
        correct: "excluded",
        explanations: {
            guide: "are 后接过去分词构成被动语态，选 excluded（被排除在外）。",
            family: "excluded (v-ed，被排除的) | excluding (prep.除……之外) | excludes (v.第三人称单数) | exclude (v.不包括)。",
            details: "Service charges are ________ from the price shown 中 are 后缺过去分词构成被动结构，服务费是被排除的一方；介词不能作表语谓语，动词原形和第三人称单数不能跟在 are 后。",
            cn: "服务费不包含在菜单所示价格中，因此顾客应仔细查看最终账单。",
            jp: "サービス料はメニューに表示された価格から除外（excluded）されているため、客は最終的な請求書を注意深く確認すべきです。"
        }
    },
    // [0258]
    {
        id: 8,
        target: "information",
        category: "練習",
        stem: "Please keep me ________ about any changes to the schedule, especially if the meeting is moved to another day.",
        options: ["informative", "information", "informed", "informatively"],
        correct: "informed",
        explanations: {
            guide: "keep someone informed about 表示“随时向某人通报”，选 informed。",
            family: "informative (adj.有用的) | information (n.信息) | informed (v-ed，被通知的) | informatively (adv.有帮助地)。",
            details: "keep me ________ about any changes 中 keep O C 结构需要补语说明 me 的状态，且与 about 搭配，需要过去分词 informed；形容词 informative 表示事物有信息量，不能形容人被通报的状态，名词和副词不能作补语。",
            cn: "请随时向我通报日程的任何变化，尤其是会议改到另一天时。",
            jp: "スケジュールに変更があれば、特に会議が別の日に移される場合は、私に知らせ（informed）続けてください。"
        }
    },
    // [0259]
    {
        id: 9,
        target: "encouraging",
        category: "練習",
        stem: "Sales of the new model have been very ________ so far, and the company now plans to increase production next quarter.",
        options: ["encouraged", "encouraging", "encourage", "encourages"],
        correct: "encouraging",
        explanations: {
            guide: "have been very ________ 中空格作表语并受 very 修饰，需要形容词，选 encouraging（令人鼓舞的）。",
            family: "encouraged (v-ed，被鼓舞的) | encouraging (adj.令人鼓舞的) | encourage (v.鼓舞) | encourages (v.第三人称单数)。",
            details: "Sales ... have been very ________ so far 中空格作表语，销售情况是使人受鼓舞的一方，需要现在分词作形容词；过去分词表示被鼓舞，不能形容 sales，动词形式不能作表语。",
            cn: "到目前为止，新车型的销售非常令人鼓舞，公司现在计划在下个季度增加产量。",
            jp: "新型モデルの売上はこれまでのところ非常に励みになる（encouraging）もので、会社は来四半期に生産を増やす計画です。"
        }
    },
    // [0260]
    {
        id: 10,
        target: "booked",
        category: "練習",
        stem: "We made a ________ for a table by the window, but the restaurant could not find our name when we arrived.",
        options: ["booked", "books", "booking", "book"],
        correct: "booking",
        explanations: {
            guide: "made a ________ for a table 中冠词后需要名词，选 booking（预订）。",
            family: "booked (v-ed，预订的) | books (v.第三人称单数/名词复数) | booking (n.预订) | book (v./n.预订/书)。",
            details: "made a ________ for a table by the window 中 a 后缺名词中心词作 made 的宾语，后文找不到名字说明是预订记录；过去分词不能作中心词，复数形式与 a 不合，指书的名词与 for a table 语义不通。",
            cn: "我们预订了靠窗的桌子，但到达时餐厅找不到我们的名字。",
            jp: "窓際の席を予約（booking）しましたが、到着したときレストランは私たちの名前を見つけられませんでした。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0251]
    {
        id: 11,
        target: "requirement",
        category: "本番",
        stem: "Only applications from candidates who meet all eligibility ________ will be replied to.",
        options: ["require", "requirement", "requirements", "requires"],
        correct: "requirements",
        explanations: {
            guide: "eligibility requirements 构成复合名词，all 修饰可数名词复数，选 requirements。",
            family: "require (v.需要) | requirement (n.要求) | requirements (n.复数，要求) | requires (v.第三人称单数)。",
            details: "who meet all eligibility ________ 中空格作 meet 的宾语中心词，与 eligibility 构成复合名词，all 一般修饰可数名词复数，故用复数形式；单数形式与 all 不合，动词形式不能作宾语。eligibility 意为“合格性”。",
            cn: "只有符合所有资格要求的候选人的申请才会得到答复。",
            jp: "すべての資格要件（requirements）を満たす候補者からの応募にのみ返信されます。"
        }
    },
    // [0252]
    {
        id: 12,
        target: "advance",
        category: "本番",
        stem: "Some industry experts predict that Sunrise Computers will continue to make ________ in computer technology.",
        options: ["advance", "advances", "advancing", "advanced"],
        correct: "advances",
        explanations: {
            guide: "make 后需要名词作宾语，可数名词无冠词时用复数，选 advances（进步）。",
            family: "advance (n.进步) | advances (n.复数，进步) | advancing (v-ing，前进) | advanced (adj.高级的)。",
            details: "will continue to make ________ in computer technology 中 make 是及物动词，空格作宾语；advance 指进步时是可数名词，单数形式必须加冠词，故用复数；现在分词和形容词不能作 make 的宾语中心词。",
            cn: "一些业内专家预测，日出电脑将继续在计算机技术方面取得进步。",
            jp: "一部の業界専門家は、サンライズ・コンピューターズがコンピューター技術で進歩（advances）を続けると予測しています。"
        }
    },
    // [0253]
    {
        id: 13,
        target: "production",
        category: "本番",
        stem: "Icon Air confirmed today that it plans to resume aircraft ________ at its factory in Kerrville in January after a five-year absence from the market.",
        options: ["product", "produced", "produce", "production"],
        correct: "production",
        explanations: {
            guide: "aircraft production 构成复合名词作 resume 的宾语，选 production（生产）。",
            family: "product (n.产品) | produced (v-ed，生产的) | produce (v./n.生产/农产品) | production (n.生产)。",
            details: "plans to resume aircraft ________ at its factory 中空格与 aircraft 构成复合名词作 resume 的宾语；指产品的可数名词前面需要冠词，过去分词和动词不能作宾语中心词。resume 意为“重新开始”。",
            cn: "在退出市场5年后，Icon 航空公司于今天发布消息表示，计划将于今年1月在其位于 Kerrville 的工厂恢复飞机生产。",
            jp: "市場から5年間姿を消した後、アイコン・エアは今日、1月にカービルの工場で航空機の生産（production）を再開する計画を確認しました。"
        }
    },
    // [0254]
    {
        id: 14,
        target: "purchase",
        category: "本番",
        stem: "Furniture ________ made online may be returned for any reason, so long as the packaging has not been removed.",
        options: ["purchase", "purchases", "purchased", "purchasing"],
        correct: "purchases",
        explanations: {
            guide: "空格与 Furniture 构成复合名词作主语，可数名词无冠词时用复数，选 purchases。",
            family: "purchase (n.购买的东西) | purchases (n.复数，购买的东西) | purchased (v-ed，购买的) | purchasing (v-ing/动名词，购买)。",
            details: "Furniture ________ made online may be returned 中空格与 Furniture 构成复合名词作主语，made online 是修饰主语的过去分词；purchase 指购买的东西时是可数名词，单数形式前面要加冠词，故用复数，动词形式不能作主语中心词。",
            cn: "只要没有拆除包装，在网上购买的家具可以无理由退货。",
            jp: "包装が取り除かれていない限り、オンラインで購入した家具（purchases）は理由を問わず返品できます。"
        }
    },
    // [0255]
    {
        id: 15,
        target: "registering",
        category: "本番",
        stem: "Prospective students are required to complete the introductory course prior to ________ for Advanced Programming Theory.",
        options: ["register", "registered", "registering", "registrar"],
        correct: "registering",
        explanations: {
            guide: "prior to 是介词短语，后面接动名词，选 registering（注册）。",
            family: "register (v./n.登记/登记簿) | registered (v-ed，登记的) | registering (动名词，登记) | registrar (n.登记员)。",
            details: "complete the introductory course prior to ________ for Advanced Programming Theory 中 prior to 的 to 是介词，空格作宾语且后接 for，需要动名词；指登记簿和登记员的可数名词单数必须有冠词，过去分词不能作介词宾语。prospective 意为“预期的”，prior to X 意为“在 X 之前”。",
            cn: "在注册高级编程理论之前，预备学生必须先完成入门课程。",
            jp: "入学希望者は、高度プログラミング理論に登録（registering）する前に、入門コースを修了しなければなりません。"
        }
    },
    // [0256]
    {
        id: 16,
        target: "anticipated",
        category: "本番",
        stem: "Far more calls were received from disappointed fans than ________ after the concerts by Jack Chan were canceled.",
        options: ["anticipate", "anticipation", "anticipating", "anticipated"],
        correct: "anticipated",
        explanations: {
            guide: "than anticipated 是固定搭配，表示“超出预期”，选 anticipated。",
            family: "anticipate (v.预期) | anticipation (n.预期) | anticipating (v-ing/动名词，预期) | anticipated (v-ed，预期的)。",
            details: "Far more calls were received ... than ________ 中空格与 than 构成 than anticipated，相当于 than they were anticipated 的省略；动词原形、名词和现在分词都不能进入这一固定搭配。",
            cn: "成龙的演唱会取消后，接到了许多失望歌迷打来的电话，数量远远超出预期。",
            jp: "ジャッキー・チェンのコンサートが中止された後、失望したファンから予想（anticipated）をはるかに上回る電話がかかってきました。"
        }
    },
    // [0257]
    {
        id: 17,
        target: "excluding",
        category: "本番",
        stem: "The Indiana Mineral Association has secured a room rate of $109 per night ________ taxes at the Marion Hotel during the annual convention.",
        options: ["exclude", "excluded", "excluding", "excludes"],
        correct: "excluding",
        explanations: {
            guide: "空格后接名词 taxes 且前文句子已完整，需要介词，选 excluding（不包括）。",
            family: "exclude (v.不包括) | excluded (v-ed，被排除的) | excluding (prep.除……之外) | excludes (v.第三人称单数)。",
            details: "has secured a room rate of $109 per night ________ taxes 中前文成分齐全，空格连接后面的名词 taxes，需要介词；过去分词一般表被动且不能接名词宾语，动词形式会使句子多出谓语。secure 意为“获得、确保”。",
            cn: "在年会期间，印第安纳矿物协会确保了马里恩酒店每晚109美元的房价（不含税）。",
            jp: "インディアナ鉱物協会は、年次大会の間、マリオン・ホテルで税金を除く（excluding）1泊109ドルの宿泊料金を確保しました。"
        }
    },
    // [0258]
    {
        id: 18,
        target: "information",
        category: "本番",
        stem: "Cooper House dental surgery recognizes that all members of the team have a legal and ethical duty to keep patient ________ confidential.",
        options: ["informed", "informative", "informatively", "information"],
        correct: "information",
        explanations: {
            guide: "patient information 构成复合名词作 keep 的宾语，选 information（信息）。",
            family: "informed (v-ed，被通知的) | informative (adj.有用的) | informatively (adv.有帮助地) | information (n.信息)。",
            details: "keep patient ________ confidential 中 keep O C 结构需要宾语，patient 与空格构成复合名词；过去分词和形容词不能作宾语中心词，副词与 confidential 搭配意思不通。ethical 意为“伦理的”。",
            cn: "Cooper House 牙科手术部承认，从法律和道德方面来说，团队的所有成员都有义务对患者的信息保密。",
            jp: "クーパー・ハウス歯科は、チームの全メンバーが患者情報（information）を秘密に保つ法的・倫理的義務があることを認めています。"
        }
    },
    // [0259]
    {
        id: 19,
        target: "encouraging",
        category: "本番",
        stem: "The amount of traffic the company Web site attracted before the product launch was an ________ sign for the marketing division.",
        options: ["encourage", "encouraged", "encouraging", "encourages"],
        correct: "encouraging",
        explanations: {
            guide: "冠词与名词 sign 之间需要形容词，sign 是鼓舞市场部的一方，选 encouraging（令人鼓舞的）。",
            family: "encourage (v.鼓舞) | encouraged (v-ed，被鼓舞的) | encouraging (adj.令人鼓舞的) | encourages (v.第三人称单数)。",
            details: "was an ________ sign for the marketing division 中空格作定语，访问量增加这一迹象是鼓舞市场部的主动方，故用现在分词作形容词；过去分词表示被鼓舞，与 sign 的关系不合，动词形式不能修饰名词。",
            cn: "对营销部门来说，公司网站在产品发布前吸引的流量是一个振奋人心的征兆。",
            jp: "製品発売前に会社ウェブサイトが集めたアクセス量は、マーケティング部門にとって励みになる（encouraging）兆しでした。"
        }
    },
    // [0260]
    {
        id: 20,
        target: "booked",
        category: "本番",
        stem: "As a special benefit for conference attendees, complimentary Wi-Fi service will be available in hotel rooms ________ through this Web site.",
        options: ["book", "booked", "books", "booking"],
        correct: "booked",
        explanations: {
            guide: "空格后内容补充说明 rooms，房间是被预订的一方，用过去分词作后置定语，选 booked。",
            family: "book (v./n.预订/书) | booked (v-ed，预订的) | books (v.第三人称单数/名词复数) | booking (n./v-ing，预订)。",
            details: "in hotel rooms ________ through this Web site 中空格作后置定语，相当于 which are booked through...，房间与预订之间是被动关系；现在分词表示主动预订的一方，与 rooms 关系不合，动词原形和第三人称单数不能作定语。",
            cn: "作为会议与会者的一项特殊福利，通过本网站预订的酒店客房将提供免费的 Wi-Fi 服务。",
            jp: "会議参加者への特別な特典として、このウェブサイトを通じて予約された（booked）ホテルの部屋では無料Wi-Fiサービスが利用できます。"
        }
    }
];
