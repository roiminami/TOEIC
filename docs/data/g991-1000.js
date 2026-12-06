// ============================================================================
// [DATABASE] SOUTHERN GHOST TOEIC CORE DATA BUNDLE (data1001-1010.js)
// ============================================================================

// 1. 核心考点词表 (Core Target Vocabulary)
const vocabBank = [
    {
        word: "lucrative",
        pos: "形",
        ipa: "/ˈluːkrətɪv/",
        cn: "获利丰厚的，赚钱的，有利可图的",
        jp: "利益の上がる、儲かる、割の良い",
        family: "lucratively / lucrativeness",
        tips: "商业并购与市场拓展高频：lucrative contract/deal/market（利润丰厚的合同/交易/市场），lucrative career/partnership（高薪职业/有利可图的合作）。",
        desc: "They signed a lucrative overseas contract."
    },
    {
        word: "versatile",
        pos: "形",
        ipa: "/ˈvɜːrsətl/",
        cn: "多用途的，多功能的；多才多艺的",
        jp: "多用途の、多機能の；多才な",
        family: "versatility / versatilely",
        tips: "产品设计与人才评估高频：versatile device/software/material（多功能设备/软件/材料），versatile team member（多面手员工）。",
        desc: "This printer is a versatile office machine."
    },
    {
        word: "intuitive",
        pos: "形",
        ipa: "/ɪnˈtuːɪtɪv/",
        cn: "直观的，易懂的，无需说明即可操作的；直觉的",
        jp: "直感的な、分かりやすい、使いやすい",
        family: "intuitively / intuition",
        tips: "软件UI与用户体验高频：intuitive interface/dashboard/navigation（直观的界面/仪表盘/导航），user-friendly and intuitive（友好且易上手的）。",
        desc: "The new app has an intuitive interface."
    },
    {
        word: "sequel",
        pos: "名",
        ipa: "/ˈsiːkwəl/",
        cn: "续集，续篇；后续事件，结果",
        jp: "続編、続き；結果、成り行き",
        family: "sequels / sequence / sequential",
        tips: "传媒出版与项目后续高频：a sequel to the bestselling novel/film（畅销小说/电影的续集），in the sequel（随后，接下来）。",
        desc: "The studio announced a sequel to the movie."
    },
    {
        word: "replenish",
        pos: "動",
        ipa: "/rɪˈplenɪʃ/",
        cn: "补充，补足，重新装满（库存/物资）",
        jp: "補充する、補給する、再び満たす",
        family: "replenished / replenishing / replenishment",
        tips: "零售库存与仓储物流高频：replenish inventory/stock/supplies（补充库存/存货/物资），automated inventory replenishment（自动补货）。",
        desc: "Staff must replenish the store shelves tonight."
    },
    {
        word: "commensurate",
        pos: "形",
        ipa: "/kəˈmensərət/",
        cn: "相称的，相当的，成比例的",
        jp: "釣り合った、相応の、比例した",
        family: "commensurately / commensurate with",
        tips: "薪酬招聘与合同条款高频：salary commensurate with experience/qualifications（与经验/资历相称的薪资）。",
        desc: "Pay is commensurate with work experience."
    },
    {
        word: "onboarding",
        pos: "名/形",
        ipa: "/ˈɑːnbɔːrdɪŋ/",
        cn: "新员工入职培训（流程），新人融入",
        jp: "新入社員の受け入れ・定着プロセス、オンボーディング",
        family: "onboard / onboarded / onboards",
        tips: "人力资源与客户接入高频：employee onboarding process/program（员工入职流程/项目），client onboarding（客户接入引导）。",
        desc: "HR streamlined the employee onboarding process."
    },
    {
        word: "resilience",
        pos: "名",
        ipa: "/rɪˈzɪliəns/",
        cn: "韧性，抗风险能力，恢复力，弹性",
        jp: "回復力、強靭さ、レジリエンス、弾力性",
        family: "resilient / resiliently",
        tips: "供应链管理与企业战略高频：supply chain resilience（供应链韧性），economic/operational resilience（经济/运营抗风险能力）。",
        desc: "Our supply chain showed great resilience."
    },
    {
        word: "reinvent",
        pos: "動",
        ipa: "/ˌriːɪnˈvent/",
        cn: "彻底改造，重塑，重新定位（品牌/模式）",
        jp: "作り直す、一新する、再構築する",
        family: "reinvented / reinventing / reinvention",
        tips: "企业转型与品牌升级高频：reinvent the brand/business model（重塑品牌/商业模式），reinvent oneself（自我革新）。",
        desc: "The firm had to reinvent its business model."
    },
    {
        word: "exponentially",
        pos: "副",
        ipa: "/ˌekspəˈnenʃəli/",
        cn: "成倍地，指数级地，急剧地",
        jp: "指数関数的に、飛躍的に、急激に",
        family: "exponential / exponent",
        tips: "数据分析与业务增长高频：grow/increase exponentially（呈指数级增长/急剧增加），expand exponentially（迅猛扩张）。",
        desc: "Online sales have grown exponentially this year."
    }
];


