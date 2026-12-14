# Adobe Analytics で会話型 AI からの流入を確認する

## 既に収集されたデータを調べる

Analysis Workspace で訪問セグメントを作り、以下のいずれかを満たす訪問を抽出する。自由形式テーブルの行を「入口ページ」、指標を「訪問回数」にすると、作品別に比較できる。

- 「リファラータイプ」が `Conversational AI tools`（会話型 AI ツール）
- 「ページ URL」に `utm_source=chatgpt.com` または `utm_source=perplexity` を含む

これは既存のページビューを使う概算。対象レポートスイートの内部 URL フィルターと、クエリ付き URL が収集されることを確認する。UTM 付きリンクの再共有も含み得る。参照元と UTM の両方が欠けた訪問は識別できない。Google の「AI による概要」と AI モードは通常検索と区別できないため、Search Console の生成 AI レポートで別に集計する。

## サイトで判定する値

全ページの Adobe Tags 読み込み直前に `<script src="/javascripts/ai-referral.js"></script>` を置く。非同期の Tags より先に判定を終えるため、このスクリプトには async と defer を付けない。

参照元は許可リストのホストと完全一致した場合だけ採用する。参照元が空の場合に限り、既知の `utm_source` が 1 つある場合に補完する。該当時に `window.emufuckaAIReferral` を公開し、`adobeDataLayer` に `emufucka.aiReferral` を 1 回記録する。追加する値は次の 2 項目だけで、URL、検索語、識別子を含めない。Cookie やブラウザーのストレージに保存せず、追加の計測リクエストも送らない。

| データレイヤー | Analytics コンテキストデータ | 値の例 |
| --- | --- | --- |
| `emufucka.ai.provider` | `emufucka.ai.provider` | `chatgpt`、`perplexity`、`claude` |
| `emufucka.ai.method` | `emufucka.ai.method` | `referrer` または `utm_source` |

## 独自の分類をレポートに追加する場合

サイトの公開だけでは独自の分類は Analytics に送信されない。次の設定を対象の開発環境で検証してから本番に適用する。

1. Adobe Experience Platform データ収集の Tags で、既存の初回ページビュールールを開く。「Adobe Analytics → 変数を設定」のカスタムコードに次の行を追加する。「ビーコンを送信」より先に実行する。既存の同意条件を維持し、データレイヤーイベント用の送信ルールは追加しない。

   ```js
   if (window.emufuckaAIReferral) window.emufuckaAIReferral.setVariables(s);
   ```

2. Analytics の「管理 → レポートスイート → 設定を編集 → 一般 → 処理ルール」で、各キーが設定されたときだけ、その値を専用の未使用の prop またはヒット有効期限の eVar にコピーする。コンテキストデータは処理後に破棄されるため、処理ルールを適用する前の分類は復元できない。
3. 開発用 URL に `?utm_source=chatgpt.com` を付け、新規タブのアドレス欄から直接開く。Adobe Experience Platform Debugger で、初回ページビューが 1 回だけ送信され、`chatgpt` と `utm_source` が含まれることを確認する。後続のリンク計測に値が残らないこと、通常流入では値が付かないことも確認する。既存ルールがコンテキストデータを保持する場合は、後続ヒットの変数設定時にこの 2 キーだけ削除する。

`registerPreTrackCallback` は送信 URL の組み立て後に発火するため、同じヒットの変数設定には使えない。実装はグローバルな `s` オブジェクトの有無や読み込み順を監視せず、既存ルールのトラッカーを受け取る。

## 回帰テスト

`node --test scripts/ai-referral.test.mjs` でホスト判定、UTM 補完、類似ドメイン除外、二重実行、変数設定を確認する。

## Adobe 公式資料

- [リファラータイプと参照元がない場合の集計](https://experienceleague.adobe.com/en/docs/analytics/components/dimensions/referrer-type)
- [コンテキストデータと処理ルール](https://experienceleague.adobe.com/ja/docs/analytics/implementation/vars/page-vars/contextdata)
- [Adobe Client Data Layer のキュー](https://experienceleague.adobe.com/en/docs/experience-platform/collection/acdl/acdl-methods/overview)
- [registerPreTrackCallback のタイミング](https://experienceleague.adobe.com/ja/docs/analytics/implementation/vars/functions/registerpretrackcallback)
