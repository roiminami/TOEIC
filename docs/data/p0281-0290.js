// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0281-0290.js)
// 题目编号 0281-0290
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "modification",
        pos: "名",
        ipa: "/ˌmɑːdɪfɪˈkeɪʃn/",
        cn: "修改，变更",
        jp: "修正、変更",
        family: "modify / modifiable / modifications",
        tips: "building modification form（建筑物整修表）是复合名词，modification 作名词修饰 form。modify 是动词，modifiable 是形容词，意为“可修改的”。",
        desc: "The plan needs a small modification."
    },
    {
        word: "competition",
        pos: "名",
        ipa: "/ˌkɑːmpəˈtɪʃn/",
        cn: "比赛，竞争",
        jp: "競技会、競争",
        family: "competes / competing / competitions / competitively",
        tips: "hold competitions among employees（在员工中举办比赛）中，hold 后需要名词作宾语。competing 可作形容词，意为“相互竞争的”；competitively 是副词。",
        desc: "She won the singing competition."
    },
    {
        word: "purposely",
        pos: "副",
        ipa: "/ˈpɜːrpəsli/",
        cn: "故意地，特意地",
        jp: "故意に、わざと",
        family: "purpose / purposeful / purposeless",
        tips: "labels purposely concealed（被故意隐藏的标签）中，purposely 修饰过去分词 concealed。注意 purposeful 意为“坚毅的、有目的的”，purposeless 意为“无目的的”。",
        desc: "She purposely left the door open."
    },
    {
        word: "prosperity",
        pos: "名",
        ipa: "/prɑːˈsperəti/",
        cn: "繁荣，兴旺",
        jp: "繁栄、隆盛",
        family: "prosperous / prosperously / prospered / prosper",
        tips: "lead to corporate prosperity（带来企业繁荣）中，介词 to 后需要名词。词尾 -ty 常是名词标志；prosperous 是形容词，prosperously 是副词。",
        desc: "Peace brings prosperity to the country."
    },
    {
        word: "near",
        pos: "副",
        ipa: "/nɪr/",
        cn: "靠近，接近",
        jp: "近くに、近づいて",
        family: "nearly / nears / nearby",
        tips: "draw near 表示“（人、事情等）靠近”，near 在此作副词。nearly 意为“几乎”，nearby 意为“在附近”；nears 是动词第三人称单数。",
        desc: "The deadline is drawing near."
    },
    {
        word: "creation",
        pos: "名",
        ipa: "/kriˈeɪʃn/",
        cn: "创作作品，创造",
        jp: "創作物、創造",
        family: "creator / created / creating / create",
        tips: "perfume is the creation of a designer（香水是设计师的创作作品）中主语是物，用 creation。creator 指人，意为“创造者”。",
        desc: "This painting is her latest creation."
    },
    {
        word: "effective",
        pos: "形",
        ipa: "/ɪˈfektɪv/",
        cn: "有效的",
        jp: "効果的な",
        family: "effect / effectively / to effect",
        tips: "how effective will...be（效果如何）中间接疑问句中，how 后接形容词。effect 作名词意为“效果”，作动词意为“引起”；effectively 是副词。",
        desc: "This medicine is very effective."
    },
    {
        word: "preserving",
        pos: "动名词",
        ipa: "/prɪˈzɜːrvɪŋ/",
        cn: "保护，保存",
        jp: "保護すること、保存すること",
        family: "preserve / preserved / preserves",
        tips: "be committed to preserving the environment 中 to 是介词，后接动名词。be committed to X 表示“致力于 X”，与 look forward to 的 to 用法相同。",
        desc: "Preserving water is important."
    },
    {
        word: "affordably",
        pos: "副",
        ipa: "/əˈfɔːrdəbli/",
        cn: "价格合理地，不太昂贵地",
        jp: "手頃な価格で",
        family: "afford / affordable / affordability",
        tips: "fashionable and affordably priced 中 affordably 修饰过去分词 priced。affordable 是形容词，意为“买得起的”；affordability 是名词。",
        desc: "The hotel is affordably priced."
    },
    {
        word: "frequently",
        pos: "副",
        ipa: "/ˈfriːkwəntli/",
        cn: "频繁地，经常",
        jp: "頻繁に、しばしば",
        family: "frequent / frequency / frequencies",
        tips: "so frequently that... 中 frequently 修饰动词 are borrowed。frequent 是形容词，frequency 是名词，意为“频度”。",
        desc: "He frequently travels for work."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0281]
    {
        id: 1,
        target: "modification",
        category: "練習",
        stem: "Before the engineers could ________ the design of the bridge, they had to check whether the changes would affect traffic flow during the busy summer season.",
        options: ["modification", "modifiable", "modify", "to modify"],
        correct: "modify",
        explanations: {
            guide: "could 后接动词原形，宾语是 the design，选 modify（修改）。",
            family: "modification (n.修改/变更) | modifiable (adj.可修改的) | modify (v.修改) | to modify (v.不定式修改)。",
            details: "could ________ the design 中情态动词后缺动词原形作谓语并带宾语；名词和形容词不能作谓语，不定式也不能跟在 could 后。",
            cn: "工程师在修改桥梁设计之前，必须先确认这些变更是否会影响夏季繁忙时期的交通流量。",
            jp: "技術者は橋の設計を修正（modify）する前に、その変更が夏の繁忙期の交通量に影響しないか確認しなければなりませんでした。"
        }
    },
    // [0282]
    {
        id: 2,
        target: "competition",
        category: "練習",
        stem: "Our small bakery ________ with large supermarket chains by offering fresh bread every morning and taking special orders from local restaurants.",
        options: ["competitions", "competitively", "competing", "competes"],
        correct: "competes",
        explanations: {
            guide: "主语 Our small bakery 是单数，空格作谓语，选 competes（竞争）。",
            family: "competitions (n.复数比赛/竞争) | competitively (adv.有竞争力地) | competing (adj./v-ing相互竞争的/竞争) | competes (v.第三人称单数竞争)。",
            details: "Our small bakery ________ with large supermarket chains 中主语后缺谓语，单数主语对应第三人称单数形式；复数名词和副词不能作谓语，-ing 形式单独使用不能构成完整谓语。",
            cn: "我们的小面包店每天早上提供新鲜面包，并接受当地餐馆的特别订单，以此与大型连锁超市竞争。",
            jp: "私たちの小さなパン店は、毎朝焼きたてのパンを提供し、地元レストランから特別注文を受けることで、大手スーパーマーケットチェーンと競争（competes）しています。"
        }
    },
    // [0283]
    {
        id: 3,
        target: "purposely",
        category: "練習",
        stem: "The main ________ of the training session, which will be held next Monday, is to help new staff understand the safety rules before they start work.",
        options: ["purposely", "purposeful", "purpose", "purposeless"],
        correct: "purpose",
        explanations: {
            guide: "The main ________ of... 中冠词与形容词后需要名词，选 purpose（目的）。",
            family: "purposely (adv.故意地) | purposeful (adj.坚毅的/有目的的) | purpose (n.目的) | purposeless (adj.无目的的)。",
            details: "The main ________ of the training session 中 main 后缺名词中心词，of 说明目的所属；副词和形容词不能作中心词，purposeless 表示“无目的的”，与 main 的语义也相冲突。",
            cn: "下周一举行的培训的主要目的是帮助新员工在开始工作前理解安全规则。",
            jp: "来週月曜日に行われる研修の主な目的（purpose）は、新入社員が仕事を始める前に安全規則を理解できるようにすることです。"
        }
    },
    // [0284]
    {
        id: 4,
        target: "prosperity",
        category: "練習",
        stem: "The town became ________ after the new factory opened, attracting young families who wanted jobs and affordable housing near the station.",
        options: ["prosperously", "prospered", "prosperity", "prosperous"],
        correct: "prosperous",
        explanations: {
            guide: "became 后接形容词作补语说明主语状态，选 prosperous（繁荣的）。",
            family: "prosperously (adv.繁荣地) | prospered (v-ed过去式/过去分词繁荣) | prosperity (n.繁荣) | prosperous (adj.繁荣的)。",
            details: "The town became ________ after... 中 became 是系动词，后缺形容词作补语；名词作补语语义不合，副词不能作补语，动词过去式不能跟在 became 后构成谓语。",
            cn: "新工厂开业后，这个城镇变得繁荣起来，吸引了希望在车站附近找到工作和负担得起住房的年轻家庭。",
            jp: "新しい工場が開業した後、その町は繁栄（prosperous）し、駅近くで仕事と手頃な住宅を求める若い家族を引きつけました。"
        }
    },
    // [0285]
    {
        id: 5,
        target: "near",
        category: "練習",
        stem: "As the train approached the station and the announcement was repeated twice, passengers gathered their bags and moved ________ the doors so they could get off quickly.",
        options: ["nearly", "nearby", "nears", "near"],
        correct: "near",
        explanations: {
            guide: "move near the doors 表示“移动到门边”，选 near。",
            family: "nearly (adv.几乎) | nearby (adv./adj.在附近/附近的) | nears (v.第三人称单数靠近) | near (adv.靠近)。",
            details: "moved ________ the doors 中空格说明移动方向，后接宾语 the doors，需要能带宾语的 near；nearly 意为“几乎”，不能带宾语，nearby 表示“在附近”也不能直接带 the doors，nears 是动词形式。",
            cn: "当列车接近车站、广播重复了两遍时，乘客们拿起行李，移动到车门边，以便能迅速下车。",
            jp: "列車が駅に近づき、アナウンスが2回繰り返されると、乗客は荷物をまとめ、素早く降りられるようドアの近く（near）へ移動しました。"
        }
    },
    // [0286]
    {
        id: 6,
        target: "creation",
        category: "練習",
        stem: "The ________ of the popular cartoon series will visit the museum next month to talk about how she first drew the characters as a student.",
        options: ["created", "creating", "creator", "creation"],
        correct: "creator",
        explanations: {
            guide: "空格作主语且发出 visit 动作的是人，选 creator（创作者）。",
            family: "created (v-ed过去式/过去分词创造) | creating (v-ing/动名词创造) | creator (n.创造者) | creation (n.创作作品)。",
            details: "The ________ of the popular cartoon series will visit... 中空格是主语中心词，后文 she 说明指的是人；表示作品的名词不能 visit，动词形式也不能作主语中心词。",
            cn: "这部受欢迎的动画系列的创作者下个月将参观博物馆，讲述她学生时代最初如何画出这些角色。",
            jp: "人気アニメシリーズの作者（creator）は来月博物館を訪れ、学生時代にどのようにキャラクターを最初に描いたかについて話します。"
        }
    },
    // [0287]
    {
        id: 7,
        target: "effective",
        category: "練習",
        stem: "The new manager handled the complaints from angry customers ________, listening carefully to each person before offering a refund or a replacement.",
        options: ["effectively", "effective", "to effect", "effect"],
        correct: "effectively",
        explanations: {
            guide: "空格修饰动词 handled 说明处理方式，选副词 effectively（有效地）。",
            family: "effectively (adv.有效地) | effective (adj.有效的) | to effect (v.不定式引起) | effect (n./v.效果/引起)。",
            details: "handled the complaints ________ 中句子成分已完整，空格是修饰谓语的成分，需要副词；形容词不能修饰动词，名词不能作状语，不定式表示目的，与后文 listening 的方式说明不合。",
            cn: "新经理有效地处理了愤怒顾客的投诉，仔细倾听每个人的意见，然后提供退款或换货。",
            jp: "新しいマネージャーは、怒った顧客からの苦情に効果的に（effectively）対応し、返金や交換を申し出る前に一人ひとりの話を注意深く聞きました。"
        }
    },
    // [0288]
    {
        id: 8,
        target: "preserving",
        category: "練習",
        stem: "Local farmers worked together to ________ the old forest near the river, planting new trees wherever storms had damaged the land over the years.",
        options: ["preserving", "preserves", "preserved", "preserve"],
        correct: "preserve",
        explanations: {
            guide: "worked together to 后接动词原形表示目的，选 preserve（保护）。",
            family: "preserving (v-ing/动名词保护) | preserves (n.复数/v.第三人称单数保护区/保护) | preserved (v-ed过去式/过去分词保护) | preserve (v.保护)。",
            details: "worked together to ________ the old forest 中不定式 to 后缺动词原形作谓语并带宾语；-ing 形式、第三人称单数和过去分词都不能跟在不定式 to 后带宾语。",
            cn: "当地农民共同努力保护河边的古老森林，在多年来被暴风雨破坏的土地上种下新树。",
            jp: "地元の農家は、長年にわたって嵐が土地を傷めた場所に新しい木を植えながら、川の近くの古い森を保護（preserve）するために協力しました。"
        }
    },
    // [0289]
    {
        id: 9,
        target: "affordably",
        category: "練習",
        stem: "The apartment is small, but it is ________ for a single person who works nearby and does not need a car to get to the office.",
        options: ["affordably", "affordability", "afford", "affordable"],
        correct: "affordable",
        explanations: {
            guide: "it is ________ for a single person 中 be 动词后接形容词作补语，选 affordable（负担得起的）。",
            family: "affordably (adv.价格合理地) | affordability (n.可负担性) | afford (v.负担得起/提供) | affordable (adj.买得起的)。",
            details: "it is ________ for... 中空格作主语 it 的补语，需要形容词；副词不能作补语，名词作补语语义不合，动词原形不能跟在 is 后。",
            cn: "这间公寓虽小，但对于在附近工作、不需要开车去办公室的单身人士来说是负担得起的。",
            jp: "そのアパートは小さいですが、近くで働き、オフィスへ行くのに車を必要としない独身者にとっては手頃（affordable）です。"
        }
    },
    // [0290]
    {
        id: 10,
        target: "frequently",
        category: "練習",
        stem: "The ________ of buses on this route increases during the morning rush hour, when many students and office workers travel to the city center.",
        options: ["frequency", "frequently", "frequencies", "frequent"],
        correct: "frequency",
        explanations: {
            guide: "The ________ of buses 中冠词后需要名词作主语，选 frequency（频度）。",
            family: "frequency (n.频度) | frequently (adv.频繁地) | frequencies (n.复数频度) | frequent (adj.频繁的)。",
            details: "The ________ of buses on this route increases... 中空格是主语中心词，需要单数名词与 increases 一致；副词和形容词不能作主语，复数名词与单数谓语 increases 不合。",
            cn: "这条路线上公交车的班次频率在早高峰时增加，此时许多学生和上班族前往市中心。",
            jp: "この路線のバスの頻度（frequency）は、多くの学生や会社員が市内中心部へ移動する朝のラッシュアワーに増えます。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0281]
    {
        id: 11,
        target: "modification",
        category: "本番",
        stem: "When renovations are required, a completed building ________ form must be forwarded to the department head.",
        options: ["modify", "modifiable", "to modify", "modification"],
        correct: "modification",
        explanations: {
            guide: "building ________ form 中需要名词构成复合名词 building modification form，选 modification。",
            family: "modify (v.修改) | modifiable (adj.可修改的) | to modify (v.不定式修改) | modification (n.修改/变更)。",
            details: "a completed building ________ form 中 form 是中心名词，空格位于两个名词之间构成复合名词，需要名词作修饰成分；动词原形和不定式不能修饰 form，形容词 modifiable 表示“可修改的”，与“整修表”的意思不合。",
            cn: "当需要翻修时，必须向部门主管提交一份完整的建筑整修表。",
            jp: "改修が必要な場合は、記入済みの建物改修申請書（modification form）を部門長に提出しなければなりません。"
        }
    },
    // [0282]
    {
        id: 12,
        target: "competition",
        category: "本番",
        stem: "Superior Design Company has held ________ among its employees to create its new company logo.",
        options: ["competes", "competing", "competitions", "competitively"],
        correct: "competitions",
        explanations: {
            guide: "has held 后需要名词作宾语，选 competitions（比赛）。",
            family: "competes (v.第三人称单数竞争) | competing (adj./v-ing相互竞争的/竞争) | competitions (n.复数比赛/竞争) | competitively (adv.有竞争力地)。",
            details: "has held ________ among its employees 中及物动词 hold 的现在完成式缺少宾语，需要名词；动词第三人称单数和副词不能作宾语，competing 作形容词时意为“相互冲突的”，也不能作宾语中心词。",
            cn: "Superior 设计公司为了制作公司的新商标，在员工当中举办了商标大赛。",
            jp: "Superior Design Companyは、新しい会社ロゴを作成するため、従業員同士の競技会（competitions）を開催しました。"
        }
    },
    // [0283]
    {
        id: 13,
        target: "purposely",
        category: "本番",
        stem: "As part of the marketing study, customers were given samples of three different fruit juices with brand labels ________ concealed.",
        options: ["purposeless", "purpose", "purposeful", "purposely"],
        correct: "purposely",
        explanations: {
            guide: "with brand labels ________ concealed 中空格修饰过去分词 concealed，选副词 purposely（故意地）。",
            family: "purposeless (adj.无目的的) | purpose (n.目的) | purposeful (adj.坚毅的/有目的的) | purposely (adv.故意地)。",
            details: "即使去掉空格，with brand labels concealed 也能构成完整结构，空格是修饰成分，修饰过去分词 concealed 需要副词；两个形容词不能修饰过去分词，名词也不能放在 labels 与 concealed 之间作修饰语。",
            cn: "作为市场调研的一环，三种不同的果汁都被故意隐藏了品牌标签，并分发给了顾客。",
            jp: "マーケティング調査の一環として、ブランドラベルを故意に（purposely）隠した3種類のフルーツジュースのサンプルが顧客に配られました。"
        }
    },
    // [0284]
    {
        id: 14,
        target: "prosperity",
        category: "本番",
        stem: "Some business leaders believe increasing the size of their organizations will lead to corporate ________.",
        options: ["prosperity", "prosperous", "prosperously", "prospered"],
        correct: "prosperity",
        explanations: {
            guide: "lead to corporate ________ 中介词 to 后缺少名词作宾语，选 prosperity（繁荣）。",
            family: "prosperity (n.繁荣) | prosperous (adj.繁荣的) | prosperously (adv.繁荣地) | prospered (v-ed过去式/过去分词繁荣)。",
            details: "介词 to 后面缺少名词作宾语，corporate 是修饰该名词的形容词；形容词和副词不能作介词宾语，动词过去式也不能。词尾 -ty 也可以帮助判断其为名词。",
            cn: "一些商业领袖认为，扩大企业规模将会为企业带来繁荣。",
            jp: "一部のビジネスリーダーは、組織の規模を拡大することが企業の繁栄（prosperity）につながると考えています。"
        }
    },
    // [0285]
    {
        id: 15,
        target: "near",
        category: "本番",
        stem: "The application deadline for Speedsoft's summer internship program is drawing ________, so interested students should contact the office by April 30.",
        options: ["near", "nearly", "nears", "nearby"],
        correct: "near",
        explanations: {
            guide: "draw near 是固定词组，表示“逐渐靠近”，选 near。",
            family: "near (adv.靠近) | nearly (adv.几乎) | nears (v.第三人称单数靠近) | nearby (adv./adj.在附近/附近的)。",
            details: "空格修饰不及物动词 draw，需要副词；构成词组 draw near 表示截止日期临近，符合题意。nearly 意为“几乎”，nearby 意为“在附近”，都不能与 draw 搭配表示临近；nears 是动词形式，不能修饰 draw。",
            cn: "Speedsoft 公司的夏季实习项目申请渐近尾声，所以感兴趣的同学请在 4 月 30 日之前联系事务所。",
            jp: "Speedsoftの夏季インターンシッププログラムの応募締め切りが近づいて（near）いるため、関心のある学生は4月30日までに事務所へ連絡してください。"
        }
    },
    // [0286]
    {
        id: 16,
        target: "creation",
        category: "本番",
        stem: "Classic Line perfume is the ________ of one of the most well-known fragrance designers in Asia.",
        options: ["creation", "creator", "created", "creating"],
        correct: "creation",
        explanations: {
            guide: "空格在冠词和介词之间需要名词，主语 perfume 是物，选 creation（创作作品）。",
            family: "creation (n.创作作品) | creator (n.创造者) | created (v-ed过去式/过去分词创造) | creating (v-ing/动名词创造)。",
            details: "the ________ of... 中空格作表语名词；主语 perfume 属于物，所以用表示作品的名词，指人的名词与主语不合，动词过去式和 -ing 形式不能作表语中心词。",
            cn: "Classic Line 香水是由一位亚洲最有名的香水设计师制成的。",
            jp: "Classic Lineの香水は、アジアで最も有名なフレグランスデザイナーの一人の創作物（creation）です。"
        }
    },
    // [0287]
    {
        id: 17,
        target: "effective",
        category: "本番",
        stem: "There is still some uncertainty among the employees as to how ________ the new advertising campaign will be in boosting sales.",
        options: ["effect", "effectively", "to effect", "effective"],
        correct: "effective",
        explanations: {
            guide: "间接疑问句恢复正常语序为 How effective will...be，how 后接形容词，选 effective。",
            family: "effect (n./v.效果/引起) | effectively (adv.有效地) | to effect (v.不定式引起) | effective (adj.有效的)。",
            details: "疑问句放在句中属于间接疑问句，将疑问词之后的句子恢复正常语序会出现 How effective will...be，所以 how 后需要形容词作补语；副词不能作 be 的补语，名词和不定式也不能进入 how...will be 结构。as to X 表示“关于 X”，uncertainty 意为“半信半疑，不确定”。",
            cn: "至于用新广告来提高销售额的效果如何，员工们仍有些半信半疑。",
            jp: "新しい広告キャンペーンが売上を伸ばすのにどれほど効果的（effective）かについて、従業員の間にはまだ不確かさがあります。"
        }
    },
    // [0288]
    {
        id: 18,
        target: "preserving",
        category: "本番",
        stem: "The Flagstaff city council is committed to ________ the environment and has approved a plan to encourage more residents to commute by bicycle.",
        options: ["preserve", "preserved", "preserving", "preserves"],
        correct: "preserving",
        explanations: {
            guide: "be committed to 中的 to 是介词，后接动名词，选 preserving（保护）。",
            family: "preserve (v.保护) | preserved (v-ed过去式/过去分词保护) | preserving (v-ing/动名词保护) | preserves (n.复数/v.第三人称单数保护区/保护)。",
            details: "空格与后面的名词 the environment 相连，一起作介词 to 的宾语，此处 to 不是动词不定式结构；能构成动名词词组的只有 preserving。原形和过去分词不能作介词宾语，preserves 作名词时意为“保护区”，与 the environment 搭配不通。commute 意为“通勤，上下学”。",
            cn: "Flagstaff 市议会致力于环境保护事业，并批准了一项鼓励更多居民骑自行车上下班的计划。",
            jp: "Flagstaff市議会は環境を保護すること（preserving）に取り組んでおり、より多くの住民に自転車通勤を促す計画を承認しました。"
        }
    },
    // [0289]
    {
        id: 19,
        target: "affordably",
        category: "本番",
        stem: "The new range of McGinty silicon mobile phone covers are fashionable and ________ priced.",
        options: ["afford", "affordable", "affordably", "affordability"],
        correct: "affordably",
        explanations: {
            guide: "are fashionable and ________ priced 中空格修饰过去分词 priced，选副词 affordably。",
            family: "afford (v.负担得起/提供) | affordable (adj.买得起的) | affordably (adv.价格合理地) | affordability (n.可负担性)。",
            details: "题干为 are + 形容词 + and + ________ + 过去分词，空格需要副词修饰后面的过去分词 priced；形容词不能修饰过去分词，动词和名词也不能放在 and 与 priced 之间作修饰语。",
            cn: "麦金蒂手机专用硅胶壳的新系列不仅款式时尚，价格也很公道。",
            jp: "McGintyのシリコン製携帯電話ケースの新シリーズは、ファッショナブルで手頃な価格（affordably priced）です。"
        }
    },
    // [0290]
    {
        id: 20,
        target: "frequently",
        category: "本番",
        stem: "Max Davis's books are borrowed from the library so ________ that it has become necessary to purchase additional copies.",
        options: ["frequent", "frequency", "frequencies", "frequently"],
        correct: "frequently",
        explanations: {
            guide: "so ________ that... 中句子成分完整，空格修饰动词，选副词 frequently（频繁地）。",
            family: "frequent (adj.频繁的) | frequency (n.频度) | frequencies (n.复数频度) | frequently (adv.频繁地)。",
            details: "句型结构为 so ________ that + 完整句子，能填入空格的只有形容词或副词；空格前 are borrowed from the library 已是完整句子，空格修饰动词，所以用副词。名词及其复数形式不能修饰动词。",
            cn: "麦克斯·戴维斯的书在图书馆被频繁借阅，所以有必要再多买一些。",
            jp: "Max Davisの本は図書館で頻繁に（frequently）借りられているため、追加の冊数を購入する必要が出てきました。"
        }
    }
];
