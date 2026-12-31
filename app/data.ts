export type AppInfo = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  status: "公開中" | "近日公開" | "準備中";
  description: string;
  longDescription: string;
  platforms: string;
  icon?: string;
  accent: string;
  kind: "learning" | "utility";
  features?: string[];
  stores?: { label: string; href: string }[];
  releaseNote?: string;
  officialNotice?: string;
  legalName: string;
  legalPurpose: string;
  nonOfficialNotice?: string;
  /** true のアプリは app/apps/{slug}/privacy|terms に専用ページを持ち、共通テンプレートを使わない */
  customLegalPages?: boolean;
  /** 対象の試験名（構造化データ・llms.txt で使う） */
  examName?: string;
  /** 収録問題を1行で言い切った文（ストアの紹介文と同じ数字） */
  questionSummary?: string;
  /** 収録問題の内訳（ストアの紹介文と同じ内容） */
  coverage?: string[];
};

export const apps: AppInfo[] = [
  {
    slug: "genai-passport",
    name: "生成AIパスポート 学習アプリ",
    shortName: "生成AIパスポート",
    eyebrow: "GENERATIVE AI",
    status: "公開中",
    description:
      "生成AIパスポート試験の合格を目指す無料クイズアプリ。新シラバス対応・全951問。スキマ時間で実力アップ！",
    longDescription:
      "生成AIパスポート試験の対策に特化した無料のクイズ形式問題集アプリです。2027年2月試験から適用される新シラバスに対応したオリジナル問題を全951問収録しています。新シラバスで削除された用語を問う205問は出題される確率を大きく下げ、新シラバスの範囲の746問を優先して出題します。",
    platforms: "Android・iOS",
    icon: "/assets/images/generative-ai-passport.png",
    accent: "violet",
    kind: "learning",
    features: [
      "新シラバス対応のオリジナル問題 全951問",
      "旧シラバスの問題は出題率を大きく下げて出題",
      "解説の確認",
      "模擬試験で実力を確認",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.aipassportstudy",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6762196276",
      },
    ],
    officialNotice:
      "本アプリは、一般社団法人生成AI活用普及協会および生成AIパスポート試験の公式提供者とは一切関係のない非公式アプリです。",
    legalName: "生成AIパスポート｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "生成AIパスポート試験の利用・学習を支援するアプリケーション",
    examName: "生成AIパスポート試験",
    questionSummary: "新シラバス対応のオリジナル問題 全951問",
    coverage: [
      "2027年2月試験から適用される新シラバスに対応したオリジナル問題：全951問",
      "新シラバスで削除された用語を問う205問は出題率を大きく下げ、新シラバスの範囲の746問を優先して出題（60問の模擬試験で旧シラバスの問題は平均1問未満）",
      "旧シラバスの問題は削除せず、復習用に残しています",
    ],
  },
  {
    slug: "itpass",
    name: "ITパスポート",
    shortName: "ITパスポート",
    eyebrow: "INFORMATION TECHNOLOGY",
    status: "公開中",
    description:
      "ITパスポート試験の過去問29回分・全2,699問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "ITパスポート試験（iパス）の対策に特化した無料のクイズ形式問題集アプリです。IPA（情報処理推進機構）が公開した過去問29回分・全2,699問を、全問解説つきで収録しています。直近の令和5年度〜令和8年度の問題を優先して出題し、古い回ほど出題される確率を下げています。",
    platforms: "Android・iOS",
    icon: "/assets/images/itpass.png",
    accent: "lime",
    kind: "learning",
    features: [
      "IPA公開の過去問29回分・全2,699問を全問解説つきで収録",
      "新しい回の問題を優先して出題",
      "分野別・全分野ランダムの問題演習",
      "本番形式で実力を確認できる模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.IP_study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6835005794",
      },
    ],
    legalName: "ITパスポート 過去問・全問解説｜試験対策問題集",
    legalPurpose: "ITパスポート試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、独立行政法人情報処理推進機構（IPA）とは一切関係のない非公式アプリです。",
    examName: "ITパスポート試験",
    questionSummary: "IPA公開の過去問29回分・全2,699問（全問解説つき）",
    coverage: [
      "平成28年度春期〜令和8年度（15回）：各100問",
      "平成21年度春期〜平成27年度秋期（14回）：小問のみ（中問は収録していません）",
      "直近の令和5年度〜令和8年度の問題を優先して出題し、それより古い回は1年古くなるごとに出題される確率を下げています",
    ],
  },
  {
    slug: "sg",
    name: "情報セキュリティマネジメント",
    shortName: "情報セキュリティ",
    eyebrow: "SECURITY",
    status: "公開中",
    description:
      "情報セキュリティマネジメント試験の過去問12回分・全448問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "情報セキュリティマネジメント試験（SG）の対策に特化した無料のクイズ形式問題集アプリです。IPA（情報処理推進機構）が公開した過去問12回分・全448問を、全問解説つきで収録しています。直近の令和5年度〜令和8年度の問題を優先して出題し、古い回ほど出題される確率を下げています。",
    platforms: "Android・iOS",
    icon: "/assets/images/sg.png",
    accent: "orange",
    kind: "learning",
    features: [
      "IPA公開の過去問12回分・全448問を全問解説つきで収録",
      "新しい回の問題を優先して出題",
      "分野別・全分野ランダムの問題演習",
      "本番形式で実力を確認できる模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.SG_study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6835072561",
      },
    ],
    legalName: "情報セキュリティマネジメント 過去問・全問解説｜問題集",
    legalPurpose: "情報セキュリティマネジメント試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、独立行政法人情報処理推進機構（IPA）とは一切関係のない非公式アプリです。",
    examName: "情報セキュリティマネジメント試験",
    questionSummary: "IPA公開の過去問12回分・全448問（全問解説つき）",
    coverage: [
      "科目A 公開問題（令和5年度〜令和8年度）：各12問・計48問",
      "旧試験の午前問題（平成28年度春期〜令和元年度秋期の8回）：各50問・計400問",
      "直近の令和5年度〜令和8年度の問題を優先して出題し、それより古い回は1年古くなるごとに出題される確率を下げています",
    ],
  },
  {
    slug: "fe",
    name: "基本情報技術者",
    shortName: "基本情報技術者",
    eyebrow: "ENGINEERING",
    status: "公開中",
    description:
      "基本情報技術者試験の過去問26回分・全1,840問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "基本情報技術者試験（FE）の対策に特化した無料のクイズ形式問題集アプリです。IPA（情報処理推進機構）が公開した過去問26回分・全1,840問を、全問解説つきで収録しています。直近の令和5年度〜令和8年度の問題を優先して出題し、古い回ほど出題される確率を下げています。",
    platforms: "Android・iOS",
    icon: "/assets/images/fe.png",
    accent: "blue",
    kind: "learning",
    features: [
      "IPA公開の過去問26回分・全1,840問を全問解説つきで収録",
      "新しい回の問題を優先して出題",
      "分野別・全分野ランダムの問題演習",
      "本番形式で実力を確認できる模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.FE_study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6835072723",
      },
    ],
    legalName: "基本情報技術者試験 過去問・全問解説｜試験対策問題集",
    legalPurpose: "基本情報技術者試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、独立行政法人情報処理推進機構（IPA）とは一切関係のない非公式アプリです。",
    examName: "基本情報技術者試験",
    questionSummary: "IPA公開の過去問26回分・全1,840問（全問解説つき）",
    coverage: [
      "科目A 公開問題（令和5年度〜令和8年度）：各20問・計80問",
      "旧試験の午前問題（平成21年度春期〜令和元年度秋期の22回）：各80問・計1,760問",
      "直近の令和5年度〜令和8年度の問題を優先して出題し、それより古い回は1年古くなるごとに出題される確率を下げています",
    ],
  },
  {
    slug: "fp1",
    name: "FP1級",
    shortName: "FP1級",
    eyebrow: "FINANCIAL PLANNING",
    status: "公開中",
    description:
      "FP1級 学科試験〈基礎編〉の過去問450問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "FP1級（1級ファイナンシャル・プランニング技能検定）学科試験〈基礎編〉の対策に特化したクイズ形式の問題集アプリです。一般社団法人金融財政事情研究会が公開した過去問9回分・全450問を、全問解説つきで収録しています。応用編（記述式）と実技試験は収録していません。",
    platforms: "Android・iOS",
    icon: "/assets/images/fp1.png",
    accent: "pink",
    kind: "learning",
    features: [
      "公開過去問9回分・全450問を全問解説つきで収録",
      "分野別・全分野ランダムの問題演習",
      "本番形式（50問・150分）の模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
      "オフラインでも学習可能",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.fp1study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6835009561",
      },
    ],
    legalName: "FP1級 過去問・全問解説｜学科試験対策 問題集",
    legalPurpose: "FP1級技能検定の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、日本FP協会および一般社団法人金融財政事情研究会（きんざい）とは一切関係のない非公式アプリです。",
    examName: "FP1級（1級ファイナンシャル・プランニング技能検定）学科試験〈基礎編〉",
    questionSummary: "金融財政事情研究会が公開した学科試験〈基礎編〉の過去問9回分・全450問（全問解説つき）",
    coverage: [
      "2023年5月・9月、2024年1月・5月・9月、2025年1月・5月・9月、2026年1月の学科試験〈基礎編〉（四答択一式・各50問）",
      "応用編（記述式）と実技試験は収録していません",
    ],
  },
  {
    slug: "fp2",
    name: "FP2級",
    shortName: "FP2級",
    eyebrow: "FINANCIAL PLANNING",
    status: "公開中",
    description:
      "FP2級 学科試験の過去問420問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "FP2級（2級ファイナンシャル・プランニング技能検定）学科試験の対策に特化したクイズ形式の問題集アプリです。一般社団法人金融財政事情研究会および日本FP協会が公開した過去問7セット・全420問を、全問解説つきで収録しています。",
    platforms: "Android・iOS",
    icon: "/assets/images/fp2.png",
    accent: "amber",
    kind: "learning",
    features: [
      "公開過去問7セット・全420問を全問解説つきで収録",
      "分野別・全分野ランダムの問題演習",
      "本番を意識した模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
      "オフラインでも学習可能",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.fp2study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6804550059",
      },
    ],
    legalName: "FP2級 過去問・全問解説｜学科試験対策 問題集",
    legalPurpose: "FP2級技能検定の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、日本FP協会および一般社団法人金融財政事情研究会（きんざい）とは一切関係のない非公式アプリです。",
    examName: "FP2級（2級ファイナンシャル・プランニング技能検定）学科試験",
    questionSummary: "金融財政事情研究会・日本FP協会が公開した学科試験の過去問7セット・全420問（全問解説つき）",
    coverage: [
      "2023年5月・9月、2024年1月・5月・9月、2025年1月の学科試験",
      "2025年CBT公表分",
    ],
  },
  {
    slug: "fp3",
    name: "FP3級",
    shortName: "FP3級",
    eyebrow: "FINANCIAL PLANNING",
    status: "公開中",
    description:
      "FP3級 学科試験の過去問300問を全問解説つきで収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "FP3級（3級ファイナンシャル・プランニング技能検定）学科試験の対策に特化したクイズ形式の問題集アプリです。一般社団法人金融財政事情研究会および日本FP協会が公開した過去問5セット・全300問を、全問解説つきで収録しています。",
    platforms: "Android・iOS",
    icon: "/assets/images/fp3.png",
    accent: "mint",
    kind: "learning",
    features: [
      "公開過去問5セット・全300問を全問解説つきで収録",
      "分野別・全分野ランダムの問題演習",
      "本番を意識した模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
      "オフラインでも学習可能",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.fp3study",
      },
      {
        label: "App Storeで見る",
        href: "https://apps.apple.com/jp/app/id6834650491",
      },
    ],
    legalName: "FP3級 過去問・全問解説｜学科試験対策 問題集",
    legalPurpose: "FP3級技能検定の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、日本FP協会および一般社団法人金融財政事情研究会（きんざい）とは一切関係のない非公式アプリです。",
    examName: "FP3級（3級ファイナンシャル・プランニング技能検定）学科試験",
    questionSummary: "金融財政事情研究会・日本FP協会が公開した学科試験の過去問5セット・全300問（全問解説つき）",
    coverage: [
      "2023年5月・9月、2024年1月の学科試験",
      "2024年5月公表分・2025年5月公表分",
    ],
  },
  {
    slug: "takken",
    name: "宅建士",
    shortName: "宅建士",
    eyebrow: "REAL ESTATE",
    status: "公開中",
    description:
      "宅建試験の公開過去問（平成21年度〜令和8年度の20回分）・全943問を収録。模擬試験と苦手の復習もできる無料の試験対策アプリ。",
    longDescription:
      "宅地建物取引士資格試験（宅建試験）の対策に特化したクイズ形式の問題集アプリです。一般財団法人不動産適正取引推進機構が公開した過去問のうち、平成21年度〜令和8年度の20回分・全943問を収録しています。分野別の問題演習、模擬試験、間違えた問題の復習で、スキマ時間に学習を進められます。",
    platforms: "Android・iOS",
    icon: "/assets/images/takken.png",
    accent: "violet",
    kind: "learning",
    features: [
      "公開過去問（平成21年度〜令和8年度の20回分）・全943問を収録",
      "分野別・全分野ランダムの問題演習",
      "解説の確認",
      "本番を意識した模擬試験",
      "間違えた問題・苦手分野の復習",
      "学習進捗の確認",
    ],
    legalName: "宅建士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "宅地建物取引士資格試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、国土交通省および一般財団法人不動産適正取引推進機構とは一切関係のない非公式アプリです。",
    examName: "宅地建物取引士資格試験（宅建試験）",
    questionSummary: "不動産適正取引推進機構が公開した過去問（平成21年度〜令和8年度の20回分）・全943問",
    coverage: [
      "平成21年度〜令和元年度の各年度、令和2年度・令和3年度の10月試験と12月試験、令和4年度〜令和8年度の各年度",
    ],
  },
  {
    slug: "kaigo",
    name: "介護福祉士",
    shortName: "介護福祉士",
    eyebrow: "CARE WORK",
    status: "準備中",
    description: "介護福祉士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "介護福祉士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "pink",
    kind: "learning",
    legalName: "介護福祉士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "介護福祉士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省および公益財団法人社会福祉振興・試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "shakaifukushi",
    name: "社会福祉士",
    shortName: "社会福祉士",
    eyebrow: "SOCIAL WORK",
    status: "準備中",
    description: "社会福祉士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "社会福祉士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "blue",
    kind: "learning",
    legalName: "社会福祉士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "社会福祉士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省および公益財団法人社会福祉振興・試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "seishinhoken",
    name: "精神保健福祉士",
    shortName: "精神保健福祉士",
    eyebrow: "MENTAL HEALTH",
    status: "準備中",
    description: "精神保健福祉士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "精神保健福祉士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "mint",
    kind: "learning",
    legalName: "精神保健福祉士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "精神保健福祉士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省および公益財団法人社会福祉振興・試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "caremanager",
    name: "介護支援専門員（ケアマネ）",
    shortName: "ケアマネ",
    eyebrow: "CARE MANAGEMENT",
    status: "準備中",
    description: "介護支援専門員実務研修受講試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "介護支援専門員実務研修受講試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "amber",
    kind: "learning",
    legalName: "介護支援専門員（ケアマネ）｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "介護支援専門員実務研修受講試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省、各都道府県および試験実施機関とは一切関係のない非公式アプリです。",
  },
  {
    slug: "nurse",
    name: "看護師",
    shortName: "看護師",
    eyebrow: "NURSING",
    status: "準備中",
    description: "看護師国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "看護師国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "violet",
    kind: "learning",
    legalName: "看護師｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "看護師国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "phn",
    name: "保健師",
    shortName: "保健師",
    eyebrow: "PUBLIC HEALTH",
    status: "準備中",
    description: "保健師国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "保健師国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "cyan",
    kind: "learning",
    legalName: "保健師｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "保健師国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "midwife",
    name: "助産師",
    shortName: "助産師",
    eyebrow: "MIDWIFERY",
    status: "準備中",
    description: "助産師国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "助産師国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "pink",
    kind: "learning",
    legalName: "助産師｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "助産師国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "dietitian",
    name: "管理栄養士",
    shortName: "管理栄養士",
    eyebrow: "NUTRITION",
    status: "準備中",
    description: "管理栄養士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "管理栄養士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "lime",
    kind: "learning",
    legalName: "管理栄養士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "管理栄養士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "pt",
    name: "理学療法士",
    shortName: "理学療法士",
    eyebrow: "PHYSICAL THERAPY",
    status: "準備中",
    description: "理学療法士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "理学療法士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "orange",
    kind: "learning",
    legalName: "理学療法士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "理学療法士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "ot",
    name: "作業療法士",
    shortName: "作業療法士",
    eyebrow: "OCCUPATIONAL THERAPY",
    status: "準備中",
    description: "作業療法士国家試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "作業療法士国家試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "mint",
    kind: "learning",
    legalName: "作業療法士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "作業療法士国家試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、厚生労働省とは一切関係のない非公式アプリです。",
  },
  {
    slug: "denko2",
    name: "第二種電気工事士",
    shortName: "第二種電気工事士",
    eyebrow: "ELECTRICAL WORK",
    status: "準備中",
    description: "第二種電気工事士試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "第二種電気工事士試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "amber",
    kind: "learning",
    legalName: "第二種電気工事士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "第二種電気工事士試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、経済産業省および一般財団法人電気技術者試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "denko1",
    name: "第一種電気工事士",
    shortName: "第一種電気工事士",
    eyebrow: "ELECTRICAL WORK",
    status: "準備中",
    description: "第一種電気工事士試験の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "第一種電気工事士試験の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "blue",
    kind: "learning",
    legalName: "第一種電気工事士｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "第一種電気工事士試験の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、経済産業省および一般財団法人電気技術者試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "denken",
    name: "電気主任技術者（電験三種ほか）",
    shortName: "電験",
    eyebrow: "ELECTRICAL ENGINEERING",
    status: "準備中",
    description: "電気主任技術者試験（第三種ほか）の対策を、すきま時間で進めるための学習アプリ。",
    longDescription:
      "電気主任技術者試験（第三種ほか）の問題演習に集中できる、シンプルな学習アプリとして現在準備を進めています。",
    platforms: "Android・iOS",
    accent: "violet",
    kind: "learning",
    legalName: "電気主任技術者（電験三種ほか）｜試験対策 - クイズで学ぶ問題集アプリ",
    legalPurpose: "電気主任技術者試験（第三種ほか）の利用・学習を支援するアプリケーション",
    nonOfficialNotice:
      "本アプリは、経済産業省および一般財団法人電気技術者試験センターとは一切関係のない非公式アプリです。",
  },
  {
    slug: "build-diary",
    name: "Build Diary",
    shortName: "Build Diary",
    eyebrow: "DEVELOPER TOOL",
    status: "近日公開",
    description: "ダウンロード数・売上・広告収益・ユーザー数を、ひとつの画面で確認できる個人開発者向けアプリ。",
    longDescription:
      "Google Play Console、App Store Connect、AdMob、Google アナリティクス（Firebase）から、自分のアプリの数字を読み取り専用でまとめて表示する、個人でアプリを作っている人のためのアプリです。",
    platforms: "Android・iOS",
    icon: "/assets/images/build-diary-icon.png",
    accent: "mint",
    kind: "utility",
    features: [
      "Google Play・App Store のダウンロード数と売上",
      "AdMob の見込み収益",
      "Google アナリティクスのアクティブユーザー",
      "すべて読み取り専用で接続",
      "数字は端末に保存（ランキングは任意参加）",
    ],
    legalName: "Build Diary",
    legalPurpose: "利用者自身のアプリのダウンロード数・売上・広告収益・ユーザー数を表示するアプリケーション",
    customLegalPages: true,
  },
  {
    slug: "tableclock",
    name: "TableClock",
    shortName: "TableClock",
    eyebrow: "UTILITY",
    status: "公開中",
    description: "スマートフォンやタブレットを、見やすくシンプルな卓上時計に。",
    longDescription:
      "スマートフォンやタブレットを、シンプルな卓上時計として使用できるアプリです。必要な情報を見やすく表示し、余計な操作をせずにすぐ利用できることを重視しています。",
    platforms: "Android",
    icon: "/assets/images/tableclock.png",
    accent: "cyan",
    kind: "utility",
    features: [
      "大きく見やすい時刻表示",
      "卓上で使いやすいシンプルな画面",
      "不要な操作を減らした設計",
    ],
    stores: [
      {
        label: "Google Playで見る",
        href: "https://play.google.com/store/apps/details?id=net.aiautolab.tableclock",
      },
    ],
    legalName: "TableClock",
    legalPurpose: "シンプルで見やすい時計表示を提供するアプリケーション",
  },
  {
    slug: "droneworlds",
    name: "星めぐり",
    shortName: "星めぐり",
    eyebrow: "GAME",
    status: "近日公開",
    description: "実際の観測データをもとにした火星、地球、月などの景色の中を、自由に飛べる散策ゲーム。",
    longDescription:
      "実際の観測データをもとに再現した火星、地球、月などの景色の中を、ドローンなどの機体で自由に飛び回り、その場所について知ることができるゲームです。",
    platforms: "Android・iOS",
    icon: "/assets/images/droneworlds.png",
    accent: "orange",
    kind: "utility",
    legalName: "星めぐり",
    legalPurpose: "火星などの景色の中を飛び、その場所について知ることができるゲーム",
    customLegalPages: true,
  },
];

