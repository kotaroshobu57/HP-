# AXIS MOTOR WORKS

横浜市の架空の整備工場を紹介するデモサイトです。電話、LINE、SNS、メールフォームは外部に接続しません。実際の個人情報は入力しないでください。写真は本サイト用にAI生成したイメージで、実車や施工実績を示すものではありません。

## 開発

Node.js 24 と npm 11 で検証しています。

```sh
npm ci
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

## 本番相当の動作確認

開発サーバーを停止してから実行します。

```sh
npm run build
npm start
```

別のターミナルで `npm test` を実行します。システムの /usr/bin/chromium がない場合は事前に `npx playwright install chromium` を実行してください。テスト対象は localhost のポート3000です。

## 更新箇所

- app/data.ts で企業・スタッフ・サービス・施工例・FAQを管理します。施工例のURLと画像は掲載順に対応します。CMS移行時には固定のIDに変更してください。
- public/hero.webp がメイン写真、s0〜5 が工場や人物、before0〜5 と after0〜5 が施工例です。og.jpg はSNS用です。
- app/layout.tsx で検索登録を抑止しています。公開を検討する際は掲載内容や素材の権利、プライバシー方針、問い合わせ先と送信処理を確認し、ビルド前に SITE_URL に正式なサイトのオリジンを設定してください。デモのまま検索登録しないでください。

## 相談導線と動作確認

サービスのリンクは /works?service=body のようにカテゴリを指定します。参考事例からは /contact?case=2#form のように掲載番号のみを渡します。利用者の入力や個人情報はURLに含めません。相談種別の変更時は異なるカテゴリの参考事例を解除します。

トップの横長写真は public/hero.webp、mechanic.webp、wheel.webp です。スマートフォンでは右側を中心に切り取るため、差し替え時は主題の位置も確認してください。

npm test は本番サーバーに対して画面幅1440、820、320、390pxを順に検証します。操作確認は390pxで行います。TEST_ORIGIN 環境変数で検証先のローカルサーバーを切り替えられます。

クラウドでのプレビューは HTTP Previews の3000番を使用します。環境の再起動後にサーバーが停止している場合は、ビルド済みのディレクトリで次のコマンドを実行します。

```sh
npm start -- --hostname 0.0.0.0 --port 3000
```

## 第三者向けデモの公開

公開先は https://kotaroshobu57.github.io/HP-/ です。GitHub Pages の配信元は gh-pages ブランチ直下です。閲覧者の登録は不要です。デモ用の静的サイトに限定し、店舗の営業や決済には使わないでください。noindex はアクセス制限ではありません。公開リポジトリを含め、秘密情報・個人情報は置かないでください。

### 更新手順

Node.js 24、npm、Git、Bash、Python 3 とリポジトリへの書き込み権限が必要です。初回に npm ci を実行します。main のソースと gh-pages の静的ファイルを分けています。

1. main でソースを変更し、変更を確認後にコミットして main に push します。
2. 同じディレクトリで次のコマンドを実行します。

```sh
npm run deploy
```

静的出力の検索除外をチェックし、gh-pages に送信します。GitHub がその更新を検出して自動で配信します。配信元のファイルは直接編集しないでください。サイトのパスを変更するときは package.json の build:pages も変更します。GitHub Pages は無料枠の提供条件と制限に従います。独自ドメインや常時起動のサーバーは使いません。

### GitHub Actions

Publish AXIS demo は main の push で静的ビルドを確認します。Settings → Pages → Source が Deploy from a branch の間は gh-pages の更新で配信します。GitHub Actions に切り替えた場合のみ main のビルド結果を自動配信します。切替時は Settings → Environments → github-pages で main が許可されていることを確認し、Actions → Publish AXIS demo → Run workflow を実行します。公開URLの確認ジョブは認証なしで16ページとメイン写真を検査します。
