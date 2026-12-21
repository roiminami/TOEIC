// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0101-0110.js)
// 题目编号 0101-0110
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "effectively",
        pos: "副",
        ipa: "/ɪˈfektɪvli/",
        cn: "有效地",
        jp: "効果的に",
        family: "effect / effective / effectiveness",
        tips: "句子结构完整时，空格处常填修饰动词部分的副词，如 have been effectively addressed（已得到有效处理）。注意不要与名词 effect（效果）、形容词 effective（有效的）和名词 effectiveness（有效性）混淆。",
        desc: "The team worked effectively."
    },
    {
        word: "identifiable",
        pos: "形",
        ipa: "/aɪˌdentɪˈfaɪəbl/",
        cn: "可辨认的，可识别的",
        jp: "識別できる、見分けがつく",
        family: "identify / identifies / identity",
        tips: "形容词后缀 -able 表示“可以……的”。be 动词后作补语时，在名词与形容词之间结合句意判断：主语与名词不构成对等关系时通常选形容词。",
        desc: "The logo is easily identifiable."
    },
    {
        word: "economical",
        pos: "形",
        ipa: "/ˌiːkəˈnɑːmɪkl/",
        cn: "经济的，节俭的",
        jp: "経済的な、節約的な",
        family: "economize / economy / economist",
        tips: "冠词与名词之间应填修饰名词的形容词，如 the economical use of space（节约地利用空间）。注意不要与动词 economize（节约）、名词 economy（经济）和 economist（经济学家）混淆。",
        desc: "This car is very economical."
    },
    {
        word: "valid",
        pos: "形",
        ipa: "/ˈvælɪd/",
        cn: "有效的",
        jp: "有効な",
        family: "validate / validity / validates",
        tips: "be 动词后作补语表示状态时常用形容词，如 for the agreement to be valid（为使协议生效）。注意不要与动词 validate（使生效）和名词 validity（有效性）混淆。",
        desc: "Your ticket is still valid."
    },
    {
        word: "delivery",
        pos: "名",
        ipa: "/dɪˈlɪvəri/",
        cn: "递送，交付",
        jp: "配達、配送",
        family: "deliver / delivers / delivering",
        tips: "动词 guarantee 后需要名词作宾语，guarantee delivery of X 表示“保证交付 X”。动名词 delivering 作宾语时需要直接带宾语，如 delivering your order，后面不直接接 of。",
        desc: "Delivery takes two days."
    },
    {
        word: "responsibility",
        pos: "名",
        ipa: "/rɪˌspɑːnsəˈbɪləti/",
        cn: "职责，责任",
        jp: "責任、職責",
        family: "responsible / responsibly / responsibilities",
        tips: "one of the X 结构中 X 必须是复数名词，如 one of the responsibilities（职责之一）。注意不要与形容词 responsible（需负责的）和副词 responsibly（可靠地）混淆。",
        desc: "Safety is our responsibility."
    },
    {
        word: "promotion",
        pos: "名",
        ipa: "/prəˈmoʊʃn/",
        cn: "晋升；促销",
        jp: "昇進；販促",
        family: "promote / promoting / promoted",
        tips: "冠词 a 后面需要名词作宾语，receive a promotion（得到晋升）是重要表达。注意不要与动词 promote（晋升，促进）及其分词形式混淆。",
        desc: "She received a promotion."
    },
    {
        word: "moderately",
        pos: "副",
        ipa: "/ˈmɑːdərətli/",
        cn: "适度地",
        jp: "適度に",
        family: "moderate / moderating / moderator",
        tips: "be 动词与形容词之间是放置副词的常见位置，副词修饰其后的形容词，如 has been moderately successful（取得了一定程度的成功）。moderate 可作形容词“适度的”或动词“节制”。",
        desc: "The soup is moderately spicy."
    },
    {
        word: "extended",
        pos: "形",
        ipa: "/ɪkˈstendɪd/",
        cn: "延长的，延期的",
        jp: "延長された、長期の",
        family: "extend / extensively / extension",
        tips: "冠词与名词之间应填修饰名词的形容词，an extended period of time 表示“很长一段时间”。注意不要与动词 extend（延长）、副词 extensively（广泛地）和名词 extension（延伸；分机）混淆。",
        desc: "We took an extended break."
    },
    {
        word: "quickly",
        pos: "副",
        ipa: "/ˈkwɪkli/",
        cn: "快地，迅速地",
        jp: "すぐに、速く",
        family: "quick / quicker / quickest",
        tips: "助动词与动词原形之间填副词是词性问题的一种题型，如 must quickly find（必须快速找到）。注意不要与形容词 quick（快的）及其比较级 quicker、最高级 quickest 混淆。",
        desc: "Please reply quickly."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0101]
    {
        id: 1,
        target: "effectively",
        category: "練習",
        stem: "Although the campaign ran for only two weeks, it had a noticeable ________ on sales in regions where the new product had just been introduced.",
        options: ["effect", "effective", "effectiveness", "effectively"],
        correct: "effect",
        explanations: {
            guide: "have an effect on X 是固定搭配，表示“对 X 产生影响”，选 effect（效果，影响）。",
            family: "effect (n.效果/影响) | effective (adj.有效的) | effectiveness (n.有效性) | effectively (adv.有效地)。",
            details: "had a noticeable ________ on sales 中 a 与 on 之间缺名词中心词，noticeable 作定语；形容词和副词都不能作 have 的宾语，另一个名词与 on 搭配也不成立，只有 effect on 构成固定搭配。",
            cn: "尽管宣传活动只持续了两周，但它对新产品刚上市地区的销售产生了明显影响。",
            jp: "キャンペーンは2週間しか行われませんでしたが、新製品が発売されたばかりの地域の売上に目に見える影響（effect）を与えました。"
        }
    },
    // [0102]
    {
        id: 2,
        target: "identifiable",
        category: "練習",
        stem: "Please bring a photo ID so that staff at the entrance can confirm your ________ before allowing you into the restricted area.",
        options: ["identifiable", "identify", "identity", "identifies"],
        correct: "identity",
        explanations: {
            guide: "所有格 your 后需要名词作 confirm 的宾语，confirm your identity 意为“确认你的身份”，选 identity。",
            family: "identifiable (adj.可辨认的) | identify (v.识别) | identity (n.身份/本身) | identifies (v.第三人称单数，识别)。",
            details: "can confirm your ________ 中 your 后缺宾语中心词，必须是名词；形容词和动词形式都不能跟在所有格后作宾语。",
            cn: "请携带带照片的身份证件，以便入口处的工作人员在允许你进入限制区域前确认你的身份。",
            jp: "制限区域への入場を許可する前に入口のスタッフが身元（identity）を確認できるよう、写真付き身分証を持参してください。"
        }
    },
    // [0103]
    {
        id: 3,
        target: "economical",
        category: "練習",
        stem: "To reduce costs without cutting staff, each department was asked to ________ on office supplies and travel expenses this year.",
        options: ["economy", "economist", "economical", "economize"],
        correct: "economize",
        explanations: {
            guide: "was asked to 后接动词原形，economize on X 意为“在 X 上节约”，选 economize。",
            family: "economy (n.经济) | economist (n.经济学家) | economical (adj.经济的/节俭的) | economize (v.节约)。",
            details: "was asked to ________ on office supplies 中 to 后缺谓语原形，且 on 后是节约的对象；名词和形容词都不能跟在 to 后构成不定式。",
            cn: "为了在不裁员的情况下降低成本，今年每个部门都被要求在办公用品和差旅费上节约开支。",
            jp: "人員を削減せずにコストを下げるため、各部門は今年、事務用品や出張費を節約（economize）するよう求められました。"
        }
    },
    // [0104]
    {
        id: 4,
        target: "valid",
        category: "練習",
        stem: "The ________ of the contract was questioned because one of the signatures was missing from the final page.",
        options: ["validate", "valid", "validity", "validates"],
        correct: "validity",
        explanations: {
            guide: "The 与 of 之间需要名词作主语中心词，the validity of the contract 意为“合同的有效性”，选 validity。",
            family: "validate (v.使生效) | valid (adj.有效的) | validity (n.有效性) | validates (v.第三人称单数，使生效)。",
            details: "The ________ of the contract was questioned 中空格作主语并由 of 短语修饰，必须是名词；形容词和动词形式都不能作主语中心词。",
            cn: "由于最后一页缺少一个签名，合同的有效性受到了质疑。",
            jp: "最終ページに署名が一つ欠けていたため、契約の有効性（validity）が疑問視されました。"
        }
    },
    // [0105]
    {
        id: 5,
        target: "delivery",
        category: "練習",
        stem: "Drivers must ________ all packages before noon, even when traffic is heavy or customers are not at home.",
        options: ["deliver", "delivery", "delivers", "delivering"],
        correct: "deliver",
        explanations: {
            guide: "must 后接动词原形，宾语是 all packages，选 deliver（投递）。",
            family: "deliver (v.投递) | delivery (n.递送) | delivers (v.第三人称单数，投递) | delivering (v-ing/动名词，投递)。",
            details: "Drivers must ________ all packages 中 must 后缺谓语原形；名词、第三人称单数和现在分词都不能跟在情态动词后带宾语作谓语。",
            cn: "即使交通拥堵或客户不在家，司机也必须在中午前投递所有包裹。",
            jp: "交通が混雑していたり顧客が不在だったりしても、ドライバーは正午までにすべての荷物を配達（deliver）しなければなりません。"
        }
    },
    // [0106]
    {
        id: 6,
        target: "responsibility",
        category: "練習",
        stem: "The manager is ________ for checking the final figures before the report is sent to the client.",
        options: ["responsibilities", "responsibility", "responsible", "responsibly"],
        correct: "responsible",
        explanations: {
            guide: "be responsible for X 是固定搭配，表示“对 X 负责”，选 responsible（需负责的）。",
            family: "responsibilities (n.复数，职责) | responsibility (n.职责/责任) | responsible (adj.需负责的) | responsibly (adv.可靠地)。",
            details: "The manager is ________ for checking... 中空格作 be 动词的补语并与 for 搭配；名词与 manager 不构成对等关系，副词不能作补语，只有形容词 responsible for 成立。",
            cn: "经理负责在报告发送给客户前检查最终数字。",
            jp: "マネージャーは、報告書を顧客に送る前に最終的な数字を確認する責任（responsible）があります。"
        }
    },
    // [0107]
    {
        id: 7,
        target: "promotion",
        category: "練習",
        stem: "After leading the sales team for three years, she was ________ to senior manager at the beginning of this month.",
        options: ["promote", "promoted", "promoting", "promotion"],
        correct: "promoted",
        explanations: {
            guide: "was 后需要过去分词构成被动语态，be promoted to X 意为“被晋升为 X”，选 promoted。",
            family: "promote (v.晋升/促进) | promoted (v-ed过去式/过去分词) | promoting (v-ing/动名词，晋升) | promotion (n.晋升)。",
            details: "she was ________ to senior manager 中主语是被晋升的一方，需要过去分词与 was 构成被动；动词原形、现在分词和名词都不能进入 was ___ to 职位 的结构。",
            cn: "领导销售团队三年后，她在本月初被晋升为高级经理。",
            jp: "営業チームを3年間率いた後、彼女は今月初めにシニアマネージャーに昇進（promoted）しました。"
        }
    },
    // [0108]
    {
        id: 8,
        target: "moderately",
        category: "練習",
        stem: "Please keep the music at a ________ level so that guests in the next room are not disturbed during the meeting.",
        options: ["moderator", "moderating", "moderate", "moderately"],
        correct: "moderate",
        explanations: {
            guide: "a 与名词 level 之间需要形容词，选 moderate（适度的）。",
            family: "moderator (n.仲裁人/主持人) | moderating (v-ing/动名词，节制) | moderate (adj.适度的) | moderately (adv.适度地)。",
            details: "at a ________ level 中 level 是中心名词，空格作定语；副词不能修饰名词，名词 moderator 与 level 的语义关系也不成立。",
            cn: "请把音乐保持在适度的音量，以免会议期间打扰隔壁房间的客人。",
            jp: "会議中に隣の部屋のゲストの邪魔にならないよう、音楽は適度な（moderate）音量に保ってください。"
        }
    },
    // [0109]
    {
        id: 9,
        target: "extended",
        category: "練習",
        stem: "Because the data took longer to collect than expected, she asked her supervisor for an ________ of the deadline.",
        options: ["extend", "extensively", "extension", "extended"],
        correct: "extension",
        explanations: {
            guide: "an 后需要可数名词，an extension of the deadline 意为“延长截止日期”，选 extension。",
            family: "extend (v.延长) | extensively (adv.广泛地) | extension (n.延伸/延期) | extended (adj.延长的)。",
            details: "asked for an ________ of the deadline 中 an 与 of 之间缺名词中心词；动词、副词和形容词都不能作 for 的宾语中心词。",
            cn: "由于收集数据花费的时间比预期更长，她请求主管延长截止日期。",
            jp: "データ収集に予想より時間がかかったため、彼女は上司に締め切りの延長（extension）を依頼しました。"
        }
    },
    // [0110]
    {
        id: 10,
        target: "quickly",
        category: "練習",
        stem: "Because the client is waiting for an answer before the meeting starts, please reply as ________ as possible.",
        options: ["quick", "quickly", "quicker", "quickest"],
        correct: "quickly",
        explanations: {
            guide: "as ... as possible 之间修饰动词 reply，需要副词原级，选 quickly（迅速地）。",
            family: "quick (adj.快的) | quickly (adv.快地) | quicker (adj.比较级，更快的) | quickest (adj.最高级，最快的)。",
            details: "please reply as ________ as possible 中空格说明 reply 的方式，且 as...as 结构要求原级；形容词及其比较级、最高级都不能修饰动词 reply。",
            cn: "由于客户在会议开始前等待答复，请尽快回复。",
            jp: "会議が始まる前に顧客が回答を待っているため、できるだけ早く（quickly）返信してください。"
        }
    },

    // ======================== 本番 (id 11-20) ========================
    // [0101]
    {
        id: 11,
        target: "effectively",
        category: "本番",
        stem: "The results of recent water quality monitoring in the area verify that community health and safety concerns have been ________ addressed.",
        options: ["effect", "effective", "effectively", "effectiveness"],
        correct: "effectively",
        explanations: {
            guide: "排除空格后被动语态的句子依然成立，空格应填修饰动词部分的副词，选 effectively（有效地）。",
            family: "effect (n.效果) | effective (adj.有效的) | effectively (adv.有效地) | effectiveness (n.有效性)。",
            details: "concerns have been ________ addressed 中 have been addressed 已构成完整被动谓语，空格说明处理的方式，只能用副词；名词和形容词都不能修饰动词部分。verify 意为“证实，验证”，address 在此意为“处理，对付”。",
            cn: "该地区最近的水质监测结果表明，社区健康安全问题已得到有效的解决。",
            jp: "その地域の最近の水質モニタリングの結果は、地域社会の健康と安全に関する懸念が効果的に（effectively）対処されたことを裏付けています。"
        }
    },
    // [0102]
    {
        id: 12,
        target: "identifiable",
        category: "本番",
        stem: "The curtains, designed by Elaine Hutton, are ________ by such distinctive motifs as tulips, stylized birds, and other animals.",
        options: ["identify", "identifies", "identity", "identifiable"],
        correct: "identifiable",
        explanations: {
            guide: "空格作 be 动词 are 的补语，在名词与形容词之间结合句意判断，选 identifiable（可辨认的）。",
            family: "identify (v.识别) | identifies (v.第三人称单数，识别) | identity (n.本身/身份) | identifiable (adj.可辨认的)。",
            details: "The curtains are ________ by such distinctive motifs... 中空格作表语；名词 identity 与主语 curtains 不构成对等关系且句意不通，动词形式也不能作表语。distinctive 意为“独特的”。",
            cn: "这些由伊莲·赫顿设计的窗帘很容易通过那些特别的图案如郁金香、非写实的鸟和其他动物来鉴别。",
            jp: "エレイン・ハットンがデザインしたカーテンは、チューリップ、様式化された鳥、その他の動物といった独特のモチーフによって識別（identifiable）できます。"
        }
    },
    // [0103]
    {
        id: 13,
        target: "economical",
        category: "本番",
        stem: "The ________ use of office space and equipment in the Tokyo branch has been emulated by several of the other international branches.",
        options: ["economize", "economical", "economy", "economist"],
        correct: "economical",
        explanations: {
            guide: "冠词与名词之间填形容词，the economical use of X 意为“节约地利用 X”，选 economical。",
            family: "economize (v.节约) | economical (adj.经济的/节俭的) | economy (n.经济) | economist (n.经济学家)。",
            details: "The ________ use of office space... 中 use 是主语中心词并由 of 短语修饰，空格作定语；动词和名词都不能修饰 use。emulate 意为“模仿”。",
            cn: "东京分店节约型办公室空间及设备的使用被其他几家国际分店所效仿。",
            jp: "東京支店におけるオフィススペースと設備の経済的な（economical）利用は、他のいくつかの国際支店に模倣されています。"
        }
    },
    // [0104]
    {
        id: 14,
        target: "valid",
        category: "本番",
        stem: "For the agreement to be ________, you need to fill out the attached application form and submit it to the human resources manager.",
        options: ["valid", "validate", "validity", "validates"],
        correct: "valid",
        explanations: {
            guide: "空格作 be 动词原形 be 的补语，在形容词与名词之间结合句意判断，选 valid（有效的）。",
            family: "valid (adj.有效的) | validate (v.使生效) | validity (n.有效性) | validates (v.第三人称单数，使生效)。",
            details: "For the agreement to be ________ 中空格作表语；名词 validity 与 agreement 不构成对等关系且意思不通，动词形式也不能作 be 的补语。",
            cn: "为使协议生效，你需要填完所附的申请表并把它交给人力资源经理。",
            jp: "契約を有効（valid）にするには、添付の申込書に記入し、人事マネージャーに提出する必要があります。"
        }
    },
    // [0105]
    {
        id: 15,
        target: "delivery",
        category: "本番",
        stem: "Huber Online Bookstore guarantees ________ of your order within two working days, provided you order before 4 P.M.",
        options: ["deliver", "delivers", "delivering", "delivery"],
        correct: "delivery",
        explanations: {
            guide: "空格作谓语动词 guarantees 的宾语，需要名词，选 delivery（递送）。",
            family: "deliver (v.投递) | delivers (v.第三人称单数，投递) | delivering (v-ing/动名词，投递) | delivery (n.递送)。",
            details: "guarantees ________ of your order 中空格作宾语并由 of 短语修饰，必须是名词；动名词 delivering 作宾语时需要像 delivering your order 这样直接带宾语，后面不直接接 of。provided 意为“以……为条件”。",
            cn: "Huber 网上书店保证，如果您在下午 4 点前下单，则会在 2 个工作日内发货。",
            jp: "フーバー・オンライン書店は、午後4時までに注文すれば、2営業日以内の配達（delivery）を保証します。"
        }
    },
    // [0106]
    {
        id: 16,
        target: "responsibility",
        category: "本番",
        stem: "One of the ________ of the office manager is to identify volunteers for the emergency evacuation team.",
        options: ["responsible", "responsibly", "responsibility", "responsibilities"],
        correct: "responsibilities",
        explanations: {
            guide: "one of the X 结构中 X 一定是复数名词，选 responsibilities（职责）。",
            family: "responsible (adj.需负责的) | responsibly (adv.可靠地) | responsibility (n.单数，职责) | responsibilities (n.复数，职责)。",
            details: "One of the ________ of the office manager is... 中空格必须是复数名词；形容词和副词不能进入 one of the ___ 结构，单数名词数量不一致。one of the X 为主语部分时，主语是 one，谓语动词的形式要和 one 一致。evacuation 意为“疏散”。",
            cn: "办公室经理的职责之一就是为紧急疏散小组确定志愿者人选。",
            jp: "オフィスマネージャーの職責（responsibilities）の一つは、緊急避難チームのボランティアを特定することです。"
        }
    },
    // [0107]
    {
        id: 17,
        target: "promotion",
        category: "本番",
        stem: "Ms. Kim received a ________ just three months after being hired as a sales representative at Wilson Manufacturing.",
        options: ["promote", "promoting", "promotion", "promoted"],
        correct: "promotion",
        explanations: {
            guide: "冠词 a 后面缺谓语动词 received 的宾语，需要名词，receive a promotion 意为“得到晋升”，选 promotion。",
            family: "promote (v.晋升/促进) | promoting (v-ing/动名词，晋升) | promotion (n.晋升) | promoted (v-ed过去式/过去分词)。",
            details: "received a ________ just three months after... 中 a 后缺宾语中心词，必须是名词；动词原形和分词形式都不能跟在 a 后作宾语。",
            cn: "金女士在被聘为威尔逊制造公司的销售代表后仅三个月就得到了晋升。",
            jp: "キム氏は、ウィルソン・マニュファクチャリングの営業担当として採用されてからわずか3か月で昇進（promotion）しました。"
        }
    },
    // [0108]
    {
        id: 18,
        target: "moderately",
        category: "本番",
        stem: "The product concept is derived from the Karaoke sing-along, a popular pastime in Japan that has been ________ successful in the U.S. as well.",
        options: ["moderate", "moderately", "moderating", "moderator"],
        correct: "moderately",
        explanations: {
            guide: "排除空格后句子依然成立，空格应填修饰其后形容词 successful 的副词，选 moderately（适度地）。",
            family: "moderate (adj.适度的/v.节制) | moderately (adv.适度地) | moderating (v-ing/动名词，节制) | moderator (n.仲裁人)。",
            details: "has been ________ successful 中 successful 作表语，空格说明成功的程度；形容词、名词和现在分词都不能修饰形容词。be 动词和形容词之间是经常放置副词的一个位置。be derived from X 意为“从 X 衍生，来自 X”。",
            cn: "卡拉 OK 跟唱在日本是一种流行的娱乐方式，在美国也收获了一定程度的成功。而本产品的概念就源于此。",
            jp: "この製品コンセプトは、日本で人気の娯楽であり、アメリカでも適度に（moderately）成功しているカラオケの合唱から派生しています。"
        }
    },
    // [0109]
    {
        id: 19,
        target: "extended",
        category: "本番",
        stem: "Due to positive reviews and popular demand, the theatrical production will continue for an ________ period of time.",
        options: ["extend", "extended", "extensively", "extension"],
        correct: "extended",
        explanations: {
            guide: "冠词与名词之间填修饰其后名词的形容词，an extended period of time 意为“很长一段时间”，选 extended。",
            family: "extend (v.延长) | extended (adj.延长的) | extensively (adv.广泛地) | extension (n.延伸/分机)。",
            details: "for an ________ period of time 中 period 是中心名词，空格作定语；动词、副词和名词都不能修饰 period。theatrical 意为“戏剧的”，production 在此意为“作品”。",
            cn: "由于积极的评论和广泛的需求，这一戏剧作品将持续（演出）很长时间。",
            jp: "好評と人気のある需要により、その演劇作品は長期（extended）にわたって上演が続きます。"
        }
    },
    // [0110]
    {
        id: 20,
        target: "quickly",
        category: "本番",
        stem: "R&D managers must ________ find a way to reduce the production cost of the new portable computer.",
        options: ["quick", "quicker", "quickest", "quickly"],
        correct: "quickly",
        explanations: {
            guide: "排除空格后 must find a way 句子依然成立，空格应填修饰其后动词 find 的副词，选 quickly（快地）。",
            family: "quick (adj.快的) | quicker (adj.比较级，更快的) | quickest (adj.最高级，最快的) | quickly (adv.快地)。",
            details: "managers must ________ find a way 中空格位于助动词 must 与动词原形 find 之间，说明 find 的方式；形容词及其比较级、最高级都不能修饰动词。助动词和动词原形之间填副词也是词性问题的一种题型，R&D 是 research and development（研究开发）的缩写。",
            cn: "研究开发的经理们必须快速找到一种方法来降低新便携式电脑的生产成本。",
            jp: "研究開発マネージャーは、新しい携帯型コンピュータの生産コストを削減する方法を迅速に（quickly）見つけなければなりません。"
        }
    }
];