export const slugAliases: Record<string, string> = {
  "generative-ai-passport": "genai-passport",
  "it-passport": "itpass",
  "security-management": "sg",
  "fundamental-information-technology-engineer": "fe",
};

export function getApp(slug: string) {
  const normalized = slugAliases[slug] ?? slug;
  return apps.find((app) => app.slug === normalized);
}

export function getCanonicalAppSlug(slug: string) {
  return slugAliases[slug] ?? slug;
}

export function isAppSlugAlias(slug: string) {
  return Object.hasOwn(slugAliases, slug);
}

export const allAppSlugs = [...apps.map((app) => app.slug), ...Object.keys(slugAliases)];

/** 共通テンプレート（app/apps/[slug]/privacy|terms）で生成する slug */
export const templateLegalSlugs = allAppSlugs.filter((slug) => !getApp(slug)?.customLegalPages);

/** アプリごとの紹介ページ（app/apps/[slug]/page.tsx）を持つか。公開中の試験対策アプリだけ */
export function hasDetailPage(app: AppInfo) {
  return app.status === "公開中" && app.kind === "learning";
}

/** 紹介ページを生成する slug（別名 slug は正規の紹介ページへ転送する） */
export const detailPageSlugs = allAppSlugs.filter((slug) => {
  const app = getApp(slug);
  return app ? hasDetailPage(app) : false;
});
