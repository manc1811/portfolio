import { portfolioData, writing, type PortfolioData } from './portfolioData'

const [otsuka, crawlq, internship] = portfolioData.experience
const [toolwright, augmentor, translator] = portfolioData.projects

export const japaneseData: PortfolioData = {
  profile: {
    ...portfolioData.profile,
    name: 'Mansi Rawat',
    role: 'AIエンジニア',
    location: '東京',
    bio: 'インド工科大学ゴア校（IIT Goa）を卒業したとき、手にしていたのは学位と夢。夢は……どうやら、コンピューターに日本語を教えることだったようです。今は東京で、1万人以上が使うAIアシスタントを開発しています。',
  },
  skills: {
    ...portfolioData.skills,
    infrastructure: portfolioData.skills.infrastructure.map((skill) =>
      skill === 'H100/H200 clusters' ? 'H100／H200クラスタ' : skill,
    ),
  },
  experience: [
    {
      ...otsuka,
      company: '大塚商会',
      role: 'AIエンジニア · 先端AI研究部門',
      location: '東京',
      period: '2023年10月～現在',
      topics: ['日本語の言語モデル', '検索エージェント', 'モデルサービング', '週次評価', '営業向けブリーフィング', 'ナレッジ検索', 'リアルタイム翻訳', '営業コーチング · 開発中'],
      highlights: [
        '7B～72BのQwen、Swallow、Gemmaモデルを日本語の社内データに適応させました。Axolotlを使用し、継続事前学習、教師ありファインチューニング、DPOおよびORPOによる選好最適化を行いました。',
        'PPOを用いたQwen2.5-3B検索エージェントの強化学習を主導しました。日本語の検索テストでは、参照する文書数を約半分に抑えながら、基本的なRAGを適合率で14.7ポイント、F1で5.2ポイント上回りました。',
        '最大122Bパラメータのモデルを含む20以上のモデルを、H100およびH200クラスタ上にデプロイして運用しました。LiteLLMゲートウェイ配下のvLLMで、テンソル並列、KVキャッシュ、量子化を調整しました。',
        '10,000人以上の社員が利用するアシスタント向けに、週次の回帰テストを構築しました。MT-Bench-JA、TruthfulQA、198問の社内独自の質問を使用し、DeepEvalとLangfuseでスコアリングしています。',
        '96万2,000社にわたる2,280万件の訪問報告を、3,000人以上の営業担当者向けの商談前ブリーフィングに変換しました。事実はSQLで算出し、生成された各記述は根拠となるレコードと照合しています。',
        '37万6,000件のTeamsスレッドを17万件の精選されたQ&Aペアに変換し、約60個のチャットボットを置き換えるプラットフォームを構築しました。また、独自のMCPツールを通じてアシスタントをElasticsearchに接続しました。',
        '英語と日本語のリアルタイム音声翻訳を構築しました。ストリーミング対応のWhisperで音声を文字起こしし、ファインチューニングしたQwen 8Bモデルが複数の文をまとめて順次翻訳します。',
        '社内のスピーチから関連箇所を検索してアドバイスの草案を作成し、品質を確認したうえで、QLoRAで調整したQwen2.5-32Bモデルが話者の語り口に書き換えるアシスタントを開発しています。',
      ],
    },
    {
      ...crawlq,
      role: '生成AIインターン',
      location: 'オランダ（リモート）',
      period: '2022年10月～2023年1月',
      highlights: ['DALL·E、Stable Diffusion、Midjourneyを使用し、ブランドキャンペーン向けの画像生成パイプラインを構築しました。'],
    },
    {
      ...internship,
      company: '大塚商会',
      role: 'AI研究インターン',
      location: '東京（リモート）',
      period: '2022年6月～2022年7月',
      highlights: ['問い合わせの分類、製品名の抽出、意味検索を行うBERTベースの営業向けチャットボットを構築しました。'],
    },
  ],
  projects: [
    {
      ...toolwright,
      description: 'SQLを使って英語と日本語の質問に回答するエージェントの学習環境です。検証器が回答をデータベースと照合し、エージェントが報酬の抜け穴を突く手法に対する42件のテストを備えています。',
    },
    {
      ...augmentor,
      description: '日本語の文書を学習データに変換します。並行動作するエージェントが会話の生成と検証を行い、意図的に誤りを加えてDPOおよびORPO向けの選好ペアを作成します。',
    },
    {
      ...translator,
      description: '画面上の日本語と英語を直接翻訳します。ホットキーでテキストを取り込み、アプリを切り替えることなく、透過オーバーレイに訳文を表示します。',
    },
  ],
  education: {
    institution: 'インド工科大学ゴア校',
    degree: '工学士（機械工学）',
    period: '2019年～2023年',
  },
}

export const japaneseWriting: typeof writing = {
  ...writing,
  blog: {
    ...writing.blog,
    featured: {
      ...writing.blog.featured,
      title: 'あなたのKVキャッシュ、実際の大きさは？',
    },
  },
  roles: [
    { ...writing.roles[0], role: 'テクニカルライター', period: '2023年5月～2024年1月' },
    { ...writing.roles[1], role: 'テクニカルコンテンツライター', period: '2022年1月～2022年11月' },
  ],
}
