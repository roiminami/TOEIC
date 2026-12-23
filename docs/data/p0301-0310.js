// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (p0301-0310.js)
// 题目编号 0301-0310
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "effective",
        pos: "形",
        ipa: "/ɪˈfektɪv/",
        cn: "有效的；生效的",
        jp: "効果的な；有効な",
        family: "effect / effects / effectively",
        tips: "effective + 时间表示“从……起生效”，如 effective next month。effect 是名词“效果”，effectively 是副词“有效地”。",
        desc: "The new rule is effective from Monday."
    },
    {
        word: "enthusiast",
        pos: "名",
        ipa: "/ɪnˈθuːziæst/",
        cn: "热心者，爱好者",
        jp: "熱心な人、愛好者",
        family: "enthusiastic / enthusiastically / enthusiasm",
        tips: "a local animation enthusiast（当地的动漫爱好者）中空格指人，用名词 enthusiast。enthusiasm 是“热情”，enthusiastic 是形容词“热心的”。",
        desc: "He is a football enthusiast."
    },
    {
        word: "voluntary",
        pos: "形",
        ipa: "/ˈvɒləntəri/",
        cn: "自愿的",
        jp: "自発的な、任意の",
        family: "volunteer / volunteering / volunteered",
        tips: "be strictly voluntary（完全是自愿的）中空格作 be 动词补语，用形容词 voluntary。volunteer 是名词“志愿者”或动词“自愿做”。",
        desc: "Participation in the event is voluntary."
    },
    {
        word: "accompanied",
        pos: "形",
        ipa: "/əˈkʌmpənid/",
        cn: "附带的，伴随的",
        jp: "添付された、伴った",
        family: "accompany / accompanies / accompanying",
        tips: "items accompanied by the original receipts（附有原始收据的物品）中过去分词作后置修饰。accompany 是及物动词，现在分词 accompanying 后需接宾语。",
        desc: "The letter was accompanied by a photo."
    },
    {
        word: "predicted",
        pos: "形",
        ipa: "/prɪˈdɪktɪd/",
        cn: "预测的，预料的",
        jp: "予測された",
        family: "predict / prediction / predictably",
        tips: "as predicted（正如预测的一样）是省略了主语和 be 动词的习惯用法。prediction 是名词“预测”，predictably 是副词“不出所料地”。",
        desc: "Sales rose as predicted."
    },
    {
        word: "stringently",
        pos: "副",
        ipa: "/ˈstrɪndʒəntli/",
        cn: "严格地",
        jp: "厳格に",
        family: "stringent / more stringent / more stringently",
        tips: "are applied more stringently than...（比……执行得更严格）中空格修饰动词，用副词比较级。stringent 是形容词“严格的”。",
        desc: "The rules are stringently enforced."
    },
    {
        word: "quickly",
        pos: "副",
        ipa: "/ˈkwɪkli/",
        cn: "很快地，迅速地",
        jp: "速く、すぐに",
        family: "quicker / quickness / quickest",
        tips: "how quickly the tickets had been sold（票卖得有多快）中 how 后接副词修饰动词。quickness 是名词“速度”，quickest 是形容词最高级。",
        desc: "Please reply quickly."
    },
    {
        word: "designated",
        pos: "形",
        ipa: "/ˈdezɪɡneɪtɪd/",
        cn: "被指定的",
        jp: "指定された",
        family: "designate / designating / designation",
        tips: "the designated area（指定的区域）中空格在冠词与名词之间，且 area 是被指定的，用过去分词 designated。designation 是名词“指定”。",
        desc: "Please park in the designated area."
    },
    {
        word: "likely",
        pos: "形",
        ipa: "/ˈlaɪkli/",
        cn: "可能的，似乎合适的",
        jp: "可能性が高い、ふさわしい",
        family: "like / liking / likeness",
        tips: "a likely candidate（可能的人选）中 likely 虽以 -ly 结尾，但基本作形容词用。liking 是名词“喜好”，likeness 是“相似”。",
        desc: "She is a likely candidate for the job."
    },
    {
        word: "private",
        pos: "形",
        ipa: "/ˈpraɪvət/",
        cn: "秘密的，私人的",
        jp: "秘密の、私的な",
        family: "privatize / privatizing / privately",
        tips: "are kept entirely private（被完全保密）中 keep 的宾语在被动句中作主语，空格是补语，用形容词 private。privately 是副词“秘密地”。",
        desc: "Please keep this information private."
    }
];


