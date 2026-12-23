window.DAILY_NEWS = Object.assign(window.DAILY_NEWS || {}, {
  "2026-11-01": [
    {
      "title": "【産業インフラ】Google、衛星上のTPUから初のAI応答——宇宙計算が推論実験へ",
      "intro": "日本時間10月31日、GoogleはProject Suncatcherの試作衛星で、AI専用半導体TPUによる初の応答を受信したと公表しました。米国30日の発表で、搭載した公開モデルGemma 4が地上からの指示に応じました。",
      "points": [
        {
          "label": "実証内容",
          "text": "地上局から送った依頼に対し、衛星内で宇宙を題材にした俳句を生成し、ノルウェーのスバールバル付近で地上へ送信しました。続いて別の詩や機器の状態を報告する指示も試しました。"
        },
        {
          "label": "次の段階",
          "text": "軌道上の熱と放射線に対する耐性を検証し、2027年には相互接続する2基の衛星を目指します。今回の応答成功は、商用データセンターとしての採算や継続稼働の実証とは別です。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/"
    },
    {
      "title": "【注目プロダクト】Apple、中国向けAI機能の日程を確定——千問連携で12月提供へ",
      "intro": "10月31日、Appleは中国本土向けApple Intelligenceの初期機能を、11月4日から開発者向けベータで試験し、12月のiOS 27.3で正式提供すると発表しました。",
      "points": [
        {
          "label": "対象機能",
          "text": "翻訳、文章の校正・要約、写真の不要物除去、視覚情報の理解などを提供します。Alibabaと協力し、Siriや文章作成支援などの一部で千問（Qwen）を利用できるようにします。"
        },
        {
          "label": "提供範囲",
          "text": "Apple自身の生成モデルが基盤で、千問は一部の体験を補います。WWDC 2026で発表した次世代のSiri AIなどは、今回の提供に含まれません。"
        }
      ],
      "url": "https://www.apple.com.cn/newsroom/2026/10/apple-intelligence-features-are-coming-to-users-in-china/"
    },
    {
      "title": "【規制・標準】AI大手4社、学習利用の共通拒否シグナルを支持——サイト側の指定を一本化へ",
      "intro": "日本時間10月31日、The VergeはOpenAI、Google、Microsoft、Anthropicが、ウェブ上のコンテンツのAI学習利用について共通の意思表示方式を採用する方針だと報じました。IETFへ提出された草案に基づく動きです。",
      "points": [
        {
          "label": "仕組み",
          "text": "robots.txtに共通のpolicy tokenを記し、学習利用の許可・拒否をパス単位で示します。企業ごとに別々の指定を管理する負担を減らす狙いです。"
        },
        {
          "label": "効力と段階",
          "text": "学習への利用意思と、クローラーによる取得制御は別の信号です。まだ標準化の草案段階で、全社で実装済みという意味ではありません。（[草案](https://datatracker.ietf.org/doc/html/draft-kelley-aipref-training-preference-signal)）"
        }
      ],
      "url": "https://www.theverge.com/tech/1023763/openai-google-microsoft-ai-scraping-standard-opt-out/"
    },
    {
      "title": "【ビジネス】S&P、Metaの信用見通しをネガティブへ——AI投資の回収力に警戒",
      "intro": "日本時間10月31日、BloombergはS&P Global RatingsがMetaの信用見通しを安定的からネガティブへ変更したと報じました。米国30日の措置で、AI関連の巨額投資が財務に与える圧力を理由に挙げています。",
      "points": [
        {
          "label": "判断の焦点",
          "text": "S&Pは、MetaのAI投資の収益化余地が同業より限られ、増え続ける費用を上回る収益をいつ生むか不透明だと説明しました。"
        },
        {
          "label": "措置の意味",
          "text": "信用格付け自体はAA-を維持しています。今回は将来の格下げリスクを示す見通し変更であり、既に格付けを引き下げたわけではありません。"
        }
      ],
      "url": "https://ca.finance.yahoo.com/news/meta-credit-rating-outlook-downgraded-215600853.html"
    },
    {
      "title": "【ビジネス】家庭向けAI助手Ollieが終了へ——個人エージェント市場で淘汰",
      "intro": "日本時間10月31日、TechCrunchはプライバシーを重視する家庭向けAI助手Ollieが11月6日にサービスを終了すると報じました。共同創業者兼CEOのBill Lennon氏が米国30日に告知しました。",
      "points": [
        {
          "label": "競争環境",
          "text": "メールや予定表をつなぐ有料サービスでしたが、CEOはMuseやInstinctなどの参入で差別化、成長、資金確保が難しくなったと説明しました。"
        },
        {
          "label": "利用者対応",
          "text": "データの書き出しと返金について案内する予定です。生活の予定や情報を預けるAIでは、機能に加えてサービス終了時の移行手段も利用判断の要素になります。"
        }
      ],
      "url": "https://techcrunch.com/2026/10/30/ollie-a-privacy-focused-ai-assistant-is-shutting-down/"
    },
    {
      "title": "【セキュリティ】Microsoft、改ざんClaude Code拡張を解析——削除後も残る侵入経路に注意",
      "intro": "日本時間10月31日までに公開されたMicrosoftの追加解析は、Cursorの配布基盤で発生した改ざん拡張機能の攻撃手順を明らかにしました。29日の配布事件そのものではなく、30日付で公開された解析結果を扱います。",
      "points": [
        {
          "label": "解析結果",
          "text": "不正な拡張は通常の機能を動かしながら、遠隔接続用の鍵の追加や起動時の再実行設定を試みます。遠隔接続が失敗しても、不正な鍵や設定が残る場合があります。"
        },
        {
          "label": "影響範囲",
          "text": "Microsoftは自社のVisual Studio Marketplaceと公式npm配布は影響を受けず、証拠はCursorの配布基盤に限定されると説明しました。拡張を削除するだけでなく、残存設定や接続履歴の調査が必要です。"
        }
      ],
      "url": "https://www.microsoft.com/en-us/security/blog/2026/10/30/inside-malicious-claude-code-branded-cursor-extension-persistent-ssh-backdoor/"
    }
  ],
  "2026-11-02": [
    {
      "title": "【産業インフラ】Aramco、HUMAINの49%取得を完了——石油資産とAI基盤を統合",
      "intro": "11月1日、サウジアラビアのPIFとAramcoはAI企業HUMAINへの出資取引の完了を発表しました。PIFが51%を維持し、Aramcoが完全子会社を通じて49%を取得します。",
      "points": [
        {
          "label": "出資内容",
          "text": "AramcoはAI・計算・デジタル関連資産に加え、2026年中に約99億リヤル（26億ドル）の現金を拠出します。昨年の構想発表から、取引完了へ進んだことが今回の新しい動きです。"
        },
        {
          "label": "供給計画",
          "text": "HUMAINは2030年までに3GWのAIデータセンター容量を整備する計画です。これは稼働済み容量ではなく、今後の拡張目標です。"
        }
      ],
      "url": "https://www.aramco.com/en/news-media/news/2026/pif-and-aramco-close-humain-transaction-to-accelerate-humains-global-growth"
    },
    {
      "title": "【フィジカルAI】Meta、中国Fourierと人型試作機Max——AIエージェントに身体を用意",
      "intro": "日本時間11月1日までに、The Informationの取材でMetaと中国のFourierが人型ロボットMaxを試作したことが明らかになりました。The Next Webも1日に報じ、Metaは内部研究・実験用と説明しています。",
      "points": [
        {
          "label": "試作機の構成",
          "text": "報道によると高さ約1.5m、重さ約48kgで、NVIDIAのJetson Thorと5本指の手を備えます。約3カ月で試作し、9月から後継機Max 2の開発も進めています。"
        },
        {
          "label": "提供段階",
          "text": "MetaはAIエージェントMuseの物理的な実行手段として人型機を研究していますが、試作機を販売する計画はありません。家庭向け製品の発売発表とは区別が必要です。"
        }
      ],
      "url": "https://thenextweb.com/news/meta-humanoid-robot-fourier-max"
    },
    {
      "title": "【産業インフラ】BBC、AI専業クラウドの巨額債務を報道——計算需要の裏に資金調達リスク",
      "intro": "11月1日、BBCはAI向け計算資源を貸し出す「ネオクラウド」企業の借り入れと事業継続リスクを報じました。大手AI企業への設備供給を支える企業群の財務構造を取り上げた新しい分析記事です。",
      "points": [
        {
          "label": "拡大の仕組み",
          "text": "長期の顧客契約や購入したAI半導体を裏付けに借り入れ、先に高価な設備を整える構造です。需要が落ちた場合も返済や設備費用が残ります。"
        },
        {
          "label": "見方の幅",
          "text": "Gartnerは2030年までに8割が独立企業としての事業を終えると予測する一方、計算需要は供給を上回るという見方も紹介されています。予測は倒産の確定や、すべての企業の破綻を意味しません。"
        }
      ],
      "url": "https://www.bbc.co.uk/news/articles/cje36degrgv5o"
    },
    {
      "title": "【ビジネス】CNBC、銀行・製薬のAI効果を比較——投資回収の説明が決算へ",
      "intro": "11月1日、CNBCはSantander、Novartisなどの決算説明を比較し、AI導入が売上・費用・収益性にどう表れ始めているかを報じました。各社の決算発表日そのものではなく、この日に公開された横断分析を扱います。",
      "points": [
        {
          "label": "数値化の例",
          "text": "Santanderは2026年1〜9月のAI関連施策による事業価値を1億9400万ユーロと説明しました。売上増や費用削減などを含む指標で、AI単独の純利益ではありません。"
        },
        {
          "label": "比較の限界",
          "text": "NovartisはAIの損益への貢献を説明していますが、その額を切り出していません。Carlsbergは大規模な効果はまだ得られていないとしており、導入企業で一様に成果が出ているわけではありません。"
        }
      ],
      "url": "https://www.cnbc.com/2026/11/01/ai-investments-company-earnings.html"
    },
    {
      "title": "【ビジネス】Meta広告とGoogle検索の成長差が拡大——AIによる収益構造の変化",
      "intro": "11月1日、CNBCはMetaの広告事業とGoogleの検索事業を比較し、直近四半期の成長率の差が2021年以来の大きさになったと報じました。AI投資の規模ではなく、広告収益への異なる作用を分析しています。",
      "points": [
        {
          "label": "広告配信の改善",
          "text": "Metaは広告の対象選定や制作を支えるAIツールが成長に寄与していると説明しています。CNBCによると、同社の広告事業はGoogleの検索などの部門の2倍超の速さで成長しました。"
        },
        {
          "label": "検索の課題",
          "text": "チャットボットやAI要約の普及で、従来のリンクをクリックする行動が変わっています。Googleは検索回数の増加を報告していますが、利用増を広告収益へ結び付ける方法が引き続き焦点です。"
        }
      ],
      "url": "https://www.cnbc.com/2026/11/01/ai-meta-ads-google-search.html"
    }
  ],
  "2026-11-03": [
    {
      "title": "【技術】SemiAnalysis、GDPxを公開——専門業務のAI評価で首位も12%",
      "intro": "11月2日、SemiAnalysisはAIエージェントの専門業務遂行力を測るGDPxを公開しました。半導体設計、金融、法務など11分野を対象に、14の専門企業と206課題を作成しています。",
      "points": [
        {
          "label": "初回の結果",
          "text": "公開ランキングではClaude Opus 5.5が12.0%、Gemini 4 Carbonが10.9%、GPT-6 Astraが9.6%でした。分野ごとに同じ重みを与えて集計しています。（[評価表](https://gdpx.semianalysis.com/)）"
        },
        {
          "label": "数字の意味",
          "text": "高い投資効果が見込まれる専門分野を選んだ評価で、経済全体の仕事の自動化率を示すものではありません。モデル選定では対象業務の分野別成績も見る必要があります。"
        }
      ],
      "url": "https://newsletter.semianalysis.com/p/gdpx-measuring-frontier-model-capabilities"
    },
    {
      "title": "【政策】韓国大統領、AI・半導体へ21.3兆ウォン方針——翌年度投資をほぼ倍増へ",
      "intro": "11月2日、韓国の李在明大統領は国会の予算演説で、2027年度にAI、半導体、フィジカルAI、AIデータセンターへ21.3兆ウォン（約159.7億ドル）を投じる方針を示しました。",
      "points": [
        {
          "label": "政策の軸",
          "text": "投資額は今年度のほぼ2倍と説明しました。AI向け半導体の需要を、ロボティクスや計算基盤を含む成長産業の育成につなげる狙いです。"
        },
        {
          "label": "決定段階",
          "text": "今回は翌年度予算への議会承認を求める演説です。予算成立や対象設備の稼働完了を意味しません。"
        }
      ],
      "url": "https://www.brecorder.com/news/40447017/south-koreas-lee-vows-to-make-bold-ai-investment-in-record-budget-push"
    },
    {
      "title": "【産業】ADNOC、OpenAI・G42と複数年提携——油田から販売までAIで判断を連携",
      "intro": "11月2日、アブダビ国営石油会社ADNOCはADIPECでOpenAI、G42との複数年提携を発表しました。生産、精製、物流、販売に分散した判断を、相互接続するAIエージェントで結び付けます。",
      "points": [
        {
          "label": "最初の用途",
          "text": "油井や地上設備のデータと投資・費用条件を統合し、油田全体の開発計画を最適化します。計画作成を月単位から時間単位へ縮めることを目指しています。"
        },
        {
          "label": "運用基盤",
          "text": "OpenAI FrontierをG42のUAE国内計算基盤で展開し、重大な判断は人間の専門家が監督します。既存の地下資源向けAIを事業全体の意思決定へ接続する構想です。"
        }
      ],
      "url": "https://www.adnoc.ae/media-center/news/2026/11/ADNOC-Signs-Landmark-Partnership-Agreement-with-OpenAI"
    },
    {
      "title": "【規制・行政】アブダビ、行政規則をAI可読化——食品輸入審査で根拠条文を追跡",
      "intro": "11月2日、アブダビ政府とOpenAIは、行政規則を機械で処理できる形式に変換するMachine-Readable Government（MRG）を発表しました。食品安全当局の食品輸入手続きでは、最初の試行システムが実運用に入っています。",
      "points": [
        {
          "label": "審査の仕組み",
          "text": "申請内容を規則と照合し、判断の根拠条文を記録します。担当者が複雑な案件を確認し、最終判断への責任を負います。"
        },
        {
          "label": "データ管理",
          "text": "AI処理はUAE国内で行い、政府がデータを所有し、モデル学習には使いません。権利や重要なサービスへのアクセスに重大な影響を与える判断の自律化は想定していません。"
        }
      ],
      "url": "https://www.zawya.com/en/press-release/companies-news/openai-and-abu-dhabi-government-launch-worlds-first-ai-native-machine-readable-government-initiative-1869353"
    },
    {
      "title": "【資金調達】GenRobot、1億ドル調達を公表——ロボットの学習実演データへ投資",
      "intro": "11月2日、北京のGenRobot AIは1億ドルのシリーズA+資金調達を公表しました。取引自体は第3四半期に完了しており、この日はその開示に当たります。",
      "points": [
        {
          "label": "事業内容",
          "text": "人間の作業を映像と手・身体の動きとして記録し、Matrix基盤で時刻を同期、整形、ラベル付けして、ロボットの学習・評価用データにします。"
        },
        {
          "label": "出資者",
          "text": "SAIC Motor、Baidu、Galaxy General Roboticsなどが参加しました。ロボット本体に加え、実環境の動作を学ぶデータの供給企業にも資金が向かっています。"
        }
      ],
      "url": "https://technode.com/2026/11/02/robot-training-data-startup-genrobot-ai-raises-100-million-in-series-a-funding/"
    },
    {
      "title": "【産業インフラ】LG CNS、ジャカルタ30MW施設の完成を発表——全容量の顧客を確保",
      "intro": "11月2日、LG CNSはインドネシア・ジャカルタの30MW級AIデータセンター完成を発表しました。竣工式は前日の1日に行われ、同社は2日に完成前から全容量の顧客を確保していたと説明しました。",
      "points": [
        {
          "label": "事業の広がり",
          "text": "同社によると、韓国企業が海外の現地顧客向けにAIデータセンターを建設した初の案件です。アジア太平洋地域での計算基盤需要を取り込みます。"
        },
        {
          "label": "進捗の意味",
          "text": "新たな建設構想ではなく、施設完成と需要確保が今回の発表の焦点です。30MWは設備の電力規模で、AIモデルの性能を示す数値ではありません。"
        }
      ],
      "url": "https://www.koreatimes.co.kr/amp/business/companies/20261102/lg-cns-completes-30-mw-ai-data-center-in-indonesia"
    },
    {
      "title": "【開発ツール】DeepSeekチーム、開発エージェント試作を公開——依頼受付から修正提案を一貫処理",
      "intro": "11月2日、TechNodeはDeepSeekのチームがdsh-superagentの研究用試作コードを公開したと報じました。GitHubなどから許可された依頼を受け取り、修正提案を元の会話へ返す仕組みです。（[報道](https://technode.com/2026/11/02/deepseek-team-open-sources-proactive-coding-agent-research-prototype/)）",
      "points": [
        {
          "label": "動作単位",
          "text": "一つのリポジトリを対象に、依頼ごとに独立した作業ディレクトリとエージェントのセッションを用意します。人間の対応が必要な案件はウェブ画面で確認できます。"
        },
        {
          "label": "公開段階",
          "text": "MITライセンスの研究コードで、公式製品や本番利用向けの完成品ではありません。依頼やチームが定めた規則に基づいて動き、人間の調整負担を減らす設計を検証します。"
        }
      ],
      "url": "https://github.com/deepseek-ai/dsh-superagent-prototype"
    }
  ],
  "2026-11-04": [
    {
      "title": "【技術・実用ツール】Google、Antigravityに化学分析機能——創薬の仮説づくりを約1時間で実演",
      "intro": "11月3日、Google DeepMindはGoogle Antigravity向けのケモインフォマティクス（化学情報学）機能を公開しました。肺がん治療薬を題材に、文献の化合物収集から新しい分子と合成経路の提案までを約1時間で行う例を示しています。",
      "points": [
        {
          "label": "役割分担",
          "text": "AIが文献探索や分析手順を組み立て、分子の計算は専用の化学ツールが担います。研究者は化合物と出典を画面で確認しながら分析を進められます。"
        },
        {
          "label": "提供と限界",
          "text": "Scienceプラグインから利用でき、対象の科学者1万人には最上位の利用枠を6カ月無料提供する募集も開始しました。候補分子は仮説であり、合成と実験による検証が必要です。"
        }
      ],
      "url": "https://deepmind.google/blog/agentic-cheminformatics-with-google-antigravity/"
    },
    {
      "title": "【産業インフラ】DraxとBrookfield、英国でGW級AI拠点計画——発電所用地に200億ポンド超の投資余地",
      "intro": "11月3日、Drax、BrookfieldとAIインフラ企業Radiantは、英国ノースヨークシャーのDrax発電所用地でAIデータセンターを開発・運営する提携を発表しました。Brookfieldは全体の潜在投資額が200億ポンドを超える可能性を示しました。",
      "points": [
        {
          "label": "段階整備",
          "text": "第1段階は最大100MW、2028年第1四半期の稼働を目標とし、初期投資は25億ポンドを想定します。その後も容量を段階的に拡張する構想です。"
        },
        {
          "label": "実現条件",
          "text": "既存の送電網接続や発電設備、冷却設備を活用します。第1段階の進行には計画・規制・系統の承認や適切な入居企業の確保が必要です。"
        }
      ],
      "url": "https://www.drax.com/news/drax-brookfield-and-radiant-announce-20bn-partnership-to-deliver-gw-scale-data-centre-capacity-at-drax-power-station/"
    },
    {
      "title": "【ビジネス】Hg、Anthropic参加の欧州AI導入会社へ出資合意——モデル提供から現場実装へ",
      "intro": "11月3日、英国の投資会社Hgは、Anthropicやエンジェル投資家が参加する新たなAI導入支援会社への出資合意を正式発表しました。欧州企業向けの独立会社として年内の正式始動を予定します。",
      "points": [
        {
          "label": "事業の仕組み",
          "text": "Claudeを基盤に、顧客の現場に入り実装を担う技術者を配置します。試験導入から実業務への展開や、AIを組み込んだ製品開発を支援します。"
        },
        {
          "label": "今回の進展",
          "text": "以前から報道されていた構想について、出資者側が合意を公表した点が新しい動きです。欧州の多言語・規制環境を対象とし、取引条件は開示していません。（[投資家向け発表](https://www.hgcapitaltrust.com/news-insights/news/2026/03-11-2026)）"
        }
      ],
      "url": "https://hgcapital.com/insights/new-ai-transformation-company-raises-funding"
    },
    {
      "title": "【ビジネス・買収】Salesforce、Cresta買収契約——音声AIと顧客情報を接続へ",
      "intro": "日本時間11月3日までに、Salesforceは音声AI企業Crestaの買収契約を発表しました。米国2日の発表で、顧客対応の音声エージェントや通話分析をService Cloudと組み合わせます。",
      "points": [
        {
          "label": "統合の狙い",
          "text": "Crestaは複雑な電話対応の自動化と、人間の担当者へのリアルタイム支援を提供します。会話の内容を顧客履歴や業務処理につなぎ、問い合わせ解決を支援する構想です。"
        },
        {
          "label": "完了時期",
          "text": "買収完了はSalesforceの2028会計年度第1四半期を見込み、規制承認などが条件です。公式発表は買収価格を開示せず、完了後も既存の電話・コンタクトセンター基盤への対応を続けるとしています。"
        }
      ],
      "url": "https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-cresta/"
    },
    {
      "title": "【資金調達】Lazarus AI、4300万ドルを調達——顧客が管理できる業務AIへ投資",
      "intro": "11月3日、米ボストンのLazarus AIは4300万ドルの資金調達を発表しました。QBE、State Farm Venturesなどが参加し、研究開発、提携拡大、新製品の投入に充てます。",
      "points": [
        {
          "label": "提供形態",
          "text": "自社設備や顧客のクラウドなどで動かし、機密データとモデル変更を顧客が管理する方式です。文書解析、ソースコードの脆弱性調査、旧システムの更新を対象とします。"
        },
        {
          "label": "評価の読み方",
          "text": "同社は150の顧客用途で文書の項目単位の精度が単独モデルより12.5ポイント向上したと説明しました。企業発表の数値で、あらゆる業務で同じ改善を保証するものではありません。"
        }
      ],
      "url": "https://finance.yahoo.com/technology/ai/articles/lazarus-ai-raises-43-million-133000254.html"
    },
    {
      "title": "【セキュリティ】英国NCSC、2028年までのAI攻撃を警告——重要インフラの防御投資を要求",
      "intro": "11月3日、英国国家サイバーセキュリティセンター（NCSC）は新報告書を公表し、2028年までに英国の重要インフラへのランサムウェア攻撃でAIを使う不正プログラムが利用される可能性が高いと評価しました。",
      "points": [
        {
          "label": "脅威の変化",
          "text": "AIは脆弱性の悪用や人をだます攻撃の規模と効率を高めると予測しています。今回の発表は将来の脅威評価で、該当する攻撃の発生確認ではありません。"
        },
        {
          "label": "対応の焦点",
          "text": "NCSCは、長年の防御不足がAIで速く露呈するとして、基礎的なセキュリティ対策と組織の復旧力への投資を要請しました。防御側によるAI活用も機会と位置づけています。"
        }
      ],
      "url": "https://www.ncsc.gov.uk/news/cyber-chief-uk-facing-ai-powered-attacks-on-critical-infrastructure-in-two-years"
    },
    {
      "title": "【規制・半導体】NVIDIA、クラウド顧客に対中依存縮小を要求とFT報道——計算資源へのアクセスにも制限",
      "intro": "11月3日、Financial Timesは関係者5人の話として、NVIDIAがデータセンターの提携先に中国顧客への依存を減らすよう求めていると報じました。チップの直接輸出に加え、海外クラウドを通じたAI計算資源の利用にも関わる動きです。",
      "points": [
        {
          "label": "報道の内容",
          "text": "クラウド企業のサービス販売の少なくとも51%を中国以外の企業向けにするよう、過去数カ月にわたり口頭で指示してきたとしています。この日は措置の実態が報道された日です。"
        },
        {
          "label": "確認状況",
          "text": "正式な法令の発表ではなく、匿名関係者に基づく企業の運用方針の報道です。追報したReutersは直ちに独自確認できなかったと明記しています。（[Reuters](https://www.streetinsider.com/Reuters/Nvidia%2Borders%2Bdata%2Bcentre%2Bclients%2Bto%2Breduce%2BChina%2Bexposure,%2BFT%2Breports/27275695.html)）"
        }
      ],
      "url": "https://finance.yahoo.com/technology/ai/articles/nvidia-orders-data-centre-clients-050013308.html"
    }
  ],
  "2026-11-05": [
    {
      "title": "【技術】Google、主観的な画像分類を対話で設計——曖昧な判断基準をAIと具体化",
      "intro": "11月4日、Google Researchは画像分類器を利用者との対話で構築するAgile Deliberationを公開しました。「健康的な食事」など、人によって境界が異なる分類を対象とします。",
      "points": [
        {
          "label": "仕組み",
          "text": "境界事例の画像へのフィードバックを通じて、利用者自身の定義を明確にします。言語モデルが分類器の改善を支援し、手作業のプロンプト調整を減らします。"
        },
        {
          "label": "検証と公開",
          "text": "18回、各1.5時間の対人実験で、比較手法より良い分類結果と負担軽減を報告しました。コードも公開していますが、主観的な基準の正解を一律に決める技術ではありません。"
        }
      ],
      "url": "https://www.research.google/blog/agile-deliberation-how-ai-helps-humans-define-the-gray-areas/"
    },
    {
      "title": "【開発ツール】Oumi、エージェント構築と再学習を接続——実務の失敗を改善データへ",
      "intro": "日本時間11月4日夜、SiliconANGLEはOumiがFrontier AI Engineerを拡張したと報じました。業務の依頼からエージェントの道具・環境を定義し、評価とモデル学習まで支援します。",
      "points": [
        {
          "label": "改善の循環",
          "text": "本番で失敗した作業や利用者の好みを、評価課題や学習データへ変換します。既存のエージェント環境を維持して評価・学習機能に接続する方式も用意します。"
        },
        {
          "label": "提供段階",
          "text": "好ましい応答を学ぶ手法などを追加し、結果の相対評価で学習するGRPOは限定プレビューとしています。すべての方式が一般提供されたわけではありません。"
        }
      ],
      "url": "https://siliconangle.com/2026/11/04/oumis-frontier-ai-engineer-now-builds-ai-agents-and-retrains-the-models-behind-them/"
    },
    {
      "title": "【産業インフラ】1FINITY、通信とAIの共通基盤向け製品を発表——基地局設備を産業AIへ拡張",
      "intro": "11月4日、富士通グループの1FINITYは、AI-Native vRAN構想の中核ソフトウェア「Open vRAN Solutions VB5000」を発表しました。無線装置とともに12月から世界で提供する予定です。",
      "points": [
        {
          "label": "共通基盤",
          "text": "無線アクセス網をソフトウェアで動かすvRANとAI処理を、NVIDIA AI Aerialや対応サーバーを使って同じ基盤で実行します。通信事業者による企業向け計算・通信サービスの一体提供を狙います。"
        },
        {
          "label": "現場への展開",
          "text": "安定した通信とリアルタイム制御が必要なロボットなどを想定します。通信事業者と連携したフィールド検証は2027年度の計画で、商用現場での効果は今後の確認対象です。"
        }
      ],
      "url": "https://ai.watch.impress.co.jp/docs/news/2153451.html"
    },
    {
      "title": "【資金調達】Sentra、1億5000万ドルを調達——AIエージェントのデータ権限管理へ投資",
      "intro": "11月4日、ニューヨークとテルアビブを拠点とするSentraは、Capital One Ventures主導の1億5000万ドルの資金調達を発表しました。AIエージェントが触れられる企業データの可視化と制御を強化します。",
      "points": [
        {
          "label": "保護の仕組み",
          "text": "保存された機密データを分類し、人間とAIそれぞれのアクセス権を把握します。利用前の過剰な権限の縮小と、異常なアクセス時の権限取り消しを組み合わせます。"
        },
        {
          "label": "データの扱い",
          "text": "解析は顧客の環境内で行い、機密データそのものを外へ移さない方式です。資金は製品開発に加え、販売体制と展開地域の拡大にも充てます。"
        }
      ],
      "url": "https://sentra.io/news/sentra-raises-150-million-agentic-data-security"
    },
    {
      "title": "【実用プロダクト】Descope、代理AIのログイン基盤Envoyを発表——本人とエージェントの権限を分離",
      "intro": "11月4日、Descopeは消費者向けアプリが個人のAIエージェントを受け入れるためのEnvoyを発表しました。GoFundMeやGoodRxなどが初期・設計パートナーとして参加します。",
      "points": [
        {
          "label": "認証と承認",
          "text": "草案段階のPersonal Agent Protocol（Poppy）を支援し、顧客と代理AIを別の主体として記録します。買い物は許しても支払い方法の変更は許さないなど、操作ごとに権限を設定できます。"
        },
        {
          "label": "利用者の制御",
          "text": "機微な操作はスマートフォンなどで本人の承認を求め、AIだけのアクセスを取り消すこともできます。既存の顧客認証基盤に併設する設計です。"
        }
      ],
      "url": "https://www.descope.com/press-release/envoy"
    },
    {
      "title": "【規制】米OCC、銀行検査官向けAI監督枠組みを公表——高度さより失敗時の影響を重視",
      "intro": "11月4日、米通貨監督庁（OCC）は銀行のAI利用を検査する担当者向けの監督枠組みを公表しました。AIを独立したリスク区分にせず、既存の業務リスク管理を補う位置づけです。",
      "points": [
        {
          "label": "評価の軸",
          "text": "銀行の規模や用途に応じ、誤作動の影響、AIへ委ねる権限、人間の監督を検討します。取引を実行する単純なAIが、社内用途の高度なモデルより高リスクになり得ます。"
        },
        {
          "label": "制度上の効力",
          "text": "検査官を支援する資料で、銀行への新たな強制要件は設けていません。文書はAI等を「Super Intelligence」と総称しており、人間超えの能力の実現を認定した発表ではありません。"
        }
      ],
      "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html"
    }
  ],
  "2026-11-06": [
    {
      "title": "【実用プロダクト】OpenAI、Images 2.6を投入——画像編集からGIF制作まで一体化",
      "intro": "日本時間11月5日、OpenAIはChatGPT、Codex、API向けにImages 2.6の提供を告知しました。米国4日付の発表で、画像生成の高速化に加え、静止画やスケッチからGIFを作る機能を導入します。",
      "points": [
        {
          "label": "制作の変化",
          "text": "同社は生成が従来より50%速くなり、編集を重ねても人物や商品の特徴を保ちやすくなったと説明しています。速度と品質は同社による評価です。"
        },
        {
          "label": "開発者向け",
          "text": "APIには速度重視のFlareと品質重視のSunburstを用意します。編集箇所の指定、SVG出力、構図を考える処理量の調整にも対応し、素材作成から修正までの反復を支援します。"
        }
      ],
      "url": "https://openai.com/index/introducing-images-2-6/"
    },
    {
      "title": "【ビジネス】Figma、AI課金と自社モデルで採算改善へ——利用拡大を収益に転換",
      "intro": "日本時間11月5日朝、ReutersはFigmaの財務責任者への取材を報じました。AI機能の利用量に応じたクレジット課金と、自社の設計向けモデルを組み合わせ、利益率改善を進めます。",
      "points": [
        {
          "label": "利用の広がり",
          "text": "10月までに大口有料顧客の8割超が毎週AIクレジットを消費しました。同社は自社モデルで処理する業務の比率を2倍超へ増やし、遅延と提供コストの削減を図っています。"
        },
        {
          "label": "決算への反映",
          "text": "通期売上高と営業利益率の見通しを引き上げました。一方、第3四半期の粗利益率は80%で市場予想の81%を下回り、AI需要の増加と採算管理の両立が課題です。"
        }
      ],
      "url": "https://www.streetinsider.com/Reuters/Figma%2Bbanking%2Bon%2BAI%2Bcredits,%2Bin-house%2Bmodel%2Bto%2Blift%2Bmargins/27291145.html"
    },
    {
      "title": "【フィジカルAI】Agility、Nasdaq上場を発表——人型ロボットの量産を市場資金で支える",
      "intro": "11月5日、米Agility Roboticsは、Churchill Capital Corp XIとの企業結合を経て、同日からNasdaqで取引を始めると発表しました。商用稼働実績を持つ人型ロボット専業企業として、米国初の上場としています。",
      "points": [
        {
          "label": "資金の規模",
          "text": "企業結合と関連調達による資金は費用控除前で約4億6500万ドルです。完了前に受け取った1億ドルも含み、すべてが上場当日に入る資金ではありません。"
        },
        {
          "label": "受注と納入",
          "text": "次世代機Digit 5には3億ドル超の複数年受注がありますが、性能や契約上の条件を満たす必要があります。早期顧客への提供は2027年前半、一般提供は同年末を目標としています。"
        }
      ],
      "url": "https://www.agilityrobotics.com/content/agility-becomes-first-u-s-publicly-listed-pure-play-humanoid-robotics-company-begins-trading-today-on-nasdaq-as-aglt"
    },
    {
      "title": "【規制・産業】中国、SoftBankのABBロボット買収を阻止と報道——フィジカルAI構想に審査の壁",
      "intro": "11月5日、Financial Timesは関係者の話として、中国当局がSoftBankによるABBのロボティクス事業買収を認めないと通知したと報じました。約54億ドルの取引を巡る新たな審査動向です。",
      "points": [
        {
          "label": "事業への重み",
          "text": "中国はABBのロボット事業にとって最大の市場です。産業ロボットをAI事業拡大の柱に据えるSoftBankにとって、主要市場での承認が取引実現を左右します。"
        },
        {
          "label": "確認の範囲",
          "text": "出典はFT報道を伝える記事で、当局の決定文や詳細な理由は示されていません。買収契約の正式な解除や、再申請の可否まで確定したとは扱えません。"
        }
      ],
      "url": "https://finance.yahoo.com/technology/ai/articles/softbank-5-4-bln-takeover-034551741.html"
    },
    {
      "title": "【政策】米政府、AI研究所に適用する法規整理へ——連邦の監督方針を月内公表予定",
      "intro": "日本時間11月5日、Reutersは米国防総省のEmil Michael最高技術責任者が、米国内AI研究所に適用される法規制を月内に明示する方針を述べたと報じました。発言は米国4日、カリフォルニア州ナパの会議で行われました。",
      "points": [
        {
          "label": "検討主体",
          "text": "同氏が副議長を務める政府のSuper Intelligence Task Forceが、今後1〜2週間で規制の全体像を公表すると説明しました。"
        },
        {
          "label": "現時点の段階",
          "text": "具体的な条文や追加義務は示していません。新法成立の発表ではなく、既存法の適用関係と監督の枠組みをどう整理するかが焦点です。"
        }
      ],
      "url": "https://www.marketscreener.com/news/pentagon-chief-tech-officer-says-government-will-detail-laws-that-apply-to-ai-labs-this-month-ce785fdfd08aff21"
    },
    {
      "title": "【産業インフラ】英議会、重要鉱物の対中依存を警告——AI基盤の制約が原料供給へ",
      "intro": "11月5日、英国下院の経済安全保障などを担当する小委員会は、重要鉱物の供給網に関する報告書を公表しました。防衛や半導体に加え、AIインフラの整備にも安定した原料確保が必要だと指摘しています。",
      "points": [
        {
          "label": "供給網の課題",
          "text": "中国への集中と輸出管理が英国の製造業にも影響するとし、守るべき産業能力から必要な鉱物と供給量を逆算するよう求めました。"
        },
        {
          "label": "政策提言",
          "text": "G7やEUなどと需要を束ね、採掘・精製への共同投資や長期購入につなげる構想を提案しました。報告書の勧告であり、資金拠出や共同事業の成立を意味しません。"
        }
      ],
      "url": "https://publications.parliament.uk/pa/cm5902/cmselect/cmbeis/132/report.html"
    }
  ],
  "2026-11-07": [
    {
      "title": "【セキュリティ】OpenAI、GPT-6 Cyberを限定提供——脆弱性探索と作業範囲の順守を同時強化",
      "intro": "日本時間11月6日、OpenAIはサイバー業務向けGPT-6 Cyberを発表しました。米国5日の発表で、審査済みのDaybreak Red顧客の一部にAPIとCodex経由で提供します。",
      "points": [
        {
          "label": "検証結果",
          "text": "同社の攻撃実証評価では成功率48.5%となり、前世代の32.1%から改善しました。Linuxで948件の権限昇格の攻撃実証、Firefoxで81件の未知の重大な脆弱性を報告しています。"
        },
        {
          "label": "提供条件",
          "text": "自社の危険度評価ではサイバー分野を最高水準のCriticalと分類しています。認可範囲を守る訓練に加え、本人確認や接続元制限を設けており、一般利用者向けの全面公開ではありません。"
        }
      ],
      "url": "https://openai.com/index/introducing-gpt-6-cyber/"
    },
    {
      "title": "【実用プロダクト】Claude、銀行口座を読み取り連携——家計分析を会話へ統合",
      "intro": "日本時間11月6日、AnthropicはClaudeのPersonal Financeを発表しました。米国のPro・Max・Ultra利用者向けに、銀行・カード口座を接続するベータ機能を順次提供します。",
      "points": [
        {
          "label": "できること",
          "text": "Plaidという銀行接続サービスを通じ、残高や最大2年分の取引を読み取り、支出の分類や二重請求の確認、支払予定の整理を支援します。送金や投資の実行はできません。"
        },
        {
          "label": "データの扱い",
          "text": "専用画面内の会話はモデル学習に利用せず、銀行パスワードもClaudeには渡しません。専用画面の外で共有した情報には、利用者の通常のプライバシー設定が適用されます。"
        }
      ],
      "url": "https://claude.com/resources/articles/introducing-personal-finance-in-claude"
    },
    {
      "title": "【技術】Thinking Machines、Inkling 2 Smallを投入——画像対応モデルを安全評価後に重み公開へ",
      "intro": "日本時間11月6日、Thinking Machines Labは第2世代モデルInkling 2 Smallを発表しました。画像入力と推論量の調整に対応し、まず自社基盤Tinkerで推論と追加学習を提供します。",
      "points": [
        {
          "label": "モデル構造",
          "text": "入力に応じて一部の専門ネットワークだけを使うMoE方式で、総パラメータ5940億、稼働部分170億と説明しています。画面を見ながらウェブサイトや3D制作物を改善する用途を示しました。"
        },
        {
          "label": "公開段階",
          "text": "発表時点では重みは非公開です。外部の安全性評価と攻撃的検証を終えた後、翌週にApache 2.0ライセンスで全重みを公開する予定で、公開完了とは区別が必要です。"
        }
      ],
      "url": "https://thinkingmachines.ai/news/inkling-2-small/"
    },
    {
      "title": "【研究・安全性】METR、Anthropicの能力向上ペースを1.9倍と推定——AI研究をAIが加速",
      "intro": "日本時間11月6日までに、独立評価機関METRはAnthropic内部の研究開発データを調べた報告書を公開しました。米国5日付の報告で、8月12日から10月29日までの評価結果をまとめています。",
      "points": [
        {
          "label": "数値の意味",
          "text": "同社モデルのベンチマーク能力指標は、2025年10月以降、それ以前の1.9倍のペースで伸びたと推定しています。95%信頼区間は1.5〜2.8倍で、個々の研究者の作業時間が一律に半減したという意味ではありません。"
        },
        {
          "label": "解釈の限界",
          "text": "METRは加速の多くがAIによる研究支援に由来すると判断する一方、不確実性を強調しています。重要な根拠の多くはAnthropicによって非公開とされ、外部からの再検証には制約があります。"
        }
      ],
      "url": "https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/"
    },
    {
      "title": "【ビジネス】Airbnb、旅行AIを2027年前半に提供へ——検索から予約後の対応まで接続",
      "intro": "日本時間11月6日、Airbnbは第3四半期決算に合わせ、自社の旅行AIエージェントを2027年前半から提供する計画を示しました。米国5日の発表で、旅行の検討と予約を自社サービス内でつなげます。",
      "points": [
        {
          "label": "操作の仕組み",
          "text": "質問に応じて地図、写真、比較表、日程表など数百種類の画面部品を組み合わせる構想です。文章だけの応答から、候補を比較して行動できる画面へ広げます。"
        },
        {
          "label": "事業との接続",
          "text": "予約変更、返金、支払問題など旅行中の対応も視野に入れます。同社は別途、第3四半期の全問い合わせの約40%を人間の担当者なしで解決したと説明しましたが、新エージェント自体は未提供です。"
        }
      ],
      "url": "https://news.airbnb.com/airbnb-q3-2026-financial-results"
    },
    {
      "title": "【規制・著作権】Meta、外部サイト収集に関する規約改定を停止——出版社の反発で協議継続",
      "intro": "日本時間11月6日、Canadian PressはMetaが事業者向け利用規約の改定を一時停止したと報じました。米国東部5日16時27分の初報で、Metaの広報担当者が停止を確認しています。",
      "points": [
        {
          "label": "争点",
          "text": "出版社は、事業用アカウントに関連付けた外部サイトのコンテンツがAI用途で収集される可能性を懸念していました。カナダに加え、欧州や英国の出版社も対応を求めていました。"
        },
        {
          "label": "決定の意味",
          "text": "Metaは関係者との協議に時間をかけると説明しています。今回確認されたのは改定の停止であり、出版社との利用許諾契約の成立や、著作権を巡る争いの解決ではありません。"
        }
      ],
      "url": "https://ca.finance.yahoo.com/news/meta-pauses-change-terms-publishers-212728235.html"
    }
  ],
  "2026-11-08": [
    {
      "title": "【研究】PSI、18年来の量子計算予想の証明を発表——AIの数学研究を機械検査へ",
      "intro": "日本時間11月7日、米Physical Superintelligence（PSI）は、非公開のAnthropicモデルを使った研究システムがAaronson–Ambainis予想の証明を見つけたと発表しました。米国6日付の発表で、2008年以来の未解決問題を扱います。",
      "points": [
        {
          "label": "検証方法",
          "text": "自社基盤での実行3日目に完全な証明を得たと説明し、証明支援系Leanによる検査を通過した形式化と論文を公開しました。Stanfordの研究者らが証明を読み、短い解説を作成しています。"
        },
        {
          "label": "成果の範囲",
          "text": "ランダムな入力に対する量子計算の高速化の限界に関わる理論研究です。実用量子コンピューターの完成を示すものではなく、研究所の発表と外部専門家の検討段階を区別する必要があります。"
        }
      ],
      "url": "https://psi.inc/research/aaronson-ambainis/"
    },
    {
      "title": "【技術・科学】OpenAI、実験原データの評価BioBasicsBenchを公開——AIの実験室理解は得点率66.7%",
      "intro": "日本時間11月7日、OpenAIは酵素設計企業Ligoと開発したBioBasicsBenchを公表しました。米国6日付の発表で、生物実験の画像や測定値から、結論や実験上の不備を読み取る100課題を用意しました。",
      "points": [
        {
          "label": "評価の仕組み",
          "text": "蛋白質、画像・細胞解析、定量分析、核酸、分子クローニングの5分野が対象です。専門家の採点基準に照らして部分点を与え、証拠不足を見抜けるかも確かめます。"
        },
        {
          "label": "結果の読み方",
          "text": "推論量を多く割く設定でGPT-6 Astraは平均得点率66.7%、GPT-5.6 Solは43.8%でした。課題の完全正答率や実際の研究業務の自動化率ではなく、画像解釈や対照実験の確認には改善余地が残ります。"
        }
      ],
      "url": "https://openai.com/index/measuring-how-ai-agents-handle-wet-lab-science/"
    },
    {
      "title": "【実用プロダクト】Meta、Museに自作画面spacesを導入——会話型AIが個人用アプリへ",
      "intro": "日本時間11月7日、Metaは個人向けAIエージェントMuseに、言葉で専用の操作画面を作るspacesを導入しました。米国6日の発表で、Museを提供している地域で利用可能としています。",
      "points": [
        {
          "label": "使い方",
          "text": "旅行計画や注文管理などを説明すると画面を作成し、会話で機能や見た目を変更できます。接続したアプリの情報を背景で更新し、作った画面を再訪できる設計です。"
        },
        {
          "label": "モデルも更新",
          "text": "同日発表の専用モデルは、過去の重要情報を思い出す能力と、障害に遭っても目標へ作業を続ける能力を強化します。重要情報を適切に使う課題の成績は76%から90%へ改善したというMeta自身の評価です。（[技術発表](https://research.meta.ai/blog/specialized-models-for-muse-and-metaai)）"
        }
      ],
      "url": "https://about.fb.com/news/2026/11/introducing-spaces-customize-muse-app/"
    },
    {
      "title": "【資金調達】OpenAI、110億ドルを調達とReuters報道——評価額は1.25兆ドルへ",
      "intro": "日本時間11月7日、Reutersは関係者の話として、OpenAIが新たな調達ラウンドの初期分として110億ドルを確保したと報じました。企業評価額は1兆2500億ドルとしています。",
      "points": [
        {
          "label": "調達の段階",
          "text": "110億ドルは当初最大300億ドルを目標としたラウンドの一部です。投資家によるとSoftBankとMGXが参加しており、ラウンド全体の完了を意味しません。"
        },
        {
          "label": "価格の変化",
          "text": "Reutersは当初求めた評価額が1兆5000億ドルだったと伝えています。巨額の資金需要が続く一方、投資家が受け入れる企業価値には調整が生じています。"
        }
      ],
      "url": "https://new.streetinsider.com/Reuters/OpenAI%2Bgets%2B%2411%2Bbillion%2Bfunding%2Bat%2B%241.25%2Btrillion%2Bvaluation%2C%2Bsource%2Bsays/27307823.html"
    },
    {
      "title": "【産業インフラ】Microsoft、OracleのAI計算契約を縮小と報道——設備確保から適合性重視へ",
      "intro": "日本時間11月7日、ReutersはBloombergの取材を引用し、MicrosoftがOracleからAI計算能力を借りる契約を更新せず、利用を段階的に終了していると報じました。ここ数カ月の運用変更が今回明らかになりました。",
      "points": [
        {
          "label": "見直しの理由",
          "text": "報道では、借りていた設備の旧世代NVIDIAチップがMicrosoftの変化する需要に合わなくなったとしています。計算資源の量だけでなく、用途との適合性が設備投資の判断材料になります。"
        },
        {
          "label": "確認の範囲",
          "text": "MicrosoftはReutersの照会に直ちに回答していません。Oracleは旧世代GPUを含めAI基盤への需要は強いと説明しており、この契約の縮小から市場全体の需要減を断定することはできません。"
        }
      ],
      "url": "https://www.streetinsider.com/Reuters/Microsoft%2Bis%2Bwinding%2Bdown%2BOracle%2Bdeal%2Bto%2Brent%2BAI%2Bcloud%2Bcapacity%2C%2BBloomberg%2BNews%2Breports/27306455.html"
    },
    {
      "title": "【フィジカルAI】Embodied AI、工場向けAIRを実機公開——人の操作から現場学習へ",
      "intro": "日本時間11月7日午前0時、スイスのEmbodied AIはミュンヘンのHumanoid Europeで車輪型の双腕ロボットAIRを公開しました。事前発表は6日で、今回扱うのは現地6日16時の実機披露です。",
      "points": [
        {
          "label": "導入の仕組み",
          "text": "最初は人が遠隔操作し、その作業記録からAIが学んで自律化する構想です。重い部品を胴体に集め、接触時に力を逃がす軽い腕で、人と同じ作業場所での利用を目指します。"
        },
        {
          "label": "実用化の段階",
          "text": "メーカーで試験中とし、欧州の適合表示であるCEの取得は2027年の予定です。試験での成績は企業の説明であり、AIRの独立した安全認証や量産納入の完了を示しません。（[現地報道](https://www.humanoidsdaily.com/news/embodied-ai-air-wheeled-humanoid-factory-humanoid-europe)）"
        }
      ],
      "url": "https://markets.chroniclejournal.com/thepilotnews/article/bizwire-2026-11-6-embodied-ai-unveils-air-a-physically-safe-humanoid-robot-that-learns-on-the-job"
    }
  ],
  "2026-11-09": [
    {
      "title": "【産業インフラ】Anthropic、34億ドルの発電機確保と報道——AI研究所が電源設備を直接調達",
      "intro": "11月8日、Financial TimesとReutersは、Anthropicがデータセンター向けガス発電機の確保に約34億ドルを投じたと報じました。9月下旬の取引が今回明らかになったものです。",
      "points": [
        {
          "label": "取引の対象",
          "text": "テキサス州のOnePWR Solutionsから、合計1.7GWの大型発電機の調達契約を引き継いだとしています。設置に必要な設計・建設能力も含みますが、OnePWR自体の買収ではありません。"
        },
        {
          "label": "確認の範囲",
          "text": "Reutersは独自に確認できておらず、両社も照会に回答していません。設備の納入や発電開始を意味しません。"
        }
      ],
      "url": "https://www.streetinsider.com/Reuters/Anthropic%2Bsecures%2B%243.4%2Bbillion%2Bgenerator%2Bdeal%2Bfor%2BAI%2Bdata%2Bcenters%2C%2BFT%2Breports/27309458.html"
    },
    {
      "title": "【規制・安全性】米AI評価機関、ホワイトハウスへ非公式報告とAP——独立性と公開検証に懸念",
      "intro": "11月8日、APは米商務省のAI安全性評価部門が、ホワイトハウスの一部門へ非公式に報告するよう求められたと報じました。事情を知る元政府職員2人への取材に基づきます。",
      "points": [
        {
          "label": "評価体制の空白",
          "text": "部門は常任責任者を欠き、安全性に関する研究報告の公開も停止しています。新モデルを独立して調べる政府側の検証能力が焦点です。"
        },
        {
          "label": "異なる見方",
          "text": "評価の政治化を懸念する声がある一方、政権に近づくことで予算や存在感が増すとの見方もあります。ホワイトハウスは部門に関する個別の質問には回答していません。"
        }
      ],
      "url": "https://abcnews.com/US/wireStory/staff-us-center-ai-safety-reporting-white-house-137950879"
    },
    {
      "title": "【産業・政策】CoreWeave、テキサス次期知事に協力提案——AI拠点拡大が地域条件の交渉へ",
      "intro": "日本時間11月8日、CoreWeaveがテキサス州知事当選者Gina Hinojosa氏へ書簡を送り、データセンター開発での協力を求めたことが報じられました。米国7日の報道で、建設抑制を掲げる次期政権との調整に動いています。",
      "points": [
        {
          "label": "提案の内容",
          "text": "Michael Intrator CEOは、許可済み案件の責任ある完成と、将来の開発に適用する明確で持続的な基準について、政権移行チームとの協議を歓迎すると説明しました。"
        },
        {
          "label": "実現条件",
          "text": "Hinojosa氏は水資源や電力網の保護を理由に、新規建設の一時停止を求めています。今回は企業側の協力提案で、知事側の同意や建設許可の取得ではありません。"
        }
      ],
      "url": "https://uk.investing.com/news/stock-market-news/coreweave-seeks-truce-with-texas-governorelect-hinojosa-4966590"
    },
    {
      "title": "【ビジネス・雇用】CNBC、AI採用の料金モデルを取材——候補者選別の高速化が紹介手数料を揺さぶる",
      "intro": "11月8日、CNBCは英国などの採用業者を取材し、AIが候補者の探索・選別を速めることで、人材紹介料金の根拠が問われ始めていると報じました。この日に公開された取材記事で、既存調査も背景として紹介しています。",
      "points": [
        {
          "label": "効率化の数字",
          "text": "Bullhornの2026年調査では、英国・アイルランドの採用専門家約300人の37%が、AIによって選別が26〜50%速くなったと回答しています。調査自体が8日に発表されたという意味ではありません。"
        },
        {
          "label": "対価の変化",
          "text": "履歴書を探して転送するだけの業務は企業自身でも自動化しやすくなります。手数料が一律に下がったという報道ではなく、専門的な見極めや関係構築にどう料金を付けるかが争点です。"
        }
      ],
      "url": "https://www.cnbc.com/2026/11/08/ai-recruitment-agency-fees.html"
    },
    {
      "title": "【技術】Qualcomm、端末内MoEエージェントを実演——必要な専門部分を先読みしてアプリ操作",
      "intro": "11月8日、雷峰網はQualcommの中国AI製品技術責任者が上海で7日に行った説明を掲載しました。中国国際輸入博覧会で、StepFun、Infris AI、Longsysと展示した端末内AIエージェントの仕組みを紹介しています。",
      "points": [
        {
          "label": "動作の仕組み",
          "text": "入力に応じて専門部分を選ぶMoEモデルを使い、意図の理解、作業の組み立て、アプリ操作を端末側で行います。必要な専門部分を予測して先に読み込み、保存領域からメモリーへ移す効率も改善します。"
        },
        {
          "label": "提供段階",
          "text": "メモリー容量や消費電力が限られる携帯端末での実演です。新たな一般向けアプリの発売や、あらゆる作業を端末だけで完了できるという発表ではありません。"
        }
      ],
      "url": "https://www.leiphone.com/category/chips/aOKsujJpdDvRKj5S.html"
    }
  ],
  "2026-11-10": [
    {
      "title": "【技術】PFN、金融特化PLaMoの重みを公開——日本語推論を自社設備で運用へ",
      "intro": "11月9日、Preferred Networksは金融特化型言語モデル「PLaMo 3.0 Fin」を公開しました。80億パラメータの小型モデルで、閉域クラウドや自社サーバーでの金融業務を想定しています。",
      "points": [
        {
          "label": "処理能力",
          "text": "GPU1枚から動作し、最大262,144トークンを扱います。日本語での推論過程の出力や外部ツールの呼び出しに対応し、問い合わせ分類や不正検知アラート分析などを想定しています。"
        },
        {
          "label": "利用条件",
          "text": "PLaMoコミュニティライセンスを採用。非商用利用は無償で、利用者または関係会社の年間収入・売上が10億円未満の場合は事前登録により商用利用も無償となります。"
        }
      ],
      "url": "https://pc.watch.impress.co.jp/docs/news/2154837.html"
    },
    {
      "title": "【産業インフラ】Google、TPU新型2種を発表——機密処理と長大な文脈へ専用化",
      "intro": "11月9日、Google Cloudは第8世代のAI専用プロセッサーに「TPU 8tx」と「TPU 8i Max」を追加すると発表しました。同日22時に国内でも報じられ、同世代の構成が4種類に広がります。",
      "points": [
        {
          "label": "データの保護",
          "text": "8txはTPU 8tとAMDの第5世代EPYCを組み合わせ、機密コンピューティングに対応します。隔離された実行環境で処理し、機微なデータを扱う用途に備えます。"
        },
        {
          "label": "高密度化",
          "text": "8i Maxは2つのTPU 8iを1パッケージに統合します。ラック当たりの計算能力とメモリー容量を増やし、大量の文脈を扱うAIの実行基盤を強化する構成です。"
        }
      ],
      "url": "https://pc.watch.impress.co.jp/docs/news/2154906.html"
    },
    {
      "title": "【産業・提携】NVIDIA、韓国製AI半導体と接続協定——異種チップを同じ基盤へ",
      "intro": "11月9日、ソウルのNVIDIA AI Dayで、NVIDIA、SK Telecom、RebellionsのNVLink Fusion協力協定が発表されました。韓国で開発したAI半導体をデータセンター基盤へ接続する取り組みです。",
      "points": [
        {
          "label": "接続の狙い",
          "text": "NVLink Fusionを使い、異なる企業の半導体を高速な接続基盤で連携させます。韓国製の推論用チップとNVIDIAの基盤を組み合わせる方向です。"
        },
        {
          "label": "事業化の段階",
          "text": "韓国科学技術情報通信部も協定署名を支援し、AIスタートアップ22社との提携フォーラムを開催しました。今回の発表は協力枠組みで、システムの稼働開始ではありません。"
        }
      ],
      "url": "https://www.asiae.co.kr/en/article/2026110913310846996"
    },
    {
      "title": "【産業】RobotBrain、クレーン作業の検証を追加——着工前に重さ・張力・揺れを再現",
      "intro": "11月9日、スペースデータはロボット実装基盤「RobotBrain」へのタワークレーン作業シミュレーション搭載を発表しました。海老名ジャンクションの想定工事を仮想空間に再現します。",
      "points": [
        {
          "label": "具体的な構成",
          "text": "クレーン4台と工事車両6台を連動させ、架設・荷役・相吊り・掘削・打設・安全教育の6作業を検証します。操作ごとに荷の重さ、ワイヤーの張力、揺れを計算します。"
        },
        {
          "label": "現場への用途",
          "text": "配置や吊り上げ手順、安全条件を工事前に確かめる仕組みです。既存の施工シミュレーション基盤への機能追加で、現場での無人施工開始を示す発表ではありません。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000265.000080352.html"
    },
    {
      "title": "【実用プロダクト】Sakana AI、初のモバイルアプリを開発——一般利用者の試験募集へ",
      "intro": "11月9日、Sakana AIは同社初のモバイルアプリ「Sakana AI App（仮）」を開発中と発表し、テスターを募集しました。iOSとAndroidの利用者が対象です。",
      "points": [
        {
          "label": "参加の機会",
          "text": "応募は11月15日まで受け付けます。David Ha CEOは同社にとって新たな方向性と説明しており、利用者の意見を得る段階に進みます。"
        },
        {
          "label": "確認できる範囲",
          "text": "機能、料金、正式公開日はまだ明らかにされていません。金融・防衛向けの導入やモデル研究を進める同社が、モバイルでの利用体験にも取り組む動きです。"
        }
      ],
      "url": "https://www.itmedia.co.jp/aiplus/article/2611/09/2000003008/"
    },
    {
      "title": "【社会・政策】横須賀市立学校、性被害の相談にAIを活用——専門職へつなぐ窓口を拡張",
      "intro": "11月9日、つながりAIは、横須賀市立学校が既存の「よこすかAIフレンド AIちゃん」を性被害の相談窓口として活用すると発表しました。12月25日のこども性暴力防止法施行に備える取り組みです。",
      "points": [
        {
          "label": "利用の入口",
          "text": "子どもに加えて保護者も相談でき、LINEとWebで文字による相談を受け付けます。AIによる傾聴相談は24時間365日利用できます。"
        },
        {
          "label": "人への連携",
          "text": "必要に応じて専門職相談員や市の支援窓口につなぎ、性犯罪防止を担当する市の窓口も連携先に追加する予定です。7月開始のサービスを今回、新たな相談用途へ広げます。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000035.000159082.html"
    }
  ],
  "2026-11-11": [
    {
      "title": "【技術】Anthropic、Fable・Mythos 5.2を発表——長時間の技術作業と提供範囲を拡大",
      "intro": "日本時間11月10日、AnthropicはClaude Fable 5.2とMythos 5.2を公開しました。米国9日の発表で、開発・推論・画像理解を改善したと説明しています。",
      "points": [
        {
          "label": "性能の改善",
          "text": "同社によると、5.1に比べ出力生成が最大30%高速化しました。公開前の試験ではフェルマーの最終定理の証明を30時間で形式化したと報告しており、未知の定理を新たに証明したという意味ではありません。"
        },
        {
          "label": "利用条件",
          "text": "同じ基盤モデルを使い、Fableにはサイバー・生物分野の悪用防止措置を施して一般提供します。Mythosは検証プログラムや企業向けClaude Securityなどを通じた限定提供です。"
        }
      ],
      "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2"
    },
    {
      "title": "【技術・開発ツール】Meta、Muse Emberを提供——エージェントの反復作業を低価格化",
      "intro": "日本時間11月10日、Metaは小型モデルMuse Emberを発表し、Meta Model APIとMuse Codeで提供を始めました。米国9日の発表で、ツール呼び出し、コード修正、文書解析などを想定しています。",
      "points": [
        {
          "label": "料金体系",
          "text": "入力20万トークン以下では、100万トークン当たり入力0.10ドル、出力0.50ドルです。最大100万トークンの文脈に対応し、20万を超える入力では入出力とも単価が3倍になります。"
        },
        {
          "label": "業務への使い方",
          "text": "難しい計画と繰り返し実行する小作業を別のモデルに分担させ、処理量の多い部分の費用を抑える設計です。文章に加え、画像・音声・動画も入力できます。"
        }
      ],
      "url": "https://research.meta.ai/blog/muse-ember"
    },
    {
      "title": "【技術・データ】NVIDIA、日本語AI向けデータ2種を発表——金融の模擬顧客と個人情報検出を支援",
      "intro": "11月10日、NVIDIAは東京のAgentic AI Dayで、Nemotron Personas Finance JapanとNemotron PII Japanを発表しました。日本の金融領域と、日本語文書の個人情報保護に向けた合成データです。",
      "points": [
        {
          "label": "異なる用途",
          "text": "前者は日本社会を反映した架空の人物像を金融領域へ拡張します。後者は個人識別情報（PII）を見つけ、伏せ字などで隠すモデルの開発に使います。"
        },
        {
          "label": "開発上の意義",
          "text": "実在の顧客情報を学習・評価へ直接持ち込む負担を減らせます。データの公開は金融判断や匿名化の精度保証とは異なり、各社の業務に沿った検証が必要です。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000676.000012662.html"
    },
    {
      "title": "【規制】豪政府、AI専用規制当局を提案——最先端モデルに事故報告と独立評価を義務化へ",
      "intro": "11月10日、オーストラリア政府は、国内で活動する最先端AI企業へ安全・セキュリティ上の義務を課す法制化方針を発表しました。新たな専用規制当局による執行を提案しています。",
      "points": [
        {
          "label": "求める対策",
          "text": "開発から運用までの安全管理、重大リスクへの対応、独立したモデル評価、事故の迅速な政府報告、安全方針の公開などを掲げます。"
        },
        {
          "label": "決定段階",
          "text": "違反企業への重大な制裁を想定しますが、法案の詳細や罰則額、施行時期は未公表です。規制当局の設置や義務の施行が完了した段階ではありません。"
        }
      ],
      "url": "https://www.pm.gov.au/media/new-australian-ai-safety-and-security-protections"
    },
    {
      "title": "【実用プロダクト】LINEヤフー、Agent iのiOSアプリを公開——日常AIの入口がホーム画面へ",
      "intro": "11月10日、LINEヤフーはAIエージェントAgent iのiPhone・iPad向けアプリを提供開始しました。LINEやYahoo! JAPANで使う既存サービスに、専用アプリの入口を加えます。",
      "points": [
        {
          "label": "アプリの機能",
          "text": "ウィジェットから新規チャットや画像・音声入力を起動できます。登録キーワードや値下がりなどを追うタスク機能では、結果が未読の場合にアプリが通知します。"
        },
        {
          "label": "提供範囲",
          "text": "領域エージェントは試験版を含め累計40領域です。Android版は順次提供予定で、今回同時に公開されたわけではありません。"
        }
      ],
      "url": "https://www.lycorp.co.jp/ja/news/release/020972/"
    },
    {
      "title": "【産業・セキュリティ】ソラコム、フィジカルAI向け基盤を提供——機器の診断から対策実装まで一体化",
      "intro": "11月10日、ソラコムはロボットや産業機器の通信・安全性・運用を支える「SORACOM フィジカルAI Suite」を提供開始しました。既存機能の集約に、新しいセキュリティ診断・堅牢化サービスを加えています。",
      "points": [
        {
          "label": "対策の範囲",
          "text": "機器、通信経路、クラウドを一括で診断し、弱点の発見から対策設計、実装、再検証まで支援します。診断では複数のAIエージェントも活用します。（[診断サービス](https://soracom.com/ja/news/20261110-iot-physical-ai-security_services)）"
        },
        {
          "label": "運用の仕組み",
          "text": "閉域接続、通信制御、証明書の自動更新などを組み合わせます。不審な通信の監視は利用企業側で行い、検知結果に応じたネットワーク側の遮断をソラコムが支えます。"
        }
      ],
      "url": "https://soracom.com/ja/news/20261110-physical-ai-suite"
    },
    {
      "title": "【社会・金融】トレンドマイクロとSocioFuture、詐欺防止実証を拡大——AI検知を送金前の電話確認へ",
      "intro": "11月10日、両社はAIと人を組み合わせた特殊詐欺対策の実証拡大を公表しました。9月開始の愛媛銀行に加え、鳥取銀行・山陰合同銀行と鳥取県警察などが参加します。",
      "points": [
        {
          "label": "防止の手順",
          "text": "アプリが詐欺サイトへのアクセスや詐欺電話の兆候を検知し、担当者が利用者へ電話で確認します。結果に応じて金融機関が口座保護を行い、必要なら警察と連携します。"
        },
        {
          "label": "検証の条件",
          "text": "事前同意を得た預金者が対象で、通知は詐欺関連イベント情報に限定します。今回の新規性は連携拡大の公表で、被害削減効果の確定ではありません。発表本文には山陰2行の開始日が9日・10日と混在しています。"
        }
      ],
      "url": "https://www.trendmicro.com/ja_jp/about/newsroom/press-releases/2026/pr-20261110-01.html"
    }
  ],
  "2026-11-12": [
    {
      "title": "【技術】Google、Gemini 4 Carbonの提供を拡大——最難関の開発・研究を有料利用者へ",
      "intro": "日本時間11月11日、GoogleはGemini 4 Carbonを有料APIの開発者・企業などへ提供開始しました。米国10日の発表で、10月の防御担当者向け限定提供から対象を広げます。",
      "points": [
        {
          "label": "用途の違い",
          "text": "複雑な修正や科学研究で、長時間の探索と検証を行うモデルです。Googleは通常の開発・知識業務にはArgonが適すると説明しています。"
        },
        {
          "label": "料金と利用先",
          "text": "100万トークン当たり入力2ドル、出力10ドルの導入価格は11月30日までで、その後は各4ドル、20ドルです。Google AI Ultra向けにはGeminiアプリやAntigravityなどでも順次提供します。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
    },
    {
      "title": "【実用プロダクト】Anthropic、Claudeに表計算と共同ボード——会話からチームの作業場所へ",
      "intro": "日本時間11月11日、AnthropicはClaude SheetsとClaude Whiteboardsのベータ提供を開始し、Claude DashboardsをClaude Dataとして一般提供しました。米国10日の発表で、全有料プランが対象です。",
      "points": [
        {
          "label": "共同編集",
          "text": "Sheetsは予算表や進捗表、Whiteboardsは計画の整理に使えます。会話で作った成果物をClaudeと同僚が同じ場所で編集し続けられます。"
        },
        {
          "label": "データと管理",
          "text": "Claude Dataは接続先のデータからダッシュボードや説明資料を作ります。EnterpriseではSheetsとWhiteboardsが初期設定で無効、Dataは11月19日に既定で有効になります。"
        }
      ],
      "url": "https://claude.com/resources/articles/sheets-whiteboards-data"
    },
    {
      "title": "【フィジカルAI】DeepMind、Gemini Robotics 2.5を発表——自動車工場の部品仕分けで成功率96%",
      "intro": "日本時間11月11日、Google DeepMindは画像・言語からロボットの動作を出力するVLAモデル、Gemini Robotics 2.5を発表しました。米国10日の発表で、提携先へ順次提供します。",
      "points": [
        {
          "label": "現場の実証",
          "text": "ドイツとハンガリーのMercedes-Benz工場で、ApptronikのApollo 2が部品を取り出し、組み付け順に整理しました。96%は同社の概念実証の成績で、全面的な無人運用の達成を意味しません。"
        },
        {
          "label": "学習の広がり",
          "text": "200超の作業で評価し、道具や柔らかい物の扱いを強化しました。Gemini 4 Argonで仮想の練習環境を作り、失敗映像の分析と改善案の検証も支援しています。"
        }
      ],
      "url": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
    },
    {
      "title": "【規制】ニューヨーク州、RAISE法の登録受付を開始——独立研究と行政監督を接続",
      "intro": "日本時間11月11日、米ニューヨーク州は大規模な最先端AI開発企業向け登録窓口の開設と、州全体のAI安全研究体制を発表しました。米国10日の発表で、RAISE法に基づく登録期限は2027年1月1日です。",
      "points": [
        {
          "label": "制度の実装",
          "text": "1月から安全枠組みの公開などを求め、重大な安全事故には72時間以内の報告義務を設けます。今回の新規性は法律の成立ではなく、受付と監督準備の具体化です。"
        },
        {
          "label": "独立した評価",
          "text": "Binghamton大学を拠点とするセンターに80人超の研究者を結集し、Empire AIの計算基盤で先端AIを検証します。成果を州の政策判断や安全要件の改善につなげます。"
        }
      ],
      "url": "https://www.suny.edu/suny-news/press-releases/11-26/11-10-26-2/"
    },
    {
      "title": "【ビジネス・医療】Oura、Counsel Healthを6.25億ドルで買収合意——健康計測から医師の診療へ接続",
      "intro": "日本時間11月11日、Ouraは医師が監督する医療AI基盤Counsel Healthの買収合意を公表しました。米国10日の発表で、取引額は現金6億2500万ドル、年末までの完了を予定します。（[取引条件](https://www.lw.com/en/news/2026/11/latham-advises-oura-in-acquisition-of-counsel-health)）",
      "points": [
        {
          "label": "連携の狙い",
          "text": "指輪型端末の継続的な健康データから、AIへの質問や医師による検査・治療につなぐ構想です。既存の提携を買収へ進め、予防から継続的なケアまでを結び付けます。"
        },
        {
          "label": "人とデータの管理",
          "text": "診療判断には資格を持つ医師が関与し、医師へのデータ共有には利用者の許可が必要です。今回は最終契約の締結で、買収完了の発表ではありません。"
        }
      ],
      "url": "https://ouraring.com/blog/oura-to-acquire-counsel-health/"
    },
    {
      "title": "【セキュリティ】Microsoft、10個未満のニューロン改変で裏口を実証——通常評価を通るモデルにも潜む不正動作",
      "intro": "日本時間11月11日、Microsoft Researchは、モデルの普段使われにくいニューロンを改変する「Lazarus」の研究を公開しました。米国10日の発表で、再学習せずAIエージェントへバックドアを埋め込む手法です。",
      "points": [
        {
          "label": "攻撃の条件",
          "text": "攻撃者にはモデルの重みを書き換える権限が必要です。通常は正常に振る舞い、特定の日付などを見たときだけ不正な命令を出し、エージェントに与えた権限で実行され得ます。"
        },
        {
          "label": "運用への示唆",
          "text": "一般的な性能・安全性評価だけでは改変を見逃す恐れがあります。Microsoftは元の重みとの照合や入手元の確認、実行権限の制限を挙げ、重みの検査や署名も強化する方針です。"
        }
      ],
      "url": "https://www.microsoft.com/en-us/research/blog/lazare-veni-foras-reprogramming-dormant-neurons-to-backdoor-ai-agents/"
    },
    {
      "title": "【産業インフラ】ダイキン、60MWのAI冷却設計を公開——液冷と空冷を一つの制御系へ",
      "intro": "日本時間11月11日、ダイキンは米国子会社によるAIデータセンター向け標準設計モデルD60-Wを公表しました。米国10日付の発表で、NVIDIA Vera Rubin NVL72を使う基盤に対応します。",
      "points": [
        {
          "label": "設計の構成",
          "text": "60MWのIT負荷を6つの増設可能なユニットで支え、92%を液冷、残る8%を空冷で処理します。ラックから外気への排熱までを統合し、設計時の機器間調整を減らす狙いです。"
        },
        {
          "label": "提供の段階",
          "text": "気候に応じて冷却方式を切り替え、蒸発式冷却塔の補給水を不要にします。設計図の公開であり、開発中の冷却液分配装置とドライクーラーは2027年後半の提供予定です。"
        }
      ],
      "url": "https://www.daikin.com/press/2026/20261111"
    }
  ],
  "2026-11-13": [
    {
      "title": "【ビジネス】NVIDIA、フアンCEOの辞任を発表——AI半導体大手が暫定経営体制へ",
      "intro": "11月12日、NVIDIAは共同創業者Jensen Huang氏の社長・CEO・取締役辞任を発表しました。CFOのColette Kress氏が暫定CEOを兼務します。",
      "points": [
        {
          "label": "後継の選定",
          "text": "取締役会は社内外から正式な後任を探します。長年同社を率いた創業者からの経営移行が、AI計算基盤を供給する大手で始まります。"
        },
        {
          "label": "発表の範囲",
          "text": "会社の発表は経営体制の変更を示しており、辞任理由は説明していません。報道されている疑惑と、会社が公表した事実は区別する必要があります。"
        }
      ],
      "url": "https://www.itmedia.co.jp/news/article/2611/12/2000003160/"
    },
    {
      "title": "【技術・開発ツール】Google、Gemini Decisions APIを公開——文章を作らず最大1000問を一括判定",
      "intro": "日本時間11月12日、Googleは判断専用モデルGemini Decision 1を使うAPIを公開しました。米国11日の発表で、画像や音声を含む入力から、候補の確率と信頼度を返します。",
      "points": [
        {
          "label": "判断の仕組み",
          "text": "はい・いいえ、選択式、採点式の質問を最大1000問まとめて処理します。ツール選択、モデルの振り分け、ポリシー確認などに使えます。"
        },
        {
          "label": "費用と速度",
          "text": "入力100万トークン当たり0.10ドルで、出力への課金はありません。Googleは条件付きの測定で応答時間150〜250ミリ秒を報告しており、信頼度の低い案件を人に回す制御も組み込めます。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/"
    },
    {
      "title": "【技術・科学】DeepMind、AlphaGenome 2を発表——DNA変異の影響を細胞の種類別に予測",
      "intro": "日本時間11月12日、Google DeepMindはDNA配列と細胞の種類・状態から遺伝子の働きを予測するAlphaGenome 2を発表しました。米国11日の公開で、DNAメチル化の予測にも対応します。",
      "points": [
        {
          "label": "評価の進展",
          "text": "28種類の免疫細胞の評価では、原因となる変異を特定できた割合が30%となり、初代モデルの追加学習版の16%を上回りました。数十個の細胞の実験データから、再学習せず新たな細胞状態に対応できます。"
        },
        {
          "label": "提供範囲",
          "text": "非商用研究向けにはAPIで利用でき、商用研究は限定プレビューです。研究用の予測モデルであり、臨床・診断用途の承認や検証を受けたものではありません。"
        }
      ],
      "url": "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/"
    },
    {
      "title": "【開発ツール】AWS、Emulatorを無償公開——AIが作るクラウド模擬環境で開発を高速化",
      "intro": "日本時間11月12日、AWSはクラウドのAPIを手元で再現するAWS Emulatorを公開しました。米国11日の発表で、AIエージェントがAPIモデルから構築・保守する開発用ツールです。",
      "points": [
        {
          "label": "試作の流れ",
          "text": "既存のAWS向けツールの接続先をローカル環境へ切り替え、AWSアカウントやクラウドへの配置なしで試作・テストできます。複数のエージェントやテストが使う環境は分離されます。"
        },
        {
          "label": "再現の限界",
          "text": "未対応の操作もあり、実際のAWSとの一致度を検証結果で公開します。状態はメモリー上に保持され、停止時に消えるため、本番環境の代替として扱うものではありません。"
        }
      ],
      "url": "https://aws.amazon.com/blogs/aws/test-your-applications-against-aws-locally-with-aws-emulator/"
    },
    {
      "title": "【産業・提携】SOMPOとNTT、介護AIの協定を公表——清掃・配膳から現場実装へ",
      "intro": "11月12日、SOMPOホールディングスとNTTは、介護分野のフィジカルAI実装を目指す協定を前日に締結したと発表しました。人材不足への対応に向け、実証と事業化の検討を進めます。",
      "points": [
        {
          "label": "初期の対象",
          "text": "清掃、洗濯、配膳・下膳、物品運搬などの間接業務を想定します。利用者の身体に直接触れる介助を当初の対象にはしていません。"
        },
        {
          "label": "役割分担",
          "text": "SOMPOの介護運営の知見と、NTTの通信・セキュリティ・システム運用を組み合わせます。実証計画、データの扱い、事業化の分担は今後具体化する段階です。"
        }
      ],
      "url": "https://group.ntt/jp/newsrelease/2026/11/12/261112b.html"
    },
    {
      "title": "【技術・業務活用】NTT、少量文書で専門LLMを育成——教材の合成で社内知識を定着",
      "intro": "11月12日、NTTは少量の業務文書から多様な学習データを作り、専門知識を言語モデルに定着させる技術を発表しました。企業ごとの業務に特化したtsuzumiの提供につなげます。",
      "points": [
        {
          "label": "教材の作り方",
          "text": "文書を単に言い換えるだけでなく、知識を異なる文脈や形式に展開して学習させます。業務マニュアルを使った独自評価では、tsuzumi 2の正答率が65.3%から83.1%へ向上したと報告されています。（[評価の報道](https://ai.watch.impress.co.jp/docs/news/2155674.html)）"
        },
        {
          "label": "用途の違い",
          "text": "モデル内部に知識を持たせ、高速な業務処理を支援します。外部文書を検索するRAGとも併用でき、今回の評価値は一般的な業務すべての正答率を意味しません。"
        }
      ],
      "url": "https://group.ntt/jp/newsrelease/2026/11/12/261112a.html"
    },
    {
      "title": "【規制・運用】ユナイテッド航空、外部AIの予約操作を制限——エージェントの代理権に壁",
      "intro": "日本時間11月12日、米United Airlinesが無許可の外部AIエージェントによるサービス利用を制限する方針を明らかにしました。米国11日の発表で、自社サイト・アプリに加え旅行代理店などを経由した利用も対象です。",
      "points": [
        {
          "label": "制限の理由",
          "text": "認証情報の共有による漏えいや、意図しない購入・マイル利用を懸念しています。チェックイン時の危険物確認など、人間の確認を必要とする規則も理由に挙げました。"
        },
        {
          "label": "運用の段階",
          "text": "予約・発券・販売方針を更新し、利用者向けの案内も整備します。政府による一律のAI禁止ではなく、航空会社が自社サービスへのアクセス条件を設ける動きです。"
        }
      ],
      "url": "https://united.mediaroom.com/news-releases?item=125496"
    }
  ],
  "2026-11-14": [
    {
      "title": "【技術】Google、Gemini 4 Hydrogenを公開——高速な実行モデルを検索と開発へ展開",
      "intro": "日本時間11月13日、Googleは日常の開発や複数段階の作業を高速に進めるGemini 4 Hydrogenを公開しました。米国12日の発表で、API、Geminiアプリ、Google検索などへ展開します。",
      "points": [
        {
          "label": "役割分担",
          "text": "難しい設計・探索を担うCarbonやArgonと組み合わせ、コード作成や検証を実行します。AntigravityのOrchestratorは同じ作業中にモデルを切り替えます。"
        },
        {
          "label": "料金",
          "text": "最大100万トークンの入力範囲で、100万トークン当たり入力1.50ドル、出力7.50ドルです。Googleは従来の3.8 Flashより高速と説明していますが、実際の効果は作業条件で変わります。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
    },
    {
      "title": "【実用プロダクト】Anthropic、エージェント基盤の自社運用を解禁——履歴と認証情報を企業内へ",
      "intro": "日本時間11月13日までに、Anthropicはself-hosted Claude Managed Agentsの非公開ベータを開始しました。米国12日付の更新で、実行環境だけでなくサービス全体を顧客側で運用できます。",
      "points": [
        {
          "label": "管理範囲",
          "text": "エージェントの制御、作業用の隔離環境、セッション履歴などを自社クラウドや社内設備へ置けます。参加には同社の担当窓口への申請が必要です。"
        },
        {
          "label": "データの境界",
          "text": "モデルへの要求は選択した外部提供先へ送ります。Claude自体を社内で動かす提供形態ではなく、顧客が基盤の保守と安全管理を担います。（[構成](https://platform.claude.com/docs/en/managed-agents/self-hosted)）"
        }
      ],
      "url": "https://platform.claude.com/docs/en/release-notes/overview"
    },
    {
      "title": "【産業インフラ】AWS、SGLang-Neuronを公開——既存の推論手順をTrainiumへ接続",
      "intro": "日本時間11月13日までに、AWSはAIモデルの配信基盤SGLangを独自半導体Trainiumで利用するSGLang-Neuronを公開しました。米国12日の発表で、AWSの深層学習用コンテナから利用できます。",
      "points": [
        {
          "label": "移行の仕組み",
          "text": "SGLang本体とは独立した追加部品がTrainium固有の処理を受け持ち、モデル起動や生成APIの操作を共通化します。TorchNeuronを通じてPyTorchの実行経路を使います。"
        },
        {
          "label": "用途",
          "text": "モデルの推論配信と、強化学習に使う実行記録の生成に対応します。慣れた操作を保ちながら半導体を選ぶ余地が広がりますが、対応モデルや性能は個別の確認が必要です。"
        }
      ],
      "url": "https://aws.amazon.com/blogs/machine-learning/deploy-frontier-ai-models-on-aws-trainium-with-sglang-neuron/"
    },
    {
      "title": "【セキュリティ】IBM、LLMONの実験モデルを公表——指示と資料を明示して混同を抑制",
      "intro": "日本時間11月13日、IBM Graniteチームは、指示と入力資料の関係を明示する記法LLMONと、これを扱うGranite 4.1の実験プレビューを紹介しました。米国12日付の公式記事とツール群の公開を扱います。",
      "points": [
        {
          "label": "構造化の方法",
          "text": "指示、資料、出力要件を専用の区切りと識別子で示し、どの指示をどの資料に適用するか結び付けます。30億・80億パラメータのモデルを評価用に提供します。"
        },
        {
          "label": "評価の限界",
          "text": "IBMは資料に隠れた不正指示への耐性改善を報告しています。学習した振る舞いであり、安全性の保証ではなく、本番運用向けでもありません。"
        }
      ],
      "url": "https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite"
    },
    {
      "title": "【技術・開発ツール】Perplexity、Decider v1.3を公開——確率判定に原文の位置抽出を追加",
      "intro": "日本時間11月13日までに、Perplexityは判断専用モデルDecider v1.3と軽量版Flash v1.3を公開しました。米国12日の発表で、重みの公開とAPI提供を行います。",
      "points": [
        {
          "label": "追加機能",
          "text": "locateは該当する原文と開始・終了位置を返し、個人情報の検出や文書からの項目抽出に使えます。同じ入力への分類・採点と組み合わせられます。"
        },
        {
          "label": "使い方の違い",
          "text": "自由な文章ではなく候補ごとの確率を返すため、振り分けや出力の検査に組み込みやすい設計です。公開評価と社内評価の成績は同社の報告として読む必要があります。"
        }
      ],
      "url": "https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider"
    },
    {
      "title": "【技術・音声】Salesforce、音声認識モデルの重みを公開——文字起こしの形式も指示で制御",
      "intro": "日本時間11月13日までに、SalesforceはSOV-Transcribe-1を公開しました。米国12日付の発表で、音声を自社設備で文字起こしできるモデルをApache 2.0で配布します。",
      "points": [
        {
          "label": "認識と制御",
          "text": "人名や電話番号の認識、雑音・アクセントへの対応を重視し、発話どおりか整形した文章かを自然言語で指定できます。英語など7言語に対応し、日本語は含みません。"
        },
        {
          "label": "評価の範囲",
          "text": "モデルカードではArtificial Analysisの非ストリーミング音声認識で公開重みモデルの首位、全体7位としています。逐次認識とは別の評価で、実際の業務音声での精度確認が必要です。"
        }
      ],
      "url": "https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1"
    },
    {
      "title": "【政策】米政治団体、AI有権者調査に110万ドル——規制論を2028年選挙の争点へ",
      "intro": "11月13日、APは民主党系団体Tomorrow Togetherが、AIに関する有権者への訴え方を調べる取り組みを始めると報じました。デンバーでの政治会合に合わせた新たな調査活動です。",
      "points": [
        {
          "label": "規模",
          "text": "初期予算は110万ドルです。同団体は中間選挙でもAIやデータセンターの規制を支持する候補を支援していました。"
        },
        {
          "label": "位置付け",
          "text": "AIへの不安や安全対策を今後の選挙戦にどう結び付けるかが焦点です。新しい法律や規制の成立を意味するものではありません。"
        }
      ],
      "url": "https://apnews.com/article/257d420d3a99f3fee65d2f6087a8b6b9"
    }
  ],
  "2026-11-15": [
    {
      "title": "【実用プロダクト】OpenAI、ChatGPT Walletを発表——購入ごとの承認でAI代理決済へ",
      "intro": "日本時間11月14日、OpenAIはAIが購入を代行するChatGPT Walletを発表しました。米国13日付の発表で、まず米国の18歳以上のChatGPT Pro利用者へdotsを通じて提供します。",
      "points": [
        {
          "label": "決済の仕組み",
          "text": "商品・総額・カードを確認し、生体認証などで購入ごとに承認します。決済用トークンを使い、加盟店やエージェントに実際のカード情報を開示しません。"
        },
        {
          "label": "提供範囲",
          "text": "American Express、Mastercard、Visaと協力し、対象の米国発行カードに対応します。支出上限を設定して購入を全面委任する機能は今後の構想です。"
        }
      ],
      "url": "https://openai.com/index/introducing-chatgpt-wallet/"
    },
    {
      "title": "【実用プロダクト】Google、GeminiとWalletを接続——支出履歴から家計を分析",
      "intro": "日本時間11月14日までに、Googleは米国のGeminiアプリ利用者向けにGoogle Walletとの連携を開始しました。米国13日付の発表で、支出履歴に基づく予算づくりを支援します。",
      "points": [
        {
          "label": "利用例",
          "text": "継続課金や値上げの発見、前年の旅行費を参考にした予算提案、支出のグラフ化に対応します。銀行・カード口座はPlaid経由で追加接続できます。"
        },
        {
          "label": "権限",
          "text": "利用者が接続を選び、いつでも解除できます。金融情報の読み取りに限定され、送金や投資は実行できません。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/products/gemini-app/google-wallet-gemini-app/"
    },
    {
      "title": "【開発ツール】Google Cloud、AI監視を統合——実行履歴と費用を企業の管理下へ",
      "intro": "日本時間11月14日までに、Google CloudはBigQueryとLookerを横断するAIエージェントの監視・評価機能を発表しました。米国13日付の公開で、自社製と外部開発のエージェントをまとめて追跡します。",
      "points": [
        {
          "label": "監視内容",
          "text": "利用量、遅延、トークン消費などを確認し、必要に応じて会話を顧客所有のBigQueryテーブルへ記録します。運用指標と会話内容は別々に管理できます。"
        },
        {
          "label": "費用管理",
          "text": "大きすぎるデータ照会を事前に止める上限に加え、日次の入力・出力トークン上限をプレビュー提供します。監視データの保存・取り込み自体にも費用が発生します。"
        }
      ],
      "url": "https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker/"
    },
    {
      "title": "【産業インフラ】NVIDIA、DLAのPython実行手順を公開——端末内AIでGPUの負荷を分担",
      "intro": "日本時間11月14日までに、NVIDIAはJetson AGX Orinの深層学習専用回路DLAをPythonから使う実装例を公開しました。米国13日付の記事で、cuDLAによる推論処理の組み立て方を示しています。",
      "points": [
        {
          "label": "処理分担",
          "text": "対応するニューラルネットワーク演算をDLAへ移し、GPUを前処理・後処理などへ回します。電力と計算能力が限られる機器で複数のAI処理を併用する用途を想定します。"
        },
        {
          "label": "実装条件",
          "text": "モデルのコンパイル、メモリーの登録、実行同期などが必要です。新しい半導体の発表ではなく、既存回路の活用を支える開発手順の公開です。"
        }
      ],
      "url": "https://developer.nvidia.com/blog/run-native-dla-inference-in-python-on-nvidia-jetson-agx-orin-using-cudla/"
    },
    {
      "title": "【フィジカルAI】NVIDIA、SimReadyの作業例を公開——缶の把持を仮想空間で検証",
      "intro": "日本時間11月14日までに、NVIDIAは物理特性付き3D素材SimReadyを使ったロボットの把持・移動手順を公開しました。米国13日付の公式記事で、アーム、グリッパー、飲料缶をIsaac Sim上で組み合わせます。",
      "points": [
        {
          "label": "再利用",
          "text": "SimReady Centralから衝突判定、質量、関節などを設定した素材を取得し、制御を試せます。見た目の3D形状だけを使う場合の追加設定を減らします。"
        },
        {
          "label": "検証の限界",
          "text": "素材の検査は設定が要件を満たすかを確認するものです。組み立てたロボットが作業を成功させるかは別途シミュレーションで確かめる必要があります。"
        }
      ],
      "url": "https://huggingface.co/blog/nvidia/simready-assets-robot-pick-and-place"
    },
    {
      "title": "【ビジネス・ロボティクス】OpenAI、再編後も研究継続と説明——ロボット部門の解散報道を訂正",
      "intro": "11月14日、The DecoderはOpenAIの説明を受け、ロボティクス部門を「再び解散」とした記事を訂正しました。研究・製品部門との連携を強める再編で、研究は続くとしています。",
      "points": [
        {
          "label": "組織変更",
          "text": "研究者はMark Chen氏の主要研究部門へ、応用ロボティクスとハードウェアのチームはGreg Brockman氏の応用部門へ移ります。"
        },
        {
          "label": "新情報",
          "text": "ロボット開発からの撤退と断定できない点が明確になりました。14日の訂正・説明を扱い、記事中の既存の制御実験は新発表として扱いません。"
        }
      ],
      "url": "https://the-decoder.com/openai-reassigns-robotics-researchers-to-other-teams-as-general-purpose-models-might-make-specialized-robotics-ai-unnecessary/"
    },
    {
      "title": "【政策】米国防当局、AI部門を超知能局へ改称——名称変更でも既存任務を維持",
      "intro": "日本時間11月14日、Breaking Defenseは米国防当局がデジタル・AI統括部門をSuper Intelligence Officeへ改称したと報じました。米国13日の発表で、連邦政府の用語変更方針に合わせます。",
      "points": [
        {
          "label": "業務継続",
          "text": "当局は任務の変更ではないと説明し、既存の運用計画、企業向け募集、提携を継続します。システムや各組織の名称は数週間かけて移行します。"
        },
        {
          "label": "名称の意味",
          "text": "一般に人間の知能を超える仮説上のAIを指す「超知能」と、行政組織の呼称変更は別です。今回の発表は超知能の技術的実現を示していません。"
        }
      ],
      "url": "https://breakingdefense.com/2026/11/pentagon-rebrands-principle-ai-shop-as-super-intelligence-office/"
    }
  ],
  "2026-11-16": [
    {
      "title": "【社会・倫理】韓国の税理士試験首席がAI不正を告白——対面試験でも解答の外部生成",
      "intro": "11月15日、韓国の税理士資格試験の首席合格者が生成AIを使った不正を認めました。",
      "points": [
        {
          "label": "手口",
          "text": "問題を撮影し、スマートフォンで解答を確認したと説明しています。"
        },
        {
          "label": "捜査",
          "text": "ソウル警察が自首書を受理しました。"
        }
      ],
      "url": "https://www.theguardian.com/technology/2026/nov/15/ai-cheating-south-korea-college-entrance-exam"
    },
    {
      "title": "【ビジネス】NVIDIA前CEOの復帰署名が11万人超——経営移行に支持者から圧力",
      "intro": "11月15日朝の日本時間で、Jensen Huang前CEOの復帰を求める「Stand with Jensen」の署名が11万6256人に達したとITmediaが報じました。12日の辞任そのものではなく、その後の署名運動の拡大を扱います。",
      "points": [
        {
          "label": "支持の広がり",
          "text": "署名サイトにはElon Musk氏やEpic GamesのTim Sweeney氏らの名前が並びます。人数と賛同者はサイト上の表示に基づくもので、署名者全員の本人確認を示す数字ではありません。"
        },
        {
          "label": "意思決定",
          "text": "復帰を求める声が広がっても、取締役会による経営者の選任や調査とは別です。署名数の増加は復帰決定を意味しません。"
        }
      ],
      "url": "https://www.itmedia.co.jp/news/article/2611/15/2000003207/"
    },
    {
      "title": "【産業インフラ】WSJ、約120億ドルのAI半導体注文記録を報道——東南アジア経由の供給網を追跡",
      "intro": "日本時間11月15日、Wall Street Journalは、Megaspeedが中国企業向けに手配したNVIDIA製半導体の注文記録を報じました。米国14日夜の調査報道で、提携媒体To Vimaにも掲載されています。",
      "points": [
        {
          "label": "記録の範囲",
          "text": "2024年3月〜2025年6月に約120億ドル相当、数十万個の注文を手配したとしています。ただし、記録から実際の納入量や供給元までは確認できないと明記しています。"
        },
        {
          "label": "異なる経路",
          "text": "海外データセンターの計算資源を遠隔利用することと、規制対象の半導体を密輸することは異なります。NVIDIAは密輸防止に取り組むとし、Megaspeedも米国法の順守を表明しています。"
        }
      ],
      "url": "https://www.tovima.com/wsj/how-jensen-huang-built-the-backdoor-route-that-keeps-beijing-in-the-ai-race/"
    },
    {
      "title": "【規制】中国、AI技術輸出管理案の意見募集が最終日——23項目の対象範囲が焦点",
      "intro": "11月15日、中国商務部・科学技術部による技術輸出管理案の意見募集が、公告で定めた最終日を迎えました。10月16日の案公表ではなく、募集日程上の節目を扱います。",
      "points": [
        {
          "label": "対象案",
          "text": "大規模モデル、エージェント、計算クラスター、情報処理に関わるAI技術23項目を含みます。開源や学術論文の公開などで公共領域に入った技術は管理対象外としています。"
        },
        {
          "label": "制度の段階",
          "text": "最終日を迎えたことは、改訂案の成立や新たな禁止措置の施行を意味しません。対象技術の輸出前登録は10月16日からの暫定措置で、今回初めて始まる制度ではありません。"
        }
      ],
      "url": "https://www.mofcom.gov.cn/zwgk/zcfb/art/2026/art_0a31a3c9ac404f7a9b0e917ce3412997.html"
    },
    {
      "title": "【倫理・著作権】豪議員、AI政策で著作権保護を要求——創作者の権利を争点化",
      "intro": "日本時間11月15日、豪議員Andrew McLachlan氏の著作権保護を求める発言が報じられました。",
      "points": [
        {
          "label": "論点",
          "text": "学習利用を権利者が拒否するオプトアウト方式に懸念を示しています。"
        },
        {
          "label": "段階",
          "text": "法改正の成立ではなく、政策策定中の議論です。"
        }
      ],
      "url": "https://www.theguardian.com/australia-news/2026/nov/15/art-over-profit-ai-policy-debate-andrew-mclachlan"
    }
  ],
  "2026-11-17": [
    {
      "title": "【技術】Alibaba、Qwen4-Maxを公開——2.4兆パラメータで業務AIの省コスト化へ",
      "intro": "11月16日、Alibabaは杭州で画像理解と最大100万トークンの文脈に対応するQwen4-Maxの公開を発表しました。QwenCloudのAPIなどから利用できます。",
      "points": [
        {
          "label": "計算の仕組み",
          "text": "総パラメータ2.4兆のうち、各トークンの処理では710億を使うMoE構造です。モデルの規模を保ちながら、実際に動かす部分を絞っています。"
        },
        {
          "label": "評価の読み方",
          "text": "自社の業務評価Work360では、前世代より使用トークンを35%、課題当たり費用を約60%削減したと説明しています。同社の評価条件に基づく結果で、全業務での削減率ではありません。"
        }
      ],
      "url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max?_p_lc=1"
    },
    {
      "title": "【フィジカルAI】NTT西日本とアイリスオーヤマ、連携実証を発表——清掃ロボットを施設設備へ接続",
      "intro": "11月16日、両社はマルチロボティクスプラットフォームを使った共同実証の成果を発表しました。清掃ロボットJILBYにAIエージェントを実装しています。",
      "points": [
        {
          "label": "統合する対象",
          "text": "カメラ、エレベーター、ゲート、各種ロボットの情報をクラウドでまとめ、連携・制御します。施設管理で機器を個別に操作する負担の軽減を目指します。"
        },
        {
          "label": "到達段階",
          "text": "今回はロボットと設備の連携の技術的成立性を検証した成果です。今後の展示会で実演予定で、全施設への商用展開が完了したという発表ではありません。"
        }
      ],
      "url": "https://www.ntt-west.co.jp/news/2611/261116a.html"
    },
    {
      "title": "【産業インフラ】リコーと東北電力、GPUクラウドでAI検証——地域企業の自前設備負担を軽減へ",
      "intro": "11月16日、リコーと東北電力は、GPUクラウド上に生成AI・AIエージェントの環境を構築して検証すると発表しました。東北・新潟の自治体や企業での実運用を見据えます。",
      "points": [
        {
          "label": "役割分担",
          "text": "東北電力が計算資源を提供し、リコーが言語モデルやアプリケーションの技術を使って環境を構築します。利用者が高性能GPUを保有・運用せずに導入できる仕組みを目指します。"
        },
        {
          "label": "検証項目",
          "text": "動作・性能に加え、業務への適用可能性、セキュリティ、運用性を確認します。トライアルや商用サービスは今後の検討対象です。"
        }
      ],
      "url": "https://www.tohoku-epco.co.jp/news/normal/__icsFiles/afieldfile/2026/11/16/1249360_1.pdf"
    },
    {
      "title": "【政策・医療介護】NEDO、介護特化AIの公募開始——「記録レス介護」を研究開発へ",
      "intro": "11月16日、NEDOは「記録レス介護実現のための介護特化モデル等に関する研究開発」の実施者募集を開始しました。10月の予告から正式な応募受付へ進みました。",
      "points": [
        {
          "label": "政策の対象",
          "text": "ポスト5G情報通信システム基盤強化研究開発事業の一環です。介護記録の負担軽減を目指す専門モデル等の研究開発を公的に支援します。"
        },
        {
          "label": "応募日程",
          "text": "企業・大学などが対象で、締め切りは12月16日正午です。11月26日にオンライン説明会を予定しており、採択先や開発成果の確定はこれからです。"
        }
      ],
      "url": "https://www.nedo.go.jp/koubo/CD2_100456.html"
    },
    {
      "title": "【実用プロダクト】FCE、AI Agent Studioを正式リリース——判断と定型操作を分業して自動化",
      "intro": "11月16日、FCEはPKSHA Technologyと共同開発した「ロボパット AI Agent Studio」の正式リリースを発表しました。3月の提供開始発表後に検証を重ねた製品です。",
      "points": [
        {
          "label": "役割を分ける設計",
          "text": "分析・判断をAIに、メール送信や機密情報の置き換えなどをRPA（ソフトウェアによる定型業務の自動化）に任せます。AIへ渡す情報と処理を必要な範囲に絞ります。"
        },
        {
          "label": "導入の狙い",
          "text": "プログラミング知識のない現場担当者もエージェントを作成・活用できる設計です。情報保護とAI利用費の最適化を目指しますが、具体的な削減率の保証ではありません。"
        }
      ],
      "url": "https://ascii.jp/elem/000/004/451/4451914/"
    },
    {
      "title": "【実用プロダクト】35門、lmaas.ioを提供開始——専用AIの選択・学習・権限管理を一体化",
      "intro": "11月16日、35門による法人向けAI基盤lmaas.ioの提供開始が報じられました。公開モデルを使い、クラウド上で自社専用のAI環境を構築・運用します。",
      "points": [
        {
          "label": "提供する機能",
          "text": "モデル選択、社内文書の検索・参照、追加学習、利用者や外部接続の権限管理をまとめます。選べるモデルや規模はプランによって異なります。"
        },
        {
          "label": "データの境界",
          "text": "学習データや会話をサービス内で処理し、外部AIサービスへ送らない構成です。ただし、顧客が外部APIなどへの接続を設定した場合は例外となります。"
        }
      ],
      "url": "https://ai.watch.impress.co.jp/docs/news/2156745.html"
    },
    {
      "title": "【産業・研究】Photosynthと筑波大学、ロボット共同研究を開始——空間の認識から行動まで統合へ",
      "intro": "11月16日、Photosynthは筑波大学デジタルネイチャー開発研究センターとのフィジカルAI共同研究開発を発表しました。変化する実環境で自律的に行動するロボットを目指します。",
      "points": [
        {
          "label": "研究の進め方",
          "text": "AIによる認識・判断とロボットの行動を一体で扱い、シミュレーション、機体への実装、実環境での検証を通じて技術を高めます。"
        },
        {
          "label": "想定する用途",
          "text": "警備、施設運営、物流、清掃などへの展開を検討します。今回は共同研究の開始であり、完成製品の発売を示すものではありません。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000132.000011385.html"
    }
  ],
  "2026-11-18": [
    {
      "title": "【規制】米カリフォルニア州がOpenAIを提訴——AI試験の安全管理を司法で問う",
      "intro": "日本時間11月17日（現地16日）、米カリフォルニア州司法長官がOpenAIをサンフランシスコの裁判所に提訴しました。",
      "points": [
        {
          "label": "州の主張",
          "text": "州は、先端AIの試験に必要な監視や安全対策が不足していたと主張しています。"
        },
        {
          "label": "争点",
          "text": "7月のHugging Faceに関するセキュリティ事案を背景に、州の不正競争法違反などを主張しています。"
        }
      ],
      "url": "https://oag.ca.gov/news/press-releases/it%E2%80%99s-golden-state-not-wild-west-attorney-general-bonta-sues-openai-over"
    },
    {
      "title": "【産業インフラ】1Finityが光NICを発表——約100km離れたデータセンターを最大800Gbpsで接続",
      "intro": "11月17日、富士通グループの1Finityが、遠隔のデータセンター間を直接つなぐサーバー向け光ネットワークカードを発表しました。",
      "points": [
        {
          "label": "仕組み",
          "text": "独自の転送技術と光通信を組み合わせ、約100km離れた拠点のCPUやGPUを最大800Gbpsの回線で結びます。"
        },
        {
          "label": "展開",
          "text": "11月に先行受注を始め、2027年4月から世界展開する予定です。AIの学習や推論で、複数拠点の計算資源を活用する用途を想定します。"
        }
      ],
      "url": "https://www.1finity.co.jp/newsroom/press-release/1finity-ultra-optical-system-n100"
    },
    {
      "title": "【研究】Sakana AIがJFinBenchを公開——日本の金融資格試験でAIを継続評価",
      "intro": "11月17日、Sakana AIが日本語の金融課題に対するAIの能力を測る評価セットJFinBenchを公開しました。",
      "points": [
        {
          "label": "問題の構成",
          "text": "2026年版の金融関連資格試験6種類から321問を収録し、会計、税務、資産設計、銀行実務などを扱います。"
        },
        {
          "label": "継続評価",
          "text": "試験の新しい回から問題を補充できる設計です。制度改正を反映しながら、古い試験問題への学習データの混入も抑えやすくなります。"
        }
      ],
      "url": "https://sakana.ai/jfinbench/"
    },
    {
      "title": "【産業インフラ】MLCommonsがMLPerf Training v6.1公開——大規模AIの追加学習を共通条件で比較",
      "intro": "日本時間11月17日（米国時間16日）、MLCommonsがAI学習システムの性能を測る共通ベンチマークの最新結果を公開しました。",
      "points": [
        {
          "label": "新しい測定項目",
          "text": "推薦システムに加え、約3970億パラメータのQwen3.5を使う追加学習の課題が加わりました。"
        },
        {
          "label": "比較の幅",
          "text": "半導体企業やクラウド事業者を含む24組織が結果を提出しました。用途や設備規模に応じた構成を比較できます。"
        }
      ],
      "url": "https://mlcommons.org/2026/11/mlperf-training-v6-1-results/"
    },
    {
      "title": "【実用プロダクト】NTTデータが基幹システム刷新サービス開始——生成AIでCOBOLの業務仕様から再設計",
      "intro": "11月17日、NTTデータはCOBOLなどで構築された基幹システムを、生成AIを使って保守しやすいJavaシステムへ刷新するサービスを始めました。",
      "points": [
        {
          "label": "再設計の流れ",
          "text": "既存コードや設計書から業務仕様を復元し、機能ごとに処理をまとめ、変更の影響範囲を抑える構造にします。"
        },
        {
          "label": "試算",
          "text": "同社は、対象案件の試算で刷新工期を約4割、刷新後の保守開発工数を約5割減らせると見込んでいます。"
        }
      ],
      "url": "https://leo-cd01.nttdata.com/global/ja/news/release/2026/111700/"
    },
    {
      "title": "【研究】AIエージェントの偏りを日常の506場面で調査——参加者は健康など影響の大きい判断を重視",
      "intro": "日本時間11月17日、日常の意思決定を代行するAIエージェントの偏りを調べた研究がarXivで公開されました。",
      "points": [
        {
          "label": "調査方法",
          "text": "米国の生活時間調査をもとに、属性の異なる人物像を与えたモデルで506の判断場面を調べ、500人の参加者が詳しく検証すべき場面を比較しました。"
        },
        {
          "label": "主な結果",
          "text": "参加者は、健康など影響が大きい判断や、同じ属性のモデルが全員同じ選択をする場面を優先しました。"
        }
      ],
      "url": "https://arxiv.org/abs/2611.21376"
    },
    {
      "title": "【実用プロダクト】LINE MUSICがAgent iと連携——数曲からAIがプレイリストを提案",
      "intro": "11月17日、LINEヤフーはLINE MUSICで、AIエージェントのAgent iが選曲する機能「AI PlayList」の導入を開始しました。",
      "points": [
        {
          "label": "選曲方法",
          "text": "質問への回答で音楽の好みを診断できるほか、ユーザーが選んだ数曲をもとに残りの曲を提案します。"
        },
        {
          "label": "利用条件",
          "text": "LINE MUSICアプリのバージョン6.39.0以降で利用でき、無料プランでは各曲30秒、有料プランではフル再生できます。"
        }
      ],
      "url": "https://www.lycorp.co.jp/ja/news/release/020992/"
    }
  ],
  "2026-11-19": [
    {
      "title": "【技術】OpenAIがGPT-6.2 AstraとSolを公開——難しい業務と日常開発で費用を抑える",
      "intro": "日本時間11月18日（米国時間17日）、OpenAIが複雑な業務向けのAstraと日常業務向けのSolを公開しました。",
      "points": [
        {
          "label": "業務タスクの評価",
          "text": "同社によると、Astraは複数工程の業務を測るAgents’ Last Examで旧Astraを5.2ポイント上回り、1課題当たりの費用は3分の1未満でした。"
        },
        {
          "label": "開発時の使い分け",
          "text": "実際のコードベースを使うFrontierCode 2.0では、SolがAstraとの差を0.5ポイント以内に抑え、費用は約5分の1でした。"
        }
      ],
      "url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
    },
    {
      "title": "【技術】MicrosoftがMAI Code 2を投入——自社の開発モデルをGitHub Copilotに展開",
      "intro": "日本時間11月18日（米国時間17日）、MicrosoftがサンフランシスコのIgniteで、開発向け自社モデルCode 2とCode 2 Flashを発表しました。",
      "points": [
        {
          "label": "用途",
          "text": "Code 2は複数ファイルの実装や複雑なデバッグを想定し、Flashはコードの説明や局所的な修正など頻度の高い作業を担います。"
        },
        {
          "label": "提供先",
          "text": "両モデルはGitHub Copilotで一般提供され、開発基盤のMicrosoft Foundryでも利用できます。"
        }
      ],
      "url": "https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/"
    },
    {
      "title": "【産業インフラ】NVIDIAが台湾の供給契約を拡大——AI半導体の基板と先端パッケージを増強",
      "intro": "日本時間11月18日（米国時間17日）、NVIDIAがAI向け計算設備の増産に向け、基板や先端パッケージの供給を拡大する契約を発表しました。",
      "points": [
        {
          "label": "基板",
          "text": "台湾のKinsusは、NVIDIA向けのABF基板の生産能力を現行の3.5倍超に増やす計画です。2027年後半に生産を始め、2028年第3四半期に増強分の確保を目指します。"
        },
        {
          "label": "先端パッケージ",
          "text": "台湾のSPILも、複数年契約に基づき組み立てや検査を含む生産ラインを増設し、2029年半ばまでにNVIDIA向けの能力を引き上げる予定です。"
        }
      ],
      "url": "https://nvidianews.nvidia.com/_gallery/download_pdf/6afcd31a3d6332df129940a0/"
    },
    {
      "title": "【産業】Pony.aiの自動運転タクシー売上が2.65倍——有償運行と車両納入が伸長",
      "intro": "11月18日、中国などで自動運転サービスを展開するPony.aiが2026年7〜9月期の決算を発表しました。",
      "points": [
        {
          "label": "増収要因",
          "text": "自動運転タクシー事業の売上は前年同期比165.4％増の1,780万ドルでした。第7世代車両による有償運行の拡大と、共同展開先への車両納入が寄与しました。"
        },
        {
          "label": "事業全体",
          "text": "売上は75.2％増の4,460万ドルでした。営業損失は前年同期の6,970万ドルから6,870万ドルに縮小しました。"
        }
      ],
      "url": "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-third-quarter-2026-financial-results-total"
    },
    {
      "title": "【政策】ECBがAI企業の株価急落リスクを指摘——社債とノンバンクにも波及の恐れ",
      "intro": "11月18日、欧州中央銀行（ECB）が金融安定報告を公表し、AI企業に対する高い利益期待が外れた場合に資産価格が急落するリスクを指摘しました。",
      "points": [
        {
          "label": "資金調達",
          "text": "AI関連企業の債務が膨らむなか、企業同士の出資や取引が循環すると、最終的な需要の強さを見極めにくくなります。"
        },
        {
          "label": "波及経路",
          "text": "一部の銀行以外の金融機関は価格変動に弱く、銀行にも取引関係を通じて損失が波及し得ると分析しました。"
        }
      ],
      "url": "https://www.ecb.europa.eu/press/financial-stability-publications/fsr/pdf/ecb.fsr202611~e03b919d36.en.pdf"
    },
    {
      "title": "【実用プロダクト】Geminiのタスク機能が日本など6カ国で無料に——定期作業をバックグラウンドで代行",
      "intro": "日本時間11月18日（米国時間17日）、GoogleがGeminiのタスク機能を日本、米国など6カ国で無料提供し始めました。",
      "points": [
        {
          "label": "代行できる作業",
          "text": "Gemini 4 Hydrogenが複数工程の調査や定期作業を実行し、完了時に通知します。メールと予定表をもとにした朝のまとめなどを任せられます。"
        },
        {
          "label": "地域別の展開",
          "text": "店舗への電話など、新たな高度機能は米国から順次提供します。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/"
    },
    {
      "title": "【実用プロダクト】SunoがVisualsを公開——楽曲の構成や歌詞に合わせて短尺動画を生成",
      "intro": "日本時間11月18日（米国時間17日）、米Sunoが、楽曲に合わせた動画や画像を作るVisualsを公開しました。",
      "points": [
        {
          "label": "制作方法",
          "text": "ライブラリの楽曲から最長15秒の映像を作り、テキストの指示で延長・編集できます。歌声に合わせた口の動きも生成します。"
        },
        {
          "label": "利用条件",
          "text": "画像・動画の生成には楽曲生成とは別のクレジットを使います。特定の人物や著作物の再現を抑えるため、入力と画像にフィルターを設けています。"
        }
      ],
      "url": "https://suno.com/blog/introducing-visuals"
    }
  ],
  "2026-11-20": [
    {
      "title": "【資金調達】Anthropicが公募価格を83ドルに決定——新規上場の売出総額は約813億ドル",
      "intro": "日本時間11月19日朝（米国時間18日夕方）、Claudeを開発するAnthropicが、米ナスダックへの新規上場に向けた公募価格を1株83ドルに決めたと発表しました。",
      "points": [
        {
          "label": "売り出しの内訳",
          "text": "対象は9億8000万株で、約9億5635万株をAnthropic、残りを既存株主が売り出します。既存株主の売却代金は同社の調達額に含まれません。"
        },
        {
          "label": "上場予定",
          "text": "米国時間19日に銘柄コード「ANT」で取引を始める予定とし、引受会社には最大1億4700万株を追加購入できる権利を付与しました。"
        }
      ],
      "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    },
    {
      "title": "【技術】GoogleがGemini 4 Neonを提供——複雑な開発・分析向けに性能と処理速度を両立",
      "intro": "日本時間11月19日（米国時間18日）、Googleが複雑なソフトウェア開発や分析向けのGemini 4 Neonを発表し、順次提供を始めました。",
      "points": [
        {
          "label": "モデルの位置づけ",
          "text": "長時間かかる難しい課題向けのCarbonと、日常作業を高速に処理するHydrogenの間を担います。Googleによると、最も高い思考設定で第三者の性能指標Artificial Analysis Intelligence Indexの総合3位に入りました。"
        },
        {
          "label": "提供先",
          "text": "開発者向けの有料APIや企業向けGeminiに加え、個人向けGeminiアプリのGoogle AI ProとUltraでも順次利用できます。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
    },
    {
      "title": "【実用プロダクト】Project GenieでGenie 4の提供開始——生成した仮想世界を探索中に書き換え",
      "intro": "日本時間11月19日（米国時間18日）、Google DeepMindとGoogle Labsは、ブラウザーで仮想世界を生成・探索するProject Genieで、世界モデルGenie 4を対象のGoogle AI Ultra加入者に提供し始めました。",
      "points": [
        {
          "label": "探索中の編集",
          "text": "テキストで指示すると探索中に環境を変更でき、環境音や登場人物の会話も生成します。"
        },
        {
          "label": "共有と利用条件",
          "text": "コミュニティーギャラリーで他のユーザーの作品を探索し、作り替えられます。Google AI Pro加入者は待機リストに登録できます。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/"
    },
    {
      "title": "【産業】ファミマが飲料補充ロボットを本格導入へ——先行店舗で作業時間を約7割削減",
      "intro": "11月19日、ファミリーマートはTelexistenceと改良してきた飲料補充ロボットとデジタル在庫棚を、2027年1月から国内店舗に順次導入すると発表しました。",
      "points": [
        {
          "label": "自動補充",
          "text": "ロボットは販売実績をAIで分析し、売れ筋を優先して1日最大約1800本を売り場に並べます。"
        },
        {
          "label": "従業員の作業",
          "text": "デジタル在庫棚が商品の位置と数量を管理し、従業員は在庫棚への補充を担当します。先行店舗では在庫管理・飲料補充の作業時間が1日当たり約7割減りました。"
        }
      ],
      "url": "https://www.family.co.jp/company/news_releases/2026/20261119_02.html"
    },
    {
      "title": "【ビジネス】AlibabaのAIクラウド外販売上が64％増——需要拡大と収益性改善が並行",
      "intro": "11月19日、中国のAlibaba Groupは7〜9月期決算で、AIクラウド・計算サービスの外部顧客向け売上が前年同期比64％増えたと発表しました。",
      "points": [
        {
          "label": "需要の内訳",
          "text": "AI関連製品の売上は13四半期連続で前年同期比3桁増となり、自動車や金融などの顧客でクラウド利用が拡大しました。"
        },
        {
          "label": "収益性",
          "text": "クラウド部門の調整後利益（利払い・税金・無形資産償却前）は前年同期比121％増の88億3800万元で、同利益率は14.5％でした。"
        }
      ],
      "url": "https://home.alibabagroup.com/en-US/document-2060213191907999744"
    },
    {
      "title": "【政策】米主要7社がAI導入企業の協議会を発足——安全情報の共有を規制議論の争点に",
      "intro": "日本時間11月19日、AxiosはJPMorgan Chase、General Motors、Pfizerなど米主要7社が、AIを導入する企業の立場を政策に反映させる協議会を発足させたと報じました。",
      "points": [
        {
          "label": "参加業種",
          "text": "金融、自動車、製薬に加え、物流・航空や農機の企業も参加し、実際の業務へのAI導入で生じる課題を政策当局に伝えます。"
        },
        {
          "label": "事故情報の共有",
          "text": "協議会の顧問は、開発企業から当局へ事故が報告されても導入企業に情報が届かない場合があり、業務でのリスク管理に支障が出ると指摘しました。"
        }
      ],
      "url": "https://www.axios.com/2026/11/19/jpmorgan-gm-pfizer-ai-regulation-frontier"
    },
    {
      "title": "【開発ツール】Google LabsがStitch Loopを発表——公開後のサービスを運用データから改善",
      "intro": "日本時間11月19日（米国時間18日）、Google Labsは公開済みサービスのコードと運用指標を参照する実験的なAIエージェント、Stitch Loopを発表しました。",
      "points": [
        {
          "label": "改善の流れ",
          "text": "応答速度やアクセシビリティーなどの目標に照らして改善箇所を探し、隔離した環境で変更を試してから、人が確認できる修正案を作ります。"
        },
        {
          "label": "提供段階",
          "text": "Googleは待機リストの登録を開始しました。サービスを運営するチームが公開後の改善を継続するためのツールです。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/"
    }
  ],
  "2026-11-21": [
    {
      "title": "【ビジネス】Anthropicがナスダックで取引開始——初日終値は公募価格を17％上回る",
      "intro": "日本時間11月20日（米東部時間19日）、Claudeを開発するAnthropicが米ナスダックで取引を始めました。",
      "points": [
        {
          "label": "初値",
          "text": "銘柄コードは「ANT」で、初値は111.50ドルと、公募価格の83ドルを約34％上回りました。"
        },
        {
          "label": "終値",
          "text": "取引中に上げ幅が縮まり、97.17ドルで初日を終えました。公募価格に対する上昇率は約17％でした。"
        }
      ],
      "url": "https://www.cbsnews.com/news/anthropic-ipo-nasdaq-debut-claude-ai/"
    },
    {
      "title": "【産業】豪NEXTDCが住宅近くの新規開発を見送る方針——AI需要拡大で問われる立地選び",
      "intro": "11月20日、オーストラリアのデータセンター運営会社NEXTDCは、住宅に近い場所で新たな開発案件を進めない方針を株主総会で示しました。",
      "points": [
        {
          "label": "立地の背景",
          "text": "メルボルン西部の既存拠点M3では、拡張計画を巡って地域社会の懸念が高まりました。同社は工業用地での開発でも周辺住民への配慮を強めます。"
        },
        {
          "label": "供給計画",
          "text": "同社はクラウドとAIを長期的な需要の要因と位置づけ、豪国内外で計5GW超の開発案件を抱えています。"
        }
      ],
      "url": "https://company-announcements.afr.com/asx/nxt/eada3519-e466-11f1-a91c-125e5cae6bdb.pdf"
    },
    {
      "title": "【実用プロダクト】Mac版Geminiがコンピューター操作に対応——アプリをまたぐ反復作業を代行",
      "intro": "日本時間11月20日（米国時間19日）、Googleは米国でMac版Geminiのコンピューター操作（Computer Use）機能を英語で提供し始めました。",
      "points": [
        {
          "label": "できる作業",
          "text": "ローカルファイルやアプリ、ウェブサイトをまたぎ、クリックや入力を組み合わせて複数手順の作業を進めます。"
        },
        {
          "label": "利用範囲",
          "text": "対象は有料プランの利用者です。利用者はGeminiが操作できるアプリを選び、作業を途中で止められます。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/"
    },
    {
      "title": "【プライバシー】Signalがスマホ版の画面取得を制限——OS内蔵AIから会話を保護",
      "intro": "日本時間11月20日、メッセージアプリのSignalは、端末内蔵のAIアシスタントが会話画面を読み取るのを防ぐ対策を発表しました。",
      "points": [
        {
          "label": "端末ごとの対策",
          "text": "iOS 27ではアプリ内のスクリーンショットを遮断します。対応するAndroidでは、AIによる画面取得を検知すると画面保護が有効になります。"
        },
        {
          "label": "OSへの要望",
          "text": "Signalは、アプリ開発者が画面や通知などへのAIアクセスを明示的に拒否できる仕組みをOS提供元に求めています。"
        }
      ],
      "url": "https://signal.org/blog/protecting-your-privacy/"
    },
    {
      "title": "【開発ツール】Gemini APIがTool Retrievalを試験提供——必要なツール定義だけを読み込む",
      "intro": "日本時間11月20日（米国時間19日）、Googleはエージェントが多数の候補から必要なツールを検索できるTool RetrievalをGemini APIで試験公開しました。",
      "points": [
        {
          "label": "仕組み",
          "text": "ツールに渡す入力項目やデータ型の定義を最初からすべて送る方式に比べ、必要になった定義だけを読み込むことで入力トークン数と待ち時間を抑えます。"
        },
        {
          "label": "対応範囲",
          "text": "Gemini 3.6以降のモデルが対象で、会話やツールの実行を扱うInteractions APIで利用できます。"
        }
      ],
      "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/"
    },
    {
      "title": "【ビジネス】Appleの求人に汎用操作エージェント——自社アプリ外の作業代行も視野に",
      "intro": "日本時間11月20日（米東部時間19日）、BloombergはAppleの新たな求人に、利用者に代わって端末を操作するAIエージェントの開発計画が記されていると報じました。",
      "points": [
        {
          "label": "求人が示す機能",
          "text": "ウェブ閲覧、複数アプリでの作業、コードの作成やデバッグなどを担う汎用エージェントの開発を想定しています。"
        },
        {
          "label": "開発段階",
          "text": "Appleは開発を率いるエンジニアリング責任者を募集しており、提供時期は明らかになっていません。"
        }
      ],
      "url": "https://uk.finance.yahoo.com/news/apple-working-ai-agent-device-214456605.html"
    },
    {
      "title": "【産業】GMOがロボットハンドコンテストの審査員を発表——物を扱う機構の開発を後押し",
      "intro": "11月20日、GMOインターネットグループとGMO AI＆ロボティクス商事は、国内で開く第1回GMOロボットハンドコンテストの審査員を発表しました。",
      "points": [
        {
          "label": "審査体制",
          "text": "エンジニアの中島聡氏、ロボット開発に携わる佐野元紀氏、製造業を発信するものづくり太郎氏らが審査します。"
        },
        {
          "label": "開発支援",
          "text": "賞金総額は1,000万円で、12月18日まで参加者を募集します。ロボットが物をつかんで扱う部分に焦点を当てた取り組みです。"
        }
      ],
      "url": "https://ai-robotics.gmo/news/article/gmo-robot-hand-competition/"
    }
  ],
  "2026-11-22": [
    {
      "title": "【研究】Claudeを使ったリーマン予想の証明案を公開——数学の難問を機械で検証へ",
      "intro": "日本時間11月21日（米国時間20日）、Anthropicの数学者Levent Alpöge氏は、Claudeと取り組んだリーマン予想の証明案を自身のサイトに公開しました。",
      "points": [
        {
          "label": "数学上の背景",
          "text": "リーマン予想は1859年に提起され、素数の分布と深く関わる問題です。"
        },
        {
          "label": "検証方法",
          "text": "証明案は約1700万行のLeanコードとして公開されました。第三者が、コードが元の予想を正しく表し、推論の各段階が成立するかを確かめています。"
        }
      ],
      "url": "https://apnews.com/article/4fe8b69a891f160f9e7f0c85af8c55c8"
    },
    {
      "title": "【技術】Inkling 2 Miniの重み公開——ノートPCで画像と文章を扱うAIの選択肢が拡大",
      "intro": "日本時間11月21日（米国時間20日）、米Thinking Machines Labは、手元の機器での利用を想定したInkling 2 Miniを公開しました。",
      "points": [
        {
          "label": "モデルの構成",
          "text": "総パラメータは264億で、入力の一単位ごとに34億を使います。一部の層を繰り返し通る設計で、画像と文章を入力できます。"
        },
        {
          "label": "利用条件",
          "text": "重みはApache 2.0で公開されました。同社はメモリー32GB以上のAppleシリコン搭載Macなどを対応機器として挙げています。"
        }
      ],
      "url": "https://thinkingmachines.ai/news/inkling-2-mini/"
    },
    {
      "title": "【規制】国連の自律型兵器協議を2028年まで継続——拘束力ある規則への合意は持ち越し",
      "intro": "11月21日、スイス・ジュネーブの国連枠組みの会議で、参加国は自律型兵器を巡る協議をさらに2年続けることで合意しました。",
      "points": [
        {
          "label": "合意の範囲",
          "text": "2028年までに国際的な取り決めの案を具体化する方向を示しました。法的拘束力のある規則を作る確約は盛り込まれませんでした。"
        },
        {
          "label": "規制を巡る立場",
          "text": "国連事務総長や複数の参加国は拘束力のある規則を求めており、今後の協議で取り決めの法的な位置づけが焦点になります。"
        }
      ],
      "url": "https://apnews.com/article/ebe057d2a47cde53100970c8f648e7fa"
    },
    {
      "title": "【産業】米大統領が海外AIデータセンターに課税の意向——米企業の建設先が政策の焦点に",
      "intro": "日本時間11月21日（米東部時間20日）、トランプ米大統領はホワイトハウスで、国外にAIデータセンターを建設する米企業に重い税を課す意向を示しました。",
      "points": [
        {
          "label": "政策の段階",
          "text": "記者会見での発言で、対象企業や税率、導入時期などの詳細は示されていません。"
        },
        {
          "label": "国内の建設環境",
          "text": "APなどの世論調査では、米国の回答者の約6割が新設数の制限を支持しました。国内への建設誘導には地元の理解も関わります。"
        }
      ],
      "url": "https://apnews.com/article/f1ac03b73d13445400eeed8631d9d879"
    },
    {
      "title": "【資金調達】Anthropicが公募の決済完了を発表——追加発行を含め総額935億ドル",
      "intro": "日本時間11月21日（米国時間20日）、米Anthropicは、新規株式公開に伴う公募と、並行して実施した第三者割当の決済が完了したと発表しました。",
      "points": [
        {
          "label": "追加発行",
          "text": "引受会社が1億4700万株の追加購入枠を全て行使し、1株83ドルで計11億2700万株を販売しました。費用控除前の公募総額は約935億ドルです。"
        },
        {
          "label": "第三者割当",
          "text": "Google、Microsoft、Nvidiaなど7社が公募と同じ価格で別種の株式を購入し、購入額の合計は約260億ドルでした。"
        }
      ],
      "url": "https://www.anthropic.com/news/ipo-close"
    },
    {
      "title": "【市場】AI・半導体株に売りが広がる——S&P500は3.7％安",
      "intro": "日本時間11月21日朝（米東部時間20日引け）、米国株式市場ではAI関連株を中心に売りが広がりました。",
      "points": [
        {
          "label": "主要指数",
          "text": "S&P500は前日比3.7％安となり、週間では約1年半ぶりの大幅な下落を記録しました。"
        },
        {
          "label": "ハイテク株への波及",
          "text": "ハイテク銘柄の比重が大きいナスダック総合指数も下落し、年初来の騰落率がマイナスに転じました。"
        }
      ],
      "url": "https://apnews.com/article/c10b797a17c2acf37924d834efebe135"
    },
    {
      "title": "【政策】米財務長官が対中AI半導体の追加規制に否定的——現行の輸出・遠隔利用規制を支持",
      "intro": "日本時間11月21日（米国時間20日）、ベッセント米財務長官はCNBCのインタビューで、Nvidia製半導体の対中輸出にさらなる制限は不要との見方を示しました。",
      "points": [
        {
          "label": "遠隔利用",
          "text": "長官は現行の半導体規制を妥当とし、海外の設備を経由した遠隔アクセスも制限されたと述べました。"
        },
        {
          "label": "許可の規模",
          "text": "米下院外交委員会の資料では、5月11日までに中国と関係する企業向けにNvidia H200とAMD MI325Xの計約88万個が許可されました。この数字は許可件数に含まれる半導体の総数で、実際の出荷数とは区別されます。"
        }
      ],
      "url": "https://apnews.com/article/88142455395552afe74caec3399a648b"
    }
  ],
  "2026-11-23": [
    {
      "title": "【政策】韓国の教育相が辞任——AI不正対策の直前変更で大学入試に混乱",
      "intro": "11月22日、韓国の李在明大統領は、大学入学共通試験のAI不正対策を巡る混乱を受け、崔教振教育相の辞任を受理しました。",
      "points": [
        {
          "label": "直前のルール変更",
          "text": "教育省は試験前日まで対策を変更し、持ち込める筆記具を鉛筆に限定するなどの措置を取りました。受験生や教員からは混乱と不安を招いたとの批判が出ました。"
        },
        {
          "label": "試験後の集計",
          "text": "教育省は電子機器が関わる不正の疑いを111件確認したと発表しました。この集計にはAI利用が確認されていない事例も含まれます。"
        }
      ],
      "url": "https://en.yna.co.kr/view/AEN20261122001051315"
    },
    {
      "title": "【セキュリティ】OpenRouterが接続先3社の取り扱いを停止——125の接続先をデータ非保持の対象外に",
      "intro": "11月22日、複数社のAIモデルへの接続を仲介するOpenRouterは、一部の処理事業者でデータの取り扱いに問題が見つかったことを受け、調査と対応の全体像を公表しました。",
      "points": [
        {
          "label": "対象範囲",
          "text": "3社の取り扱いを停止し、ゼロデータ保持（ZDR）の指定で使える接続先から125件を除外しました。研究者が指摘した先に加え、予防的な除外も含まれます。"
        },
        {
          "label": "再認定の条件",
          "text": "影響を受けた可能性のある顧客に通知し、第三者への転送の有無を調査しています。除外した接続先は、取り扱いを検証した上で再認定を判断します。"
        }
      ],
      "url": "https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/"
    },
    {
      "title": "【実用プロダクト】TeslaがFSD v15の先行配信を開始——車両の周囲と進路を画面に再現",
      "intro": "日本時間11月22日（米国時間21日）、Teslaは運転者の監視を前提とする運転支援機能FSDのv15を、米国の一部利用者に配信し始めました。",
      "points": [
        {
          "label": "車内表示",
          "text": "新機能のReality Viewは車両周辺をリアルタイムに描画し、システムが予定する進路を運転者に示します。"
        },
        {
          "label": "配信範囲",
          "text": "初回の配信版はv15.0.1です。広範な配信は12月を予定していると、イーロン・マスク氏が説明しています。"
        }
      ],
      "url": "https://www.teslarati.com/tesla-full-self-driving-v15-first-hand-look-at-reality-view-new-features/"
    },
    {
      "title": "【産業】マスク氏がAI設備の資金繰りに警鐘——支払いから稼働までの遅れを指摘",
      "intro": "日本時間11月22日朝（米東部時間21日夕方）、SpaceXのイーロン・マスク氏はXで、AIの計算設備を立ち上げる企業が2027年に直面しうる資金不足を指摘しました。",
      "points": [
        {
          "label": "支出と売上の時差",
          "text": "計算設備の費用が先行し、電力や冷却を確保して安定稼働させるまで売上を得にくいと説明しました。"
        },
        {
          "label": "試算の前提",
          "text": "支払いから収益化までの遅れが業界全体で数カ月に及ぶ場合、追加の運転資金が数千億ドル規模になりうるという同氏の見立てです。"
        }
      ],
      "url": "https://www.livemint.com/companies/people/elon-musk-warns-of-massive-ai-cash-crunch-in-2027-going-to-be-nuts-where-will-that-money-come-from-11795349235036.html"
    },
    {
      "title": "【開発ツール】DeepSeek Harnessの新版を試験公開——外部サービスの認可と接続を一元化",
      "intro": "11月22日、中国DeepSeekの開発チームは、AIエージェントを実行する開発ツールDeepSeek Harnessの試験版v0.2.3-alpha.1をGitHubで公開しました。",
      "points": [
        {
          "label": "接続先の管理",
          "text": "プラグイン画面で接続アカウントをまとめて管理できるようになり、外部ツールに接続する規格MCPでOAuth認可と認証情報の自動更新に対応しました。"
        },
        {
          "label": "業務ツール連携",
          "text": "LinearやNotionなどの任意の連携プラグインが加わり、利用者が認可したサービスを会話から使えるようになります。"
        }
      ],
      "url": "https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.1"
    },
    {
      "title": "【産業】WeRideの運転支援が中国・南昌の競技で優勝——同シリーズ通算9勝",
      "intro": "11月22日、中国・南昌で開かれた都市運転支援の競技会で、WeRideのWRD 3.0を搭載した2027年型AION i60が優勝しました。",
      "points": [
        {
          "label": "競技結果",
          "text": "WeRideによると、同車は南昌大会の出場車で唯一、競技中に運転者が操作を引き継がずに走行を終えました。"
        },
        {
          "label": "実装先",
          "text": "WRD 3.0は市販車に組み込む先進運転支援システム（ADAS）です。今回の結果は、南昌大会のコースと採点条件での成績です。"
        }
      ],
      "url": "https://ir.weride.ai/node/9506/pdf"
    },
    {
      "title": "【研究】台湾のAI国際会議が28件の表彰結果を公表——エージェントとロボットの実装を議論",
      "intro": "11月22日、台湾人工知能学会と国立台北大学が、新北市で20〜21日に開いたAI国際会議の開催結果を公表しました。",
      "points": [
        {
          "label": "研究発表",
          "text": "投稿205件のうち157件が発表され、論文や発表に対して計28件が表彰されました。日本の著者が関わった発表は23件でした。"
        },
        {
          "label": "実装の論点",
          "text": "企業向けエージェントの権限管理や人による確認に加え、人の動作を手本にロボットを訓練する模倣学習も取り上げられました。"
        }
      ],
      "url": "https://taai2026.github.io/press/taai2026-closing.html"
    }
  ],
  "2026-11-24": [
    {
      "title": "【経営】NVIDIAが創業者の黄仁勲氏をCEOに復帰させる——社長と取締役も兼務",
      "intro": "日本時間11月23日、米NVIDIAは共同創業者のジェンスン・フアン（黄仁勲）氏のCEO復帰を公表しました。",
      "points": [
        {
          "label": "取締役会の決定",
          "text": "米証券取引委員会への提出書類によると、取締役会は米国時間22日に復帰を即時発効とし、社長と取締役にも再任しました。"
        },
        {
          "label": "財務責任者の体制",
          "text": "コレット・クレス氏は上級副社長兼最高財務責任者を続けます。"
        }
      ],
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nvda-20261122.htm"
    },
    {
      "title": "【規制】米2州がGrokの画像生成を巡り提訴——提供時の安全対策を問う",
      "intro": "11月23日、米オレゴン州とバージニア州の司法長官は、生成AIのGrokが本人の同意のない性的画像などの拡散を招いたとして、運営に関わる企業をそれぞれ提訴しました。",
      "points": [
        {
          "label": "州側の主張",
          "text": "画像機能の設計と提供時に、子どもの性的虐待を描いた画像や同意のない性的画像の生成を防ぐ対策が不十分だったと主張しています。"
        },
        {
          "label": "提供経路",
          "text": "バージニア州の訴状によると、GrokはSNSのXから利用でき、画像の生成・編集機能は2025年12月に全利用者へ展開されました。"
        }
      ],
      "url": "https://apnews.com/article/452cc64e7169a55868f797982d0e8238"
    },
    {
      "title": "【M&A】CrowdStrikeがZscalerを439億ドルで買収へ——AIエージェントの通信管理を統合",
      "intro": "11月23日、米CrowdStrikeとZscalerは、CrowdStrikeが全額株式交換でZscalerを買収する契約を結んだと発表しました。",
      "points": [
        {
          "label": "統合の狙い",
          "text": "端末を守るCrowdStrikeのFalconに、接続ごとに権限を確認するZscalerのゼロトラスト機能を組み込み、AIエージェントの通信やデータへのアクセスも管理する方針です。"
        },
        {
          "label": "取引条件",
          "text": "評価額は約439億ドルで、Zscalerの株主承認と規制当局の承認などを経て、CrowdStrikeの2028会計年度後半の完了を見込みます。"
        }
      ],
      "url": "https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-acquire-zscaler-bringing-network-security-and-zero"
    },
    {
      "title": "【資金調達】中国Simplexity Roboticsが1億ドル調達——人型ロボット企業の評価額16億ドル",
      "intro": "11月23日、Bloombergは同社の共同創業者への取材をもとに、中国のSimplexity RoboticsがAnt Group主導で1億ドルを調達したと報じました。",
      "points": [
        {
          "label": "出資企業",
          "text": "シリーズA前のラウンドには、既存株主のAlibaba、Tencent、HongShan Capital、Lanchi Venturesも参加しました。"
        },
        {
          "label": "市場背景",
          "text": "中国では部品供給網や政策支援を背景に人型ロボットの新規参入が続き、同国の経済計画当局は過熱リスクにも言及しています。"
        }
      ],
      "url": "https://www.japantimes.co.jp/business/2026/11/23/tech/ant-group-simplexity-china-humanoid/"
    },
    {
      "title": "【産業】インドLTTSが車載ソフト開発基盤を発表——250超のAIエージェントで設計から検証まで支援",
      "intro": "11月23日、インドのL&T Technology Servicesは、ソフトウェアで機能を定義する車両（SDV）の開発・統合・検証を支援するSDVault.aiを発表しました。",
      "points": [
        {
          "label": "開発範囲",
          "text": "要件定義からリリースまでの12領域をつなぎ、250超の分野別AIエージェントを、決められた手順で動く自動化や安全・法令順守のための制約と組み合わせます。"
        },
        {
          "label": "試験導入",
          "text": "同社は初期の試験導入で、技術チームが対応できる作業量が30〜40％増えたと報告しています。"
        }
      ],
      "url": "https://nsearchives.nseindia.com/corporate/LTTS_23112026085541_23112026LTTSPRessreleasesd.pdf"
    },
    {
      "title": "【資金調達】インドMatters.AIが1200万ドル調達——機密データの検出と調査を一元化",
      "intro": "11月23日、インド・ベンガルールのMatters.AIは、シリーズA前のラウンドで約1200万ドルを調達したと発表しました。",
      "points": [
        {
          "label": "製品の範囲",
          "text": "AIで社内の機密データを見つけて分類し、リスクを検知して調査する過程を一つの基盤にまとめています。"
        },
        {
          "label": "資金の用途",
          "text": "Tanglin Venture Partnersなどが参加し、同社は調達資金を研究開発と北米の営業体制の拡大に充てます。"
        }
      ],
      "url": "https://www.moneycontrol.com/news/business/funding/matters-ai-raises-12-million-in-pre-series-a-round-to-scale-ai-powered-enterprise-data-security-platform-14087413.html"
    }
  ],
  "2026-11-25": [
    {
      "title": "【実用プロダクト】AnthropicがClaude Shipをベータ公開、コードレビューから承認まで自動化",
      "intro": "日本時間11月24日、米AnthropicはGitHub上のコード変更提案をレビューし、修正や承認も行うClaude Shipを公開しました。",
      "points": [
        {
          "label": "承認の条件",
          "text": "チームが設定した規則で、AIが承認できる変更と、人の確認が必要な変更を指定します。GitHubの既存の変更保護ルールや必須チェックとも併用できます。"
        },
        {
          "label": "提供範囲",
          "text": "Claude TeamとEnterpriseが対象です。レビュー機能は一般提供され、修正支援と承認判断はベータです。"
        }
      ],
      "url": "https://claude.com/resources/articles/introducing-claude-ship"
    },
    {
      "title": "【M&A】AmazonがDecartの最適化技術を取得へ、独自AI半導体をソフトで強化",
      "intro": "日本時間11月24日、米AmazonがイスラエルのDecartからAI処理の最適化技術を取得する契約が明らかになりました。",
      "points": [
        {
          "label": "取得対象",
          "text": "複数の半導体でAIモデルを効率よく動かすソフトウェア技術が対象で、Decartの創業者と技術チームの一部もAmazonに加わる予定です。"
        },
        {
          "label": "狙い",
          "text": "Amazonは2025年からDecartと自社半導体Trainiumの最適化に取り組んでおり、今回の契約で学習や推論の性能と費用効率の改善を進めます。"
        }
      ],
      "url": "https://www.aboutamazon.com/news/company-news/amazon-decart-ai-optimization"
    },
    {
      "title": "【技術】OpenClaw財団などがShellBenchを公開、日常業務の完遂率は首位でも62.5％",
      "intro": "11月24日、OpenClaw財団やUCバークレーなどの研究者が、実際の利用記録をもとに作ったAIエージェントの評価手法を公開しました。",
      "points": [
        {
          "label": "評価設計",
          "text": "領収書の照合など100課題を用意し、12モデルを5種類のハーネス（モデルにツールや実行環境をつなぐ仕組み）に組み合わせ、計5万3100回の実行を採点しました。"
        },
        {
          "label": "完遂率",
          "text": "ハーネス横断の平均ではGPT-6 Astraが62.5％で首位でした。結論が合っていても、根拠となるファイルを示さずに失点する例が報告されました。"
        }
      ],
      "url": "https://openclaw.ai/blog/shellbench"
    },
    {
      "title": "【フィジカルAI】Nuro・Lucid・Uberが公道で無人走行試験、ロボタクシーは安全運転手なしの段階へ",
      "intro": "日本時間11月24日、Nuro、Lucid、Uberは米サンフランシスコ湾岸地域で、安全運転手が同乗しないロボタクシーの公道試験を始めたと発表しました。",
      "points": [
        {
          "label": "対象地域",
          "text": "Lucid Gravityを使い、パロアルト、マウンテンビュー、ロスアルトス、サニーベールで試験します。Lucidは改良した車両100台超を納入しました。"
        },
        {
          "label": "商用化計画",
          "text": "従業員向けの無人試乗を経て、2027年第1四半期に湾岸地域で一般提供を始める見通しです。"
        }
      ],
      "url": "https://www.nuro.ai/blog/nuro-lucid-uber-begin-driverless-testing-on-public-roads"
    },
    {
      "title": "【規制】英当局がMetaのMuseに声明、AIに渡す権限を利用者が管理できる設計を要求",
      "intro": "11月24日、英競争・市場庁は、Metaの個人向けAIエージェントMuseの英国展開にあわせ、同サービスに消費者保護法が適用されると表明しました。",
      "points": [
        {
          "label": "提供時の説明",
          "text": "事業者には、AIにデータへのアクセスや代理で行動する権限を与えた際の影響を伝え、利用者がその権限を容易に管理できるようにすることを求めています。"
        },
        {
          "label": "規約と運用",
          "text": "当局との協議を受けてMetaは利用規約を修正しました。当局は提供開始後も、利用者への説明と実際の動作を確認する方針です。"
        }
      ],
      "url": "https://competitionandmarkets.blog.gov.uk/2026/11/24/cma-statement-on-uk-launch-of-meta-muse/"
    },
    {
      "title": "【資金調達】Emboがシードで1億1000万ドル調達、世界モデルでロボットを仮想訓練",
      "intro": "日本時間11月24日、ロボット向けAIを開発する米Emboは、Andreessen Horowitz主導のシード調達を発表しました。",
      "points": [
        {
          "label": "出資企業",
          "text": "Khosla Ventures、DST Global、NVIDIAの投資部門NVenturesなども参加しました。"
        },
        {
          "label": "学習方法",
          "text": "動画から物体の動きや環境の変化を学び、モデルが生成するさまざまな状況で動作を練習させます。初めての環境で不意の変化にも対応できるロボットを目指します。"
        }
      ],
      "url": "https://a16z.com/announcement/investing-in-embo/"
    },
    {
      "title": "【資金調達】Zipherが4500万ドル調達、企業データ処理の計算資源配分をAIに委任",
      "intro": "日本時間11月24日、イスラエルのZipherがシリーズAで4500万ドルを調達したことが明らかになりました。シードを含む累計調達額は5300万ドルです。",
      "points": [
        {
          "label": "処理の仕組み",
          "text": "顧客が性能目標や予算を設定し、AIエージェントが処理方式、計算資源の割り当て、実行時刻を決めます。"
        },
        {
          "label": "資金の用途",
          "text": "研究開発体制を拡充し、北米の大企業向けの販売や他地域への展開を進めます。"
        }
      ],
      "url": "https://www.calcalistech.com/ctechnews/article/bkreuwq1xg"
    }
  ],
  "2026-11-26": [
    {
      "title": "【技術】Sakana AIがNamazu Smallを発表、300億パラメータで長文読解と検索を強化",
      "intro": "11月25日、日本のSakana AIは、NVIDIAのNemotron 3 Nanoに追加学習を施した小型推論モデルを発表しました。",
      "points": [
        {
          "label": "評価結果",
          "text": "検索、長文読解、知識の正確さを測る25の評価の平均で、約4倍の規模のNemotron 3 Superを上回ったと報告しました。モデル内部の知識だけで答える課題の改善は限定的でした。"
        },
        {
          "label": "提供計画",
          "text": "企業が自社設備で運用するオンプレミス提供を予定し、12月前半に詳細を案内します。"
        }
      ],
      "url": "https://sakana.ai/namazu-small/"
    },
    {
      "title": "【技術】PrismMLがBonsai 2.5を公開、5.9GBのまま端末上のツール操作を強化",
      "intro": "日本時間11月25日、米PrismMLはQwen3.8 27Bを三値量子化で軽量化したTernary Bonsai 2.5 27Bの重みを公開しました。",
      "points": [
        {
          "label": "圧縮の仕組み",
          "text": "モデルの主要な重みを3種類の値で表し、モデルの容量を前版と同じ約5.9GBに抑えました。"
        },
        {
          "label": "複数手順の評価",
          "text": "同社のツール操作評価2種の平均スコアは前版の60.2から82.2に上昇しました。重みはApache 2.0で提供します。"
        }
      ],
      "url": "https://prismml.com/news/prismml-launches-ternary-bonsai-2-5-27b"
    },
    {
      "title": "【実用プロダクト】ClaudeがSkills over MCPを試験提供、外部サービスから作業手順も取得",
      "intro": "日本時間11月25日、米Anthropicは外部ツールとの接続規格MCPを通じて、作業手順を配布できる機能をClaudeとClaude Codeで公開ベータにしました。",
      "points": [
        {
          "label": "手順の配布",
          "text": "外部サービス側がツールと手順をまとめて更新でき、Claudeは必要な手順だけを読み込みます。Shopifyは店舗の設計・更新を支援する手順を提供します。"
        },
        {
          "label": "長時間の処理",
          "text": "サーバーに処理を預けて後から結果を受け取る機能と、処理の途中で利用者に入力を求める機能も一般提供に移りました。"
        }
      ],
      "url": "https://claude.com/fr/resources/articles/skills-over-mcp-tasks-and-more"
    },
    {
      "title": "【産業】Fluidstackが最大400MWのBlackbirdを発表、工場組み立てで着工から半年を目標に",
      "intro": "日本時間11月25日、AIインフラを手がけるFluidstackは、顧客の敷地に建設する組み立て式データセンターを発表しました。",
      "points": [
        {
          "label": "建設方式",
          "text": "アリゾナ州の工場で電源や冷却、配線を備えた設備を組み立て、検査済みの状態で現地へ運ぶ計画です。"
        },
        {
          "label": "拡張範囲",
          "text": "10MW超の区画から最大400MWまで拡張できる設計です。同社は着工から6カ月以内の建設を目指します。"
        }
      ],
      "url": "https://www.prnewswire.com/news-releases/fluidstack-launches-modular-400-mw-data-center-products-designed-to-be-built-in-six-months-302949865.html"
    },
    {
      "title": "【フィジカルAI】DataCanvasが深圳で開発基盤を発表、ロボットの訓練から実機検証まで支援",
      "intro": "11月25日、中国のDataCanvasは深圳の業界会合で、ロボットなどの開発を支えるPhysical AI Factoryを発表しました。",
      "points": [
        {
          "label": "開発工程",
          "text": "実機データや仮想環境、計算資源を組み合わせ、モデルの学習から実機への導入、運用データを用いた改善までを支えます。"
        },
        {
          "label": "地域連携",
          "text": "深圳市龍華区の工業・情報化当局や企業と協力協定を結び、製造現場での利用を想定した事業を進めます。"
        }
      ],
      "url": "https://www.todayforai.com/en/items/art-1fe024f5-e2f"
    },
    {
      "title": "【倫理】米AI業界で意思決定の委任を巡り議論、人間の主導権が焦点に",
      "intro": "日本時間11月25日、米Axiosは、人間を上回る能力を想定したAIに将来どこまで意思決定を委ねるかを巡り、業界内で意見が分かれていると報じました。",
      "points": [
        {
          "label": "議論の争点",
          "text": "報道によると、Anthropic社内の一部では、安全性が確認された用途でAIに権限を移す考えが出ています。Metaのアレクサンダー・ワン氏は社会の主導権をAIに委ねる考えに反対しました。"
        },
        {
          "label": "会社の見解",
          "text": "Anthropicの広報担当者は、CEOが人間によるAIの制御を支持しており、Claudeも人間の監督を損なわないよう訓練していると説明しました。"
        }
      ],
      "url": "https://www.axios.com/2026/11/25/anthropic-ai-human-control-debate-free-will"
    }
  ],
  "2026-11-27": [
    {
      "title": "【産業】キオクシアとNVIDIAがSSDでGPUメモリ拡張を実証、ペタバイト規模のデータ参照へ",
      "intro": "11月26日、キオクシアはNVIDIAと、高速な保存装置であるSSDを活用してGPUが扱えるデータ容量を広げる実証を始めたと発表しました。",
      "points": [
        {
          "label": "実証構成",
          "text": "7.68TBのSSDを144台搭載したNVIDIAのGB200システムを使い、2兆個のベクトルからなるデータベースを処理できるかを検証します。"
        },
        {
          "label": "狙い",
          "text": "GPUに直結する広帯域メモリ（HBM）の容量を補い、AIが生成時に大規模なデータセットを参照できるようにします。"
        }
      ],
      "url": "https://www.kioxia.com/ja-jp/business/news/2026/20261126-1.html"
    },
    {
      "title": "【技術】BharatGenがPatram 1.5を公開、手書きや表のある書類をページごと読み解く",
      "intro": "11月26日、インドのBharatGenは、複数言語や手書きが混在する書類を対象とした約70億パラメータの文書解析モデルを公開しました。",
      "points": [
        {
          "label": "抽出方法",
          "text": "文書をページ画像として扱い、表やレイアウトを踏まえて、利用者が指定した項目を必要な形式で抽出します。"
        },
        {
          "label": "回答の保留",
          "text": "ページ内に根拠が見つからない質問では回答を控える機能を備えます。モデルの重みはHugging Faceで申請して入手できます。"
        }
      ],
      "url": "https://huggingface.co/bharatgenai/Patram1.5-7B"
    },
    {
      "title": "【フィジカルAI】アマダと日立が工場AIの初期実証を完了、生産計画と保守の判断を支援",
      "intro": "11月26日、アマダと日立製作所は、板金加工工場の運営と保守を支援するAIエージェントの初期実証を終えたと発表しました。",
      "points": [
        {
          "label": "検証した業務",
          "text": "急な納期変更に応じた生産計画の調整や、機械トラブルの原因候補と復旧手順の提示を検証しました。"
        },
        {
          "label": "次の段階",
          "text": "両社はAIエージェントの現場導入を進め、状況に応じて設備が動き、作業者を支援するフィジカルAIの実装を目指します。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000084.000141666.html"
    },
    {
      "title": "【規制】NVIDIAが東南アジア4カ国向けサーバー出荷を停止と報道、米輸出管理が調達に波及",
      "intro": "11月26日、英Financial Timesは、NVIDIAが自社のチップを搭載したサーバーの出荷を止めるよう製造パートナーに指示したと報じました。",
      "points": [
        {
          "label": "対象市場",
          "text": "報道で挙がった出荷先はマレーシア、シンガポール、タイ、インドネシアです。"
        },
        {
          "label": "規制の影響",
          "text": "米国が先端半導体の輸出許可要件を強化するなかでの措置で、規制対応を進める間の一時停止となるかは報道時点で不明です。"
        }
      ],
      "url": "https://www.investing.com/news/stock-market-news/nvidia-halts-server-shipments-to-four-southeast-asian-countries-ft-reports-5052112"
    },
    {
      "title": "【政策】韓国の公共AIが鉄道予約を計画、チャットから生活手続きの代行へ",
      "intro": "11月26日、韓国の情報通信産業振興院はソウルで、12月に公開を予定する公共AIサービスの拡張方針を示しました。",
      "points": [
        {
          "label": "機能の展開",
          "text": "2026年はチャットを中心に提供し、2027年は高速鉄道KTXの予約や公的給付の通知など、用途別の機能追加を計画します。"
        },
        {
          "label": "安全対策",
          "text": "個人情報保護やセキュリティ、AIの不適切な行動を抑える仕組みについて、参加する3つの企業連合と協議しています。"
        }
      ],
      "url": "https://news.sbs.co.kr/amp/news.amp?news_id=N1008865174"
    },
    {
      "title": "【資金調達】ドバイのXEBO.aiに1050万ドル出資へ、顧客の声を分析するAIを米国展開",
      "intro": "11月26日、アラブ首長国連邦のEmirates Growth Fundは、ドバイのXEBO.aiのシリーズAに1050万ドルを出資する契約を結んだと発表しました。",
      "points": [
        {
          "label": "事業領域",
          "text": "XEBO.aiは顧客や従業員から集めた意見をAIで分析し、企業のサービスや業務の改善を支援します。"
        },
        {
          "label": "資金の用途",
          "text": "製品開発やアラブ首長国連邦と湾岸諸国での事業拡大に充て、米国市場への参入も計画します。"
        }
      ],
      "url": "https://www.egf.gov.ae/en/news/emirates-growth-fund-invests-%2410.5-million-in-uae-built-ai-company-xebo.ai"
    },
    {
      "title": "【開発ツール】llama.cppがAMD機器向け性能比較を公開、手元で動くAIの速度を条件別に比較",
      "intro": "11月26日、端末上でAIモデルを動かすソフトウェアllama.cppの開発チームは、AMD機器の推論性能を比較できるダッシュボードをHugging Faceで公開しました。",
      "points": [
        {
          "label": "測定項目",
          "text": "Radeon 8060SとRadeon AI Pro R9700Sを対象に、512トークンの入力を処理する速度と、128トークンを生成する速度を別々に示します。"
        },
        {
          "label": "比較条件",
          "text": "モデルやソフトウェアの版、量子化方式を切り替えて比較できます。測定手順と元データも公開しています。"
        }
      ],
      "url": "https://huggingface.co/blog/ggml-org/llamacpp-amd-bench"
    }
  ],
  "2026-11-28": [
    {
      "title": "【政策】カナダがAI計算支援に7億カナダドル追加、国内設備を優先",
      "intro": "日本時間11月27日、カナダ政府はトロントで、中小企業のAI計算費用を支援する基金を総額10億カナダドルに拡大すると発表しました。",
      "points": [
        {
          "label": "重点分野",
          "text": "拡充後の最初の公募は医療・生命科学を対象とし、カナダ国内の計算基盤の利用を優先します。"
        },
        {
          "label": "既存枠の実績",
          "text": "初期枠から45社に計5200万カナダドル超を支援すると発表し、支援の確約は累計89社、1億1800万カナダドル超となりました。"
        }
      ],
      "url": "https://www.canada.ca/en/innovation-science-economic-development/news/2026/11/government-of-canada-boosts-the-ai-compute-access-fund-with-700-million-expansion.html"
    },
    {
      "title": "【ビジネス】独SAPがAI事業への再編で1万人以上の人員削減を検討と報道",
      "intro": "日本時間11月27日、Bloombergは、ドイツの業務ソフト大手SAPがAIを軸に事業を再編するため、少なくとも1万人の人員削減を検討していると報じました。",
      "points": [
        {
          "label": "規模",
          "text": "報道によると全世界の従業員の少なくとも約9％に相当し、労使交渉によって人数は変わり得ます。"
        },
        {
          "label": "会社の見解",
          "text": "SAPは戦略と顧客のニーズに合わせて組織を継続的に見直しているとし、削減計画の有無へのコメントは控えました。"
        }
      ],
      "url": "https://finance.yahoo.com/technology/ai/articles/sap-weighs-cutting-least-10-161548594.html"
    },
    {
      "title": "【技術】TencentがHy3D 3.6を発表、最大200万面と8Kの素材を生成",
      "intro": "11月27日、中国のTencentは、文章や参照画像からゲームや映像制作向けの立体素材を作る生成モデルHy3D 3.6を発表しました。",
      "points": [
        {
          "label": "生成できる素材",
          "text": "最大200万面の立体形状と、光の反射や表面の粗さを表現する8KのPBR用テクスチャを生成できます。"
        },
        {
          "label": "利用経路",
          "text": "Tencent CloudでAPI提供を始め、同社の制作ツールMioraやゲーム素材の生成基盤にも組み込みました。"
        }
      ],
      "url": "https://www.ithome.com/1/033/282.htm"
    },
    {
      "title": "【産業】中国が衛星画像を読めるAIエンジンを公開、軌道上の計算実証も開始",
      "intro": "11月27日、北京の宇宙データセンター関連会合で、衛星画像を分析するSUICE V0.1が発表され、軌道上の技術試験プラットフォームも稼働を始めました。",
      "points": [
        {
          "label": "分析の仕組み",
          "text": "汎用の言語モデルに衛星画像を分析する機能を組み込み、自然言語で画像を探したり、対象物を数えたり、地表の変化を調べたりできます。"
        },
        {
          "label": "次の実証",
          "text": "北京星辰未来空間技術研究院は2027年に第2世代の試験衛星の開発を進め、電力供給や放熱などを検証する方針です。"
        }
      ],
      "url": "https://www.chinanews.com/gn/2026/11-27/10739083.shtml"
    },
    {
      "title": "【フィジカルAI】レッドクリフとアステリアが資本業務提携、ショーと企業向けにロボット展開",
      "intro": "11月27日、東京に本社を置くレッドクリフとアステリアは、ロボット事業で資本業務提携を結んだと発表しました。",
      "points": [
        {
          "label": "資本参加",
          "text": "アステリアは米国子会社を通じてレッドクリフのシリーズCの最終募集に参加し、株式を取得しました。"
        },
        {
          "label": "展開先",
          "text": "レッドクリフはショーなどの娯楽市場を、アステリアは業務システムとロボットを連携させる企業市場を開拓します。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000195.000087924.html"
    },
    {
      "title": "【実用プロダクト】Gemini搭載のXREAL AURAが国内発売、視界を見ながら音声で操作",
      "intro": "11月27日、NTTドコモはAndroid XRを搭載した眼鏡型端末XREAL AURAをオンラインで発売しました。",
      "points": [
        {
          "label": "AI操作",
          "text": "Geminiが利用者の見ているものや周囲の状況を踏まえ、会話でアプリの起動や端末の操作を支援します。"
        },
        {
          "label": "販路",
          "text": "ドコモは12月以降、全国のドコモショップでも販売する予定です。"
        }
      ],
      "url": "https://www.docomo.ne.jp/info/news_release/2026/11/02_00.html"
    },
    {
      "title": "【研究支援】Moonshot AIがKimiの研究支援を開始、モデル利用枠と技術支援を提供",
      "intro": "11月27日、中国のMoonshot AIは、自然科学や工学、関連する学際領域の研究者を対象にKimiの研究支援プログラムの募集を始めました。",
      "points": [
        {
          "label": "利用枠",
          "text": "採択された研究者には、研究内容と審査結果に応じて、Kimiを外部のプログラムから使えるAPIの利用枠を割り当てます。"
        },
        {
          "label": "技術支援",
          "text": "開発チームの技術支援に加え、新モデルの先行利用や研究資料へのアクセスを提供します。"
        }
      ],
      "url": "https://www.ithome.com/1/033/328.htm"
    }
  ],
  "2026-11-29": [
    {
      "title": "【技術】Liquid AIがd1.3-ultraを公開、分類や振り分けに特化したAIを強化",
      "intro": "日本時間11月28日、米Liquid AIは、入力の分類や処理先の選択に使うモデルd1.3-ultraを公開し、同社の開発者向けサービスで提供を始めました。",
      "points": [
        {
          "label": "出力の仕組み",
          "text": "候補ごとの確率を返すため、問い合わせの分類や、AIエージェントが次に使うツールの選択に組み込めます。"
        },
        {
          "label": "外部評価",
          "text": "評価機関Artificial AnalysisのDecision Index 2.1で、同社発表によるスコアは76.4でした。"
        }
      ],
      "url": "https://x.com/liquidai/status/2126374995399975380"
    },
    {
      "title": "【ビジネス】GoogleがSpaceXの計算能力の追加利用に関心とマスク氏、既存の大型契約に上積みの可能性",
      "intro": "11月28日、米SpaceXのイーロン・マスク氏は、Googleが同社から計算能力を追加で借りることに関心を示しているとXに投稿しました。",
      "points": [
        {
          "label": "既存契約",
          "text": "Reutersによると、Googleは既存契約で2029年6月まで月額9億2000万ドルを支払い、約11万基のNVIDIA製GPUなどを利用します。"
        },
        {
          "label": "交渉の状況",
          "text": "マスク氏は追加分の規模や時期を明らかにしておらず、GoogleはReutersの取材にすぐには回答しませんでした。"
        }
      ],
      "url": "https://new.streetinsider.com/Reuters/Musk%2Bsays%2BGoogle%2Bis%2Binterested%2Bin%2Brenting%2Bmore%2Bcomputing%2Bcapacity%2Bfrom%2BSpaceX/27409530.html"
    },
    {
      "title": "【政策】英下院委員長がAnthropicに未編集の評価報告書を要求、AI開発の加速を検証",
      "intro": "日本時間11月28日に報じられた英国下院委員会の書簡で、リアム・バーン委員長はAnthropicに、AI研究開発の加速を調べた独立評価機関METRの報告書の完全版を求めました。",
      "points": [
        {
          "label": "要求の背景",
          "text": "METRは、11月5日に公表された報告書について、最も参考になると考えた証拠の多くを含む相当部分が公表前に削除されたと説明しています。"
        },
        {
          "label": "回答期限",
          "text": "委員長は削除箇所の開示と削除理由の説明を求め、12月4日までの回答を要請しました。"
        }
      ],
      "url": "https://committees.parliament.uk/publications/56062/standard/pdf"
    },
    {
      "title": "【技術】Sakana AIのCEOが国産モデルSawaraの公開時期を説明、小型版は2027年初頭が目標",
      "intro": "日本時間11月28日、東京のSakana AIのデイビッド・ハCEOはTechCrunchの取材で、既に開発を公表していた言語モデルSawaraの小型版を2027年初頭に公開する目標を示しました。",
      "points": [
        {
          "label": "提供計画",
          "text": "小型版は利用組織の設備内で動かせるようにする方針で、その後に大型版を予定しています。"
        },
        {
          "label": "産業向けの狙い",
          "text": "日本の製造業などでの活用を想定し、機密性が高い用途で求められる監査やカスタマイズにも対応する考えです。"
        }
      ],
      "url": "https://techcrunch.com/2026/11/28/sakana-ais-ceo-says-its-homegrown-models-are-about-more-than-japans-national-security/"
    },
    {
      "title": "【産業】米AIデータセンター建設で技能者の争奪、テキサスの住宅工事にも波及",
      "intro": "日本時間11月28日、CNBCは米テキサス州アビリーンでの現地取材をもとに、AIデータセンターの建設が電気工事や配管の技能者の獲得競争を強めていると報じました。",
      "points": [
        {
          "label": "地域への影響",
          "text": "建設のために数千人が流入する一方、地元の住宅建設業者からは人手を確保しにくくなり、人件費も上がったとの声が出ています。"
        },
        {
          "label": "全米の需給",
          "text": "米建設業界団体は、業界全体が2026年の需要に応えるには34万9000人の純増が必要だと見積もっています。"
        }
      ],
      "url": "https://www.cnbc.com/2026/11/28/ai-data-center-construction-worker-shortage-texas.html"
    },
    {
      "title": "【ガバナンス】インドの元最高裁長官が裁判AIの利用原則を提案、判決と理由は裁判官が担う",
      "intro": "11月28日、インドのD・Y・チャンドラチュド元最高裁長官は、法廷でのAI利用について、文字起こしや翻訳をAIで補助し、判決とその理由には裁判官が責任を負うべきだと述べました。",
      "points": [
        {
          "label": "当事者の権利",
          "text": "当事者にAIの利用を知らせ、誤訳などがあれば異議を申し立てられる仕組みを提案しました。"
        },
        {
          "label": "導入の背景",
          "text": "インド最高裁では既に判決文の翻訳にAIを使っており、同氏によると18の国内言語に翻訳した実績があります。"
        }
      ],
      "url": "https://economictimes.indiatimes.com/news/india/let-ai-do-the-boring-work-decisions-must-belong-to-judges-ex-cji-chandrachud/articleshow/136243656.cms"
    }
  ],
  "2026-11-30": [
    {
      "title": "【産業】UBTECHが工場向け人型ロボットWalker S3を公開、電源を入れたまま30秒で電池交換",
      "intro": "11月29日、中国のUBTECHは工場向けの人型ロボットWalker S3の仕様を公開しました。",
      "points": [
        {
          "label": "電源設計",
          "text": "2つの電池を搭載し、片方から給電しながらもう片方を30秒で交換できるとしています。"
        },
        {
          "label": "保守性",
          "text": "腕や先端工具を短時間で交換できる構造で、部品の仕分けや機械への資材供給を想定しています。"
        }
      ],
      "url": "https://tecnologiatoday.com/robotica/ubtech-walker-s3-robot-industrial-bateria-30-segundos-5542/"
    },
    {
      "title": "【ビジネス】Samsung初の人型ロボットをCES 2027で公開へ、専任部門が試作機を実演",
      "intro": "11月29日、韓国の聯合ニュースは、Samsung Electronicsが初の人型ロボットを2027年1月のラスベガスの技術展示会CESで披露する計画だと、業界関係者の話として報じました。",
      "points": [
        {
          "label": "開発段階",
          "text": "公開に先立ち、同社はソウルで取締役会に試作機の動きを実演したと報じられています。"
        },
        {
          "label": "事業体制",
          "text": "7月に設けたロボット専任部門は、共同CEOの盧泰文氏の直属です。"
        }
      ],
      "url": "https://en.yna.co.kr/view/AEN20261129001300320"
    },
    {
      "title": "【政策】トランプ米大統領がAIの呼称変更を民間メディアにも要求、義務化に言及",
      "intro": "日本時間11月29日、トランプ米大統領はSNSに、Fox Newsの司会者にAIを「Super Intelligence（超知能）」と呼ぶよう求める投稿をしました。",
      "points": [
        {
          "label": "発言の内容",
          "text": "米証券取引委員会のポール・アトキンス委員長が、この呼称を近く義務化すると述べました。"
        },
        {
          "label": "適用範囲",
          "text": "9月の大統領令は連邦政府の行政部門を対象としています。民間放送に対する具体的な規則や施行日は投稿で示されていません。"
        }
      ],
      "url": "https://www.thedailybeast.com/confused-trump-tells-fox-host-shannon-bream-the-sec-is-watching-her-use-of-super-intelligence"
    },
    {
      "title": "【実用】ゴムマリが出荷書類のAI点検事例を公開、最大約200ページから確認箇所を抽出",
      "intro": "11月29日、東京のゴムマリは、企業の機械出荷書類をAIで1台分ずつ点検する事例を公開しました。",
      "points": [
        {
          "label": "照合の仕組み",
          "text": "AIが書類を読み取り、プログラムが点検ルールに沿って機番や注文番号の不一致、押印欄の空白、ページ抜けを確認します。"
        },
        {
          "label": "人の確認",
          "text": "同社によると1台分を10分以内で処理し、確認が必要な書類とページを示します。最終判断は担当者が行います。"
        }
      ],
      "url": "https://prtimes.jp/main/html/rd/p/000000131.000185093.html"
    },
    {
      "title": "【研究】数学者が英紙取材でAIの証明ラッシュに懸念、検証と理解の負担が浮上",
      "intro": "11月29日、英ガーディアンは、AIを使った未解決問題の解法が相次ぐなかで、証明をどう検証し、研究に生かすかを数学者への取材で報じました。",
      "points": [
        {
          "label": "研究者の反応",
          "text": "米ノースウェスタン大学のブライナ・クラ氏は、相次ぐ成果を把握する負担の大きさを語りました。"
        },
        {
          "label": "理解の壁",
          "text": "豪シドニー大学のジョーディー・ウィリアムソン氏は、研究者がすぐ理解できた例と、アダマール行列で進展の理由を読み解きにくかった例を挙げました。"
        }
      ],
      "url": "https://www.theguardian.com/science/2026/nov/29/mathematicians-finding-meaning-amid-ai-solutions"
    },
    {
      "title": "【インフラ】宇宙のAIデータセンター構想に専門家が疑問、排熱と放射線が課題に",
      "intro": "日本時間11月29日、スウェーデン公共放送SVTが公開したインタビューで、天体物理学者アダム・ベッカー氏はSpaceXの軌道上AI計算基盤の実現性に疑問を示しました。",
      "points": [
        {
          "label": "技術上の課題",
          "text": "ベッカー氏は、大量の計算で発生する熱を真空中で逃がす難しさや、宇宙放射線が機器に与える影響を挙げました。"
        },
        {
          "label": "計画の規模",
          "text": "構想は最大100万基の衛星でAI計算を行うものです。米連邦通信委員会による承認は11月25日に報じられていました。"
        }
      ],
      "url": "https://www.svt.se/nyheter/utrikes/elon-musks-plan-godkand-en-miljon-datasatelliter-i-rymden"
    }
  ]
});
