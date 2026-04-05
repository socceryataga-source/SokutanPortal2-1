const vocabData = [
  {
    "no": 501,
    "word": "tie",
    "choices": [
      "ウイルス",
      "ことわざ",
      "つながり",
      "緊急事態"
    ],
    "answer": 2,
    "example": "Life satisfaction is closely tied to health.",
    "jp": "人生の満足度は健康と密接に関係している。"
  },
  {
    "no": 502,
    "word": "characteristic",
    "choices": [
      "特徴",
      "化石",
      "特性",
      "処方"
    ],
    "answer": 0,
    "example": "One of the characteristics of a successful business person is a willingness to take risks.",
    "jp": "成功する実業家の特徴の1つは進んでリスクを取ることだ。"
  },
  {
    "no": 503,
    "word": "edible",
    "choices": [
      "全体的な、全体的に",
      "食べることのできる",
      "落ち着いた、静まる",
      "間違っている、偽の"
    ],
    "answer": 1,
    "example": "In the woodlands there are many edible mushrooms.",
    "jp": "森林地帯にはたくさんの食用のキノコがある。"
  },
  {
    "no": 504,
    "word": "birth",
    "choices": [
      "差別",
      "境界",
      "トン",
      "誕生"
    ],
    "answer": 3,
    "example": "Please fill in your date of birth.",
    "jp": "あなたの誕生日を記入してください。"
  },
  {
    "no": 505,
    "word": "meantime",
    "choices": [
      "仕組み",
      "快適さ",
      "その間",
      "犠牲者"
    ],
    "answer": 2,
    "example": "In the meantime I will do my homework.",
    "jp": "私はその間に宿題をします。"
  },
  {
    "no": 506,
    "word": "guard",
    "choices": [
      "追跡",
      "同意",
      "扱う",
      "守る"
    ],
    "answer": 3,
    "example": "They have a dog to guard the house when they are away.",
    "jp": "彼らは留守の間，家を守るために犬を飼っている。"
  },
  {
    "no": 507,
    "word": "secure",
    "choices": [
      "親切な",
      "異質な",
      "奇妙な",
      "安全な"
    ],
    "answer": 3,
    "example": "I want to secure enough money to buy my own house.",
    "jp": "自分の家を買うために十分なお金を確保したい。"
  },
  {
    "no": 508,
    "word": "offend",
    "choices": [
      "ピンで留める",
      "滑る、間違い",
      "ちらりと見る",
      "気分を害する"
    ],
    "answer": 3,
    "example": "Your comments really offended her, so you should say sorry.",
    "jp": "あなたの発言は本当に彼女を怒らせたから，謝った方がいい。"
  },
  {
    "no": 509,
    "word": "healthcare",
    "choices": [
      "ことわざ",
      "構成要素",
      "森林伐採",
      "健康管理"
    ],
    "answer": 3,
    "example": "This healthcare app is useful for recording your state of health.",
    "jp": "この健康管理アプリは健康状態を記録するのに便利だ。"
  },
  {
    "no": 510,
    "word": "mammal",
    "choices": [
      "ダース〔12個〕",
      "哺乳動物、哺乳類",
      "種類、を分類する",
      "免許、を認可する"
    ],
    "answer": 1,
    "example": "All mammals feed their babies on milk.",
    "jp": "すべての哺乳類は赤ちゃんに乳を与える。"
  },
  {
    "no": 511,
    "word": "harvest",
    "choices": [
      "肥満",
      "収穫",
      "好み",
      "恐れ"
    ],
    "answer": 1,
    "example": "Farmers usually harvest their rice in September or October.",
    "jp": "農家は通常9月か10月に米を収穫する。"
  },
  {
    "no": 512,
    "word": "liver",
    "choices": [
      "地震",
      "肝臓",
      "機関",
      "市長"
    ],
    "answer": 1,
    "example": "Drinking too much alcohol will damage your liver.",
    "jp": "アルコールを飲み過ぎると肝臓を傷めるだろう。"
  },
  {
    "no": 513,
    "word": "none",
    "choices": [
      "全体的な、全体的に",
      "散らかっている状態",
      "どれも〔誰も〕ない",
      "どこか他の所でホカ"
    ],
    "answer": 2,
    "example": "None of the students failed the test.",
    "jp": "試験に落ちた学生は１人もいなかった。"
  },
  {
    "no": 514,
    "word": "nor",
    "choices": [
      "一方で",
      "Sもまたない",
      "する時はいつも",
      "するところはどこでも"
    ],
    "answer": 1,
    "example": "I drink neither tea nor coffee.",
    "jp": "私は紅茶もコーヒーも飲まない。"
  },
  {
    "no": 515,
    "word": "elsewhere",
    "choices": [
      "前方〔先〕へ〔に〕",
      "公式に、正式にコウシキ",
      "どこか他の所でホカ",
      "ほとんど、主に"
    ],
    "answer": 2,
    "example": "Her song is famous in Japan and elsewhere. ",
    "jp": "彼女の歌は日本でもその他の地域でも有名だ。"
  },
  {
    "no": 516,
    "word": "victim",
    "choices": [
      "犠牲者、被害者",
      "返金、払い戻し",
      "読み書きの能力",
      "利用できること"
    ],
    "answer": 0,
    "example": "The victims were satisfied when the thief was sent to prison.",
    "jp": "泥棒が刑務所に送られた時，被害者たちは満足した。"
  },
  {
    "no": 517,
    "word": "toll",
    "choices": [
      "可能性",
      "冷蔵庫",
      "しっぽ",
      "犠牲者"
    ],
    "answer": 3,
    "example": "The death toll from the accident rose to 50.",
    "jp": "その事故の死亡者数は50人にのぼった。"
  },
  {
    "no": 518,
    "word": "sacrifice",
    "choices": [
      "専念〔集中〕する",
      "改革〔改善〕する",
      "犠牲にする、犠牲",
      "注射〔注入〕する"
    ],
    "answer": 2,
    "example": "The soldiers sacrificed their lives for their country.",
    "jp": "兵士たちは国のために命を犠牲にした。"
  },
  {
    "no": 519,
    "word": "shortage",
    "choices": [
      "不況",
      "不調",
      "不平",
      "不足"
    ],
    "answer": 3,
    "example": "The labor shortage is very acute in this country.",
    "jp": "この国では労働力不足が非常に深刻だ。"
  },
  {
    "no": 520,
    "word": "scarce",
    "choices": [
      "落ち着いた、静まる",
      "民族の、民族的な",
      "不足して、乏しい",
      "まったく異なった"
    ],
    "answer": 2,
    "example": "Diamonds are very scarce. That is why they are so valuable.",
    "jp": "ダイヤモンドはとても希少だ。だからこそ非常に価値がある。"
  },
  {
    "no": 521,
    "word": "curious",
    "choices": [
      "敵意を持った",
      "非常に優れた",
      "好奇心の強い",
      "感謝している"
    ],
    "answer": 2,
    "example": "I am curious about your background.",
    "jp": "私はあなたの経歴に興味がある。"
  },
  {
    "no": 522,
    "word": "ape",
    "choices": [
      "犠牲者",
      "物理学",
      "類人猿",
      "召使い"
    ],
    "answer": 2,
    "example": "This article says that apes are not found in Europe.",
    "jp": "この記事によるとヨーロッパに類人猿はいないとのことだ。"
  },
  {
    "no": 523,
    "word": "primate",
    "choices": [
      "情報、データ",
      "目的、目指す",
      "霊長類の動物",
      "予言〔予測〕"
    ],
    "answer": 2,
    "example": "Monkeys, apes and humans are all primates.",
    "jp": "サルも類人猿も人間もみな霊長類である。"
  },
  {
    "no": 524,
    "word": "plenty",
    "choices": [
      "リーダーシップ",
      "たくさん、十分",
      "犠牲者、被害者",
      "読み書きの能力"
    ],
    "answer": 1,
    "example": "There is plenty to eat, so don't worry about being hungry.",
    "jp": "食べるものはたくさんあるので，空腹を心配する必要はない。"
  },
  {
    "no": 525,
    "word": "convenient",
    "choices": [
      "礼儀正しい",
      "都合のよい",
      "より優れた",
      "太りすぎの"
    ],
    "answer": 1,
    "example": "What time is convenient for you to meet me?",
    "jp": "会うのは何時が都合がよいですか。"
  },
  {
    "no": 526,
    "word": "helpful",
    "choices": [
      "親切な",
      "正確な",
      "敏感な",
      "適切な"
    ],
    "answer": 0,
    "example": "He gave me some really helpful advice about university.",
    "jp": "彼は大学について実に役に立つアドバイスをくれた。"
  },
  {
    "no": 527,
    "word": "discrimination",
    "choices": [
      "株式",
      "戸棚",
      "場所",
      "差別"
    ],
    "answer": 3,
    "example": "Many women working in Japan complain about sexual discrimination in the office.",
    "jp": "日本で働く多くの女性が，職場での性的差別について不満を漏らしている。"
  },
  {
    "no": 528,
    "word": "previous",
    "choices": [
      "前の",
      "鋭い",
      "痛い",
      "薄い"
    ],
    "answer": 0,
    "example": "We will begin by reviewing the previous lesson.",
    "jp": "前の授業の復習から始めます。"
  },
  {
    "no": 529,
    "word": "afford",
    "choices": [
      "買う〔持つ〕余裕がある",
      "に感染〔伝染〕させる",
      "退職〔引退〕するテイネン",
      "由来する、を引き出す"
    ],
    "answer": 0,
    "example": "I have no money so I can't afford a new car.",
    "jp": "私はお金がないので新しい車を買う余裕がない。"
  },
  {
    "no": 530,
    "word": "wealthy",
    "choices": [
      "異質な",
      "裕福な",
      "壮大な",
      "主要な"
    ],
    "answer": 1,
    "example": "He comes from a very wealthy family.",
    "jp": "彼はとても裕福な家庭の出身だ。"
  },
  {
    "no": 531,
    "word": "servant",
    "choices": [
      "快適さ",
      "召使い",
      "冷蔵庫",
      "作り話"
    ],
    "answer": 1,
    "example": "He was very rich, so he had servants to look after him.",
    "jp": "彼はとても裕福だったので，彼の世話をする使用人がいた。"
  },
  {
    "no": 532,
    "word": "slave",
    "choices": [
      "奴隷",
      "一生",
      "交流",
      "暴力"
    ],
    "answer": 0,
    "example": "The island's population are the descendants of freed slaves.",
    "jp": "この島の住民は解放された奴隷の子孫だ。"
  },
  {
    "no": 533,
    "word": "definition",
    "choices": [
      "戸棚",
      "力学",
      "機関",
      "定義"
    ],
    "answer": 3,
    "example": "I can't understand the definition of the word that is in the dictionary.",
    "jp": "辞書に載っている言葉の定義がわかりません。"
  },
  {
    "no": 534,
    "word": "define",
    "choices": [
      "繁栄する",
      "反応する",
      "延長する",
      "定義する"
    ],
    "answer": 3,
    "example": "How does the dictionary define this word?",
    "jp": "辞書はこの単語をどのように定義していますか。"
  },
  {
    "no": 535,
    "word": "divide",
    "choices": [
      "分配する",
      "宣言する",
      "分割する",
      "分類する"
    ],
    "answer": 2,
    "example": "They divided the prize money among the team members.",
    "jp": "彼らはチームメンバーの間で賞金を分配した。"
  },
  {
    "no": 536,
    "word": "split",
    "choices": [
      "分ける、分裂する",
      "にあいさつをする",
      "犠牲にする、犠牲",
      "改革〔改善〕する"
    ],
    "answer": 0,
    "example": "We split the bill between us.",
    "jp": "私たちは勘定を折半した。"
  },
  {
    "no": 537,
    "word": "poison",
    "choices": [
      "筋",
      "省",
      "軸",
      "毒"
    ],
    "answer": 3,
    "example": "The chemical can be poison to the human body under certain conditions.",
    "jp": "その化学物質は特定の条件下で人体にとって毒になり得る。"
  },
  {
    "no": 538,
    "word": "carefully",
    "choices": [
      "注意深く",
      "まったく",
      "部分的に",
      "定期的に"
    ],
    "answer": 0,
    "example": "He carefully opened the door so as not to wake the sleeping child.",
    "jp": "彼は寝ている子供を起こさないように注意深くドアを開けた。"
  },
  {
    "no": 539,
    "word": "alcohol",
    "choices": [
      "空間、小室",
      "アルコール",
      "酸、酸性の",
      "戦略、方策"
    ],
    "answer": 1,
    "example": "The chocolate contains a little alcohol.",
    "jp": "そのチョコレートは少量のアルコールを含んでいる。"
  },
  {
    "no": 540,
    "word": "addict",
    "choices": [
      "中毒者、中毒である",
      "戸棚、クローゼット",
      "正反対の人〔物事〕",
      "散らかっている状態"
    ],
    "answer": 0,
    "example": "Some teenagers are addicted to social media.",
    "jp": "10代の若者の中にはSNS中毒な人もいる。"
  },
  {
    "no": 541,
    "word": "independent",
    "choices": [
      "独立した",
      "急勾配の",
      "移動式の",
      "ばかげた"
    ],
    "answer": 0,
    "example": "These two factors are independent of each other.",
    "jp": "これら2つの要因は互いに無関係である。"
  },
  {
    "no": 542,
    "word": "efficient",
    "choices": [
      "感情的な",
      "基本的な",
      "かなりの",
      "効率的な"
    ],
    "answer": 3,
    "example": "This is an efficient way to manage data.",
    "jp": "これがデータを管理するのに効率的な方法だ。"
  },
  {
    "no": 543,
    "word": "mask",
    "choices": [
      "せき立てる",
      "隠す、仮面",
      "落胆させる",
      "適合させる"
    ],
    "answer": 1,
    "example": "She used a spray to mask the smell of the dogs.",
    "jp": "彼女は犬の臭いを隠すためにスプレーを使った。"
  },
  {
    "no": 544,
    "word": "false",
    "choices": [
      "間違っている、偽の",
      "食べることのできる",
      "落ち着いた、静まる",
      "全体的な、全体的に"
    ],
    "answer": 0,
    "example": "We sometimes draw false conclusions based on limited information.",
    "jp": "我々は時に限られた情報に基づいた誤った結論を導くことがある。"
  },
  {
    "no": 545,
    "word": "fault",
    "choices": [
      "誤り",
      "不平",
      "恐れ",
      "絶滅"
    ],
    "answer": 0,
    "example": "It is your fault that we are late.",
    "jp": "私たちが遅れたのは君の責任だ。"
  },
  {
    "no": 546,
    "word": "surround",
    "choices": [
      "囲む",
      "積む",
      "焼く",
      "沈む"
    ],
    "answer": 0,
    "example": "The house is surrounded by a lot of rose trees.",
    "jp": "その家はたくさんのバラの木に囲まれている。"
  },
  {
    "no": 547,
    "word": "slightly",
    "choices": [
      "定期的に",
      "まったく",
      "わずかに",
      "不完全に"
    ],
    "answer": 2,
    "example": "He solved the problem using a slightly different approach.",
    "jp": "彼はわずかに違う方法を使ってその問題を解決した。"
  },
  {
    "no": 548,
    "word": "dislike",
    "choices": [
      "せき立てる",
      "受け入れる",
      "嫌う、嫌悪",
      "追い求める"
    ],
    "answer": 2,
    "example": "I dislike being alone and having nothing to do.",
    "jp": "私は１人で何もすることがないのが嫌いだ。"
  },
  {
    "no": 549,
    "word": "variation",
    "choices": [
      "肥満",
      "借金",
      "変異",
      "境界"
    ],
    "answer": 2,
    "example": "There is a great deal of variation in the students' level of English.",
    "jp": "学生の英語のレベルには大きな差異がある。"
  },
  {
    "no": 550,
    "word": "differ",
    "choices": [
      "そらす",
      "現れる",
      "さらす",
      "異なる"
    ],
    "answer": 3,
    "example": "Osaka and Tokyo differ in many ways.",
    "jp": "大阪と東京は多くの点で異なる。"
  },
  {
    "no": 551,
    "word": "partly",
    "choices": [
      "部分的に",
      "不完全に",
      "わずかに",
      "まったく"
    ],
    "answer": 0,
    "example": "You are partly correct but not 100%.",
    "jp": "君は部分的には正しいが，100％正しいわけではない。"
  },
  {
    "no": 552,
    "word": "partially",
    "choices": [
      "わずかに",
      "不完全に",
      "ほとんど",
      "まったく"
    ],
    "answer": 1,
    "example": "The answer was only partially correct.",
    "jp": "答えはほんの部分的にしか正しくなかった。"
  },
  {
    "no": 553,
    "word": "gender",
    "choices": [
      "土",
      "跡",
      "句",
      "性"
    ],
    "answer": 3,
    "example": "The gender difference in wages is still very high.",
    "jp": "賃金における性差はまだ非常に大きい。"
  },
  {
    "no": 554,
    "word": "sex",
    "choices": [
      "性",
      "骨",
      "軸",
      "舌"
    ],
    "answer": 0,
    "example": "Either sex can use these toilets.",
    "jp": "このトイレはどちらの性別でも使える。"
  },
  {
    "no": 555,
    "word": "bias",
    "choices": [
      "食欲",
      "肝臓",
      "偏見",
      "特徴"
    ],
    "answer": 2,
    "example": "Our preferences are often influenced by unconscious biases.",
    "jp": "私たちの好みはしばしば無意識の偏見の影響を受ける。"
  },
  {
    "no": 556,
    "word": "prejudice",
    "choices": [
      "不況",
      "議会",
      "運動",
      "偏見"
    ],
    "answer": 3,
    "example": "We should judge a person without racial prejudice.",
    "jp": "私たちは人種的偏見をもたずに人を評価しなければならない。"
  },
  {
    "no": 557,
    "word": "stereotype",
    "choices": [
      "ことわざ",
      "固定観念",
      "構成要素",
      "健康管理"
    ],
    "answer": 1,
    "example": "This is a stereotype of the typical Japanese office worker.",
    "jp": "これは典型的な日本の会社員の固定観念だ。"
  },
  {
    "no": 558,
    "word": "deeply",
    "choices": [
      "永久に",
      "さらに",
      "自由に",
      "非常に"
    ],
    "answer": 3,
    "example": "He fell deeply in love with a girl in school.",
    "jp": "彼は学校の女の子と深く恋に落ちた。"
  },
  {
    "no": 559,
    "word": "shallow",
    "choices": [
      "浅い",
      "薄い",
      "前の",
      "痛い"
    ],
    "answer": 0,
    "example": "The river is very shallow here, so it is easy to walk across.",
    "jp": "ここは川がとても浅いので歩いて渡るのは簡単だ。"
  },
  {
    "no": 560,
    "word": "root",
    "choices": [
      "根",
      "舌",
      "省",
      "句"
    ],
    "answer": 0,
    "example": "The problem is deeply rooted in the history of the region.",
    "jp": "その問題はその地域の歴史に深く根ざしている。"
  },
  {
    "no": 561,
    "word": "pin",
    "choices": [
      "滑る、間違い",
      "ピンで留める",
      "ちらりと見る",
      "よさを認める"
    ],
    "answer": 1,
    "example": "It is difficult to pin down the exact cause of the problem.",
    "jp": "その問題の正確な原因を突き止めるのは難しい。"
  },
  {
    "no": 562,
    "word": "occupy",
    "choices": [
      "つかむ",
      "退ける",
      "占める",
      "充てる"
    ],
    "answer": 2,
    "example": "My hobbies occupy most of my free time.",
    "jp": "趣味が私の自由時間のほとんどを占めている。"
  },
  {
    "no": 563,
    "word": "resemble",
    "choices": [
      "動揺させる",
      "に出くわす",
      "に似ている",
      "興奮させる"
    ],
    "answer": 2,
    "example": "He resembles his father in many ways.",
    "jp": "彼は多くの点で父親に似ている。"
  },
  {
    "no": 564,
    "word": "perception",
    "choices": [
      "認識",
      "卒業",
      "境界",
      "法律"
    ],
    "answer": 0,
    "example": "The Internet has changed people's perception of the world.",
    "jp": "インターネットは人々の世界に対する認識を変えた。"
  },
  {
    "no": 565,
    "word": "ballet",
    "choices": [
      "ウェブ",
      "喉ノド",
      "可能性",
      "バレエ"
    ],
    "answer": 3,
    "example": "My daughter took ballet lessons every Friday evening.",
    "jp": "娘は毎週金曜日の夕方にバレエを習っていた。"
  },
  {
    "no": 566,
    "word": "occasion",
    "choices": [
      "機関",
      "恐れ",
      "細菌",
      "機会"
    ],
    "answer": 3,
    "example": "On special occasions my family goes to an Italian restaurant near our house.",
    "jp": "特別な機会には家族で家の近くのイタリアンレストランに行きます。"
  },
  {
    "no": 567,
    "word": "reserve",
    "choices": [
      "説得するコトバ",
      "保証する、保証",
      "予約する、蓄え",
      "侮辱する、侮辱"
    ],
    "answer": 2,
    "example": "I reserved hotel rooms for our holiday in Osaka.",
    "jp": "大阪での休暇のためにホテルの部屋を予約した。"
  },
  {
    "no": 568,
    "word": "cancel",
    "choices": [
      "困らせる",
      "取り出す",
      "取り消す",
      "取り除く"
    ],
    "answer": 2,
    "example": "The lesson was canceled because our teacher was sick.",
    "jp": "先生が病気のため，レッスンが中止された。"
  },
  {
    "no": 569,
    "word": "excite",
    "choices": [
      "適合させる",
      "興奮させる",
      "に出くわす",
      "急いで行く"
    ],
    "answer": 1,
    "example": "I was so excited before the concert.",
    "jp": "私はコンサートの前にとても興奮していた。"
  },
  {
    "no": 570,
    "word": "somewhat",
    "choices": [
      "主として",
      "ほとんど",
      "いくぶん",
      "徹底的に"
    ],
    "answer": 2,
    "example": " I was somewhat surprised to hear that you had changed schools.",
    "jp": "あなたが転校したと聞いていくぶん驚いた。"
  },
  {
    "no": 571,
    "word": "lean",
    "choices": [
      "に感染〔伝染〕させる",
      "跳ぶ、を跳び越える",
      "寄りかかる、やせた",
      "確信〔納得〕させる"
    ],
    "answer": 2,
    "example": "I waited for him for about 10 minutes, leaning against a tree.",
    "jp": "私は木に寄りかかりながら，彼を10分ほど待った。"
  },
  {
    "no": 572,
    "word": "thin",
    "choices": [
      "前の",
      "痛い",
      "薄い",
      "鋭い"
    ],
    "answer": 2,
    "example": "There was a thin layer of ice on the pond.",
    "jp": "池には薄い氷の層が張っていた。"
  },
  {
    "no": 573,
    "word": "puzzle",
    "choices": [
      "取り除く",
      "困らせる",
      "さえぎる",
      "跳ね回る"
    ],
    "answer": 1,
    "example": "The problem puzzled me for a while until I saw the answer.",
    "jp": "答えを見るまで，この問題はしばらく私の頭を悩ませた。"
  },
  {
    "no": 574,
    "word": "gap",
    "choices": [
      "障害物",
      "喉ノド",
      "すき間",
      "作り話"
    ],
    "answer": 2,
    "example": "Be careful of the gap between the train and the platform.",
    "jp": "電車とホームのすき間に気をつけて。"
  },
  {
    "no": 575,
    "word": "otherwise",
    "choices": [
      "ひょっとすると",
      "ほとんど、主に",
      "そうでなければ",
      "なんとかして"
    ],
    "answer": 2,
    "example": "You should study hard, otherwise you won't pass the test.",
    "jp": "一生懸命勉強すべきだ。さもなければ試験に合格できないだろう。"
  },
  {
    "no": 576,
    "word": "mayor",
    "choices": [
      "抗議",
      "自信",
      "資本",
      "市長"
    ],
    "answer": 3,
    "example": "The city has elected a new mayor.",
    "jp": "市は新しい市長を選出した。"
  },
  {
    "no": 577,
    "word": "pose",
    "choices": [
      "飛び出る",
      "取り消す",
      "困らせる",
      "もたらす"
    ],
    "answer": 3,
    "example": "The product will pose a threat to the earth in the future.",
    "jp": "その製品は，将来地球に脅威をもたらすだろう。"
  },
  {
    "no": 578,
    "word": "rank",
    "choices": [
      "位置づける、階級",
      "分ける、分裂する",
      "飲み込む、ツバメ",
      "餓死する、飢える"
    ],
    "answer": 0,
    "example": "The soccer team is ranked third in the world.",
    "jp": "そのサッカーチームは世界３位にランクされている。"
  },
  {
    "no": 579,
    "word": "reform",
    "choices": [
      "専念〔集中〕する",
      "改革〔改善〕する",
      "餓死する、飢える",
      "注射〔注入〕する"
    ],
    "answer": 1,
    "example": "The government has introduced reforms to the banking sector.",
    "jp": "政府は銀行部門に改革を導入した。"
  },
  {
    "no": 580,
    "word": "thoroughly",
    "choices": [
      "徹底的に",
      "おおよそ",
      "主として",
      "不完全に"
    ],
    "answer": 0,
    "example": "He cleaned his apartment thoroughly before his mother visited.",
    "jp": "彼は母親が訪ねてくる前にアパートを徹底的に掃除した。"
  },
  {
    "no": 581,
    "word": "altogether",
    "choices": [
      "この頃",
      "正確に",
      "完全に",
      "さらに"
    ],
    "answer": 2,
    "example": "That's not altogether untrue.",
    "jp": "それはまったく間違いというわけではない。"
  },
  {
    "no": 582,
    "word": "compensate",
    "choices": [
      "補償をする",
      "動揺させる",
      "に似ている",
      "適合させる"
    ],
    "answer": 0,
    "example": "Do you think knowledge compensates for a lack of experience?",
    "jp": "知識は経験不足を補うと思いますか。"
  },
  {
    "no": 583,
    "word": "supplement",
    "choices": [
      "一生",
      "補足",
      "小屋",
      "哲学"
    ],
    "answer": 1,
    "example": "The comedian supplements his income with part-time jobs.",
    "jp": "その芸人はアルバイトで自分の収入を補っている。"
  },
  {
    "no": 584,
    "word": "opposite",
    "choices": [
      "散らかっている状態",
      "正反対の人〔物事〕",
      "戸棚、クローゼット",
      "中毒者、中毒である"
    ],
    "answer": 1,
    "example": "The building is on the opposite side of the road.",
    "jp": "その建物は道路の向かい側にある。"
  },
  {
    "no": 585,
    "word": "protest",
    "choices": [
      "水素",
      "条約",
      "抗議",
      "家畜"
    ],
    "answer": 2,
    "example": "The students organized a meeting to protest against the policy of the university.",
    "jp": "学生たちは大学の方針に抗議するために集会を開いた。"
  },
  {
    "no": 586,
    "word": "resist",
    "choices": [
      "抵抗する",
      "反応する",
      "検知する",
      "許可する"
    ],
    "answer": 0,
    "example": "I couldn't resist the temptation to watch the video.",
    "jp": "その動画を見たいという誘惑に我慢できなかった。"
  },
  {
    "no": 587,
    "word": "hostile",
    "choices": [
      "敵意を持った",
      "好奇心の強い",
      "軍隊の、軍隊",
      "感謝している"
    ],
    "answer": 0,
    "example": "Some of the team members are hostile to the new coach.",
    "jp": "チームメンバーの中には新しいコーチに敵意をもつ者もいる。"
  },
  {
    "no": 588,
    "word": "pursue",
    "choices": [
      "に出くわす",
      "受け入れる",
      "落胆させる",
      "追い求める"
    ],
    "answer": 3,
    "example": "The police pursued the thieves into the shopping center.",
    "jp": "警察はショッピングセンターまで窃盗団を追跡した。"
  },
  {
    "no": 589,
    "word": "trace",
    "choices": [
      "配達する",
      "追跡する",
      "定義する",
      "追い越す"
    ],
    "answer": 1,
    "example": "I managed to trace my family history back over 300 years.",
    "jp": "私は自分の家族の歴史を300年以上前まで何とかたどることができた。"
  },
  {
    "no": 590,
    "word": "chase",
    "choices": [
      "守る",
      "囲む",
      "追跡",
      "沈む"
    ],
    "answer": 2,
    "example": "The dog chased the cat along the road.",
    "jp": "犬は道路に沿って猫を追いかけた。"
  },
  {
    "no": 591,
    "word": "trail",
    "choices": [
      "毒",
      "舌",
      "胃",
      "跡"
    ],
    "answer": 3,
    "example": "Ants use pheromones to mark their trail.",
    "jp": "アリはフェロモンを使って跡をつける。"
  },
  {
    "no": 592,
    "word": "freely",
    "choices": [
      "非常に",
      "自由に",
      "正確に",
      "さらに"
    ],
    "answer": 1,
    "example": "The young boy moved freely around the mall.",
    "jp": "少年はショッピングモールを自由に動き回った。"
  },
  {
    "no": 593,
    "word": "overcome",
    "choices": [
      "保護する",
      "克服する",
      "消化する",
      "妨害する"
    ],
    "answer": 1,
    "example": "You can overcome fears with practice.",
    "jp": "練習で恐怖を克服できる。"
  },
  {
    "no": 594,
    "word": "overtake",
    "choices": [
      "もたらす",
      "追跡する",
      "追い越す",
      "取り除く"
    ],
    "answer": 2,
    "example": "He ran so fast that he overtook all the other runners.",
    "jp": "彼はとても速く走ったので，他のランナー全員を追い越した。"
  },
  {
    "no": 595,
    "word": "exclusive",
    "choices": [
      "相対的な",
      "排他的な",
      "理想的な",
      "根本的な"
    ],
    "answer": 1,
    "example": "The store is offering an exclusive deal on the new computer.",
    "jp": "この店では新しいコンピューターを限定価格で提供している。"
  },
  {
    "no": 596,
    "word": "rid",
    "choices": [
      "取り出す",
      "追い越す",
      "取り消す",
      "取り除く"
    ],
    "answer": 3,
    "example": "I have so much stuff that I want to get rid of.",
    "jp": "処分したいものが非常にたくさんある。"
  },
  {
    "no": 597,
    "word": "expertise",
    "choices": [
      "[複]、抗生物質フク",
      "風味、に風味をつける",
      "専門知識、専門的意見",
      "製造業者〔メーカー〕"
    ],
    "answer": 2,
    "example": "I do not have the necessary expertise to program the computer.",
    "jp": "私にはコンピューターをプログラムするのに必要な専門知識がない。"
  },
  {
    "no": 598,
    "word": "ordinary",
    "choices": [
      "普通の",
      "空腹の",
      "突然の",
      "つらい"
    ],
    "answer": 0,
    "example": "Everybody thought that he was an ordinary young man.",
    "jp": "誰もが彼のことを普通の若者だと思っていた。"
  },
  {
    "no": 599,
    "word": "adolescent",
    "choices": [
      "犠牲者、被害者",
      "青年、青年期の",
      "犯罪者、犯罪の",
      "読み書きの能力"
    ],
    "answer": 1,
    "example": "We experience the most change in our lives when we are adolescents.",
    "jp": "私たちは青年期に，人生で最も大きな変化を経験する。"
  },
  {
    "no": 600,
    "word": "proportion",
    "choices": [
      "場所",
      "割合",
      "差別",
      "不平"
    ],
    "answer": 1,
    "example": "A large proportion of staff need to take the training course.",
    "jp": "スタッフの大部分がその研修コースを受講する必要がある。"
  },
  {
    "no": 601,
    "word": "vague",
    "choices": [
      "あいまいな",
      "最も重要な",
      "利益になる",
      "普通でない"
    ],
    "answer": 0,
    "example": "It is difficult to define vague concepts such as love and beauty.",
    "jp": "愛や美といったあいまいな概念を定義するのは難しい。"
  },
  {
    "no": 602,
    "word": "religion",
    "choices": [
      "細菌",
      "重力",
      "規則",
      "信仰"
    ],
    "answer": 3,
    "example": "The main religion of India is Hinduism.",
    "jp": "インドの主な宗教はヒンドゥー教だ。"
  },
  {
    "no": 603,
    "word": "immune",
    "choices": [
      "より優れた",
      "免疫のある",
      "都合のよい",
      "太りすぎの"
    ],
    "answer": 1,
    "example": "The vaccine will make you immune to the virus.",
    "jp": "ワクチンを打てばウイルスに対する免疫ができる。"
  },
  {
    "no": 604,
    "word": "virus",
    "choices": [
      "固定観念",
      "家庭教師",
      "ウイルス",
      "ことわざ"
    ],
    "answer": 2,
    "example": "The virus quickly spread through the class.",
    "jp": "ウイルスはあっという間にクラス中に広まった。"
  },
  {
    "no": 605,
    "word": "bacteria",
    "choices": [
      "抗議",
      "細菌",
      "化粧",
      "恐れ"
    ],
    "answer": 1,
    "example": "Using the alcohol spray will help kill harmful bacteria.",
    "jp": "アルコールスプレーを使えば，有害なバクテリアを殺すことができる。"
  },
  {
    "no": 606,
    "word": "infect",
    "choices": [
      "に感染〔伝染〕させる",
      "寄りかかる、やせた",
      "買う〔持つ〕余裕がある",
      "由来する、を引き出す"
    ],
    "answer": 0,
    "example": "He was infected with the virus last week.",
    "jp": "彼は先週そのウイルスに感染した。"
  },
  {
    "no": 607,
    "word": "entirely",
    "choices": [
      "おおよそ",
      "徹底的に",
      "まったく",
      "定期的に"
    ],
    "answer": 2,
    "example": "The new computer will be an entirely new product.",
    "jp": "新しいコンピューターはまったく新しい製品になるだろう。"
  },
  {
    "no": 608,
    "word": "popularity",
    "choices": [
      "人気",
      "所有",
      "手順",
      "処方"
    ],
    "answer": 0,
    "example": "The popularity of K-pop is still very high in Japan.",
    "jp": "日本ではK-POPの人気はまだ非常に高い。"
  },
  {
    "no": 609,
    "word": "organic",
    "choices": [
      "つらい",
      "有機の",
      "神経の",
      "実際の"
    ],
    "answer": 1,
    "example": "You can buy organic fruit in most supermarkets.",
    "jp": "ほとんどのスーパーで有機栽培の果物を買うことができる。"
  },
  {
    "no": 610,
    "word": "arrange",
    "choices": [
      "変える、変わる",
      "いらいらさせる",
      "疲れ果てさせる",
      "手はずを整える"
    ],
    "answer": 3,
    "example": "I would like to arrange an online meeting with the professor.",
    "jp": "教授とのオンラインミーティングを手配したい。"
  },
  {
    "no": 611,
    "word": "pesticide",
    "choices": [
      "作り話",
      "仕組み",
      "殺虫剤",
      "薄切り"
    ],
    "answer": 2,
    "example": "The farmers use pesticides on their crops.",
    "jp": "その農家は作物に殺虫剤を使っている。"
  },
  {
    "no": 612,
    "word": "fertilizer",
    "choices": [
      "肥料",
      "重力",
      "肥満",
      "納屋"
    ],
    "answer": 0,
    "example": "Farmers use fertilizers to make their crops grow bigger and faster.",
    "jp": "農家は作物を大きく早く育てるために肥料を使う。"
  },
  {
    "no": 613,
    "word": "fertile",
    "choices": [
      "裕福な",
      "肥沃な",
      "適切な",
      "親切な"
    ],
    "answer": 1,
    "example": "Japan has very fertile soil, so it is easy to grow many crops.",
    "jp": "日本の土壌はとても肥沃なので，多くの作物を育てやすい。"
  },
  {
    "no": 614,
    "word": "preserve",
    "choices": [
      "に値する",
      "保護する",
      "説明する",
      "延期する"
    ],
    "answer": 1,
    "example": "They tried to preserve the language for future generations.",
    "jp": "彼らは後世のためにその言語を保護しようとした。"
  },
  {
    "no": 615,
    "word": "agricultural",
    "choices": [
      "普通の",
      "空腹の",
      "農業の",
      "教育の"
    ],
    "answer": 2,
    "example": "There is little agricultural land in that area as there are so many mountains.",
    "jp": "その地域には山が多いので農地はほとんどない。"
  },
  {
    "no": 616,
    "word": "minister",
    "choices": [
      "大臣",
      "冒険",
      "哲学",
      "大学"
    ],
    "answer": 0,
    "example": "The education minister implied the possibility of enacting a new law.",
    "jp": "教育大臣は新しい法律を制定する可能性を示唆した。"
  },
  {
    "no": 617,
    "word": "ministry",
    "choices": [
      "胃",
      "量",
      "性",
      "省"
    ],
    "answer": 3,
    "example": "I want to work for the Ministry of Foreign Affairs.",
    "jp": "私は外務省で働きたい。"
  },
  {
    "no": 618,
    "word": "officially",
    "choices": [
      "前方〔先〕へ〔に〕",
      "どこか他の所でホカ",
      "ほとんど、主に",
      "公式に、正式にコウシキ"
    ],
    "answer": 3,
    "example": "The Prime Minister officially apologized for the scandal.",
    "jp": "首相はスキャンダルについて公式に謝罪した。"
  },
  {
    "no": 619,
    "word": "license",
    "choices": [
      "種類、を分類する",
      "免許、を認可する",
      "ダース〔12個〕",
      "契約、を契約する"
    ],
    "answer": 1,
    "example": "You need a license to drive a car in Japan.",
    "jp": "日本で車を運転するには免許が必要だ。"
  },
  {
    "no": 620,
    "word": "estate",
    "choices": [
      "機会",
      "物質",
      "財産",
      "崇拝"
    ],
    "answer": 2,
    "example": "He decided to invest all his money in real estate.",
    "jp": "彼は全財産を不動産に投資することに決めた。"
  },
  {
    "no": 621,
    "word": "property",
    "choices": [
      "特徴",
      "知恵",
      "特性",
      "トン"
    ],
    "answer": 2,
    "example": "He bought a large property in town for his family to live in.",
    "jp": "彼は家族が住むために町に大きな不動産を買った。"
  },
  {
    "no": 622,
    "word": "barn",
    "choices": [
      "納屋",
      "交流",
      "建築",
      "化粧"
    ],
    "answer": 0,
    "example": "Can you put it back in the barn?",
    "jp": "それを納屋に戻しておいてくれますか。"
  },
  {
    "no": 623,
    "word": "livestock",
    "choices": [
      "力学",
      "家畜",
      "特性",
      "障害"
    ],
    "answer": 1,
    "example": "The livestock on the farm included cows, sheep and goats.",
    "jp": "その農場の家畜には牛，羊，ヤギが含まれていた。"
  },
  {
    "no": 624,
    "word": "competitive",
    "choices": [
      "競争の",
      "大きい",
      "怒って",
      "感覚の"
    ],
    "answer": 0,
    "example": "The company was not competitive, so it closed down.",
    "jp": "その会社は競争力がないので閉鎖した。"
  },
  {
    "no": 625,
    "word": "compete",
    "choices": [
      "宣言する",
      "位置する",
      "噴火する",
      "競争する"
    ],
    "answer": 3,
    "example": "My brother and I compete over everything. ",
    "jp": "兄と私はあらゆることで競争している。"
  },
  {
    "no": 626,
    "word": "rival",
    "choices": [
      "製造業者〔メーカー〕",
      "競争相手、に匹敵する",
      "風味、に風味をつける",
      "専門知識、専門的意見"
    ],
    "answer": 1,
    "example": "I think you will defeat your greatest rival in the next match.",
    "jp": "君なら次の試合で最大のライバルを打ち負かすことができると思う。"
  },
  {
    "no": 627,
    "word": "quantity",
    "choices": [
      "胃",
      "舌",
      "量",
      "省"
    ],
    "answer": 2,
    "example": "The government stores a large quantity of rice for emergencies.",
    "jp": "政府は非常時のために大量の米を貯蔵している。"
  },
  {
    "no": 628,
    "word": "conservation",
    "choices": [
      "不足",
      "境界",
      "保管",
      "保護"
    ],
    "answer": 3,
    "example": "We collected money for the conservation of endangered species.",
    "jp": "私たちは絶滅危惧種の保護のためにお金を集めた。"
  },
  {
    "no": 629,
    "word": "budget",
    "choices": [
      "予算",
      "誤り",
      "重力",
      "認識"
    ],
    "answer": 0,
    "example": "I was able to buy all the items I wanted within my budget.",
    "jp": "私は予算内でほしい商品をすべて買うことができた。"
  },
  {
    "no": 630,
    "word": "consent",
    "choices": [
      "咲く",
      "焼く",
      "追跡",
      "同意"
    ],
    "answer": 3,
    "example": "To study abroad, you need the consent of your parents.",
    "jp": "留学するには両親の同意が必要だ。"
  },
  {
    "no": 631,
    "word": "refund",
    "choices": [
      "返金、払い戻し",
      "リーダーシップ",
      "犯罪者、犯罪の",
      "読み書きの能力"
    ],
    "answer": 0,
    "example": "The coat was damaged, so I asked the shop for a refund.",
    "jp": "コートが傷んでいたので，店に返金を求めた。"
  },
  {
    "no": 632,
    "word": "owe",
    "choices": [
      "滑る、間違い",
      "おかげである",
      "ちらりと見る",
      "ピンで留める"
    ],
    "answer": 1,
    "example": "Owing to the accident, all trains are late.",
    "jp": "事故によってすべての電車が遅れている。"
  },
  {
    "no": 633,
    "word": "loan",
    "choices": [
      "酸、酸性の",
      "貸し付け金",
      "器官、臓器",
      "空間、小室"
    ],
    "answer": 1,
    "example": "I went to the bank for a loan to buy a new car.",
    "jp": "新しい車を買うために銀行にローンを借りに行った。"
  },
  {
    "no": 634,
    "word": "debt",
    "choices": [
      "借金",
      "～版",
      "物質",
      "神話"
    ],
    "answer": 0,
    "example": "He paid off a huge amount of debt in a year.",
    "jp": "彼は多額の借金を１年で返済した。"
  },
  {
    "no": 635,
    "word": "jump",
    "choices": [
      "寄りかかる、やせた",
      "跳ぶ、を跳び越える",
      "確信〔納得〕させる",
      "飲み込む、ツバメ"
    ],
    "answer": 1,
    "example": "The boy tried to jump over the gate.",
    "jp": "少年は門を跳び越えようとした。"
  },
  {
    "no": 636,
    "word": "barrier",
    "choices": [
      "障害",
      "手順",
      "借金",
      "法廷"
    ],
    "answer": 0,
    "example": "There was a barrier across the road to stop cars.",
    "jp": "道路には車を止めるための柵があった。"
  },
  {
    "no": 637,
    "word": "obstacle",
    "choices": [
      "財産",
      "変異",
      "不調",
      "障害"
    ],
    "answer": 3,
    "example": "She faced a number of obstacles before she achieved her dream.",
    "jp": "彼女は夢を実現するまでにいくつもの障害に直面した。"
  },
  {
    "no": 638,
    "word": "interaction",
    "choices": [
      "知恵",
      "放出",
      "交流",
      "恐れ"
    ],
    "answer": 2,
    "example": "Social interaction is really important if a child is to learn and grow.",
    "jp": "子供が学び成長しようとするならば，社会的交流が非常に重要です。"
  },
  {
    "no": 639,
    "word": "transaction",
    "choices": [
      "冒険",
      "株式",
      "建築",
      "取引"
    ],
    "answer": 3,
    "example": "You can pay for your items through an online banking transaction.",
    "jp": "商品代金はオンラインバンキング取引で支払うことができる。"
  },
  {
    "no": 640,
    "word": "angry",
    "choices": [
      "怒って",
      "視覚の",
      "有機の",
      "国内の"
    ],
    "answer": 0,
    "example": "I was so angry when my mother didn't allow me to go to Thailand.",
    "jp": "母が私がタイに行くのを許してくれなかった時，私はとても怒った。"
  },
  {
    "no": 641,
    "word": "irritate",
    "choices": [
      "手はずを整える",
      "より重要である",
      "変える、変わる",
      "いらいらさせる"
    ],
    "answer": 3,
    "example": "When I am stressed, I get irritated over very small things.",
    "jp": "ストレスが溜まっていると，私はとても些細なことでいらいらしてしまう。"
  },
  {
    "no": 642,
    "word": "disorder",
    "choices": [
      "不足",
      "不調",
      "不平",
      "不況"
    ],
    "answer": 1,
    "example": "Recently many students have had eating disorders.",
    "jp": "最近，摂食障害の学生が多い。"
  },
  {
    "no": 643,
    "word": "gravity",
    "choices": [
      "殺人",
      "組織",
      "障害",
      "重力"
    ],
    "answer": 3,
    "example": "The moon's gravity causes the tides on Earth to rise and fall.",
    "jp": "月の重力によって地球の潮位は上がったり下がったりする。"
  },
  {
    "no": 644,
    "word": "emission",
    "choices": [
      "放射",
      "論文",
      "自信",
      "放出"
    ],
    "answer": 3,
    "example": "The emissions from factories are a major cause of pollution.",
    "jp": "工場からの排ガスは公害の主な原因だ。"
  },
  {
    "no": 645,
    "word": "retire",
    "choices": [
      "退職〔引退〕するテイネン",
      "回復〔修復〕させる〔する〕",
      "買う〔持つ〕余裕がある",
      "衝突〔墜落〕する〔させる〕"
    ],
    "answer": 0,
    "example": "I hope to retire when I am 65.",
    "jp": "私は65歳で退職したいと思っている。"
  },
  {
    "no": 646,
    "word": "dismiss",
    "choices": [
      "満たす",
      "高める",
      "退ける",
      "占める"
    ],
    "answer": 2,
    "example": "He dismissed his daughter's tutor.",
    "jp": "彼は娘の家庭教師を解雇した。"
  },
  {
    "no": 647,
    "word": "doubtful",
    "choices": [
      "心配して",
      "移動式の",
      "疑わしい",
      "原子力の"
    ],
    "answer": 2,
    "example": "It is doubtful that they will arrive on time.",
    "jp": "彼らが時間通りに到着するかは疑わしい。"
  },
  {
    "no": 648,
    "word": "anxious",
    "choices": [
      "無作為の",
      "心配して",
      "疑わしい",
      "ばかげた"
    ],
    "answer": 1,
    "example": "I am really anxious about my test results.",
    "jp": "私はテストの結果が本当に心配だ。"
  },
  {
    "no": 649,
    "word": "leadership",
    "choices": [
      "リーダーシップ",
      "利用できること",
      "犯罪者、犯罪の",
      "返金、払い戻し"
    ],
    "answer": 0,
    "example": "He showed great leadership.",
    "jp": "彼は素晴らしいリーダーシップを発揮した。"
  },
  {
    "no": 650,
    "word": "outdoor",
    "choices": [
      "手〔体〕を使う",
      "罪悪感を覚えて",
      "屋外のオクガイ",
      "混成の、混成物"
    ],
    "answer": 2,
    "example": "I enjoy all outdoor activities.",
    "jp": "私は野外活動全般を楽しんでいます。"
  },
  {
    "no": 651,
    "word": "suitable",
    "choices": [
      "異質な",
      "適切な",
      "親切な",
      "安全な"
    ],
    "answer": 1,
    "example": "Some computer games are not suitable for small children.",
    "jp": "コンピューターゲームの一部は小さい子供には適切ではない。"
  },
  {
    "no": 652,
    "word": "proper",
    "choices": [
      "奇妙な",
      "適切な",
      "主要な",
      "裕福な"
    ],
    "answer": 1,
    "example": "After graduation, he started his first proper job.",
    "jp": "卒業後，彼は初めてまともな仕事に就いた。"
  },
  {
    "no": 653,
    "word": "appropriate",
    "choices": [
      "まっすぐな、まっすぐに",
      "具体的な、コンクリート",
      "海の、海兵隊ヘイタイ",
      "適切なトクテイヒトジョウキョウ"
    ],
    "answer": 3,
    "example": "We can take the appropriate action if we have time for preparation.",
    "jp": "準備する時間があれば，私たちは適切な行動を取ることができる。"
  },
  {
    "no": 654,
    "word": "soil",
    "choices": [
      "省",
      "軸",
      "骨",
      "土"
    ],
    "answer": 3,
    "example": "Early civilizations lived near rivers, where the soil is very fertile.",
    "jp": "初期の文明は川の近くに住んでいた。川の近くは土壌が非常に肥沃である。"
  },
  {
    "no": 655,
    "word": "typical",
    "choices": [
      "不安定な",
      "かなりの",
      "典型的な",
      "致命的な"
    ],
    "answer": 2,
    "example": "A typical English meal contains meat, potatoes and some vegetables.",
    "jp": "典型的なイギリスの食事には肉，じゃがいも，そしていくつかの野菜が含まれている。"
  },
  {
    "no": 656,
    "word": "usual",
    "choices": [
      "疑わしい",
      "心配して",
      "無作為の",
      "いつもの"
    ],
    "answer": 3,
    "example": "I drove to work today more slowly than usual as it was snowing.",
    "jp": "今日は雪が降っていたので，職場までいつもよりゆっくり運転した。"
  },
  {
    "no": 657,
    "word": "guarantee",
    "choices": [
      "説得するコトバ",
      "保証する、保証",
      "操作する、動く",
      "予約する、蓄え"
    ],
    "answer": 1,
    "example": "We guarantee that our product will continue to work for three years.",
    "jp": "私たちの製品は3年間機能し続けることを保証します。"
  },
  {
    "no": 658,
    "word": "confirm",
    "choices": [
      "噴火する",
      "追跡する",
      "立証する",
      "克服する"
    ],
    "answer": 2,
    "example": "I would like to confirm the time of my appointment.",
    "jp": "予約の時間を確認したいのですが。"
  },
  {
    "no": 659,
    "word": "convince",
    "choices": [
      "確信〔納得〕させる",
      "寄りかかる、やせた",
      "跳ぶ、を跳び越える",
      "に感染〔伝染〕させる"
    ],
    "answer": 0,
    "example": "Her smile convinced him that she was happy.",
    "jp": "彼女のほほえみで，彼は彼女が幸せであると確信した。"
  },
  {
    "no": 660,
    "word": "persuade",
    "choices": [
      "説得するコトバ",
      "予約する、蓄え",
      "禁止する、禁止",
      "操作する、動く"
    ],
    "answer": 0,
    "example": "My sister persuaded me to go to the movie with her.",
    "jp": "妹は一緒に映画を見に行くよう私を説得した。"
  },
  {
    "no": 661,
    "word": "classify",
    "choices": [
      "分配する",
      "定義する",
      "分類する",
      "分割する"
    ],
    "answer": 2,
    "example": "We can classify books into two types; fiction and non-fiction.",
    "jp": "私たちは本を2種類に分類することができる。フィクションとノンフィクションだ。"
  },
  {
    "no": 662,
    "word": "phase",
    "choices": [
      "保護",
      "神話",
      "段階",
      "組織"
    ],
    "answer": 2,
    "example": "We are now entering a new phase of the campaign.",
    "jp": "私たちは今，キャンペーンの新しい段階に入ろうとしている。"
  },
  {
    "no": 663,
    "word": "barely",
    "choices": [
      "まったく",
      "かろうじて",
      "最近、近頃",
      "声に出して"
    ],
    "answer": 1,
    "example": "Some were highly educated. Others could barely read and write.",
    "jp": "高い教育を受けた人もいれば，かろうじて読み書きできるという人もいた。"
  },
  {
    "no": 664,
    "word": "oak",
    "choices": [
      "外国人",
      "その間",
      "喉ノド",
      "オーク"
    ],
    "answer": 3,
    "example": "There is a large oak tree with lots of acorns in the park.",
    "jp": "その公園にはたくさんのどんぐりのついた，大きなオークの木がある。"
  },
  {
    "no": 665,
    "word": "phenomenon",
    "choices": [
      "奴隷",
      "現象",
      "不足",
      "補足"
    ],
    "answer": 1,
    "example": "The Gulf Stream is a natural phenomenon that brings a warm climate to Europe.",
    "jp": "メキシコ湾流はヨーロッパに温暖な気候をもたらす自然現象である。"
  },
  {
    "no": 666,
    "word": "rare",
    "choices": [
      "知的な、知識人",
      "混成の、混成物",
      "屋外のオクガイ",
      "まれな、珍しい"
    ],
    "answer": 3,
    "example": "This book is very rare as it is a first edition.",
    "jp": "この本は初版本なのでとても珍しい。"
  },
  {
    "no": 667,
    "word": "kingdom",
    "choices": [
      "王国",
      "雑誌",
      "法廷",
      "好み"
    ],
    "answer": 0,
    "example": "The athlete represents the Kingdom of Thailand.",
    "jp": "その選手は，タイ王国の代表選手だ。"
  },
  {
    "no": 668,
    "word": "largely",
    "choices": [
      "ひょっとすると",
      "おおよそ、約",
      "そうでなければ",
      "ほとんど、主に"
    ],
    "answer": 3,
    "example": "I passed the entrance exam largely thanks to the help of my teachers.",
    "jp": "主に先生方の助けのおかげで私は入試に合格できた。"
  },
  {
    "no": 669,
    "word": "mystery",
    "choices": [
      "干ばつ",
      "召使い",
      "不思議",
      "バレエ"
    ],
    "answer": 2,
    "example": "The detective solved the mystery.",
    "jp": "探偵はその謎を解明した。"
  },
  {
    "no": 670,
    "word": "exhibit",
    "choices": [
      "発表する",
      "位置する",
      "展示する",
      "妨害する"
    ],
    "answer": 2,
    "example": "Flies exhibit varied behaviors when exposed to light.",
    "jp": "ハエは光にさらされるとさまざまな行動を示す。"
  },
  {
    "no": 671,
    "word": "location",
    "choices": [
      "王国",
      "誤り",
      "場所",
      "予算"
    ],
    "answer": 2,
    "example": "Our stores can be found in a lot of different locations around the country.",
    "jp": "私たちの店は，国内のさまざまな場所にある。"
  },
  {
    "no": 672,
    "word": "derive",
    "choices": [
      "確信〔納得〕させる",
      "寄りかかる、やせた",
      "由来する、を引き出す",
      "に感染〔伝染〕させる"
    ],
    "answer": 2,
    "example": "This word is derived from Latin.",
    "jp": "この単語はラテン語に由来する。"
  },
  {
    "no": 673,
    "word": "internal",
    "choices": [
      "多数の",
      "内部の",
      "視覚の",
      "感覚の"
    ],
    "answer": 1,
    "example": "The car crash caused damage to some of his internal organs.",
    "jp": "彼は自動車事故で内臓の一部に怪我を負った。"
  },
  {
    "no": 674,
    "word": "alarm",
    "choices": [
      "大臣",
      "処方",
      "手順",
      "恐れ"
    ],
    "answer": 3,
    "example": "My alarm clock rings at 6:30 every morning.",
    "jp": "私の目覚まし時計は毎朝6時半に鳴る。"
  },
  {
    "no": 675,
    "word": "mass",
    "choices": [
      "学問分野",
      "固定観念",
      "かたまり",
      "森林伐採"
    ],
    "answer": 2,
    "example": "The 1950's are said to have been an era of mass production in Japan.",
    "jp": "1950年代は日本における大量生産の時代だったと言われている。"
  },
  {
    "no": 676,
    "word": "numerous",
    "choices": [
      "多数の",
      "怒って",
      "見える",
      "ひどい"
    ],
    "answer": 0,
    "example": "Our journey finally started after numerous delays.",
    "jp": "私たちの旅は何度も遅れてようやく始まった。"
  },
  {
    "no": 677,
    "word": "mainly",
    "choices": [
      "部分的に",
      "主として",
      "おおよそ",
      "まったく"
    ],
    "answer": 1,
    "example": "I mainly spend my day studying for the exam.",
    "jp": "私は主に試験のための勉強をして１日を過ごしている。"
  },
  {
    "no": 678,
    "word": "sudden",
    "choices": [
      "激しい",
      "突然の",
      "空腹の",
      "感覚の"
    ],
    "answer": 1,
    "example": "There was a sudden noise that surprised everyone.",
    "jp": "突然の騒音に皆が驚いた。"
  },
  {
    "no": 679,
    "word": "availability",
    "choices": [
      "読み書きの能力",
      "リーダーシップ",
      "犯罪者、犯罪の",
      "利用できること"
    ],
    "answer": 3,
    "example": "The city prospered due to the availability of natural resources.",
    "jp": "天然資源が手に入ることによってその都市は栄えた。"
  },
  {
    "no": 680,
    "word": "deforestation",
    "choices": [
      "構成要素",
      "家庭教師",
      "かたまり",
      "森林伐採"
    ],
    "answer": 3,
    "example": "The deforestation of the Amazon is causing a lot of environmental damage.",
    "jp": "アマゾンの森林伐採は多くの環境被害を引き起こしている。"
  },
  {
    "no": 681,
    "word": "hungry",
    "choices": [
      "優しい",
      "大きい",
      "激しい",
      "空腹の"
    ],
    "answer": 3,
    "example": "I was so hungry when I got home.",
    "jp": "家に帰った時，とてもお腹が空いていた。"
  },
  {
    "no": 682,
    "word": "starve",
    "choices": [
      "餓死する、飢える",
      "犠牲にする、犠牲",
      "改革〔改善〕する",
      "分ける、分裂する"
    ],
    "answer": 0,
    "example": "People are surprised to hear about starving children in Japan.",
    "jp": "日本の飢餓に苦しむ子供たちのことを聞くと，人々は驚く。"
  },
  {
    "no": 683,
    "word": "storage",
    "choices": [
      "暴力",
      "大学",
      "保護",
      "保管"
    ],
    "answer": 3,
    "example": "Our house has a lot of storage space.",
    "jp": "私たちの家には保管場所がたくさんある。"
  },
  {
    "no": 684,
    "word": "obey",
    "choices": [
      "さらす",
      "高める",
      "つかむ",
      "に従う"
    ],
    "answer": 3,
    "example": "If you obey the rules, you won't have any problems.",
    "jp": "ルールに従えば問題はないだろう。"
  },
  {
    "no": 685,
    "word": "drought",
    "choices": [
      "類人猿",
      "干ばつ",
      "作り話",
      "喉ノド"
    ],
    "answer": 1,
    "example": "The drought caused a lot of damage in that area.",
    "jp": "干ばつはその地域に大きな損害をもたらした。"
  },
  {
    "no": 686,
    "word": "illness",
    "choices": [
      "病気",
      "小屋",
      "窃盗",
      "好み"
    ],
    "answer": 0,
    "example": "He missed a couple of days' work because of an illness.",
    "jp": "彼は病気で2，3日仕事を休んだ。"
  },
  {
    "no": 687,
    "word": "terrible",
    "choices": [
      "つらい",
      "多数の",
      "見える",
      "ひどい"
    ],
    "answer": 3,
    "example": "It was a terrible movie and I left before it ended.",
    "jp": "それはひどい映画だったので私は終わる前に出てしまった。"
  },
  {
    "no": 688,
    "word": "frighten",
    "choices": [
      "動揺させる",
      "怖がらせる",
      "満足させる",
      "受け入れる"
    ],
    "answer": 1,
    "example": "My sister is frightened of dogs.",
    "jp": "私の妹は犬が怖い。"
  },
  {
    "no": 689,
    "word": "bloom",
    "choices": [
      "焼く",
      "同意",
      "咲く",
      "積む"
    ],
    "answer": 2,
    "example": "In spring, the cherry trees all bloom.",
    "jp": "春になると桜の木が一斉に開花する。"
  },
  {
    "no": 690,
    "word": "acid",
    "choices": [
      "［複］指示",
      "戦略、方策",
      "酸、酸性の",
      "アルコール"
    ],
    "answer": 2,
    "example": "Fruits like oranges and lemons contain a lot of citric acid.",
    "jp": "オレンジやレモンのような果物はクエン酸をたくさん含んでいる。"
  },
  {
    "no": 691,
    "word": "upset",
    "choices": [
      "動揺させる",
      "満足させる",
      "怖がらせる",
      "受け入れる"
    ],
    "answer": 0,
    "example": "The baby got upset when he saw the cat.",
    "jp": "赤ちゃんは猫を見てうろたえた。"
  },
  {
    "no": 692,
    "word": "disturb",
    "choices": [
      "消化する",
      "妨害する",
      "延期する",
      "に値する"
    ],
    "answer": 1,
    "example": "I am sorry to disturb you, but could you tell me the time?",
    "jp": "お邪魔してすみませんが，時間を教えていただけますか。"
  },
  {
    "no": 693,
    "word": "interfere",
    "choices": [
      "じっと見る",
      "興奮させる",
      "満足させる",
      "妨げとなる"
    ],
    "answer": 3,
    "example": "I don't want you to interfere with my plans.",
    "jp": "あなたに私の計画を邪魔してほしくない。"
  },
  {
    "no": 694,
    "word": "interrupt",
    "choices": [
      "繰り返す",
      "ささげる",
      "捕らえる",
      "さえぎる"
    ],
    "answer": 3,
    "example": "The student interrupted the lesson when he entered the room late.",
    "jp": "その生徒は遅刻して部屋に入ってきて授業を中断させた。"
  },
  {
    "no": 695,
    "word": "stomach",
    "choices": [
      "毒",
      "骨",
      "胃",
      "跡"
    ],
    "answer": 2,
    "example": "I ate something bad and now I have an upset stomach.",
    "jp": "何か悪いものを食べて，今お腹の調子が悪い。"
  },
  {
    "no": 696,
    "word": "digest",
    "choices": [
      "把握する",
      "消化する",
      "解釈する",
      "妨害する"
    ],
    "answer": 1,
    "example": "Some foods are easier to digest than others.",
    "jp": "他の食べ物よりも消化しやすい食べ物もある。"
  },
  {
    "no": 697,
    "word": "appetite",
    "choices": [
      "食欲",
      "変異",
      "独占",
      "建築"
    ],
    "answer": 0,
    "example": "He has a healthy appetite.",
    "jp": "彼は食欲旺盛です。"
  },
  {
    "no": 698,
    "word": "throat",
    "choices": [
      "仕組み",
      "喉ノド",
      "招待客",
      "しっぽ"
    ],
    "answer": 1,
    "example": "The cold gave me a really bad sore throat.",
    "jp": "風邪のせいで，ひどい喉の痛みがあった。"
  },
  {
    "no": 699,
    "word": "sharp",
    "choices": [
      "薄い",
      "鋭い",
      "浅い",
      "前の"
    ],
    "answer": 1,
    "example": "There has been a sharp increase in the price of daily foods recently.",
    "jp": "最近，日常食品の価格が急上昇している。"
  },
  {
    "no": 700,
    "word": "painful",
    "choices": [
      "農業の",
      "つらい",
      "実際の",
      "国内の"
    ],
    "answer": 1,
    "example": "My leg is so painful that I can't walk.",
    "jp": "足があまりに痛くて歩けない。"
  },
  {
    "no": 701,
    "word": "sore",
    "choices": [
      "痛い",
      "浅い",
      "前の",
      "薄い"
    ],
    "answer": 0,
    "example": "After climbing the mountain, my legs felt really sore the next day.",
    "jp": "山に登った後，翌日は足が本当に痛かった。"
  },
  {
    "no": 702,
    "word": "permanently",
    "choices": [
      "正確に",
      "非常に",
      "永久に",
      "同様に"
    ],
    "answer": 2,
    "example": "He has decided to move to Japan permanently.",
    "jp": "彼は日本に永住することを決めた。"
  },
  {
    "no": 703,
    "word": "antibiotic",
    "choices": [
      "風味、に風味をつける",
      "[複]、抗生物質フク",
      "専門知識、専門的意見",
      "製造業者〔メーカー〕"
    ],
    "answer": 1,
    "example": "The doctor gave him some antibiotics.",
    "jp": "医者は彼に抗生物質を投与した。"
  },
  {
    "no": 704,
    "word": "prescription",
    "choices": [
      "保管",
      "正義",
      "処方",
      "境界"
    ],
    "answer": 2,
    "example": "The doctor gave me a prescription for some medicine for my headaches.",
    "jp": "その医師は頭痛の薬の処方箋をくれた。"
  },
  {
    "no": 705,
    "word": "widespread",
    "choices": [
      "広範囲にわたる",
      "屋外のオクガイ",
      "混成の、混成物",
      "罪悪感を覚えて"
    ],
    "answer": 0,
    "example": "The typhoon caused widespread damage.",
    "jp": "その台風は広範囲にわたる被害をもたらした。"
  },
  {
    "no": 706,
    "word": "myth",
    "choices": [
      "火山",
      "仮説",
      "神話",
      "福祉"
    ],
    "answer": 2,
    "example": "A common myth is that people use only 10% of their brain.",
    "jp": "よくある俗説に，人は脳の10％しか使っていないというものがある。"
  },
  {
    "no": 707,
    "word": "fiction",
    "choices": [
      "作り話",
      "その間",
      "招待客",
      "犠牲者"
    ],
    "answer": 0,
    "example": "Most people read less fiction as they get older.",
    "jp": "ほとんどの人は，年を取るにつれて小説を読まなくなる。"
  },
  {
    "no": 708,
    "word": "tale",
    "choices": [
      "話、物語",
      "構成要素",
      "手がかり",
      "学問分野"
    ],
    "answer": 0,
    "example": "Children from all countries love to hear fairy tales.",
    "jp": "どの国の子供たちもおとぎ話を聞くのが大好きだ。"
  },
  {
    "no": 709,
    "word": "plot",
    "choices": [
      "毒",
      "筋",
      "土",
      "性"
    ],
    "answer": 1,
    "example": "The plot of the movie was OK, but the visual effects were fantastic.",
    "jp": "その映画の筋書きはまあまあだったが，視覚効果は素晴らしかった。"
  },
  {
    "no": 710,
    "word": "symptom",
    "choices": [
      "取引",
      "人気",
      "崇拝",
      "症状"
    ],
    "answer": 3,
    "example": "The symptoms of influenza and COVID-19 are very similar.",
    "jp": "インフルエンザと新型コロナウイルスの症状はよく似ている。"
  },
  {
    "no": 711,
    "word": "comfort",
    "choices": [
      "奨学金",
      "すき間",
      "ウェブ",
      "快適さ"
    ],
    "answer": 3,
    "example": "We tried to comfort the woman over the sad loss of her dog.",
    "jp": "私たちは愛犬との悲しい別れを乗り越えられるようにその女性を慰めようとした。"
  },
  {
    "no": 712,
    "word": "closet",
    "choices": [
      "正反対の人〔物事〕",
      "中毒者、中毒である",
      "戸棚、クローゼット",
      "散らかっている状態"
    ],
    "answer": 2,
    "example": "I put my clothes into the closet.",
    "jp": "私は服をクローゼットにしまった。"
  },
  {
    "no": 713,
    "word": "cabinet",
    "choices": [
      "連続",
      "要素",
      "議会",
      "戸棚"
    ],
    "answer": 3,
    "example": "We keep all our glasses in a small cabinet on the wall.",
    "jp": "グラスはすべて壁側の小さな戸棚にしまっている。"
  },
  {
    "no": 714,
    "word": "pack",
    "choices": [
      "滑る、間違い",
      "よさを認める",
      "詰める、1箱",
      "ちらりと見る"
    ],
    "answer": 2,
    "example": "I have packed my suitcase ready for my trip.",
    "jp": "旅行のためにスーツケースに荷物を詰め込んだ。"
  },
  {
    "no": 715,
    "word": "possibly",
    "choices": [
      "そうでなければ",
      "おおよそ、約",
      "ひょっとすると",
      "ほとんど、主に"
    ],
    "answer": 2,
    "example": "Could you possibly help me complete this form? ",
    "jp": "よろしければこの書類の記入を手伝っていただけますか。"
  },
  {
    "no": 716,
    "word": "somehow",
    "choices": [
      "最近、近頃",
      "おおよそ、約",
      "なんとかして",
      "そうでなければ"
    ],
    "answer": 2,
    "example": "I have to get to the airport somehow.",
    "jp": "どうにかして空港に行かなければならない。"
  },
  {
    "no": 717,
    "word": "declare",
    "choices": [
      "宣言する",
      "把握する",
      "競争する",
      "繁栄する"
    ],
    "answer": 0,
    "example": "The president declared that the war was over.",
    "jp": "大統領は戦争は終わったと宣言した。"
  },
  {
    "no": 718,
    "word": "announce",
    "choices": [
      "競争する",
      "抵抗する",
      "発表する",
      "許可する"
    ],
    "answer": 2,
    "example": "The school announced that there would be a new principal next year.",
    "jp": "学校は来年新しい校長が来ると発表した。"
  },
  {
    "no": 719,
    "word": "talented",
    "choices": [
      "疑わしい",
      "独立した",
      "才能ある",
      "いつもの"
    ],
    "answer": 2,
    "example": "He is a very talented artist.",
    "jp": "彼はとても才能のある芸術家だ。"
  },
  {
    "no": 720,
    "word": "superior",
    "choices": [
      "より優れた",
      "関連がある",
      "太りすぎの",
      "免疫のある"
    ],
    "answer": 0,
    "example": "These shoes are far superior to those in quality.",
    "jp": "この靴はあの靴よりも品質がはるかに優れている。"
  },
  {
    "no": 721,
    "word": "straight",
    "choices": [
      "具体的な、コンクリート",
      "まっすぐな、まっすぐに",
      "全体的な、全体的に",
      "海の、海兵隊ヘイタイ"
    ],
    "answer": 1,
    "example": "Draw a straight line between the two circles.",
    "jp": "２つの円の間に直線を１本引いてください。"
  },
  {
    "no": 722,
    "word": "frank",
    "choices": [
      "正確な",
      "率直な",
      "奇妙な",
      "異質な"
    ],
    "answer": 1,
    "example": "To be frank, I do not want to leave school.",
    "jp": "率直に言うと，私は学校を辞めたくない。"
  },
  {
    "no": 723,
    "word": "aviation",
    "choices": [
      "保護",
      "飛行",
      "障害",
      "自信"
    ],
    "answer": 1,
    "example": "I dream of being an aviation engineer and designing new aircraft.",
    "jp": "私は航空技師になり，新しい飛行機を設計するのを夢見ている。"
  },
  {
    "no": 724,
    "word": "lab",
    "choices": [
      "オーク",
      "実験室",
      "しっぽ",
      "招待客"
    ],
    "answer": 1,
    "example": "Our college has special labs for the science majors.",
    "jp": "私たちの大学には科学専攻学生のための特別な研究室がある。"
  },
  {
    "no": 725,
    "word": "institute",
    "choices": [
      "建築",
      "大学",
      "法廷",
      "大臣"
    ],
    "answer": 1,
    "example": "Our research institute is funded by the government.",
    "jp": "私たちの研究所は政府から資金援助を受けている。"
  },
  {
    "no": 726,
    "word": "institution",
    "choices": [
      "機会",
      "機関",
      "力学",
      "運動"
    ],
    "answer": 1,
    "example": "He works for an educational institution which helps children with learning difficulties.",
    "jp": "彼は学習困難な子供たちを支援する教育機関で働いている。"
  },
  {
    "no": 727,
    "word": "spot",
    "choices": [
      "点",
      "句",
      "量",
      "舌"
    ],
    "answer": 0,
    "example": "He spotted the bird easily among the trees.",
    "jp": "彼は木々の間から簡単にその鳥を見つけた。"
  },
  {
    "no": 728,
    "word": "dash",
    "choices": [
      "受け入れる",
      "急いで行く",
      "興奮させる",
      "嫌う、嫌悪"
    ],
    "answer": 1,
    "example": "He dashed across the street to join his friends.",
    "jp": "彼は友人と合流しようと通りを急いで横切った。"
  },
  {
    "no": 729,
    "word": "ethnic",
    "choices": [
      "民族の、民族的な",
      "まったく異なった",
      "不足して、乏しい",
      "まれな、珍しい"
    ],
    "answer": 0,
    "example": "The mountains of northern Thailand are home to many ethnic groups.",
    "jp": "タイ北部の山岳地帯には多くの民族集団が住んでいる。"
  },
  {
    "no": 730,
    "word": "tribe",
    "choices": [
      "部族、種族",
      "戦略、方策",
      "空間、小室",
      "範疇、部類"
    ],
    "answer": 0,
    "example": "I want to know more about the tribes of North America.",
    "jp": "北アメリカの部族についてもっと知りたい。"
  },
  {
    "no": 731,
    "word": "precisely",
    "choices": [
      "徐々に",
      "正確に",
      "永久に",
      "自由に"
    ],
    "answer": 1,
    "example": "I will meet you at precisely 12 o'clock.",
    "jp": "12時ちょうどに会いましょう。"
  },
  {
    "no": 732,
    "word": "exact",
    "choices": [
      "親切な",
      "正確な",
      "率直な",
      "複雑な"
    ],
    "answer": 1,
    "example": "We need the exact measurements.",
    "jp": "正確な寸法が必要だ。"
  },
  {
    "no": 733,
    "word": "accurate",
    "choices": [
      "敏感な",
      "率直な",
      "壮大な",
      "正確な"
    ],
    "answer": 3,
    "example": "He made a fairly accurate map of the way to his home.",
    "jp": "彼は自宅までの道のりのかなり正確な地図を作った。"
  },
  {
    "no": 734,
    "word": "military",
    "choices": [
      "好奇心の強い",
      "軍隊の、軍隊",
      "敵意を持った",
      "非常に優れた"
    ],
    "answer": 1,
    "example": "The United States has military bases in many countries.",
    "jp": "アメリカは多くの国に軍隊の基地を持っている。"
  },
  {
    "no": 735,
    "word": "marine",
    "choices": [
      "間違っている、偽の",
      "食べることのできる",
      "落ち着いた、静まる",
      "海の、海兵隊ヘイタイ"
    ],
    "answer": 3,
    "example": "Global warming affects the habitats of marine animals.",
    "jp": "地球温暖化は海洋動物の生息地に影響を与える。"
  },
  {
    "no": 736,
    "word": "endanger",
    "choices": [
      "より重要である",
      "危険にさらすタ",
      "いらいらさせる",
      "噛む、噛むこと"
    ],
    "answer": 1,
    "example": "Man's actions have endangered many species of animals.",
    "jp": "人間の行為が多くの動物種を絶滅の危機にさらしている。"
  },
  {
    "no": 737,
    "word": "fierce",
    "choices": [
      "大きい",
      "激しい",
      "突然の",
      "国内の"
    ],
    "answer": 1,
    "example": "Reports say that there is fierce fighting occurring near the government offices.",
    "jp": "報道によると官庁の近くで激しい戦闘が起きている。"
  },
  {
    "no": 738,
    "word": "earthquake",
    "choices": [
      "肝臓",
      "地震",
      "老化",
      "連続"
    ],
    "answer": 1,
    "example": "This area had another earthquake last night.",
    "jp": "この地域では昨夜もまた地震があった。"
  },
  {
    "no": 739,
    "word": "volcano",
    "choices": [
      "仮説",
      "火山",
      "現象",
      "人気"
    ],
    "answer": 1,
    "example": "Mauna Loa is one of the largest active volcanoes in the world.",
    "jp": "マウナ・ロアは世界最大の活火山の１つだ。"
  },
  {
    "no": 740,
    "word": "erupt",
    "choices": [
      "抵抗する",
      "噴火する",
      "配達する",
      "習得する"
    ],
    "answer": 1,
    "example": "A volcano in Iceland has erupted again this morning.",
    "jp": "今朝，アイスランドの火山が再び噴火した。"
  },
  {
    "no": 741,
    "word": "collapse",
    "choices": [
      "崩壊",
      "機関",
      "保護",
      "化粧"
    ],
    "answer": 0,
    "example": "Many buildings collapsed in the earthquake.",
    "jp": "この地震で多くの建物が倒壊した。"
  },
  {
    "no": 742,
    "word": "extinction",
    "choices": [
      "交流",
      "症状",
      "連続",
      "絶滅"
    ],
    "answer": 3,
    "example": "Climate change is causing the extinction of many kinds of animals.",
    "jp": "気候変動は多くの種類の動物の絶滅を引き起こしている。"
  },
  {
    "no": 743,
    "word": "chamber",
    "choices": [
      "貸し付け金",
      "部族、種族",
      "空間、小室",
      "［複］指示"
    ],
    "answer": 2,
    "example": "The heart consists of four chambers.",
    "jp": "心臓は４つの小室で構成されている。"
  },
  {
    "no": 744,
    "word": "cabin",
    "choices": [
      "抗議",
      "特性",
      "小屋",
      "予算"
    ],
    "answer": 2,
    "example": "We stayed at a log cabin that night.",
    "jp": "私たちはその夜，丸太小屋に泊まった。"
  },
  {
    "no": 745,
    "word": "visual",
    "choices": [
      "大きい",
      "視覚の",
      "競争の",
      "多数の"
    ],
    "answer": 1,
    "example": "The Internet provides us with many visual images of the world.",
    "jp": "インターネットは私たちに世界の多くの視覚映像を与えてくれる。"
  },
  {
    "no": 746,
    "word": "motion",
    "choices": [
      "崇拝",
      "運命",
      "正義",
      "運動"
    ],
    "answer": 3,
    "example": "He made some quick motions with his hands.",
    "jp": "彼は両手で素早い動きをした。"
  },
  {
    "no": 747,
    "word": "frame",
    "choices": [
      "舌",
      "筋",
      "枠",
      "胃"
    ],
    "answer": 2,
    "example": "He put his painting in a beautiful frame.",
    "jp": "彼は絵を美しい額に入れた。"
  },
  {
    "no": 748,
    "word": "crash",
    "choices": [
      "買う〔持つ〕余裕がある",
      "退職〔引退〕するテイネン",
      "衝突〔墜落〕する〔させる〕",
      "回復〔修復〕させる〔する〕"
    ],
    "answer": 2,
    "example": "The car crashed into the wall of the house.",
    "jp": "車は家の壁に衝突した。"
  },
  {
    "no": 749,
    "word": "trigger",
    "choices": [
      "疲れ果てさせる",
      "危険にさらすタ",
      "噛む、噛むこと",
      "きっかけになる"
    ],
    "answer": 3,
    "example": "The pollen from cedar trees can trigger an allergic reaction in many people.",
    "jp": "杉の木の花粉は多くの人にアレルギー反応を引き起こす可能性がある。"
  },
  {
    "no": 750,
    "word": "clue",
    "choices": [
      "手がかり",
      "かたまり",
      "固定観念",
      "ことわざ"
    ],
    "answer": 0,
    "example": "By adding all the clues together you can solve the puzzle.",
    "jp": "すべてのヒントを足し合わせるとパズルが解ける。"
  },
  {
    "no": 751,
    "word": "organ",
    "choices": [
      "器官、臓器",
      "酸、酸性の",
      "部族、種族",
      "器具デンキ"
    ],
    "answer": 0,
    "example": "I decided to become an organ donor when I die.",
    "jp": "私は死んだら臓器提供者になろうと決めた。"
  },
  {
    "no": 752,
    "word": "tissue",
    "choices": [
      "組織",
      "現象",
      "借金",
      "割合"
    ],
    "answer": 0,
    "example": "Skin tissue does not completely heal after a serious burn.",
    "jp": "大やけどの後，皮膚組織は完全には治らない。"
  },
  {
    "no": 753,
    "word": "transplant",
    "choices": [
      "移植する",
      "解釈する",
      "刺激する",
      "配達する"
    ],
    "answer": 0,
    "example": "My uncle had a heart transplant last year.",
    "jp": "私のおじは昨年心臓移植を受けた。"
  },
  {
    "no": 754,
    "word": "dozen",
    "choices": [
      "哺乳動物、哺乳類",
      "ダース〔12個〕",
      "契約、を契約する",
      "種類、を分類する"
    ],
    "answer": 1,
    "example": "I bought half a dozen apples at the store.",
    "jp": "私は店で半ダースのリンゴを買った。"
  },
  {
    "no": 755,
    "word": "load",
    "choices": [
      "割く",
      "祝う",
      "囲む",
      "積む"
    ],
    "answer": 3,
    "example": "We loaded all our furniture onto the truck.",
    "jp": "私たちはトラックにすべての家具を積み込んだ。"
  },
  {
    "no": 756,
    "word": "compound",
    "choices": [
      "召使い",
      "バレエ",
      "快適さ",
      "混合物"
    ],
    "answer": 3,
    "example": "Scientists are continually finding new chemical compounds.",
    "jp": "科学者たちは絶えず新しい化合物を発見している。"
  },
  {
    "no": 757,
    "word": "hybrid",
    "choices": [
      "屋外のオクガイ",
      "罪悪感を覚えて",
      "手〔体〕を使う",
      "混成の、混成物"
    ],
    "answer": 3,
    "example": "The new government campaign encourages people to buy hybrid cars.",
    "jp": "新しい政府のキャンペーンは人々にハイブリッド車の購入を奨励している。"
  },
  {
    "no": 758,
    "word": "permit",
    "choices": [
      "許可する",
      "妨害する",
      "鎮圧する",
      "分類する"
    ],
    "answer": 0,
    "example": "Smoking is not permitted in this building.",
    "jp": "この建物では喫煙は許可されていない。"
  },
  {
    "no": 759,
    "word": "ban",
    "choices": [
      "侮辱する、侮辱",
      "禁止する、禁止",
      "説得するコトバ",
      "予約する、蓄え"
    ],
    "answer": 1,
    "example": "The school tried to ban smartphones in the classroom.",
    "jp": "学校は教室でのスマートフォンを禁止しようとした。"
  },
  {
    "no": 760,
    "word": "prohibit",
    "choices": [
      "追跡する",
      "禁止する",
      "延長する",
      "把握する"
    ],
    "answer": 1,
    "example": "Bringing dairy or meat products into the country is prohibited.",
    "jp": "その国への乳製品や肉製品の持ち込みは禁止されている。"
  },
  {
    "no": 761,
    "word": "excellent",
    "choices": [
      "非常に優れた",
      "好奇心の強い",
      "敵意を持った",
      "軍隊の、軍隊"
    ],
    "answer": 0,
    "example": "I got excellent grades in my end-of-year tests.",
    "jp": "私は学年末テストで非常に優れた成績をとった。"
  },
  {
    "no": 762,
    "word": "detect",
    "choices": [
      "検知する",
      "追跡する",
      "位置する",
      "移植する"
    ],
    "answer": 0,
    "example": "The earthquake was so small that it was difficult to detect.",
    "jp": "その地震はとても小さかったので，感知するのは難しかった。"
  },
  {
    "no": 763,
    "word": "expose",
    "choices": [
      "占める",
      "さらす",
      "つかむ",
      "高める"
    ],
    "answer": 1,
    "example": "The garden is exposed to the sun all day.",
    "jp": "庭は一日中日光にさらされている。"
  },
  {
    "no": 764,
    "word": "sensitive",
    "choices": [
      "寛大な",
      "敏感な",
      "複雑な",
      "異質な"
    ],
    "answer": 1,
    "example": "I have very sensitive skin, so I must be careful on sunny days.",
    "jp": "私は肌がとても敏感なので，晴れの日には気をつけなければならない。"
  },
  {
    "no": 765,
    "word": "roughly",
    "choices": [
      "主として",
      "おおよそ",
      "部分的に",
      "まったく"
    ],
    "answer": 1,
    "example": "It will take me roughly two hours to finish the job.",
    "jp": "その仕事を終えるのにおおよそ2時間かかるだろう。"
  },
  {
    "no": 766,
    "word": "approximately",
    "choices": [
      "おおよそ、約",
      "ほとんど、主に",
      "なんとかして",
      "かろうじて"
    ],
    "answer": 0,
    "example": "There were approximately 25 people at the meeting.",
    "jp": "ミーティングには約25人が参加した。"
  },
  {
    "no": 767,
    "word": "nervous",
    "choices": [
      "多数の",
      "農業の",
      "神経の",
      "怒って"
    ],
    "answer": 2,
    "example": "He was feeling nervous before the important job interview.",
    "jp": "彼は大事な採用面接を前に緊張していた。"
  },
  {
    "no": 768,
    "word": "devote",
    "choices": [
      "充てる",
      "に従う",
      "満たす",
      "退ける"
    ],
    "answer": 0,
    "example": "Since he stopped working, he has devoted his time to his hobbies.",
    "jp": "仕事をやめてから，彼は趣味に時間を注いでいる。"
  },
  {
    "no": 769,
    "word": "procedure",
    "choices": [
      "症状",
      "雑誌",
      "手順",
      "化粧"
    ],
    "answer": 2,
    "example": "Please follow the official procedure to apply for the position.",
    "jp": "正式な手続きに従ってその職に応募してください。"
  },
  {
    "no": 770,
    "word": "sensory",
    "choices": [
      "有機の",
      "突然の",
      "見える",
      "感覚の"
    ],
    "answer": 3,
    "example": "I am interested in how the brain processes sensory information.",
    "jp": "私は脳がどのように感覚情報を処理するかに興味がある。"
  },
  {
    "no": 771,
    "word": "data",
    "choices": [
      "目的、目指す",
      "霊長類の動物",
      "10代の若者",
      "情報、データ"
    ],
    "answer": 3,
    "example": "We need a powerful computer to analyze all this data.",
    "jp": "このデータをすべて分析するには，高性能なコンピューターが必要だ。"
  },
  {
    "no": 772,
    "word": "command",
    "choices": [
      "命令",
      "差別",
      "取引",
      "運命"
    ],
    "answer": 0,
    "example": "The scientist gave the robot some commands to complete simple tasks.",
    "jp": "科学者はロボットに簡単な仕事を完了させる命令を出した。"
  },
  {
    "no": 773,
    "word": "ideal",
    "choices": [
      "効率的な",
      "基本的な",
      "理想的な",
      "根本的な"
    ],
    "answer": 2,
    "example": "The park is an ideal place for families with small children to visit.",
    "jp": "その公園は小さな子供連れの家族が訪れるのに理想的な場所だ。"
  },
  {
    "no": 774,
    "word": "reproduce",
    "choices": [
      "展示する",
      "再生する",
      "保護する",
      "区別する"
    ],
    "answer": 1,
    "example": "All creatures have found a way to reproduce in order to survive.",
    "jp": "すべての生き物は，生き残るために繁殖する方法を見つけてきた。"
  },
  {
    "no": 775,
    "word": "impose",
    "choices": [
      "笑う",
      "咲く",
      "焼く",
      "課す"
    ],
    "answer": 3,
    "example": "The local government imposes a fine on anybody who smokes on the street.",
    "jp": "その地方自治体はすべての路上喫煙者に罰金を課している。"
  },
  {
    "no": 776,
    "word": "violence",
    "choices": [
      "境界",
      "手順",
      "議会",
      "暴力"
    ],
    "answer": 3,
    "example": "The number of cases of domestic violence has gradually decreased in that country.",
    "jp": "その国では家庭内暴力事件の件数は徐々に減少している。"
  },
  {
    "no": 777,
    "word": "mobile",
    "choices": [
      "疑わしい",
      "才能ある",
      "移動式の",
      "無作為の"
    ],
    "answer": 2,
    "example": "Many parents let their small child play on a mobile device.",
    "jp": "多くの親が小さな子供を携帯端末で遊ばせている。"
  },
  {
    "no": 778,
    "word": "chip",
    "choices": [
      "外国人",
      "薄切り",
      "オーク",
      "実験室"
    ],
    "answer": 1,
    "example": "I really love chocolate chip cookies.",
    "jp": "私はチョコレートチップクッキーが大好きだ。"
  },
  {
    "no": 779,
    "word": "portion",
    "choices": [
      "放射",
      "境界",
      "部分",
      "窃盗"
    ],
    "answer": 2,
    "example": "He divided the cake into equal portions.",
    "jp": "彼はケーキを等しい分け前になるように分けた。"
  },
  {
    "no": 780,
    "word": "alter",
    "choices": [
      "危険にさらすタ",
      "変える、変わる",
      "噛む、噛むこと",
      "手はずを整える"
    ],
    "answer": 1,
    "example": "She altered the photograph slightly using her computer.",
    "jp": "彼女はパソコンで写真を少し変えた。"
  },
  {
    "no": 781,
    "word": "alternative",
    "choices": [
      "快適さ",
      "代わり",
      "バレエ",
      "可能性"
    ],
    "answer": 1,
    "example": "We had no alternative but to sell the house.",
    "jp": "私たちは家を売る以外の選択肢がなかった。"
  },
  {
    "no": 782,
    "word": "appreciate",
    "choices": [
      "よさを認める",
      "滑る、間違い",
      "ちらりと見る",
      "詰める、1箱"
    ],
    "answer": 0,
    "example": "I appreciate all the help that you have given me.",
    "jp": "あなたの助けのすべてに感謝しています。"
  },
  {
    "no": 783,
    "word": "grateful",
    "choices": [
      "軍隊の、軍隊",
      "感謝している",
      "敵意を持った",
      "非常に優れた"
    ],
    "answer": 1,
    "example": "I am really grateful that you offered to help me move house.",
    "jp": "引っ越しの手伝いを申し出てくれて本当に感謝している。"
  },
  {
    "no": 784,
    "word": "philosophy",
    "choices": [
      "老化",
      "予算",
      "要素",
      "哲学"
    ],
    "answer": 3,
    "example": "Much of European philosophy is based on the ideas of the ancient Greeks.",
    "jp": "ヨーロッパの哲学の多くは古代ギリシャの思想に基づいている。"
  },
  {
    "no": 785,
    "word": "pop",
    "choices": [
      "ささげる",
      "さえぎる",
      "飛び出る",
      "取り消す"
    ],
    "answer": 2,
    "example": "A picture popped up when I clicked the link.",
    "jp": "そのリンクをクリックすると写真が飛び出してきた。"
  },
  {
    "no": 786,
    "word": "domestic",
    "choices": [
      "国内の",
      "空腹の",
      "怒って",
      "ひどい"
    ],
    "answer": 0,
    "example": "Domestic tourists are still the main source of income for many areas of Japan.",
    "jp": "日本の多くの地域にとって，国内観光客はいまだに主な収入源である。"
  },
  {
    "no": 787,
    "word": "household",
    "choices": [
      "空間、小室",
      "家庭、家の",
      "アルコール",
      "範疇、部類"
    ],
    "answer": 1,
    "example": "The new law aims to aid low-income households.",
    "jp": "その新しい法律は低所得世帯の支援を目的としている。"
  },
  {
    "no": 788,
    "word": "appliance",
    "choices": [
      "家庭、家の",
      "酸、酸性の",
      "器官、臓器",
      "器具デンキ"
    ],
    "answer": 3,
    "example": "The price of household appliances has gone up recently.",
    "jp": "最近家電製品の値段が上がっている。"
  },
  {
    "no": 789,
    "word": "refrigerator",
    "choices": [
      "実験室",
      "薄切り",
      "可能性",
      "冷蔵庫"
    ],
    "answer": 3,
    "example": "Please put tomatoes in the refrigerator.",
    "jp": "トマトは冷蔵庫に入れてください。"
  },
  {
    "no": 790,
    "word": "sort",
    "choices": [
      "種類、を分類する",
      "契約、を契約する",
      "免許、を認可する",
      "ダース〔12個〕"
    ],
    "answer": 0,
    "example": "What sort of job are you looking for?",
    "jp": "どのような種類の仕事をお探しですか。"
  },
  {
    "no": 791,
    "word": "concrete",
    "choices": [
      "具体的な、コンクリート",
      "まっすぐな、まっすぐに",
      "全体的な、全体的に",
      "海の、海兵隊ヘイタイ"
    ],
    "answer": 0,
    "example": "The police have no concrete evidence that he committed the crime.",
    "jp": "警察は彼が犯罪を犯したという具体的な証拠を持っていない。"
  },
  {
    "no": 792,
    "word": "category",
    "choices": [
      "家庭、家の",
      "酸、酸性の",
      "食料雑貨店",
      "範疇、部類"
    ],
    "answer": 3,
    "example": "We divided the books into different categories.",
    "jp": "我々は本をさまざまな部類に分けた。"
  },
  {
    "no": 793,
    "word": "stuff",
    "choices": [
      "量",
      "物",
      "跡",
      "筋"
    ],
    "answer": 1,
    "example": "My room has a lot of stuff that I want to throw away.",
    "jp": "私の部屋には捨てたいものがたくさんある。"
  },
  {
    "no": 794,
    "word": "stimulate",
    "choices": [
      "立証する",
      "刺激する",
      "繁栄する",
      "競争する"
    ],
    "answer": 1,
    "example": "The smells from the kitchen stimulated my appetite.",
    "jp": "台所からの匂いが食欲を刺激した。"
  },
  {
    "no": 795,
    "word": "stir",
    "choices": [
      "備え付ける",
      "おぼれ死ぬ",
      "失望させる",
      "かき混ぜる"
    ],
    "answer": 3,
    "example": "It is a powerful movie that really stirs the emotions.",
    "jp": "それは本当に感情をかき立てる力強い映画だ。"
  },
  {
    "no": 796,
    "word": "goods",
    "choices": [
      "範疇、部類",
      "器官、臓器",
      "戦略、方策",
      "商品、物品"
    ],
    "answer": 3,
    "example": "We sell various types of electronic goods to overseas customers.",
    "jp": "私たちは海外の顧客にさまざまな種類の電子製品を販売している。"
  },
  {
    "no": 797,
    "word": "swallow",
    "choices": [
      "専念〔集中〕する",
      "餓死する、飢える",
      "位置づける、階級",
      "飲み込む、ツバメ"
    ],
    "answer": 3,
    "example": "I always find it difficult to swallow medicine.",
    "jp": "私はいつも薬を飲み込むのが難しいと思う。"
  },
  {
    "no": 798,
    "word": "possession",
    "choices": [
      "偏見",
      "～版",
      "論文",
      "所有"
    ],
    "answer": 3,
    "example": "I try to keep my valuable possessions in a safe place.",
    "jp": "貴重品は安全な場所に保管するようにしている。"
  },
  {
    "no": 799,
    "word": "whereas",
    "choices": [
      "Sもまたない",
      "一方で",
      "するところはどこでも",
      "する時はいつも"
    ],
    "answer": 1,
    "example": "I am a morning person, whereas my brother is a night owl.",
    "jp": "私は朝型ですが，兄は夜型です。"
  },
  {
    "no": 800,
    "word": "whatever",
    "choices": [
      "改革〔改善〕する",
      "犠牲にする、犠牲",
      "注射〔注入〕する",
      "することは何でも"
    ],
    "answer": 3,
    "example": "You can do whatever you want.",
    "jp": "あなたが望むことは何でもできます。"
  },
  {
    "no": 801,
    "word": "nowadays",
    "choices": [
      "完全に",
      "本当に",
      "この頃",
      "自由に"
    ],
    "answer": 2,
    "example": "Nowadays, I usually spend my time reading and sleeping.",
    "jp": "最近は本を読んだり，寝たりして過ごすことが多い。"
  },
  {
    "no": 802,
    "word": "lately",
    "choices": [
      "かろうじて",
      "最近、近頃",
      "まったく",
      "声に出して"
    ],
    "answer": 1,
    "example": "Lately I’ve been feeling very tired.",
    "jp": "最近，私はとても疲れを感じている。"
  },
  {
    "no": 803,
    "word": "architecture",
    "choices": [
      "一生",
      "条約",
      "建築",
      "法廷"
    ],
    "answer": 2,
    "example": "The architecture of London is a mix of many different styles.",
    "jp": "ロンドンの建築はさまざまなスタイルが混在している。"
  },
  {
    "no": 804,
    "word": "complicated",
    "choices": [
      "壮大な",
      "親切な",
      "肥沃な",
      "複雑な"
    ],
    "answer": 3,
    "example": "It is a really complicated problem that will take a long time to solve.",
    "jp": "それは解決には長い時間がかかる，本当に複雑な問題だ。"
  },
  {
    "no": 805,
    "word": "facility",
    "choices": [
      "現象",
      "場所",
      "誤り",
      "施設"
    ],
    "answer": 3,
    "example": "Our university has great facilities for the students to use.",
    "jp": "私たちの大学には学生が利用できる素晴らしい施設がある。"
  },
  {
    "no": 806,
    "word": "locate",
    "choices": [
      "区別する",
      "分割する",
      "刺激する",
      "位置する"
    ],
    "answer": 3,
    "example": "The tower is located in the central part of the city.",
    "jp": "その塔は街の中心部に位置している。"
  },
  {
    "no": 807,
    "word": "bar",
    "choices": [
      "軸",
      "性",
      "棒",
      "物"
    ],
    "answer": 2,
    "example": "This application is able to read bar codes.",
    "jp": "このアプリケーションはバーコードを読み取ることができます。"
  },
  {
    "no": 808,
    "word": "guest",
    "choices": [
      "作り話",
      "招待客",
      "すき間",
      "代わり"
    ],
    "answer": 1,
    "example": "Hotel guests are welcome to use the pool at any time.",
    "jp": "ホテルの宿泊客はいつでもプールを利用できる。"
  },
  {
    "no": 809,
    "word": "strategy",
    "choices": [
      "商品、物品",
      "戦略、方策",
      "食料雑貨店",
      "器官、臓器"
    ],
    "answer": 1,
    "example": "We need to develop a clear strategy to make this company successful.",
    "jp": "この会社を成功させるためには，明確な戦略を立てる必要がある。"
  },
  {
    "no": 810,
    "word": "acquire",
    "choices": [
      "説明する",
      "許可する",
      "宣言する",
      "習得する"
    ],
    "answer": 3,
    "example": "He acquired his skills in English by living in New York for a year.",
    "jp": "彼は1年間ニューヨークに住んで英語の技能を習得した。"
  },
  {
    "no": 811,
    "word": "truly",
    "choices": [
      "完全に",
      "この頃",
      "本当に",
      "静かに"
    ],
    "answer": 2,
    "example": "I truly think that we should move house.",
    "jp": "私は本当に引っ越すべきだと思う。"
  },
  {
    "no": 812,
    "word": "eliminate",
    "choices": [
      "取り除く",
      "飛び出る",
      "取り消す",
      "取り出す"
    ],
    "answer": 0,
    "example": "The agency's aim is to eliminate all corruption in government.",
    "jp": "その機関の目的はすべての政府の腐敗を取り除くことだ。"
  },
  {
    "no": 813,
    "word": "react",
    "choices": [
      "消化する",
      "反応する",
      "反映する",
      "刺激する"
    ],
    "answer": 1,
    "example": "He often says strange things just to see how people react.",
    "jp": "彼は人がどう反応するかを見るためだけによく奇妙なことを言う。"
  },
  {
    "no": 814,
    "word": "adjust",
    "choices": [
      "適合させる",
      "落胆させる",
      "隠す、仮面",
      "せき立てる"
    ],
    "answer": 0,
    "example": "We adjusted the lighting so that we could see the screen more clearly.",
    "jp": "私たちはスクリーンがよりはっきり見えるように照明を調整した。"
  },
  {
    "no": 815,
    "word": "monopoly",
    "choices": [
      "運動",
      "独占",
      "暴力",
      "認識"
    ],
    "answer": 1,
    "example": "The company has a monopoly on selling tobacco in the state.",
    "jp": "その会社は州内でタバコの販売を独占している。"
  },
  {
    "no": 816,
    "word": "exhaust",
    "choices": [
      "疲れ果てさせる",
      "遅らせる、遅延",
      "変える、変わる",
      "噛む、噛むこと"
    ],
    "answer": 0,
    "example": "After shopping all day, I felt completely exhausted.",
    "jp": "一日中買い物をして，すっかり疲れてしまった。"
  },
  {
    "no": 817,
    "word": "capture",
    "choices": [
      "取り消す",
      "捕らえる",
      "飛び出る",
      "追い越す"
    ],
    "answer": 1,
    "example": "They managed to capture the bear that was loose in the city.",
    "jp": "彼らは街に放たれていた熊を何とか捕まえることができた。"
  },
  {
    "no": 818,
    "word": "handle",
    "choices": [
      "課す",
      "割く",
      "焼く",
      "扱う"
    ],
    "answer": 3,
    "example": "The police handled the situation very well and nobody was hurt.",
    "jp": "警察はその状況を非常にうまく処理し，誰もけがをしなかった。"
  },
  {
    "no": 819,
    "word": "furthermore",
    "choices": [
      "静かに",
      "さらに",
      "完全に",
      "徐々に"
    ],
    "answer": 1,
    "example": "Furthermore, this plan costs a lot of money.",
    "jp": "さらに，この計画には多額のお金がかかる。"
  },
  {
    "no": 820,
    "word": "tail",
    "choices": [
      "実験室",
      "快適さ",
      "しっぽ",
      "干ばつ"
    ],
    "answer": 2,
    "example": "The dog ran around in circles trying to catch its tail.",
    "jp": "犬は自分のしっぽを捕まえようとぐるぐる走り回った。"
  },
  {
    "no": 821,
    "word": "capital",
    "choices": [
      "卒業",
      "王国",
      "借金",
      "資本"
    ],
    "answer": 3,
    "example": "We need some extra capital to start up the new project.",
    "jp": "新しいプロジェクトを立ち上げるために，余剰資金が必要なんだ。"
  },
  {
    "no": 822,
    "word": "stock",
    "choices": [
      "株式",
      "要素",
      "崇拝",
      "差別"
    ],
    "answer": 0,
    "example": "He buys and sells stocks on the Japanese market.",
    "jp": "彼は日本の市場で株を売買している。"
  },
  {
    "no": 823,
    "word": "whenever",
    "choices": [
      "するところはどこでも",
      "Sもまたない",
      "する時はいつも",
      "一方で"
    ],
    "answer": 2,
    "example": "Whenever you come, you will find my room clean.",
    "jp": "いつ来ても私の部屋はきれいですよ。"
  },
  {
    "no": 824,
    "word": "wherever",
    "choices": [
      "する時はいつも",
      "するところはどこでも",
      "一方で",
      "Sもまたない"
    ],
    "answer": 1,
    "example": "We can go wherever you would like to go.",
    "jp": "あなたが行きたいところならどこへでも行きますよ。"
  },
  {
    "no": 825,
    "word": "relative",
    "choices": [
      "典型的な",
      "不安定な",
      "相対的な",
      "かなりの"
    ],
    "answer": 2,
    "example": "All of my father's relatives came to the party.",
    "jp": "父の親戚はみんなパーティーに来た。"
  },
  {
    "no": 826,
    "word": "graduation",
    "choices": [
      "絶滅",
      "卒業",
      "法律",
      "処方"
    ],
    "answer": 1,
    "example": "After graduation I am going to work for a bank.",
    "jp": "私は卒業後，銀行に就職する。"
  },
  {
    "no": 827,
    "word": "absolutely",
    "choices": [
      "わずかに",
      "まったく",
      "徹底的に",
      "ほとんど"
    ],
    "answer": 1,
    "example": "The concert was absolutely fantastic.",
    "jp": "コンサートは本当に素晴らしかった。"
  },
  {
    "no": 828,
    "word": "disappoint",
    "choices": [
      "失望させる",
      "怖がらせる",
      "くみ上げる",
      "備え付ける"
    ],
    "answer": 0,
    "example": "I was disappointed that you could not come to the party.",
    "jp": "私はあなたがパーティーに来られなかったことにがっかりした。"
  },
  {
    "no": 829,
    "word": "recession",
    "choices": [
      "不足",
      "不調",
      "不況",
      "不平"
    ],
    "answer": 2,
    "example": "The country is entering a recession due to low spending by the people.",
    "jp": "この国は人々の消費が少ないため，不景気に差し掛かっている。"
  },
  {
    "no": 830,
    "word": "suppress",
    "choices": [
      "位置する",
      "鎮圧する",
      "展示する",
      "分配する"
    ],
    "answer": 1,
    "example": "The government tried to suppress the report of the scandal.",
    "jp": "政府はそのスキャンダルに関する報道を抑えようとした。"
  },
  {
    "no": 831,
    "word": "saying",
    "choices": [
      "かたまり",
      "学問分野",
      "ことわざ",
      "手がかり"
    ],
    "answer": 2,
    "example": "As the saying goes, he has the best of both worlds.",
    "jp": "ことわざにもあるように，彼は両方のいいとこ取りしている。"
  },
  {
    "no": 832,
    "word": "translate",
    "choices": [
      "禁止する、禁止",
      "説得するコトバ",
      "翻訳する、なる",
      "予約する、蓄え"
    ],
    "answer": 2,
    "example": "Her job is to translate newspaper articles from Japanese into English.",
    "jp": "彼女の仕事は新聞記事を日本語から英語に翻訳することだ。"
  },
  {
    "no": 833,
    "word": "interpret",
    "choices": [
      "解釈する",
      "習得する",
      "鎮圧する",
      "延長する"
    ],
    "answer": 0,
    "example": "It is difficult to accurately interpret the results of the experiment.",
    "jp": "その実験の結果を正確に解釈するのは難しい。"
  },
  {
    "no": 834,
    "word": "laugh",
    "choices": [
      "積む",
      "笑う",
      "追跡",
      "焼く"
    ],
    "answer": 1,
    "example": "He always makes people laugh with his funny stories.",
    "jp": "彼はいつもおもしろい話で人々を笑わせる。"
  },
  {
    "no": 835,
    "word": "gentle",
    "choices": [
      "国内の",
      "内部の",
      "優しい",
      "突然の"
    ],
    "answer": 2,
    "example": "Be gentle with the dog as it is only a puppy.",
    "jp": "まだ子犬だから優しくしてね。"
  },
  {
    "no": 836,
    "word": "steep",
    "choices": [
      "独立した",
      "心配して",
      "才能ある",
      "急勾配の"
    ],
    "answer": 3,
    "example": "It was a steep climb to reach the top of the mountain.",
    "jp": "山の頂上までは急な上り坂だった。"
  },
  {
    "no": 837,
    "word": "polite",
    "choices": [
      "礼儀正しい",
      "免疫のある",
      "関連がある",
      "より優れた"
    ],
    "answer": 0,
    "example": "He is always so polite to elderly people.",
    "jp": "彼はいつも年配の人にとても礼儀正しい。"
  },
  {
    "no": 838,
    "word": "generous",
    "choices": [
      "適切な",
      "安全な",
      "寛大な",
      "率直な"
    ],
    "answer": 2,
    "example": "He was very generous and gave a lot of money to charity.",
    "jp": "彼はとても気前がよく，たくさんのお金を慈善事業に寄付した。"
  },
  {
    "no": 839,
    "word": "unusual",
    "choices": [
      "利益になる",
      "普通でない",
      "最も重要な",
      "あいまいな"
    ],
    "answer": 1,
    "example": "It is not unusual for her to be late.",
    "jp": "彼女が遅刻するのは珍しいことではない。"
  },
  {
    "no": 840,
    "word": "foreigner",
    "choices": [
      "犠牲者",
      "類人猿",
      "外国人",
      "殺虫剤"
    ],
    "answer": 2,
    "example": "There are so many foreigners in Tokyo now.",
    "jp": "今，東京にはたくさんの外国人がいる。"
  },
  {
    "no": 841,
    "word": "border",
    "choices": [
      "要素",
      "特徴",
      "補足",
      "境界"
    ],
    "answer": 3,
    "example": "The river marks the border between the two countries.",
    "jp": "その川は両国の国境を示している。"
  },
  {
    "no": 842,
    "word": "boundary",
    "choices": [
      "殺人",
      "境界",
      "細菌",
      "条約"
    ],
    "answer": 1,
    "example": "The Internet enables us to communicate across national boundaries.",
    "jp": "インターネットは国境を越えた交流を可能にする。"
  },
  {
    "no": 843,
    "word": "grand",
    "choices": [
      "壮大な",
      "親切な",
      "裕福な",
      "適切な"
    ],
    "answer": 0,
    "example": "It was a grand event and many people took part in it.",
    "jp": "それは壮大なイベントで，多くの人々が参加した。"
  },
  {
    "no": 844,
    "word": "stranger",
    "choices": [
      "酸、酸性の",
      "知らない人",
      "［複］指示",
      "商品、物品"
    ],
    "answer": 1,
    "example": "I'm a stranger here, so I don't know where the nearest station is.",
    "jp": "私はここは不慣れなので，最寄りの駅がどこか知らない。"
  },
  {
    "no": 845,
    "word": "alien",
    "choices": [
      "敏感な",
      "異質な",
      "安全な",
      "裕福な"
    ],
    "answer": 1,
    "example": "This idea seems alien to us.",
    "jp": "この考えは私たちにとって異質に思える。"
  },
  {
    "no": 846,
    "word": "casual",
    "choices": [
      "感情的な",
      "典型的な",
      "何気ない",
      "効率的な"
    ],
    "answer": 2,
    "example": "We went for a casual walk along the river.",
    "jp": "私たちは川沿いを気楽に散歩した。"
  },
  {
    "no": 847,
    "word": "ridiculous",
    "choices": [
      "移動式の",
      "原子力の",
      "疑わしい",
      "ばかげた"
    ],
    "answer": 3,
    "example": "Spending a year relaxing before college is a ridiculous idea.",
    "jp": "大学入学前の1年間をのんびり過ごすなんてばかげた考えだ。"
  },
  {
    "no": 848,
    "word": "axis",
    "choices": [
      "物",
      "胃",
      "毒",
      "軸"
    ],
    "answer": 3,
    "example": "The world spins on its axis.",
    "jp": "世界は地軸に基づいて回転している。"
  },
  {
    "no": 849,
    "word": "legislation",
    "choices": [
      "段階",
      "法律",
      "崩壊",
      "法廷"
    ],
    "answer": 1,
    "example": "The Diet has passed new legislation to reduce the use of oil.",
    "jp": "国会は石油の使用を減らすための新しい法律を可決した。"
  },
  {
    "no": 850,
    "word": "council",
    "choices": [
      "肥満",
      "恐れ",
      "段階",
      "議会"
    ],
    "answer": 3,
    "example": "The city council has decided to build a new library.",
    "jp": "市議会は新しい図書館の建設を決定した。"
  },
  {
    "no": 851,
    "word": "parliament",
    "choices": [
      "絶滅",
      "偏見",
      "定義",
      "議会"
    ],
    "answer": 3,
    "example": "I watched Parliament discuss the economy on television.",
    "jp": "私はテレビで国会が経済について議論するのを見た。"
  },
  {
    "no": 852,
    "word": "justice",
    "choices": [
      "正義",
      "意図",
      "組織",
      "表現"
    ],
    "answer": 0,
    "example": "The justice system of the country is not working.",
    "jp": "この国の司法制度は機能していない。"
  },
  {
    "no": 853,
    "word": "contract",
    "choices": [
      "免許、を認可する",
      "ダース〔12個〕",
      "種類、を分類する",
      "契約、を契約する"
    ],
    "answer": 3,
    "example": "We finally signed the contract for our new house.",
    "jp": "私たちはついに新居の契約書にサインした。"
  },
  {
    "no": 854,
    "word": "treaty",
    "choices": [
      "不平",
      "条約",
      "肥満",
      "認識"
    ],
    "answer": 1,
    "example": "The two countries finally agreed and signed a peace treaty.",
    "jp": "両国は最終的に合意し，平和条約に調印した。"
  },
  {
    "no": 855,
    "word": "court",
    "choices": [
      "割合",
      "法律",
      "法廷",
      "施設"
    ],
    "answer": 2,
    "example": "The court decided that the president had stolen the money.",
    "jp": "裁判所は社長がお金を盗んだと結論づけた。"
  },
  {
    "no": 856,
    "word": "criminal",
    "choices": [
      "犯罪者、犯罪の",
      "返金、払い戻し",
      "リーダーシップ",
      "読み書きの能力"
    ],
    "answer": 0,
    "example": "The police chased the criminal after he escaped from the station.",
    "jp": "警察は犯罪者が駅から逃走したあと追いかけた。"
  },
  {
    "no": 857,
    "word": "guilty",
    "choices": [
      "手〔体〕を使う",
      "ストレスの多い",
      "混成の、混成物",
      "罪悪感を覚えて"
    ],
    "answer": 3,
    "example": "I felt guilty buying the cake as I was on a diet.",
    "jp": "ダイエット中だったので，ケーキを買うことに罪悪感を感じた。"
  },
  {
    "no": 858,
    "word": "theft",
    "choices": [
      "保護",
      "窃盗",
      "部分",
      "人気"
    ],
    "answer": 1,
    "example": "The lady was so angry at the theft of her mobile phone.",
    "jp": "その女性は携帯電話を盗まれたことにとても怒っていた。"
  },
  {
    "no": 859,
    "word": "murder",
    "choices": [
      "殺人",
      "王国",
      "戸棚",
      "取引"
    ],
    "answer": 0,
    "example": "The man was arrested for murder five years later.",
    "jp": "その男は5年後に殺人で逮捕された。"
  },
  {
    "no": 860,
    "word": "unreliable",
    "choices": [
      "信頼できない",
      "非常に優れた",
      "予測できない",
      "好奇心の強い"
    ],
    "answer": 0,
    "example": "Don't ask him to do it as he is really unreliable.",
    "jp": "彼は本当に信頼できないので，彼にその件を頼まないでください。"
  },
  {
    "no": 861,
    "word": "unstable",
    "choices": [
      "致命的な",
      "根本的な",
      "何気ない",
      "不安定な"
    ],
    "answer": 3,
    "example": "The mixture was rather unstable and suddenly exploded.",
    "jp": "その混合物はかなり不安定で，突然爆発した。"
  },
  {
    "no": 862,
    "word": "unpredictable",
    "choices": [
      "予測できない",
      "信頼できない",
      "敵意を持った",
      "非常に優れた"
    ],
    "answer": 0,
    "example": "The weather in the UK is so unpredictable.",
    "jp": "イギリスの天気は非常に予測できない。"
  },
  {
    "no": 863,
    "word": "confidence",
    "choices": [
      "トン",
      "崩壊",
      "自信",
      "施設"
    ],
    "answer": 2,
    "example": "He has no confidence in himself.",
    "jp": "彼は自分にまったく自信がない。"
  },
  {
    "no": 864,
    "word": "odd",
    "choices": [
      "奇妙な",
      "寛大な",
      "適切な",
      "敏感な"
    ],
    "answer": 0,
    "example": "This weather is really odd as it is snowing in May.",
    "jp": "5月に雪が降るなんて，この天気は本当に奇妙だ。"
  },
  {
    "no": 865,
    "word": "fate",
    "choices": [
      "水素",
      "運動",
      "仮説",
      "運命"
    ],
    "answer": 3,
    "example": "It was fate that brought us together.",
    "jp": "私たちを引き合わせたのは運命だった。"
  },
  {
    "no": 866,
    "word": "fatal",
    "choices": [
      "理想的な",
      "効率的な",
      "致命的な",
      "相対的な"
    ],
    "answer": 2,
    "example": "There was a fatal accident on the motorway and three people were killed.",
    "jp": "高速道路で死亡事故があり，3人が亡くなった。"
  },
  {
    "no": 867,
    "word": "visible",
    "choices": [
      "教育の",
      "見える",
      "有機の",
      "激しい"
    ],
    "answer": 1,
    "example": "The star is visible to the naked eye.",
    "jp": "その星は肉眼にも見える。"
  },
  {
    "no": 868,
    "word": "series",
    "choices": [
      "殺人",
      "経路",
      "症状",
      "連続"
    ],
    "answer": 3,
    "example": "He held a series of lectures on the history of the Edo period.",
    "jp": "彼は江戸時代の歴史について一連の講義を行った。"
  },
  {
    "no": 869,
    "word": "sequence",
    "choices": [
      "絶滅",
      "施設",
      "処方",
      "連続"
    ],
    "answer": 3,
    "example": "What is the next number in this sequence; 1, 3, 5 ...?",
    "jp": "1，3，5…，この順番の次の数字は何でしょうか。"
  },
  {
    "no": 870,
    "word": "version",
    "choices": [
      "関係",
      "老化",
      "～版",
      "化粧"
    ],
    "answer": 2,
    "example": "She compared the original Japanese text with the English version.",
    "jp": "彼女は日本語の原文と英語版を比較した。"
  },
  {
    "no": 871,
    "word": "makeup",
    "choices": [
      "経路",
      "化石",
      "化粧",
      "暴力"
    ],
    "answer": 2,
    "example": "She wore a mask because she wasn't wearing any makeup.",
    "jp": "彼女は化粧をまったくしていなかったのでマスクをしていた。"
  },
  {
    "no": 872,
    "word": "wisdom",
    "choices": [
      "小屋",
      "障害",
      "変異",
      "知恵"
    ],
    "answer": 3,
    "example": "Elderly people are believed to have more wisdom.",
    "jp": "高齢者はより多くの知恵をもっていると信じられている。"
  },
  {
    "no": 873,
    "word": "likelihood",
    "choices": [
      "快適さ",
      "可能性",
      "奨学金",
      "ウェブ"
    ],
    "answer": 1,
    "example": "In all likelihood, I shall attend the meeting.",
    "jp": "あらゆる可能性を考慮して〔どう考えても〕，私は会議に出席します。"
  },
  {
    "no": 874,
    "word": "likewise",
    "choices": [
      "静かに",
      "正確に",
      "同様に",
      "自由に"
    ],
    "answer": 2,
    "example": "I am going to wear a coat and you should do likewise.",
    "jp": "私はコートを着るつもりだが，君も同様にすべきだ。"
  },
  {
    "no": 875,
    "word": "deserve",
    "choices": [
      "抵抗する",
      "克服する",
      "に値する",
      "配達する"
    ],
    "answer": 2,
    "example": "He deserves the prize.",
    "jp": "彼はその賞に値する。"
  },
  {
    "no": 876,
    "word": "emotional",
    "choices": [
      "感情的な",
      "排他的な",
      "理想的な",
      "典型的な"
    ],
    "answer": 0,
    "example": "She became quite emotional when she heard that she had won the prize.",
    "jp": "受賞の知らせを聞いた時，彼女はとても感情的になった。"
  },
  {
    "no": 877,
    "word": "expression",
    "choices": [
      "一生",
      "機関",
      "表現",
      "文明"
    ],
    "answer": 2,
    "example": "His expression was one of total confusion.",
    "jp": "彼の表情は困惑に満ちたものだった。"
  },
  {
    "no": 878,
    "word": "welfare",
    "choices": [
      "割合",
      "福祉",
      "崩壊",
      "変異"
    ],
    "answer": 1,
    "example": "We were worried about the welfare of the children.",
    "jp": "私たちは子供たちの幸福を心配していた。"
  },
  {
    "no": 879,
    "word": "extend",
    "choices": [
      "延長する",
      "競争する",
      "分類する",
      "延期する"
    ],
    "answer": 0,
    "example": "I am going to extend the length of time I will spend in Japan.",
    "jp": "日本での滞在期間を延長するつもりだ。"
  },
  {
    "no": 880,
    "word": "repeat",
    "choices": [
      "取り消す",
      "困らせる",
      "繰り返す",
      "さえぎる"
    ],
    "answer": 2,
    "example": "She kept repeating the exercise until she became perfect.",
    "jp": "彼女は完璧になるまで練習をずっと繰り返した。"
  },
  {
    "no": 881,
    "word": "dedicate",
    "choices": [
      "ささげる",
      "取り除く",
      "さえぎる",
      "跳ね回る"
    ],
    "answer": 0,
    "example": "He dedicated his life to medicine.",
    "jp": "彼は自分の人生を医学にささげた。"
  },
  {
    "no": 882,
    "word": "civilization",
    "choices": [
      "文明",
      "差別",
      "病気",
      "資本"
    ],
    "answer": 0,
    "example": "I find the buildings of the ancient Egyptian civilization really amazing.",
    "jp": "古代エジプト文明の建造物は本当に素晴らしいと思う。"
  },
  {
    "no": 883,
    "word": "educational",
    "choices": [
      "優しい",
      "普通の",
      "教育の",
      "神経の"
    ],
    "answer": 2,
    "example": "These films are for educational purposes.",
    "jp": "これらの映画は教育的な目的のものです。"
  },
  {
    "no": 884,
    "word": "discipline",
    "choices": [
      "学問分野",
      "健康管理",
      "手がかり",
      "森林伐採"
    ],
    "answer": 0,
    "example": "Many sports require a strict discipline from the players.",
    "jp": "多くのスポーツは選手に厳しい規律を要求する。"
  },
  {
    "no": 885,
    "word": "gradually",
    "choices": [
      "徐々に",
      "静かに",
      "非常に",
      "正確に"
    ],
    "answer": 0,
    "example": "I gradually got better at playing the violin.",
    "jp": "私は次第にバイオリンが上手になった。"
  },
  {
    "no": 886,
    "word": "teenager",
    "choices": [
      "予言〔予測〕",
      "10代の若者",
      "目的、目指す",
      "霊長類の動物"
    ],
    "answer": 1,
    "example": "This animation is especially popular among teenagers.",
    "jp": "このアニメは特にティーンエイジャーの間で人気がある。"
  },
  {
    "no": 887,
    "word": "aging",
    "choices": [
      "症状",
      "段階",
      "福祉",
      "老化"
    ],
    "answer": 3,
    "example": "Aging is inevitable for every human.",
    "jp": "すべての人間にとって老化は避けられないものだ。"
  },
  {
    "no": 888,
    "word": "substance",
    "choices": [
      "物質",
      "要素",
      "所有",
      "運動"
    ],
    "answer": 0,
    "example": "The police arrested him for carrying a dangerous substance in a public place.",
    "jp": "警察は彼を公共の場での危険物所持で逮捕した。"
  },
  {
    "no": 889,
    "word": "discourage",
    "choices": [
      "落胆させる",
      "せき立てる",
      "隠す、仮面",
      "怖がらせる"
    ],
    "answer": 0,
    "example": "My parents tried to discourage me from getting a part-time job.",
    "jp": "両親は私がアルバイトをするのをやめさせようとした。"
  },
  {
    "no": 890,
    "word": "foundation",
    "choices": [
      "基礎",
      "好み",
      "恐れ",
      "神話"
    ],
    "answer": 0,
    "example": "Freedom is the foundation of human rights.",
    "jp": "自由は人権の基礎である。"
  },
  {
    "no": 891,
    "word": "infrastructure",
    "choices": [
      "製造業者〔メーカー〕",
      "[複]、抗生物質フク",
      "専門知識、専門的意見",
      "インフラ、社会基盤施設"
    ],
    "answer": 3,
    "example": "The government needs to invest more in infrastructure.",
    "jp": "政府はインフラにもっと投資する必要がある。"
  },
  {
    "no": 892,
    "word": "lifetime",
    "choices": [
      "偏見",
      "王国",
      "一生",
      "老化"
    ],
    "answer": 2,
    "example": "The novelist wrote over 100 stories during her lifetime.",
    "jp": "その小説家は生涯に100以上の物語を書いた。"
  },
  {
    "no": 893,
    "word": "adventure",
    "choices": [
      "冒険",
      "定義",
      "トン",
      "借金"
    ],
    "answer": 0,
    "example": "The children set off on an adventure in the woods.",
    "jp": "子供たちは森へ冒険に出かけた。"
  },
  {
    "no": 894,
    "word": "relevant",
    "choices": [
      "都合のよい",
      "免疫のある",
      "より優れた",
      "関連がある"
    ],
    "answer": 3,
    "example": "Please do not ask questions that are not relevant to the topic.",
    "jp": "主題に関係のない質問はしないでください。"
  },
  {
    "no": 895,
    "word": "prior",
    "choices": [
      "薄い",
      "前の",
      "痛い",
      "浅い"
    ],
    "answer": 1,
    "example": "Please check your documents carefully prior to submitting them.",
    "jp": "提出前に書類をよく確認してください。"
  },
  {
    "no": 896,
    "word": "enhance",
    "choices": [
      "高める",
      "に従う",
      "つかむ",
      "そらす"
    ],
    "answer": 0,
    "example": "Please use the headphones to enhance your experience of the attraction.",
    "jp": "アトラクションの体験の効果を高めるためにヘッドホンをご利用ください。"
  },
  {
    "no": 897,
    "word": "boost",
    "choices": [
      "手はずを整える",
      "遅らせる、遅延",
      "高める、励まし",
      "疲れ果てさせる"
    ],
    "answer": 2,
    "example": "His test results gave him a real boost in confidence.",
    "jp": "テストの結果は実に彼の自信を高めた。"
  },
  {
    "no": 898,
    "word": "prediction",
    "choices": [
      "霊長類の動物",
      "目的、目指す",
      "情報、データ",
      "予言〔予測〕"
    ],
    "answer": 3,
    "example": "The prediction of snow on the TV weather forecast was incorrect.",
    "jp": "テレビの天気予報の雪の予測は間違っていた。"
  },
  {
    "no": 899,
    "word": "hypothesis",
    "choices": [
      "仮説",
      "小屋",
      "崩壊",
      "物質"
    ],
    "answer": 0,
    "example": "This paper is based on one simple hypothesis.",
    "jp": "この論文は１つの単純な仮説に基づいている。"
  },
  {
    "no": 900,
    "word": "distinguish",
    "choices": [
      "噴火する",
      "に値する",
      "区別する",
      "保護する"
    ],
    "answer": 2,
    "example": "It is difficult to distinguish between rabbits and hares.",
    "jp": "ウサギとノウサギを区別するのは難しい。"
  },
  {
    "no": 901,
    "word": "distinct",
    "choices": [
      "民族の、民族的な",
      "不足して、乏しい",
      "まれな、珍しい",
      "まったく異なった"
    ],
    "answer": 3,
    "example": "The twin brothers have quite distinct tastes.",
    "jp": "その双子の兄弟はまったく別の好みを持っている。"
  },
  {
    "no": 902,
    "word": "overall",
    "choices": [
      "間違っている、偽の",
      "食べることのできる",
      "全体的な、全体的に",
      "落ち着いた、静まる"
    ],
    "answer": 2,
    "example": "Overall, the result of the experiment was satisfactory.",
    "jp": "全体的に，その実験の結果は満足のいくものだった。"
  },
  {
    "no": 903,
    "word": "phrase",
    "choices": [
      "量",
      "句",
      "根",
      "土"
    ],
    "answer": 1,
    "example": "Let's try using some simple words and phrases in English.",
    "jp": "英語でいくつか簡単な語句を使ってみましょう。"
  },
  {
    "no": 904,
    "word": "channel",
    "choices": [
      "資本",
      "運命",
      "経路",
      "肥満"
    ],
    "answer": 2,
    "example": "Our television picks up only four channels.",
    "jp": "うちのテレビは4つのチャンネルしか映らない。"
  },
  {
    "no": 905,
    "word": "skip",
    "choices": [
      "さえぎる",
      "跳ね回る",
      "もたらす",
      "取り消す"
    ],
    "answer": 1,
    "example": "I tend to skip breakfast even though it is not a good idea.",
    "jp": "私は朝食を抜きがちだ。よくないことではあるのだが。"
  },
  {
    "no": 906,
    "word": "ahead",
    "choices": [
      "前方〔先〕へ〔に〕",
      "ほとんど、主に",
      "公式に、正式にコウシキ",
      "どこか他の所でホカ"
    ],
    "answer": 0,
    "example": "You should look straight ahead when you drive a car.",
    "jp": "車を運転する時はまっすぐ前を見るべきだ。"
  },
  {
    "no": 907,
    "word": "aloud",
    "choices": [
      "かろうじて",
      "部分的に",
      "最近、近頃",
      "声に出して"
    ],
    "answer": 3,
    "example": "I like to sing aloud in the shower.",
    "jp": "私はシャワーを浴びながら声を出して歌うのが好きだ。"
  },
  {
    "no": 908,
    "word": "fundamental",
    "choices": [
      "感情的な",
      "基本的な",
      "相対的な",
      "根本的な"
    ],
    "answer": 1,
    "example": "The fundamental difference between them is their size.",
    "jp": "両者の根本的な違いはその大きさだ。"
  },
  {
    "no": 909,
    "word": "prime",
    "choices": [
      "あいまいな",
      "最も重要な",
      "普通でない",
      "利益になる"
    ],
    "answer": 1,
    "example": "It is a prime example of a Japanese-style shrine.",
    "jp": "それは日本式の神社の典型的な例である。"
  },
  {
    "no": 910,
    "word": "radical",
    "choices": [
      "典型的な",
      "何気ない",
      "効率的な",
      "根本的な"
    ],
    "answer": 3,
    "example": "Radical political changes are now taking place in the country.",
    "jp": "その国では現在急激な政治変化が起きつつある。"
  },
  {
    "no": 911,
    "word": "virtually",
    "choices": [
      "いくぶん",
      "注意深く",
      "わずかに",
      "ほとんど"
    ],
    "answer": 3,
    "example": "It is virtually impossible to tell the two sisters apart.",
    "jp": "２人の姉妹を見分けるのはほとんど不可能だ。"
  },
  {
    "no": 912,
    "word": "mechanics",
    "choices": [
      "力学",
      "収穫",
      "暴力",
      "抗議"
    ],
    "answer": 0,
    "example": "I want to study mechanics at university in order to become an engineer.",
    "jp": "エンジニアになるために大学で機械工学を学びたい。"
  },
  {
    "no": 913,
    "word": "mechanism",
    "choices": [
      "しっぽ",
      "快適さ",
      "仕組み",
      "召使い"
    ],
    "answer": 2,
    "example": "After taking the mechanism apart, he found it easy to put it back together.",
    "jp": "装置を分解した後，彼は簡単に元に戻せることに気づいた。"
  },
  {
    "no": 914,
    "word": "web",
    "choices": [
      "混合物",
      "ウェブ",
      "類人猿",
      "召使い"
    ],
    "answer": 1,
    "example": "In autumn you can see spider webs on the trees in the morning.",
    "jp": "秋になると，朝，木々にクモの巣を見ることができる。"
  },
  {
    "no": 915,
    "word": "operate",
    "choices": [
      "禁止する、禁止",
      "予約する、蓄え",
      "操作する、動く",
      "説得するコトバ"
    ],
    "answer": 2,
    "example": "Dr. Smith operated on my father for lung cancer.",
    "jp": "スミス先生が私の父の肺がんの手術をした。"
  },
  {
    "no": 916,
    "word": "basically",
    "choices": [
      "要するに",
      "いくぶん",
      "ほとんど",
      "わずかに"
    ],
    "answer": 0,
    "example": "Basically, we do not have enough money to travel abroad.",
    "jp": "基本的に私たちには海外旅行に行くほどのお金はありません。"
  },
  {
    "no": 917,
    "word": "intellectual",
    "choices": [
      "混成の、混成物",
      "手〔体〕を使う",
      "知的な、知識人",
      "まれな、珍しい"
    ],
    "answer": 2,
    "example": "He enjoys intellectual discussions about politics and society.",
    "jp": "彼は政治や社会についての知的な議論を楽しんでいる。"
  },
  {
    "no": 918,
    "word": "literacy",
    "choices": [
      "犠牲者、被害者",
      "犯罪者、犯罪の",
      "青年、青年期の",
      "読み書きの能力"
    ],
    "answer": 3,
    "example": "The government aims to increase the literacy rate.",
    "jp": "政府は識字率の向上を目指している。"
  },
  {
    "no": 919,
    "word": "ton",
    "choices": [
      "トン",
      "症状",
      "火山",
      "講義"
    ],
    "answer": 0,
    "example": "It is estimated that there are tons of plastic waste in the ocean.",
    "jp": "海にはたくさんのプラスチックごみがあると推定されている。"
  },
  {
    "no": 920,
    "word": "outweigh",
    "choices": [
      "より重要である",
      "いらいらさせる",
      "遅らせる、遅延",
      "疲れ果てさせる"
    ],
    "answer": 0,
    "example": "The advantages far outweigh any disadvantages.",
    "jp": "メリットがどんなデメリットをもはるかに上回る。"
  },
  {
    "no": 921,
    "word": "obesity",
    "choices": [
      "肥料",
      "肥満",
      "運命",
      "戸棚"
    ],
    "answer": 1,
    "example": "Obesity rates are rising in most countries.",
    "jp": "肥満率はほとんどの国で上昇している。"
  },
  {
    "no": 922,
    "word": "overweight",
    "choices": [
      "太りすぎの",
      "礼儀正しい",
      "都合のよい",
      "より優れた"
    ],
    "answer": 0,
    "example": "He's a little overweight.",
    "jp": "彼は少し太りすぎだ。"
  },
  {
    "no": 923,
    "word": "tongue",
    "choices": [
      "土",
      "量",
      "点",
      "舌"
    ],
    "answer": 3,
    "example": "His mother tongue is English, but he speaks Spanish at work.",
    "jp": "彼の母語は英語だが，職場ではスペイン語を話す。"
  },
  {
    "no": 924,
    "word": "chew",
    "choices": [
      "噛む、噛むこと",
      "高める、励まし",
      "手はずを整える",
      "変える、変わる"
    ],
    "answer": 0,
    "example": "Chew your food well before you swallow it.",
    "jp": "食べ物はよく噛んでから飲み込みましょう。"
  },
  {
    "no": 925,
    "word": "considerable",
    "choices": [
      "基本的な",
      "不安定な",
      "かなりの",
      "理想的な"
    ],
    "answer": 2,
    "example": "We spent a considerable amount of time preparing for the festival.",
    "jp": "その祭の準備にかなりの時間を費やした。"
  },
  {
    "no": 926,
    "word": "profitable",
    "choices": [
      "あいまいな",
      "普通でない",
      "最も重要な",
      "利益になる"
    ],
    "answer": 3,
    "example": "After three years, the company finally became profitable.",
    "jp": "3年後，その会社はついに利益を出せるようになった。"
  },
  {
    "no": 927,
    "word": "concentrate",
    "choices": [
      "専念〔集中〕する",
      "注射〔注入〕する",
      "餓死する、飢える",
      "犠牲にする、犠牲"
    ],
    "answer": 0,
    "example": "I was concentrating on my book and didn't hear the doorbell ring.",
    "jp": "本に集中していて，ドアベルが鳴るのが聞こえなかった。"
  },
  {
    "no": 928,
    "word": "flavor",
    "choices": [
      "風味、に風味をつける",
      "製造業者〔メーカー〕",
      "専門知識、専門的意見",
      "[複]、抗生物質フク"
    ],
    "answer": 0,
    "example": "What flavor would you like?",
    "jp": "どんな味がよいですか。"
  },
  {
    "no": 929,
    "word": "distract",
    "choices": [
      "そらす",
      "満たす",
      "占める",
      "高める"
    ],
    "answer": 0,
    "example": "My younger brother always distracts me when I am trying to study.",
    "jp": "私が勉強しようとすると，弟がいつも私の気をそらしてくる。"
  },
  {
    "no": 930,
    "word": "extract",
    "choices": [
      "取り出す",
      "跳ね回る",
      "取り除く",
      "取り消す"
    ],
    "answer": 0,
    "example": "Maple syrup is extracted from the maple tree.",
    "jp": "メープルシロップはカエデの木から抽出される。"
  },
  {
    "no": 931,
    "word": "spare",
    "choices": [
      "祝う",
      "沈む",
      "囲む",
      "割く"
    ],
    "answer": 3,
    "example": "Could you spare me a few minutes?",
    "jp": "私に数分割いてくださいますか。"
  },
  {
    "no": 932,
    "word": "drown",
    "choices": [
      "おぼれ死ぬ",
      "嫌う、嫌悪",
      "適合させる",
      "くみ上げる"
    ],
    "answer": 0,
    "example": "He rescued a child drowning in the lake.",
    "jp": "彼は湖で溺れて死にかけている子供を助けた。"
  },
  {
    "no": 933,
    "word": "bake",
    "choices": [
      "焼く",
      "囲む",
      "祝う",
      "追跡"
    ],
    "answer": 0,
    "example": "I baked a cake for my mother's birthday.",
    "jp": "母の誕生日にケーキを焼きました。"
  },
  {
    "no": 934,
    "word": "roast",
    "choices": [
      "祝う",
      "囲む",
      "割く",
      "焼く"
    ],
    "answer": 3,
    "example": "He often roasts coffee beans himself.",
    "jp": "彼はよく自分でコーヒー豆を炒る。"
  },
  {
    "no": 935,
    "word": "deliver",
    "choices": [
      "刺激する",
      "宣言する",
      "発表する",
      "配達する"
    ],
    "answer": 3,
    "example": "The principal delivers the same speech at the entrance ceremony every year.",
    "jp": "校長は毎年入学式で同じスピーチをする。"
  },
  {
    "no": 936,
    "word": "distribute",
    "choices": [
      "発表する",
      "分割する",
      "分配する",
      "分類する"
    ],
    "answer": 2,
    "example": "I stood on the street corner and distributed leaflets to people walking past.",
    "jp": "私は街角に立って，通り過ぎる人々にビラを配った。"
  },
  {
    "no": 937,
    "word": "instruction",
    "choices": [
      "［複］指示",
      "器具デンキ",
      "家庭、家の",
      "酸、酸性の"
    ],
    "answer": 0,
    "example": "The teacher gave clear instructions on how to apply for the summer seminar.",
    "jp": "先生は夏期セミナーの申し込み方法を明確に指示した。"
  },
  {
    "no": 938,
    "word": "illustrate",
    "choices": [
      "克服する",
      "区別する",
      "に値する",
      "説明する"
    ],
    "answer": 3,
    "example": "There are many pictures to illustrate the story and help you understand it.",
    "jp": "物語を説明し，理解するのに役立つ絵がたくさんある。"
  },
  {
    "no": 939,
    "word": "tutor",
    "choices": [
      "緊急事態",
      "ウイルス",
      "家庭教師",
      "ことわざ"
    ],
    "answer": 2,
    "example": "I have an English tutor twice a week.",
    "jp": "私は週に2回英語の家庭教師をつけています。"
  },
  {
    "no": 940,
    "word": "emphasize",
    "choices": [
      "強調する",
      "発表する",
      "保護する",
      "立証する"
    ],
    "answer": 0,
    "example": "He emphasized the point by banging his hand on the table.",
    "jp": "彼はテーブルに手を叩きつけてポイントを強調した。"
  },
  {
    "no": 941,
    "word": "manufacturer",
    "choices": [
      "風味、に風味をつける",
      "専門知識、専門的意見",
      "製造業者〔メーカー〕",
      "[複]、抗生物質フク"
    ],
    "answer": 2,
    "example": "We are the leading manufacturer of computer chips in Japan.",
    "jp": "私たちは日本におけるコンピューターチップのトップメーカーです。"
  },
  {
    "no": 942,
    "word": "grocery",
    "choices": [
      "空間、小室",
      "アルコール",
      "範疇、部類",
      "食料雑貨店"
    ],
    "answer": 3,
    "example": "I tend to buy my daily groceries from the same supermarket every day.",
    "jp": "私は毎日同じスーパーで日々の食料品を買うことが多い。"
  },
  {
    "no": 943,
    "word": "manual",
    "choices": [
      "手〔体〕を使う",
      "ストレスの多い",
      "混成の、混成物",
      "罪悪感を覚えて"
    ],
    "answer": 0,
    "example": "Over the summer I worked as a manual laborer on a building site.",
    "jp": "夏の間，私は建築現場で肉体労働者として働いた。"
  },
  {
    "no": 944,
    "word": "slip",
    "choices": [
      "滑る、間違い",
      "ピンで留める",
      "おかげである",
      "詰める、1箱"
    ],
    "answer": 0,
    "example": "I'm not good at skating, so I often slip on the ice.",
    "jp": "私はスケートが得意ではないので，よく氷の上で滑って転んでしまう。"
  },
  {
    "no": 945,
    "word": "complaint",
    "choices": [
      "不足",
      "不況",
      "不調",
      "不平"
    ],
    "answer": 3,
    "example": "I have a complaint about the food at your restaurant.",
    "jp": "おたくのレストランの料理に不満があるんです。"
  },
  {
    "no": 946,
    "word": "emerge",
    "choices": [
      "現れる",
      "さらす",
      "そらす",
      "占める"
    ],
    "answer": 0,
    "example": "He has emerged as the leading candidate for the position of Prime Minister.",
    "jp": "彼が首相の最有力候補として浮上してきた。"
  },
  {
    "no": 947,
    "word": "emergency",
    "choices": [
      "固定観念",
      "緊急事態",
      "家庭教師",
      "かたまり"
    ],
    "answer": 1,
    "example": "He always stays calm in an emergency.",
    "jp": "彼は非常時にはいつも落ち着いている。"
  },
  {
    "no": 948,
    "word": "urge",
    "choices": [
      "落胆させる",
      "せき立てる",
      "に出くわす",
      "興奮させる"
    ],
    "answer": 1,
    "example": "The government urged people to save energy.",
    "jp": "政府は人々にエネルギーを節約するように促した。"
  },
  {
    "no": 949,
    "word": "bond",
    "choices": [
      "薄切り",
      "障害物",
      "きずな",
      "すき間"
    ],
    "answer": 2,
    "example": "The two friends formed a close bond in elementary school.",
    "jp": "2人の友人は小学校時代に親密なきずなを結んだ。"
  },
  {
    "no": 950,
    "word": "journal",
    "choices": [
      "取引",
      "雑誌",
      "所有",
      "哲学"
    ],
    "answer": 1,
    "example": "I enjoy reading journals on nature.",
    "jp": "私は自然に関する雑誌を読むのが好きです。"
  },
  {
    "no": 951,
    "word": "preference",
    "choices": [
      "文明",
      "崩壊",
      "好み",
      "窃盗"
    ],
    "answer": 2,
    "example": "His preference for sweet food is not healthy.",
    "jp": "彼の甘い食べ物への好みは健康的ではない。"
  },
  {
    "no": 952,
    "word": "hydrogen",
    "choices": [
      "大臣",
      "水素",
      "連続",
      "議会"
    ],
    "answer": 1,
    "example": "Companies are trying to design a car that can run on hydrogen.",
    "jp": "企業は水素で走る車を設計しようとしている。"
  },
  {
    "no": 953,
    "word": "block",
    "choices": [
      "外国人",
      "薄切り",
      "障害物",
      "混合物"
    ],
    "answer": 2,
    "example": "Walk about three blocks along this road, and you will see the library.",
    "jp": "この道を3ブロックほど歩くと図書館が見える。"
  },
  {
    "no": 954,
    "word": "grid",
    "choices": [
      "格子",
      "水素",
      "認識",
      "冒険"
    ],
    "answer": 0,
    "example": "The map has grid lines from north to south and from east to west.",
    "jp": "地図には南北と東西に格子線が引かれている，"
  },
  {
    "no": 955,
    "word": "nuclear",
    "choices": [
      "疑わしい",
      "無作為の",
      "才能ある",
      "原子力の"
    ],
    "answer": 3,
    "example": "The use of nuclear power has fallen in that country.",
    "jp": "その国では原子力の利用が減少した。"
  },
  {
    "no": 956,
    "word": "radiation",
    "choices": [
      "定義",
      "保管",
      "放出",
      "放射"
    ],
    "answer": 3,
    "example": "This device can measure the levels of radiation.",
    "jp": "この装置は放射線レベルを測定することができる。"
  },
  {
    "no": 957,
    "word": "fossil",
    "choices": [
      "崩壊",
      "信仰",
      "化粧",
      "化石"
    ],
    "answer": 3,
    "example": "All fossil fuels are made up of carbon compounds.",
    "jp": "化石燃料はすべて炭素化合物でできている。"
  },
  {
    "no": 958,
    "word": "element",
    "choices": [
      "誕生",
      "財産",
      "要素",
      "大臣"
    ],
    "answer": 2,
    "example": "Calcium is a key element of healthy teeth and bones.",
    "jp": "カルシウムは健康な歯と骨の重要な要素である。"
  },
  {
    "no": 959,
    "word": "component",
    "choices": [
      "緊急事態",
      "家庭教師",
      "手がかり",
      "構成要素"
    ],
    "answer": 3,
    "example": "Music has been a key component of our culture.",
    "jp": "音楽は我々の文化の重要な構成要素であり続けている。"
  },
  {
    "no": 960,
    "word": "grasp",
    "choices": [
      "分配する",
      "移植する",
      "検知する",
      "把握する"
    ],
    "answer": 3,
    "example": "Finally, I could begin to grasp the meaning of the lecture.",
    "jp": "ようやく講義の意味を理解できるようになった。"
  },
  {
    "no": 961,
    "word": "grab",
    "choices": [
      "退ける",
      "満たす",
      "つかむ",
      "に従う"
    ],
    "answer": 2,
    "example": "He quickly grabbed his bag off the table.",
    "jp": "彼はテーブルから素早くバッグを取った。"
  },
  {
    "no": 962,
    "word": "seize",
    "choices": [
      "現れる",
      "満たす",
      "つかむ",
      "高める"
    ],
    "answer": 2,
    "example": "The army seized power in the country.",
    "jp": "陸軍が国の権力を掌握した。"
  },
  {
    "no": 963,
    "word": "embrace",
    "choices": [
      "失望させる",
      "受け入れる",
      "怖がらせる",
      "動揺させる"
    ],
    "answer": 1,
    "example": "Some managers find it difficult to embrace any better ideas from their subordinates.",
    "jp": "経営者の中には部下からのよい意見を受け入れるのが難しいと思う人もいる。"
  },
  {
    "no": 964,
    "word": "encounter",
    "choices": [
      "落胆させる",
      "に似ている",
      "追い求める",
      "に出くわす"
    ],
    "answer": 3,
    "example": "We encountered the enemy outside of the town.",
    "jp": "我々は町の外で敵に遭遇した。"
  },
  {
    "no": 965,
    "word": "witness",
    "choices": [
      "類人猿",
      "快適さ",
      "目撃者",
      "薄切り"
    ],
    "answer": 2,
    "example": "The small child witnessed the murder.",
    "jp": "小さな子供が殺人を目撃した。"
  },
  {
    "no": 966,
    "word": "actual",
    "choices": [
      "実際の",
      "突然の",
      "空腹の",
      "激しい"
    ],
    "answer": 0,
    "example": "The actual story is less interesting than in the movie.",
    "jp": "実際の話は映画よりおもしろくない。"
  },
  {
    "no": 967,
    "word": "thesis",
    "choices": [
      "法律",
      "冒険",
      "論文",
      "建築"
    ],
    "answer": 2,
    "example": "I wrote my thesis on how learners remember items of vocabulary.",
    "jp": "私は学習者がどのように語彙の項目を記憶するかについて論文を書いた。"
  },
  {
    "no": 968,
    "word": "fulfill",
    "choices": [
      "占める",
      "満たす",
      "さらす",
      "つかむ"
    ],
    "answer": 1,
    "example": "The candidate fulfilled all the requirements of the job application.",
    "jp": "その応募者は求人応募のすべての条件を満たしていた。"
  },
  {
    "no": 969,
    "word": "satisfy",
    "choices": [
      "隠す、仮面",
      "失望させる",
      "せき立てる",
      "満足させる"
    ],
    "answer": 3,
    "example": "I felt satisfied after my long walk.",
    "jp": "長い散歩の後，私は満足を感じた。"
  },
  {
    "no": 970,
    "word": "equip",
    "choices": [
      "隠す、仮面",
      "満足させる",
      "備え付ける",
      "興奮させる"
    ],
    "answer": 2,
    "example": "The car is equipped with air bags for safety.",
    "jp": "車には安全のためエアバッグが装備されている。"
  },
  {
    "no": 971,
    "word": "thrive",
    "choices": [
      "繁栄する",
      "解釈する",
      "分配する",
      "反応する"
    ],
    "answer": 0,
    "example": "He has a thriving shop in the new mall.",
    "jp": "彼は新しいモールに繁盛店を持っている。"
  },
  {
    "no": 972,
    "word": "delay",
    "choices": [
      "遅らせる、遅延",
      "より重要である",
      "噛む、噛むこと",
      "いらいらさせる"
    ],
    "answer": 0,
    "example": "The train was delayed because there was a person on the tracks.",
    "jp": "列車は線路に人がいたため遅れた。"
  },
  {
    "no": 973,
    "word": "postpone",
    "choices": [
      "延期する",
      "延長する",
      "立証する",
      "追跡する"
    ],
    "answer": 0,
    "example": "The athletic meeting was postponed till a fine day.",
    "jp": "運動会は晴れの日まで延期された。"
  },
  {
    "no": 974,
    "word": "worship",
    "choices": [
      "雑誌",
      "特性",
      "崇拝",
      "所有"
    ],
    "answer": 2,
    "example": "Many places of worship are now popular tourist attractions.",
    "jp": "今では多くの礼拝所が人気の観光スポットとなっている。"
  },
  {
    "no": 975,
    "word": "scholarship",
    "choices": [
      "代わり",
      "類人猿",
      "干ばつ",
      "奨学金"
    ],
    "answer": 3,
    "example": "I won a scholarship to study in the US for two years.",
    "jp": "私はアメリカに2年間留学するための奨学金を得た。"
  },
  {
    "no": 976,
    "word": "physics",
    "choices": [
      "仕組み",
      "しっぽ",
      "物理学",
      "召使い"
    ],
    "answer": 2,
    "example": "The university has one of the leading physics departments in the country.",
    "jp": "その大学には国内有数の物理学科がある。"
  },
  {
    "no": 977,
    "word": "insult",
    "choices": [
      "侮辱する、侮辱",
      "保証する、保証",
      "操作する、動く",
      "予約する、蓄え"
    ],
    "answer": 0,
    "example": "He insulted her by calling her a selfish person.",
    "jp": "彼は彼女をわがままな人と呼んで侮辱した。"
  },
  {
    "no": 978,
    "word": "regulation",
    "choices": [
      "小屋",
      "規則",
      "予算",
      "建築"
    ],
    "answer": 1,
    "example": "Many industries have their own set of regulations.",
    "jp": "多くの業界には一連の独自の規制がある。"
  },
  {
    "no": 979,
    "word": "relation",
    "choices": [
      "王国",
      "自信",
      "取引",
      "関係"
    ],
    "answer": 3,
    "example": "The two countries are now on good relations after a period of distrust.",
    "jp": "両国は不信の時期を経て，今は良好な関係にある。"
  },
  {
    "no": 980,
    "word": "lecture",
    "choices": [
      "老化",
      "運動",
      "変異",
      "講義"
    ],
    "answer": 3,
    "example": "The professor gave a lecture on the Edo period.",
    "jp": "教授は江戸時代について講義した。"
  },
  {
    "no": 981,
    "word": "stare",
    "choices": [
      "じっと見る",
      "に似ている",
      "せき立てる",
      "興奮させる"
    ],
    "answer": 0,
    "example": "The man was staring at me and I felt really uncomfortable.",
    "jp": "男は私をじっと見ており本当に不快だった。"
  },
  {
    "no": 982,
    "word": "glance",
    "choices": [
      "詰める、1箱",
      "ちらりと見る",
      "ピンで留める",
      "おかげである"
    ],
    "answer": 1,
    "example": "I glanced at the clock to see how much time was left in the exam.",
    "jp": "試験の残り時間を確認するため，時計をちらっと見た。"
  },
  {
    "no": 983,
    "word": "loud",
    "choices": [
      "視覚の",
      "多数の",
      "激しい",
      "大きい"
    ],
    "answer": 3,
    "example": "When I was young, I listened to loud music all the time.",
    "jp": "若い頃は大音量の音楽をいつも聴いていた。"
  },
  {
    "no": 984,
    "word": "regularly",
    "choices": [
      "わずかに",
      "定期的に",
      "不完全に",
      "主として"
    ],
    "answer": 1,
    "example": "I regularly visit the dentist.",
    "jp": "私は定期的に歯医者に通っている。"
  },
  {
    "no": 985,
    "word": "greet",
    "choices": [
      "にあいさつをする",
      "注射〔注入〕する",
      "改革〔改善〕する",
      "専念〔集中〕する"
    ],
    "answer": 0,
    "example": "The manager greeted his new clients very politely.",
    "jp": "店長は新しい客にとても丁寧に挨拶した。"
  },
  {
    "no": 986,
    "word": "celebrate",
    "choices": [
      "扱う",
      "笑う",
      "祝う",
      "焼く"
    ],
    "answer": 2,
    "example": "My parents are celebrating their 25th wedding anniversary.",
    "jp": "私の両親は結婚25周年を祝っている。"
  },
  {
    "no": 987,
    "word": "sink",
    "choices": [
      "追跡",
      "焼く",
      "沈む",
      "守る"
    ],
    "answer": 2,
    "example": "The ship silently sank into the sea.",
    "jp": "船は静かに海に沈んだ。"
  },
  {
    "no": 988,
    "word": "mess",
    "choices": [
      "戸棚、クローゼット",
      "正反対の人〔物事〕",
      "散らかっている状態",
      "中毒者、中毒である"
    ],
    "answer": 2,
    "example": "After the children's party, the parents helped clean up the mess.",
    "jp": "子供たちのパーティーのあと，親たちは散らかしたものを片付けるのを手伝った。"
  },
  {
    "no": 989,
    "word": "calmly",
    "choices": [
      "徐々に",
      "本当に",
      "静かに",
      "正確に"
    ],
    "answer": 2,
    "example": "He walked calmly into the interview.",
    "jp": "彼は落ち着いてインタビューに入っていった。"
  },
  {
    "no": 990,
    "word": "calm",
    "choices": [
      "落ち着いた、静まる",
      "食べることのできる",
      "全体的な、全体的に",
      "間違っている、偽の"
    ],
    "answer": 0,
    "example": "He has a calm voice that makes everybody feel relaxed.",
    "jp": "彼は誰もがリラックスできる落ち着いた声の持ち主だ。"
  },
  {
    "no": 991,
    "word": "inject",
    "choices": [
      "犠牲にする、犠牲",
      "餓死する、飢える",
      "注射〔注入〕する",
      "改革〔改善〕する"
    ],
    "answer": 2,
    "example": "The doctor injected the patient with some medicine to make her sleep.",
    "jp": "医師は患者を眠らせるために薬を注射した。"
  },
  {
    "no": 992,
    "word": "pump",
    "choices": [
      "急いで行く",
      "隠す、仮面",
      "くみ上げる",
      "失望させる"
    ],
    "answer": 2,
    "example": "At that time, people around here pumped water from the well.",
    "jp": "当時，この辺りの人々はこの井戸から水をくみ上げていた。"
  },
  {
    "no": 993,
    "word": "bone",
    "choices": [
      "性",
      "枠",
      "骨",
      "量"
    ],
    "answer": 2,
    "example": "I once fell from a tree and broke two bones in my arm.",
    "jp": "私は昔，木から落ちて腕の骨を2本折った。"
  },
  {
    "no": 994,
    "word": "aim",
    "choices": [
      "予言〔予測〕",
      "目的、目指す",
      "情報、データ",
      "10代の若者"
    ],
    "answer": 1,
    "example": "The company aims to expand its business by 25%.",
    "jp": "会社は25％の事業拡大を目指している。"
  },
  {
    "no": 995,
    "word": "stressful",
    "choices": [
      "混成の、混成物",
      "手〔体〕を使う",
      "ストレスの多い",
      "罪悪感を覚えて"
    ],
    "answer": 2,
    "example": "Working for that company is really stressful.",
    "jp": "その会社で働くのは本当にストレスが多い。"
  },
  {
    "no": 996,
    "word": "restore",
    "choices": [
      "買う〔持つ〕余裕がある",
      "衝突〔墜落〕する〔させる〕",
      "退職〔引退〕するテイネン",
      "回復〔修復〕させる〔する〕"
    ],
    "answer": 3,
    "example": "It took a couple of days to restore power to the town.",
    "jp": "その町の電力を復旧させるのに2，3日かかった。"
  },
  {
    "no": 997,
    "word": "intention",
    "choices": [
      "家畜",
      "機関",
      "一生",
      "意図"
    ],
    "answer": 3,
    "example": "My intention is to retire when I am 60 years old.",
    "jp": "私は60歳で引退するつもりだ。"
  },
  {
    "no": 998,
    "word": "random",
    "choices": [
      "急勾配の",
      "原子力の",
      "無作為の",
      "疑わしい"
    ],
    "answer": 2,
    "example": "The most secure passwords consist of a series of random letters.",
    "jp": "最も安全なパスワードは無作為な文字列で構成される。"
  },
  {
    "no": 999,
    "word": "reflect",
    "choices": [
      "反映する",
      "区別する",
      "許可する",
      "反応する"
    ],
    "answer": 0,
    "example": "His success reflects the fact that he worked so hard.",
    "jp": "彼の成功は彼が一生懸命働いた事実を反映している。"
  },
  {
    "no": 1000,
    "word": "chief",
    "choices": [
      "異質な",
      "親切な",
      "適切な",
      "主要な"
    ],
    "answer": 3,
    "example": "He is the chief of our section.",
    "jp": "彼は私たちのセクションの長だ。"
  }
];