// 2. 核心真题库 (Questions Database)
// category: "練習" (id 1-10) / "本番" (id 11-20)
const questionsDatabase = [
    // ======================== 練習 (id 1-10) ========================
    // [0301]
    {
        id: 1,
        target: "effective",
        category: "練習",
        stem: "The revised parking policy will take ________ at the beginning of next month, so employees who drive to work should apply for a new permit in advance.",
        options: ["effective", "effects", "effect", "effectively"],
        correct: "effect",
        explanations: {
            guide: "take ________ 表示“生效”，空格需要名词 effect 构成 take effect。",
            family: "effective (adj.有效的/生效的) | effects (n.复数效果/影响) | effect (n.效果/生效) | effectively (adv.有效地)。",
            details: "will take ________ at the beginning of next month 中 take 后缺宾语名词，take effect 是“生效”的固定搭配；形容词和副词不能作 take 的宾语，复数 effects 也不构成该搭配。",
            cn: "修订后的停车政策将于下月初生效，因此开车上班的员工应提前申请新许可证。",
            jp: "改訂された駐車方針は来月初めに発効する（take effect）ため、車で通勤する従業員は事前に新しい許可証を申請すべきです。"
        }
    },
    // [0302]
    {
        id: 2,
        target: "enthusiast",
        category: "練習",
        stem: "Ms. Carter, an ________ supporter of local theater, has attended almost every production staged by the community group over the past ten years.",
        options: ["enthusiastic", "enthusiasm", "enthusiast", "enthusiastically"],
        correct: "enthusiastic",
        explanations: {
            guide: "an ________ supporter 中空格修饰名词 supporter，选形容词 enthusiastic（热心的）。",
            family: "enthusiastic (adj.热心的) | enthusiasm (n.热情) | enthusiast (n.热心者/爱好者) | enthusiastically (adv.热心地)。",
            details: "an ________ supporter of local theater 中空格位于冠词与名词 supporter 之间，需要形容词修饰 supporter；名词 enthusiasm 和 enthusiast 不能放在此处作修饰语，副词也不能修饰名词。",
            cn: "卡特女士是当地剧院的热心支持者，过去十年几乎观看了该社区团体上演的每一部作品。",
            jp: "地元劇場の熱心な（enthusiastic）支援者であるCarter氏は、過去10年間にその地域団体が上演したほぼすべての作品を観てきました。"
        }
    },
    // [0303]
    {
        id: 3,
        target: "voluntary",
        category: "練習",
        stem: "Each ________ who helped at the charity bazaar last weekend received a handwritten thank-you card from the organizers.",
        options: ["volunteering", "voluntary", "volunteered", "volunteer"],
        correct: "volunteer",
        explanations: {
            guide: "Each ________ who helped... 中空格作主语且指人，选单数名词 volunteer（志愿者）。",
            family: "volunteering (v-ing/动名词自愿做) | voluntary (adj.自愿的) | volunteered (v-ed过去式/过去分词自愿做) | volunteer (n./v.志愿者/自愿做)。",
            details: "Each ________ who helped at the charity bazaar 中 Each 后需要单数名词作主语中心词，who 从句说明指的是人；形容词和动词形式都不能作主语中心词。",
            cn: "上周末在慈善义卖会上帮忙的每位志愿者都收到了主办方手写的感谢卡。",
            jp: "先週末のチャリティーバザーで手伝った各ボランティア（volunteer）は、主催者から手書きの感謝カードを受け取りました。"
        }
    },
    // [0304]
    {
        id: 4,
        target: "accompanied",
        category: "練習",
        stem: "Please submit the application form together with all of the ________ documents, including copies of your passport and academic records.",
        options: ["accompany", "accompanying", "accompanies", "accompanied"],
        correct: "accompanying",
        explanations: {
            guide: "the ________ documents 中空格在冠词与名词之间修饰 documents，选现在分词 accompanying（随附的）。",
            family: "accompany (v.陪伴/附带) | accompanying (v-ing/现在分词随附的) | accompanies (v.第三人称单数陪伴) | accompanied (v-ed过去式/过去分词附带的)。",
            details: "all of the ________ documents, including copies of your passport 中空格修饰 documents，表示“随附的文件”，用现在分词作前置定语；动词原形和第三人称单数不能修饰名词，accompanied 表示“被附带的”与 documents 的主动关系不合。",
            cn: "请提交申请表以及所有随附文件，包括护照和学业记录的复印件。",
            jp: "パスポートと学業記録のコピーを含む、すべての添付（accompanying）書類と一緒に申請書を提出してください。"
        }
    },
    // [0305]
    {
        id: 5,
        target: "predicted",
        category: "練習",
        stem: "The introduction of the new express train has, ________, attracted far more commuters than the railway company originally expected.",
        options: ["prediction", "predicted", "predictably", "predict"],
        correct: "predictably",
        explanations: {
            guide: "has, ________, attracted 中空格插入完整句子作状语，选副词 predictably（不出所料地）。",
            family: "prediction (n.预测) | predicted (v-ed过去式/过去分词预测的) | predictably (adv.不出所料地) | predict (v.预测)。",
            details: "has, ________, attracted far more commuters 中空格以逗号插入完整句子，是修饰整个句子的状语，需要副词；名词、动词和过去分词都不能作插入状语修饰全句。",
            cn: "不出所料，新特快列车的开通吸引了远比铁路公司最初预期更多的通勤者。",
            jp: "予想どおり（predictably）、新しい特急列車の導入により、鉄道会社が当初予想していたよりもはるかに多くの通勤者が集まりました。"
        }
    },
    // [0306]
    {
        id: 6,
        target: "stringently",
        category: "練習",
        stem: "The safety standards for children's toys are ________ in this country than in many other markets, which is why some imported products must be redesigned.",
        options: ["more stringently", "stringently", "more stringent", "stringent"],
        correct: "more stringent",
        explanations: {
            guide: "are ________ than... 中空格作 be 动词补语且有 than，选形容词比较级 more stringent（更严格的）。",
            family: "more stringently (adv.比较级更严格地) | stringently (adv.严格地) | more stringent (adj.比较级更严格的) | stringent (adj.严格的)。",
            details: "standards are ________ in this country than in many other markets 中空格是 are 的补语，说明 standards 的状态，后面 than 提示比较级；副词不能作补语说明主语状态，原级 stringent 与 than 不合。",
            cn: "该国儿童玩具的安全标准比许多其他市场更严格，因此一些进口产品必须重新设计。",
            jp: "この国の子供用玩具の安全基準は他の多くの市場よりも厳格（more stringent）であるため、一部の輸入製品は再設計しなければなりません。"
        }
    },
    // [0307]
    {
        id: 7,
        target: "quickly",
        category: "練習",
        stem: "Tickets for the reunion concert sold at a ________ pace than organizers had anticipated, and the venue was fully booked within two days.",
        options: ["quickest", "quickness", "quickly", "quicker"],
        correct: "quicker",
        explanations: {
            guide: "at a ________ pace than... 中空格修饰名词 pace 且有 than，选形容词比较级 quicker（更快的）。",
            family: "quickest (adj.最高级最快的) | quickness (n.速度) | quickly (adv.很快地) | quicker (adj.比较级更快的)。",
            details: "sold at a ________ pace than organizers had anticipated 中空格位于冠词 a 与名词 pace 之间，需要形容词修饰 pace，than 提示比较级；副词和名词不能修饰 pace，最高级与 than 不合。",
            cn: "重聚音乐会的门票销售速度比主办方预期的更快，场地在两天内就全部订满了。",
            jp: "再会コンサートのチケットは主催者の予想よりも速い（quicker）ペースで売れ、会場は2日以内に満席になりました。"
        }
    },
    // [0308]
    {
        id: 8,
        target: "designated",
        category: "練習",
        stem: "The ________ of a separate loading area behind the warehouse has greatly reduced congestion during the morning delivery hours.",
        options: ["designating", "designated", "designation", "designate"],
        correct: "designation",
        explanations: {
            guide: "The ________ of a separate loading area 中冠词后需要名词作主语，选 designation（指定）。",
            family: "designating (v-ing/现在分词指定) | designated (v-ed过去式/过去分词被指定的) | designation (n.指定) | designate (v.指定)。",
            details: "The ________ of a separate loading area has greatly reduced congestion 中空格是主语中心词，后面 of 说明对象，需要名词；动词和分词形式不能作主语中心词。",
            cn: "在仓库后指定一个单独的装卸区，大大缓解了上午送货时段的拥堵。",
            jp: "倉庫の裏に別の荷積みエリアを指定したこと（designation）により、朝の配達時間帯の混雑が大幅に緩和されました。"
        }
    },
    // [0309]
    {
        id: 9,
        target: "likely",
        category: "練習",
        stem: "Given her experience in international sales, Ms. Park is a ________ choice to lead the new branch office that will open in Singapore next spring.",
        options: ["liking", "likely", "likeness", "like"],
        correct: "likely",
        explanations: {
            guide: "a ________ choice 中空格修饰名词 choice，选形容词 likely（合适的/可能的）。",
            family: "liking (n.喜好) | likely (adj.可能的/似乎合适的) | likeness (n.相似) | like (v./prep.喜欢/像)。",
            details: "is a ________ choice to lead the new branch office 中空格位于冠词与名词 choice 之间，需要形容词修饰 choice；名词 liking 和 likeness 不能作此处修饰语，like 作动词或介词也放不进这个位置。",
            cn: "鉴于她在国际销售方面的经验，朴女士是领导明年春天在新加坡开设的新分公司的合适人选。",
            jp: "国際営業の経験を考えると、Park氏は来春シンガポールに開設される新しい支店を率いるのにふさわしい（likely）人選です。"
        }
    },
    // [0310]
    {
        id: 10,
        target: "private",
        category: "練習",
        stem: "The committee discussed the personnel matter ________ after the regular meeting, so that no details would be shared with the press.",
        options: ["privatize", "privately", "private", "privatizing"],
        correct: "privately",
        explanations: {
            guide: "discussed the matter ________ 中空格修饰动词 discussed，选副词 privately（私下地）。",
            family: "privatize (v.使私有化) | privately (adv.私下地/秘密地) | private (adj.秘密的/私人的) | privatizing (v-ing/动名词使私有化)。",
            details: "discussed the personnel matter ________ after the regular meeting 中句子成分已经完整，空格是修饰 discussed 的状语，需要副词；形容词不能修饰动词，动词形式放进此处会使句子缺少连接。",
            cn: "委员会在例会后私下讨论了人事事项，以免任何细节被透露给媒体。",
            jp: "委員会は通常会議の後で人事案件を非公開で（privately）協議し、詳細が報道機関に共有されないようにしました。"
        }
    },
    // ======================== 本番 (id 11-20) ========================
    // [0301]
    {
        id: 11,
        target: "effective",
        category: "本番",
        stem: "Lorenzo Rossi, the CEO of Rossi Cosmetics, announced his decision to appoint Ms. Moretti as vice-president, ________ next month.",
        options: ["effective", "effect", "effects", "effectively"],
        correct: "effective",
        explanations: {
            guide: "effective + 时间表示“从……起生效”，选形容词 effective（生效的）。",
            family: "effective (adj.有效的/生效的) | effect (n.效果) | effects (n.复数效果/影响) | effectively (adv.有效地)。",
            details: "appoint Ms. Moretti as vice-president, ________ next month 中空格后接时间 next month，是 effective 加时间的习惯用法，表示任命从下月起生效；名词 effect 及其复数和副词 effectively 都不构成这一用法。",
            cn: "罗西化妆品的首席执行官洛伦佐·罗西宣布下月起将任命莫雷蒂为副总裁。",
            jp: "Rossi CosmeticsのCEOであるLorenzo Rossi氏は、来月から（effective）Moretti氏を副社長に任命する決定を発表しました。"
        }
    },
    // [0302]
    {
        id: 12,
        target: "enthusiast",
        category: "本番",
        stem: "All of the artwork used in the short film was painted by John English, a local animation ________.",
        options: ["enthusiastic", "enthusiastically", "enthusiasm", "enthusiast"],
        correct: "enthusiast",
        explanations: {
            guide: "a local animation ________ 中空格与 John English 同指一人，选指人的名词 enthusiast（爱好者）。",
            family: "enthusiastic (adj.热心的) | enthusiastically (adv.热心地) | enthusiasm (n.热情) | enthusiast (n.热心者/爱好者)。",
            details: "painted by John English, a local animation ________ 中逗号后是对 John English 的补充说明，空格需要与之相同的指人名词；形容词和副词不能作同位语中心词，enthusiasm 表示“热情”与指人不合。",
            cn: "这部电影短片中使用的所有插画都出自当地的动漫爱好者约翰·英格利什之手。",
            jp: "短編映画で使われたすべてのイラストは、地元のアニメ愛好者（enthusiast）であるJohn Englishによって描かれました。"
        }
    },
    // [0303]
    {
        id: 13,
        target: "voluntary",
        category: "本番",
        stem: "Donations to the school's art department are strictly ________ and contributions are only accepted anonymously.",
        options: ["voluntary", "volunteer", "volunteering", "volunteered"],
        correct: "voluntary",
        explanations: {
            guide: "are strictly ________ 中空格作 be 动词补语，选形容词 voluntary（自愿的）。strictly 是“完全是”，anonymously 是“匿名地”。",
            family: "voluntary (adj.自愿的) | volunteer (n./v.志愿者/自愿做) | volunteering (v-ing/现在分词自愿做) | volunteered (v-ed过去式/过去分词自愿做)。",
            details: "Donations are strictly ________ 中空格是 are 的补语，说明主语“捐款”的性质，需要形容词；volunteer 作名词指人或作动词都放不进补语位置，现在分词会使主语变成人，过去分词与句意不合。",
            cn: "给学校艺术部门的捐款完全是自愿的，仅接受匿名捐款。",
            jp: "学校の芸術部門への寄付は完全に任意（voluntary）であり、匿名の寄付のみを受け付けています。"
        }
    },
    // [0304]
    {
        id: 14,
        target: "accompanied",
        category: "本番",
        stem: "Tullworth Stores provide refunds and exchanges only for items ________ by the original receipts.",
        options: ["accompany", "accompanies", "accompanying", "accompanied"],
        correct: "accompanied",
        explanations: {
            guide: "items ________ by the original receipts 中空格后置修饰 items，选过去分词 accompanied（附带的）。",
            family: "accompany (v.陪伴/附带) | accompanies (v.第三人称单数陪伴) | accompanying (v-ing/现在分词随附的) | accompanied (v-ed过去式/过去分词附带的)。",
            details: "only for items ________ by the original receipts 中空格前句子已完整，空格是对 items 的补充修饰，by 提示被动关系，用过去分词；accompany 是及物动词，现在分词 accompanying 后需要宾语，动词原形和第三人称单数也不能作后置修饰。",
            cn: "塔尔沃斯商店只对有原始收据的物品进行退货和换货。",
            jp: "Tullworth Storesは、元の領収書が添付された（accompanied）商品についてのみ返金と交換を行います。"
        }
    },
    // [0305]
    {
        id: 15,
        target: "predicted",
        category: "本番",
        stem: "As ________, Nobel Corporations' new advertising campaign has increased its sales substantially in the southern region of the country.",
        options: ["predict", "prediction", "predictably", "predicted"],
        correct: "predicted",
        explanations: {
            guide: "as predicted（正如预测的一样）是省略主语和 be 动词的习惯用法，选过去分词 predicted。substantially 是“大幅地”。",
            family: "predict (v.预测) | prediction (n.预测) | predictably (adv.不出所料地) | predicted (v-ed过去式/过去分词预测的)。",
            details: "As ________, ... has increased its sales 中空格在 as 之后构成 as predicted，表示“正如所预测的”，是连词后省略主语和 be 动词的用法；动词原形和名词不能进入这一结构，predictably 虽意思接近但不构成 as 的固定搭配。",
            cn: "不出所料，诺贝尔公司的新广告活动大大提高了这个国家南部地区的营业额。",
            jp: "予測されていたとおり（as predicted）、Nobel Corporationsの新しい広告キャンペーンにより、同国南部地域の売上が大幅に増加しました。"
        }
    },
    // [0306]
    {
        id: 16,
        target: "stringently",
        category: "本番",
        stem: "At Metal Rock Magazine, rules regarding the submission deadlines for articles are applied ________ than at other publications.",
        options: ["stringent", "stringently", "more stringent", "more stringently"],
        correct: "more stringently",
        explanations: {
            guide: "are applied ________ than... 中空格修饰动词 are applied 且有 than，选副词比较级 more stringently（更严格地）。apply 是“采用”，stringently 是“严格地”。",
            family: "stringent (adj.严格的) | stringently (adv.严格地) | more stringent (adj.比较级更严格的) | more stringently (adv.比较级更严格地)。",
            details: "rules are applied ________ than at other publications 中去掉空格句子本身成立，空格是修饰 are applied 的状语，需要副词，than 提示比较级；形容词 stringent 及其比较级不能修饰动词，原级 stringently 与 than 不合。",
            cn: "《金属摇滚杂志》对文章截止日期的相关规定比其他杂志社更加严格。",
            jp: "Metal Rock Magazineでは、記事の締め切りに関する規則が他の出版物よりも厳格に（more stringently）適用されています。"
        }
    },
    // [0307]
    {
        id: 17,
        target: "quickly",
        category: "本番",
        stem: "The Thomas Walker Comic Fair's director of public relations said that he was surprised at how ________ the tickets had been sold.",
        options: ["quicker", "quickly", "quickness", "quickest"],
        correct: "quickly",
        explanations: {
            guide: "how ________ the tickets had been sold 中 how 后接副词修饰动词，选 quickly（很快地）。",
            family: "quicker (adj.比较级更快的) | quickly (adv.很快地) | quickness (n.速度) | quickest (adj.最高级最快的)。",
            details: "surprised at how ________ the tickets had been sold 中从句还原为 How quickly had the tickets been sold，how 后需要副词修饰 had been sold；形容词比较级和最高级、名词 quickness 都不能修饰动词短语。",
            cn: "托马斯·沃克漫画展的公关总监对门票销售速度之快表示惊讶。",
            jp: "Thomas Walker Comic Fairの広報部長は、チケットがいかに速く（quickly）売れたかに驚いたと述べました。"
        }
    },
    // [0308]
    {
        id: 18,
        target: "designated",
        category: "本番",
        stem: "With thousands of visitors attending the Harbor Markets' events, all vendors must park their cars in the ________ area.",
        options: ["designate", "designated", "designating", "designation"],
        correct: "designated",
        explanations: {
            guide: "the ________ area 中空格在冠词与名词之间，area 是被指定的，选过去分词 designated（被指定的）。vendor 是“摊贩，销售公司”。",
            family: "designate (v.指定) | designated (v-ed过去式/过去分词被指定的) | designating (v-ing/现在分词指定) | designation (n.指定)。",
            details: "park their cars in the ________ area 中空格位于冠词与名词 area 之间，需要形容词性修饰语，area 与 designate 之间是被动关系，用过去分词；现在分词表示主动与句意不合，动词和名词 designation 不能放在此处修饰 area。",
            cn: "港口市场的活动有数千人参加，因此销售商的车辆必须停在指定的区域。",
            jp: "Harbor Marketsのイベントには数千人の来場者がいるため、すべての業者は指定された（designated）エリアに車を駐車しなければなりません。"
        }
    },
    // [0309]
    {
        id: 19,
        target: "likely",
        category: "本番",
        stem: "BookOn has reported that Oliver Harris, a senior vice president, is a ________ candidate to take over from Ms. Hoffmann as CEO.",
        options: ["like", "liking", "likely", "likeness"],
        correct: "likely",
        explanations: {
            guide: "a ________ candidate 中空格修饰名词 candidate，选形容词 likely（可能的）。take over from X 是“由 X 接班”。",
            family: "like (v./prep.喜欢/像) | liking (n.喜好) | likely (adj.可能的/似乎合适的) | likeness (n.相似)。",
            details: "is a ________ candidate to take over 中空格位于冠词与名词 candidate 之间，需要形容词修饰 candidate，likely 虽以 -ly 结尾但基本作形容词用；liking 和 likeness 是名词，like 作动词或介词都放不进这一位置。",
            cn: "BookOn 报道称，高级副总裁奥利弗·哈里斯是接替霍夫曼女士担任 CEO 的可能人选。",
            jp: "BookOnは、上級副社長であるOliver Harris氏がHoffmann氏の後任CEOの有力な（likely）候補であると報じました。"
        }
    },
    // [0310]
    {
        id: 20,
        target: "private",
        category: "本番",
        stem: "Your mailing and e-mail addresses are kept entirely ________ and used solely for the purpose of notifying you of upcoming shows at Roadside Theater.",
        options: ["private", "privatize", "privatizing", "privately"],
        correct: "private",
        explanations: {
            guide: "are kept entirely ________ 中空格是补语，选形容词 private（秘密的）。solely 是“仅，只”。",
            family: "private (adj.秘密的/私人的) | privatize (v.使私有化) | privatizing (v-ing/动名词使私有化) | privately (adv.秘密地)。",
            details: "addresses are kept entirely ________ 中 keep 的宾语在被动句中处于主语位置，空格是补语，说明主语“地址”的状态，需要形容词；privatize 是动词，privately 是副词，都不能作补语说明状态。",
            cn: "您的邮寄地址和电子邮件地址将被完全保密，仅用于 Roadside 剧院通知您今后的演出。",
            jp: "お客様の郵送先住所とメールアドレスは完全に秘密に（private）保持され、Roadside Theaterの今後の公演をお知らせする目的のみに使用されます。"
        }
    }
];