// 2. 核心真题库 (Questions Database)
const questionsDatabase = [
    {
        id: 1,
        target: "lucrative",
        category: "简单",
        stem: "After months of negotiations, the aerospace manufacturer secured a ________ multi-year defense supply contract.",
        options: ["lucrative", "versatile", "intuitive", "commensurate"],
        correct: "lucrative",
        explanations: {
            guide: "商业合同价值修饰形容词。secured a ________ multi-year defense supply contract 结合历经数月谈判获得一份“利润丰厚的”多年期国防供应合同，选 lucrative。",
            family: "lucrative (adj.获利丰厚的/有利可图的) | versatile (adj.多用途的) | intuitive (adj.直观的) | commensurate (adj.相称的)。",
            details: "lucrative contract 属于商务谈判与企业财报核心高频词组，意为利润丰厚的合同。versatile（多功能的）和 intuitive（直观的）均不修饰合同盈利能力。",
            cn: "经过数月的谈判，这家航空航天制造商获得了一份利润丰厚的多年期国防供应合同。",
            jp: "数ヶ月に及ぶ交渉の末、その航空宇宙メーカーは利益の大きい（lucrative）複数年の防衛供給契約を獲得しました。"
        }
    },
    {
        id: 2,
        target: "intuitive",
        category: "简单",
        stem: "Beta testers praised the updated accounting platform for its clean layout and highly ________ navigation menu.",
        options: ["intuitive", "lucrative", "commensurate", "versatile"],
        correct: "intuitive",
        explanations: {
            guide: "软件界面体验修饰形容词。clean layout and highly ________ navigation menu 结合测试人员称赞新版财务平台布局简洁且导航菜单高度“直观易用”，选 intuitive。",
            family: "intuitive (adj.直观的/易上手的) | lucrative (adj.赚钱的) | commensurate (adj.相称的) | versatile (adj.多功能的)。",
            details: "intuitive navigation/interface 属于IT软件评测与产品发布高频搭配，意为直观的导航/界面。lucrative（有利可图的）无法修饰菜单易用性。",
            cn: "内测用户称赞更新后的会计平台布局简洁，且导航菜单极其直观易用。",
            jp: "ベータテスターたちは、更新された会計プラットフォームのすっきりとしたレイアウトと非常に直感的で分かりやすい（intuitive）ナビゲーションメニューを絶賛しました。"
        }
    },
    {
        id: 3,
        target: "replenish",
        category: "简单",
        stem: "Warehouse associates work overnight shifts to ________ store shelves with popular seasonal merchandise before morning opening.",
        options: ["replenish", "reinvent", "onboard", "sequel"],
        correct: "replenish",
        explanations: {
            guide: "零售仓储动词不定式考点。to ________ store shelves with... 结合仓库员工值夜班在早间营业前用畅销季节性商品“补满/补充”货架，选 replenish。",
            family: "replenish (v.补充/补足) | reinvent (v.彻底改造/重塑) | onboard (v.使入职/接入) | sequel (n.续集)。",
            details: "replenish shelves/inventory 属于零售与物流管理固定高频搭配，意为补充货架/库存。reinvent（重塑）与货架补货无关，sequel 是名词。",
            cn: "仓库员工通过值夜班，在早间开门营业前用畅销的季节性商品重新补满商店货架。",
            jp: "倉庫スタッフは夜勤で働き、朝の開店前に人気の季節商品で店舗の棚を補充（replenish）します。"
        }
    },
    {
        id: 4,
        target: "onboarding",
        category: "简单",
        stem: "All newly recruited engineers must complete a two-week ________ program covering workplace safety and proprietary software.",
        options: ["onboarding", "sequel", "resilience", "exponent"],
        correct: "onboarding",
        explanations: {
            guide: "人力资源培训复合名词考点。a two-week ________ program 结合所有新招聘的工程师必须完成为期两周涵盖安全与专有软件的“入职培训”项目，选 onboarding。",
            family: "onboarding (n./adj.新员工入职培训) | sequel (n.续集) | resilience (n.韧性/恢复力) | exponent (n.指数/倡导者)。",
            details: "onboarding program 属于HR招聘与企业管理核心专有名词，意为新员工入职培训计划。sequel（续集）与 resilience（韧性）均非新人入职流程。",
            cn: "所有新招聘的工程师都必须完成为期两周的入职培训项目，内容涵盖工作场所安全和专有软件使用。",
            jp: "新規採用されたすべてのエンジニアは、職場の安全と独自ソフトウェアを網羅する2週間のオンボーディング（onboarding：新入社員受け入れ研修）プログラムを修了しなければなりません。"
        }
    },
    {
        id: 5,
        target: "versatile",
        category: "简单",
        stem: "Interior designers recommend modular conference tables because they are ________ enough to accommodate both small meetings and large seminars.",
        options: ["versatile", "lucrative", "commensurate", "intuitive"],
        correct: "versatile",
        explanations: {
            guide: "办公家具功能修饰形容词。they are ________ enough to accommodate both... 结合模块化会议桌“用途多样/灵活多功能”，既能容纳小型会议又能举办大型研讨会，选 versatile。",
            family: "versatile (adj.多用途的/多功能的) | lucrative (adj.获利丰厚的) | commensurate (adj.相称的) | intuitive (adj.直观的)。",
            details: "versatile enough to... 属于办公设备与产品推介高频表达，突出一物多用或场景适应性强。commensurate（相称的）通常与 with 搭配，不表多功能性。",
            cn: "室内设计师推荐使用模块化会议桌，因为它们功能多样，足以同时满足小型会议和大型研讨会的需求。",
            jp: "インテリアデザイナーは、小規模な会議と大規模なセミナーの両方に対応できるほど多用途（versatile）であるため、モジュール式の会議テーブルを推奨しています。"
        }
    },
    {
        id: 6,
        target: "sequel",
        category: "简单",
        stem: "Following the international box-office success of its animated feature, the production studio immediately greenlit a ________.",
        options: ["sequel", "resilience", "onboarding", "intuition"],
        correct: "sequel",
        explanations: {
            guide: "影视出版名词宾语考点。immediately greenlit a ________ 结合动画长片在国际票房大获成功后，制片厂立即批准拍摄“续集”，选 sequel。",
            family: "sequel (n.续集/续篇) | resilience (n.韧性) | onboarding (n.入职培训) | intuition (n.直觉)。",
            details: "greenlight a sequel 属于传媒娱乐产业地道高频表达，意为批准立项制作续集。resilience（恢复力）与电影续作逻辑不符。",
            cn: "在其动画长片取得国际票房成功后，该制片厂立即批准了续集的拍摄计划。",
            jp: "長編アニメーション映画が国際的な興行収入で成功を収めたことを受け、制作スタジオは即座に続編（sequel）の制作にゴーサインを出しました。"
        }
    },
    {
        id: 7,
        target: "commensurate",
        category: "中等",
        stem: "The biotechnology firm offers a competitive compensation package ________ with each candidate's academic credentials and laboratory experience.",
        options: ["commensurate", "versatile", "lucrative", "intuitive"],
        correct: "commensurate",
        explanations: {
            guide: "招聘薪酬固定搭配考点。compensation package ________ with each candidate's credentials 结合生物技术公司提供与候选人学历资历和实验经验“相称的”有竞争力薪酬方案，选 commensurate。",
            family: "commensurate (adj.相称的/相当的) | versatile (adj.多才多艺的) | lucrative (adj.赚钱的) | intuitive (adj.直观的)。",
            details: "commensurate with... 属于TOEIC招聘启事与人力资源最高频固定搭配，意为“与……相称/成比例”。其他三个形容词均不与介词 with 构成此语义。",
            cn: "该生物技术公司提供与每位候选人的学历资历和实验室经验相称的具有竞争力的薪酬方案。",
            jp: "そのバイオテクノロジー企業は、各候補者の学歴および研究室での経験に見合った（commensurate with）競争力のある報酬パッケージを提供しています。"
        }
    },
    {
        id: 8,
        target: "resilience",
        category: "中等",
        stem: "Diversifying component suppliers across three continents significantly strengthened the electronics maker's supply chain ________.",
        options: ["resilience", "sequel", "onboarding", "intuition"],
        correct: "resilience",
        explanations: {
            guide: "企业运营战略名词考点。strengthened the electronics maker's supply chain ________ 结合跨三大洲多元化布局零部件供应商显著增强了供应链“韧性/抗风险能力”，选 resilience。",
            family: "resilience (n.韧性/抗风险能力/恢复力) | sequel (n.续集) | onboarding (n.入职培训) | intuition (n.直觉)。",
            details: "supply chain resilience 属于现代商业管理与年度股东报告极高频专有名词，意为供应链韧性。intuition（直觉）不能与 supply chain 搭配。",
            cn: "将零部件供应商分散布局在三大洲，显著增强了这家电子产品制造商的供应链韧性。",
            jp: "3大陸に部品サプライヤーを分散させたことで、その電子機器メーカーのサプライチェーンの強靭性・レジリエンス（resilience）が大幅に強化されました。"
        }
    },
    {
        id: 9,
        target: "reinvent",
        category: "中等",
        stem: "Facing declining print subscriptions, the century-old newspaper successfully managed to ________ itself as a multimedia digital news leader.",
        options: ["reinvent", "replenish", "onboard", "sequel"],
        correct: "reinvent",
        explanations: {
            guide: "反身代词动宾搭配考点。managed to ________ itself as a multimedia digital news leader 结合面对纸质订阅下滑，百年老报成功将自身“重塑/彻底转型”为多媒体数字新闻领军者，选 reinvent。",
            family: "reinvent (v.彻底改造/重塑) | replenish (v.补充库存) | onboard (v.使入职) | sequel (n.续集)。",
            details: "reinvent oneself/itself as... 属于企业转型与品牌升级高频固定结构，意为“将自身重塑为……”。replenish（补充物资）不接反身代词表转型。",
            cn: "面对纸质版订阅量的下滑，这家百年老报成功地将自身重塑为多媒体数字新闻领域的领军者。",
            jp: "紙媒体の定期購読者数の減少に直面し、100年の歴史を持つその新聞社は、マルチメディア・デジタルニュースのリーダーへと自らを一新・再構築する（reinvent）ことに成功しました。"
        }
    },
    {
        id: 10,
        target: "exponentially",
        category: "中等",
        stem: "Demand for cloud-based cybersecurity auditing tools has grown ________ since remote work became standard practice across industries.",
        options: ["exponentially", "commensurate", "versatile", "lucrative"],
        correct: "exponentially",
        explanations: {
            guide: "副词修饰完成时动词考点。has grown ________ 结构中，需要副词修饰动词 has grown，表达自远程办公普及以来云端网络安全审计工具的需求“呈指数级地/急剧地”增长，选 exponentially。",
            family: "exponentially (adv.指数级地/成倍地) | commensurate (adj.相称的) | versatile (adj.多用途的) | lucrative (adj.获利丰厚的)。",
            details: "grow/increase exponentially 属于商业数据分析与市场趋势汇报高频动副搭配。commensurate、versatile 和 lucrative 均为形容词，不可修饰动词 grow。",
            cn: "自远程办公成为各行业的普遍做法以来，对基于云端的网络安全审计工具的需求呈指数级增长。",
            jp: "リモートワークが業界全体で標準的な慣行となって以来、クラウドベースのサイバーセキュリティ監査ツールに対する需要は指数関数的・飛躍的に（exponentially）増加しています。"
        }
    },
    {
        id: 11,
        target: "replenish",
        category: "中等",
        stem: "The automated inventory tracking system alerts procurement managers whenever raw material reserves need to be ________.",
        options: ["replenished", "reinvented", "onboarded", "commensurate"],
        correct: "replenished",
        explanations: {
            guide: "被动语态过去分词考点。reserves need to be ________ 结构中，原材料储备（reserves）与“补充”之间为被动关系，需填入过去分词构成不定式被动式，选 replenished。",
            family: "replenished (v-ed补充/补足) | reinvented (v-ed重塑) | onboarded (v-ed入职/接入) | commensurate (adj.相称的)。",
            details: "reserves need to be replenished 属于制造业ERP与库存管理高频句型。reinvented（被重塑）和 onboarded（被接入）均不与原材料储备搭配。",
            cn: "每当原材料储备需要补充时，自动化库存追踪系统就会向采购经理发出警报。",
            jp: "自動在庫追跡システムは、原材料の備蓄を補充する（replenished）必要が生じるたびに調達マネージャーに警告を発します。"
        }
    },
    {
        id: 12,
        target: "lucrative",
        category: "中等",
        stem: "Expanding into emerging Southeast Asian e-commerce markets proved to be a highly ________ strategic move for the apparel retailer.",
        options: ["lucrative", "intuitive", "versatile", "commensurate"],
        correct: "lucrative",
        explanations: {
            guide: "战略决策收益修饰形容词。a highly ________ strategic move 结合进军新兴东南亚电商市场被证明是一项“利润极其丰厚的”战略举措，选 lucrative。",
            family: "lucrative (adj.获利丰厚的/赚钱的) | intuitive (adj.直观的) | versatile (adj.多功能的) | commensurate (adj.相称的)。",
            details: "a lucrative move/venture 属于商业案例分析高频表达，意为有利可图的举措/投资。intuitive（直观的）与 versatile（多用途的）均不修饰商业投资回报率。",
            cn: "进军新兴的东南亚电子商务市场，被证明是这家服装零售商一项利润极其丰厚的战略举措。",
            jp: "新興の東南アジアのeコマース市場への進出は、そのアパレル小売業者にとって非常に利益の上がる（lucrative）戦略的一手であることが証明されました。"
        }
    },
    {
        id: 13,
        target: "versatile",
        category: "困难",
        stem: "Clients appreciate the ________ of our cloud collaboration suite, which seamlessly integrates video conferencing, file sharing, and task tracking.",
        options: ["versatility", "versatile", "versatilely", "versatilities"],
        correct: "versatility",
        explanations: {
            guide: "定冠词与介词之间的抽象名词词性考点。appreciate the ________ of our cloud collaboration suite 结构中，定冠词 the 后、介词 of 前必须填入不可数抽象名词作宾语，表达客户赞赏云协作套件的“多功能性”，选 versatility。",
            family: "versatility (n.多功能性/多用途性) | versatile (adj.多用途的) | versatilely (adv.多方面地) | versatilities (n.复数形式极少用)。",
            details: "the versatility of... 属于产品说明书与商务推介高阶名词化表达。versatile 是形容词，versatilely 是副词，均不可在 the ... of 结构中充当中心名词。",
            cn: "客户非常赞赏我们云端协作套件的多功能性，它无缝集成了视频会议、文件共享和任务追踪功能。",
            jp: "顧客は、ビデオ会議、ファイル共有、タスク追跡をシームレスに統合する当社のクラウドコラボレーションスイートの多機能性（versatility）を高く評価しています。"
        }
    },
    {
        id: 14,
        target: "resilience",
        category: "困难",
        stem: "Despite severe global shipping disruptions, the logistics network proved remarkably ________ and maintained a 98 percent on-time delivery rate.",
        options: ["resilient", "resilience", "resiliently", "resiliency"],
        correct: "resilient",
        explanations: {
            guide: "系动词后接副词修饰的形容词表语考点。proved remarkably ________ 结构中，系动词 proved 后接副词 remarkably 修饰形容词作表语，表达物流网络被证明具有非凡的“韧性/抗压恢复能力”，选 resilient。",
            family: "resilient (adj.有韧性的/能迅速恢复的) | resilience (n.韧性/恢复力) | resiliently (adv.有弹性地) | resiliency (n.弹性)。",
            details: "prove remarkably resilient 属于企业抗风险报告高频系表结构。resilience 和 resiliency 均为名词，resiliently 是副词，均不能被程度副词 remarkably 修饰作系动词 proved 的表语。",
            cn: "尽管全球航运出现严重中断，该物流网络仍表现出非凡的韧性，并保持了98%的准时交货率。",
            jp: "世界的な海運の深刻な混乱にもかかわらず、その物流ネットワークは驚くほど強靭である（resilient）ことを証明し、98%の定時配送率を維持しました。"
        }
    },
    {
        id: 15,
        target: "reinvent",
        category: "困难",
        stem: "The tech conglomerate's ongoing ________ from a hardware vendor into a subscription software provider has impressed Wall Street analysts.",
        options: ["reinvention", "reinvent", "reinvented", "reinventing"],
        correct: "reinvention",
        explanations: {
            guide: "所有格与形容词后的名词词性考点。The tech conglomerate's ongoing ________ from... 结构中，名词所有格与形容词 ongoing 后必须填入名词作主语，表达科技巨头正在进行的彻底“重塑/转型”，选 reinvention。",
            family: "reinvention (n.彻底改造/重塑/转型) | reinvent (v.原形) | reinvented (v-ed过去式/分词) | reinventing (v-ing)。",
            details: "ongoing reinvention from A into B 属于商业财经新闻高频名词化句型。reinvent 为动词原形，reinvented 为过去分词，均不可直接受形容词 ongoing 修饰作主句主语。",
            cn: "这家科技巨头正在进行的从硬件供应商向订阅制软件提供商的彻底转型，给华尔街分析师留下了深刻印象。",
            jp: "ハードウェアベンダーからサブスクリプション型ソフトウェアプロバイダーへの、その巨大テック企業の進行中の再構築・変革（reinvention）は、ウォール街のアナリストたちに強い印象を与えています。"
        }
    },
    {
        id: 16,
        target: "intuitive",
        category: "困难",
        stem: "Even first-time operators can configure the automated packaging machine ________ without consulting the printed technical manual.",
        options: ["intuitively", "intuitive", "intuition", "intuitions"],
        correct: "intuitively",
        explanations: {
            guide: "副词修饰及物动词短语考点。can configure the automated packaging machine ________ 结构中，句末需要副词修饰动词短语 configure the machine，表达即使是首次操作员也能“直观地/凭直觉轻松地”配置机器，选 intuitively。",
            family: "intuitively (adv.直观地/凭直觉地) | intuitive (adj.直观的) | intuition (n.直觉) | intuitions (n.复数)。",
            details: "configure the machine intuitively 属于工业设备与软件易用性评价高频动副搭配。intuitive 是形容词，intuition 是名词，均不可在完整主谓宾句末充当方式状语。",
            cn: "即使是首次操作的人员，无需查阅纸质技术手册也能直观轻松地配置这台全自动包装机。",
            jp: "初めてのオペレーターであっても、印刷された技術マニュアルを参照することなく、自動包装機を直感的に（intuitively）設定することができます。"
        }
    },
    {
        id: 17,
        target: "replenish",
        category: "困难",
        stem: "Timely inventory ________ during peak holiday shopping weeks is essential to prevent stockouts and lost retail revenue.",
        options: ["replenishment", "replenish", "replenished", "replenishes"],
        correct: "replenishment",
        explanations: {
            guide: "复合名词短语中心词考点。Timely inventory ________ during peak holiday shopping weeks 结构中，形容词 Timely 与名词定语 inventory 后需填入名词作主语中心词，表达及时的库存“补货/补充”，选 replenishment。",
            family: "replenishment (n.补充/补货/补给) | replenish (v.原形) | replenished (v-ed过去式/分词) | replenishes (v-三单)。",
            details: "inventory replenishment 属于供应链与零售运营核心专业术语，意为库存补货。replenish 为动词原形，replenishes 为第三人称单数动词，均不可在 Timely inventory 后作主语名词。",
            cn: "在假日购物高峰周期间进行及时的库存补货，对于防止缺货和零售收入损失至关重要。",
            jp: "ホリデーシーズンの買い物ピーク週におけるタイムリーな在庫補充（replenishment）は、欠品や小売収益の損失を防ぐために不可欠です。"
        }
    },
    {
        id: 18,
        target: "exponentially",
        category: "困难",
        stem: "The biotechnology startup achieved ________ revenue growth after its flagship diagnostic kit received regulatory approval.",
        options: ["exponential", "exponentially", "exponent", "exponents"],
        correct: "exponential",
        explanations: {
            guide: "修饰名词短语的前置形容词考点。achieved ________ revenue growth 结构中，需要形容词修饰复合名词 revenue growth（营收增长），表达在旗舰诊断试剂盒获得监管批准后实现了“指数级的/成倍的”营收增长，选 exponential。",
            family: "exponential (adj.指数级的/成倍增长的) | exponentially (adv.指数级地) | exponent (n.指数/倡导者) | exponents (n.复数)。",
            details: "exponential revenue growth 属于创投融资与财务报告核心高频词组。exponentially 是副词，exponent 是名词，均不可充当复合名词 revenue growth 的前置修饰定语。",
            cn: "在旗舰诊断试剂盒获得监管部门批准后，这家生物技术初创公司实现了指数级的营收增长。",
            jp: "そのバイオテクノロジー系スタートアップは、主力診断キットが規制当局の承認を受けた後、指数関数的・飛躍的な（exponential）収益成長を達成しました。"
        }
    }
];