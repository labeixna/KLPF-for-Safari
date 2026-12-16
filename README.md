# KLPF for Safari

**工学院大学の KU-LMS で、課題の締切、出席状況、シラバスをホームから確認できる Mac 用 Safari 拡張機能です。**

SAYU 氏の [KLPF（Ku-LMS Plugin Framework）](https://github.com/SAYUTIM/KLPF) v4.5.1 を Safari 向けに移植した非公式フォークです。工学院大学の公式アプリではありません。

[導入方法](#導入方法) ・ [設定の開き方](#設定の開き方) ・ [機能一覧](#機能一覧) ・ [困ったとき](#困ったとき) ・ [更新方法](#更新方法) ・ [開発者向け](#開発者向け)

## 導入方法

Mac の Safari 向けの開発版です。どちらか一方を選んでください。両方を同時に有効にすると、同じ機能が二重に動く可能性があります。

| 目的 | ダウンロード | 使い方 |
| --- | --- | --- |
| まず試す | [一時インストール用 ZIP](https://github.com/labeixna/KLPF-for-Safari/releases/download/v4.5.1-safari.1/KLPF-for-Safari-Temporary.zip) | [Safari で直接読み込む](#safari-で直接読み込む)。Xcode 不要 |
| 普段使いする | [ソースコード一式](https://github.com/labeixna/KLPF-for-Safari/archive/refs/heads/main.zip) | [Xcode でアプリを作る](#xcode-でアプリを作る)。署名用の Team を選んで ⌘R |

### Safari で直接読み込む

**一時版は Safari を終了するか、インストールから24時間経つと、早い方の時点で削除されます。** 再度使う場合は同じ ZIP を追加し直してください。

1. 上の **一時インストール用 ZIP**（`KLPF-for-Safari-Temporary.zip`）を保存します。自動で展開された場合は、直下に `manifest.json` があるフォルダを使えます。
2. Safari の「設定」→「デベロッパ」を開きます。タブがない場合は「詳細」で「ウェブデベロッパ用の機能を表示」をオンにします。
3. 「一時的な機能拡張を追加…」（Add Temporary Extension…）をクリックし、認証が求められたら内容を確認します。ダウンロードした ZIP または展開したフォルダを選択します。
4. 「機能拡張」の一時リストに **KLPF for Safari** が追加されたら、[サイトへのアクセスを許可](#safari-で有効にする)します。

一時追加の項目がない環境では、次の Xcode 版を利用してください。[Apple の一時インストール手順](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)も参照できます。

### Xcode でアプリを作る

Mac と Xcode、署名に使う Apple Account と Team を用意します。プロジェクトの最小 OS 設定は macOS 15 です。[確認した環境](#動作確認の状況)も参照してください。

1. **ソースコードを開きます。** [このリポジトリの ZIP](https://github.com/labeixna/KLPF-for-Safari/archive/refs/heads/main.zip) を展開し、`KLPF-for-Safari-main` → `Safari` → **`KLPF.xcodeproj`** をダブルクリックします。上の階層にあるファイルも使うため、展開したフォルダは丸ごと残してください。
2. **署名に使うアカウントを確認します。** 初めて Xcode を使う場合は「Xcode」→「Settings」→「Accounts」または「Apple Accounts」で Apple Account を追加します。すでに Team を選べる場合は次へ進みます。
3. **2か所で同じ Team を選びます。** 左側の青い KLPF プロジェクトをクリックし、「TARGETS」の **KLPF** と **KLPF Extension** を順に選びます。それぞれ「Signing & Capabilities」で「Automatically manage signing」をオンにし、同じ Team を選びます。
4. **⌘R でビルドして起動します。** Xcode 上部の実行対象を **KLPF**、実行先を **My Mac** にして「Product」→「Run」を選びます。初回はビルドが終わるまで待ちます。
5. **Safari の設定を開きます。** KLPF のウィンドウが表示されたら「Safariの設定を開いて終了」をクリックします。KLPF.app には Safari 拡張機能が入っています。ウィンドウが閉じたら [Safari で有効にする](#safari-で有効にする) に進みます。

<details>
<summary>署名時に Bundle Identifier の変更を求められた場合</summary>

親アプリと拡張機能で、識別子の先頭をそろえます。次の例の `yourname` は自分の識別子に置き換えてください。

| 変更箇所 | 設定例 |
| --- | --- |
| KLPF の Bundle Identifier | `com.yourname.klpf` |
| KLPF Extension の Bundle Identifier | `com.yourname.klpf.Extension` |
| [ViewController.swift](Safari/KLPF/ViewController.swift) の `extensionBundleIdentifier` | `com.yourname.klpf.Extension` |

大文字・小文字もそろえてから、もう一度 ⌘R を押してください。詳しくは [Apple の Safari Web Extension 実行ガイド](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension) を参照してください。

</details>

### Safari で有効にする

1. Safari のメニューから「Safari」→「設定…」（⌘,）→「機能拡張」を開きます。
2. 一覧の **KLPF for Safari** にチェックを入れます。
3. [KU-LMS](https://study.ns.kogakuin.ac.jp/) を開き、KLPF のサイトへのアクセスを許可します。すでにページを開いていた場合は ⌘R で再読み込みします。
4. まずは大学のアカウントで手動ログインし、ホームの歯車メニューに「KLPF 設定」があるか確認してください。

#### どのサイトにアクセスを許可する？

使いたい機能に合わせて、Safari で許可するサイトを確認してください。

| 利用する機能 | アクセス先 |
| --- | --- |
| 課題一覧、ホームの編集、授業時間表示など | `study.ns.kogakuin.ac.jp` |
| KU-PORT の出席率・シラバス・掲示板 | `ku-port.sc.kogakuin.ac.jp` |
| 統合認証、自動ログイン | `auth.kogakuin.ac.jp`、`slink.secioss.com` |
| Meet ミュート参加、自動出席 | `meet.google.com` |
| Google Apps Script 連携 | `script.google.com` |
| 外部への課題通知 | 自分で設定した Webhook の送信先 |

## 設定の開き方

- **Safari のツールバー**で KLPF アイコンをクリックすると、各機能のスイッチや詳細設定があるページが開きます。
- **ページ上で右クリック**して「[KLPF] 設定を開く」を選ぶ方法もあります。
- **KU-LMS のホーム**では、歯車メニューの「KLPF 設定」からページを離れずに機能を切り替えられます。

![KLPF の設定画面。左に設定メニュー、上部に設定のエクスポートとインポート、中央に機能別スイッチがあります。](Safari/Documentation/settings.png)

*Safari 版 v4.5.1 の設定ページを、認証情報を入力していない WebKit テスト環境で撮影しました。*

設定は自動で保存されます。変更が見えない場合は対象のタブを再読み込みしてください。上部の「拡張機能」スイッチで、複数の機能をまとめて一時停止・復元できます。

### 最初に試すなら

| やりたいこと | 操作 | 確認する場所 |
| --- | --- | --- |
| 締切が近い課題を探す | 「課題リストアップ」をオン | ホームの課題一覧とカレンダー |
| 時間割を見やすくする | 「履修中科目のみ表示」をオン | ホームの科目絞り込み |
| 出席ボタンがある授業を探す | 「ホーム出席表示」をオン | 授業カードのバッジ |
| 授業の出席率を調べる | [KU-PORT 連携の条件](#ku-port-連携の条件)を確認して「出席率表示」をオン | 今年度の授業カード |

「ホーム出席表示」のバッジは、出席ボタンがあることを示します。出席が記録されたかどうかは、大学側の画面で確認してください。

### 認証情報と設定のバックアップ

> [!WARNING]
> 自動ログイン用のユーザー名・パスワード・TOTP 秘密鍵は拡張機能のローカルストレージに保存され、KLPF 自体は暗号化しません。課題一覧やテーマの変更だけなら、KLPF に認証情報を登録せずに試せます。

- **保存する**ときは設定画面上部の「設定をエクスポート」を押し、注意事項を確認して「エクスポートする」を選びます。
- **戻す**ときは「設定をインポート」から自分で保存した JSON ファイルを選び、確認画面で内容を確認します。
- バックアップにはパスワードや Webhook URL などが平文で含まれます。共有フォルダや公開リポジトリに置いたり、不具合報告に添付したりしないでください。

## 機能一覧

以下は移植元 v4.5.1 の実装に基づく機能と利用条件です。Safari で確認できた範囲は[動作確認の状況](#動作確認の状況)にまとめています。

[自動ログイン](#自動ログイン) ・ [課題リストアップ](#課題リストアップ) ・ [ホーム出席表示](#ホーム出席表示) ・ [出席率表示](#出席率表示) ・ [シラバス表示](#シラバス表示) ・ [掲示板表示](#掲示板表示) ・ [教材一括開封](#教材一括開封) ・ [テーマカラー変更](#テーマカラー変更)

### 自動ログイン

「ログイン・セッション」で自動ログインをオンにすると、「詳細設定」に「自動ログイン設定」が表示されます。

KU-LMS または KU-PORT のログイン画面で、保存済みの情報を使ってログインします。**使用する場合は統合認証ユーザー名とパスワードを入力してください。** TOTP秘密鍵を登録すると、ワンタイムパスワードの入力にも対応します。

同じ認証段階への自動送信が10秒以内に3回あり、再び認証画面へ戻った場合は4回目の送信を停止します。遅い再送ループも防ぐため、10分以内の6回目も停止します。回数は拡張機能内に保存され、認証ページの再読み込みやバックグラウンドページの再起動ではリセットされません。停止した場合は認証情報を確認し、自動ログインをOFF→ONにして再試行できます。手動ログインは引き続き利用できます。

制限は認証段階ごとの自動送信回数で判定し、複数タブでも同じ上限を使います。送信前に履歴を保存します。認証情報の変更、自動ログインの切り替え、ブラウザセッションの終了で履歴を解除します。自動送信したタブが認証後の画面へ到達した場合にも解除します。

### 自動ログアウト無効

KU-LMS のページを開いている間、操作がないことによる自動ログアウトを防ぐためにセッションの延長を試みます。通信が切れた場合や大学側で再認証が必要になった場合は、再度ログインしてください。

機能OFF・一括OFFでは、開いているページのセッション延長と継続ボタンの自動操作も停止します。

### 課題リストアップ

未提出課題、未実施テストなどをまとめてKU-LMSホーム画面に表示します。未回答のアンケートも確認できます。

通知を使う場合は、詳細設定の「通知機能の有効化方法について」を開いて手順を確認します。自分が管理する HTTPS の Webhook URL を登録して「通知機能」をオンにし、送信先へのアクセスを許可します。送信先を変更した場合は再度許可が必要になることがあります。

### Meetミュート参加

[Meet](https://meet.google.com/) を開くと自動でカメラとマイクをオフにして参加します。

自動出席がONの場合も、この参加処理を有効にします。両機能がOFF、または「すべての機能をOFF」の場合は、開いているMeet画面の自動操作も停止します。参加済みの通話から退出する操作は行いません。

### 自動出席（β版）

クォーター、曜日、時限とMeet URLを設定し、KU-LMSホームを開いておくと授業開始3分前に自動でMeetへ参加します。出席ボタンの自動押下は設定で切り替えます。授業のルールに従い、実際に参加している授業でのみ使用してください。Meetミュート参加・自動ログアウト無効もONにすることをおすすめします。

時限の設定は2〜5限です。3秒間隔で実行時刻を確認し、処理中は次の操作を重ねません。設定変更・機能OFF・一括OFFでは待機中の自動操作を停止し、出席ボタンや確認ボタンを後から押さないようにします。

操作済み状態は同じ日・同じ授業のページ遷移で引き継ぎ、日付や授業設定が変わったら解除します。

### ホーム出席表示

KU-LMSホーム画面で、出席ボタンが存在する授業カードに出席バッジを表示します。

### 出席率表示

[KU-PORT 連携の条件](#ku-port-連携の条件)を満たしていることを先に確認してください。

**デフォルトではOFFです。** 初めてONにするときに、KU-PORTへのバックグラウンドアクセスに関する確認画面を表示します。

今年度の取得可能な1Q〜4Qの出席率と最終カードタッチ日を集め、授業カードへ表示します。過年度の表示中は取得・表示を行いません。取得はブラウザ起動後の初回ホーム表示時に要求し、保存済み情報を利用する場合があります。ホームの歯車メニューにある「出席状況🔄️」からも更新できます。手動更新には30秒間のクールダウンがあります。

### シラバス表示

**デフォルトではONです。** 利用条件を満たすと、今年度の日〜土曜日の授業カードの教員名付近に三本線のボタンを表示します。「その他」や過年度の授業には表示しません。

ボタンを押した科目のシラバスを取得し、ポップアップで表示します。取得中は進捗バーと残り時間の目安を表示し、閉じる操作で取得を中止できます。科目名、曜日・時限、教員名の順に照合し、対象を特定できない場合は取得を停止します。

取得結果は30日間、最大80件保存します。「シラバス照会」の隣に最終取得日時を秒まで表示し、更新ボタンで再取得できます。待機中にポップアップを閉じた場合も、別の科目の取得を要求できます。**必ずKU-PORTのシラバスも確認してください。**

### 掲示板表示

**デフォルトではONです。** 利用条件を満たすと、ホームの「お知らせ」「Topics」の隣に「掲示板」を表示します。KU-PORTの全表示から上位5件を取得し、件名を押すと本文をポップアップで確認できます。

取得に成功した後は、同じブラウザ起動中の再取得を省略します。次回のブラウザ起動時は前回のキャッシュを表示したまま、見出しの隣に「更新中」を出して更新します。

取得に失敗した場合は取得済みとして記録せず、次にホームを開いたときなどの取得要求で再試行できます。取得済み状態は拡張機能の再読み込みでもリセットされます。

### KU-PORT 連携の条件

出席率・シラバス・掲示板の3機能には、次の条件があります。

- 自動ログインをONにし、統合認証のユーザー名とパスワードを設定してください。TOTP入力を求められる場合は秘密鍵の設定も必要です。
- 認証情報が空の初回導入時は、これらの取得や取得用ウィンドウの作成を行いません。
- 自動ログインをOFFにすると、3機能の設定もOFFになります。再び自動ログインをONにした後は、利用する機能を個別にONにしてください。
- 自動ログインOFF・認証情報未設定・一括OFF・ログイン再送の停止中は、3機能の表示と取得を停止します。シラバス・掲示板のメニュー項目も非表示になります。
- 機能のON/OFFはオプションページとKU-LMS内のKLPF設定で同期します。シラバス・掲示板はホームの歯車メニューからも切り替えられます。
- 認証が必要な場合は拡張機能専用の最小化ウィンドウで認証し、フォーム情報を得た後にウィンドウを閉じて直接通信します。
- 通常のKU-PORTタブが開いていると取得を開始しません。途中で開かれた場合も中断し、拡張機能が作成した取得用画面を閉じます。通常のタブを取得に利用しません。
- 複数の取得要求は **出席率 → 掲示板 → シラバス** の優先順位で待機・実行します。同順位は受付順です。実行中の取得への割り込みは行いません。
- 保存したログインIDを変更した場合は、進行中・待機中の取得を中止し、3機能のキャッシュと取得済み状態を削除します。変更の反映中は新しい取得を開始しません。キャッシュの所有IDが未記録の旧版から更新した場合も、初回起動時に旧キャッシュを削除します。

### 教材一括開封

教材ページで教材リンクの隣に一括開封ボタンを追加します。リンク先の教材をまとめて開き、参照済みにできます。

### 履修中科目のみ表示

KU-LMSで講義絞り込み機能の設定を記憶して自動で適用します。自動で履修中科目のみ表示するチェックボックスが追加されます。

### KP枠外簡易閉

KU-PORT の掲示板やシラバスなどのポップアップで、枠外クリックを閉じるボタンと同じ挙動にします。

### 授業時間表示

KU-LMS で右上に現在時刻と、授業開始もしくは終了までの時間が表示されます。

残り時間を押すと、通常授業と2・3限連続授業の時間割を切り替えます。この機能が有効なページは、表示開始から30分後に再読み込みします。機能OFF・一括OFFでは時計の表示と再読み込み予約を停止します。

### ダークモード（β版）

KU-LMSにダークモードのテーマを適用します。

### ホームの表示編集・課題カレンダー

ホームの歯車メニューにある「ホームの表示を編集」から、左カラムの並び替えや表示切り替え、課題の非表示・復元を操作できます。課題の期限をカレンダーで確認でき、予定が4件以上の日は「・+残り件数」で表示します。

### テーマカラー変更

KU-LMS上の要素を選択して、文字色・背景色・枠線色を個別に変更できます。授業カードの出席状況欄、最終カードタッチ、出席率、更新状態もそれぞれ選択できます。期限間近の課題の日付は警告色を維持します。

### カスタム画像テーマ

好きな画像をKU-LMSの背景に設定し、明るさ、ぼかし、透過度などを調整できます。授業メニューやホーム左カラムへ透過度を適用する設定にも対応します。

## 困ったとき

| 症状 | 確認すること |
| --- | --- |
| どちらの ZIP か分からない | 一時版には直下に `manifest.json` があります。Xcode 用は展開したフォルダの中に `Safari/KLPF.xcodeproj` があります。どちらもビルド済みアプリは含みません。 |
| ファイルが見つからずビルドできない | ZIP 全体をもう一度展開し、フォルダ構成を変えずに中の `Safari/KLPF.xcodeproj` を開いてください。 |
| 以前は使えたのに一覧から消えた | 一時版は Safari 終了時または24時間後に削除されます。Xcode のビルド出力を削除すると、その中の KLPF.app も消えます。同じプロジェクトを ⌘R で再度ビルドして起動します。 |
| Xcode 版が拡張機能一覧に出ない | KLPF.app を一度起動してから設定を開き直します。両ターゲットで同じ Team を選んだか、署名のエラーが出ていないかを確認してください。[Apple の実行ガイド](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension)も参照してください。 |
| KLPF の設定は開くのにホームが変わらない | Safari で KU-LMS へのアクセスが許可されているか、KLPF の一括スイッチと個別のスイッチが両方オンかを確認し、ホームを再読み込みします。 |
| 自動ログインが止まった | 手動でログインできることと登録内容を確認します。自動送信の上限に達していた場合は、修正後に自動ログインをオフ→オンにします。連携機能も再度オンにしてください。 |
| シラバスのボタンがない | 今年度の曜日が決まっている科目か、自動ログインとシラバス表示が有効かを確認します。 |
| 出席率や掲示板の更新が進まない | KU-PORT で編集中の内容を保存してから、通常の KU-PORT タブを閉じます。進行中の取得が終わってから再試行してください。 |
| 表示が公式の記録と異なる | 最終取得日時を確認し、直接 [KU-PORT](https://ku-port.sc.kogakuin.ac.jp/) や [KU-LMS](https://study.ns.kogakuin.ac.jp/) で最新の情報を確認してください。 |

不具合を報告する場合は、macOS・Safari・KLPF のバージョン、対象の機能、操作手順、期待した表示と実際の表示を添えてください。氏名、学籍番号、授業の参加 URL、認証情報、Cookie は伏せてください。

## 更新方法

**一時版**は [Safari 版の Releases](https://github.com/labeixna/KLPF-for-Safari/releases) から新しい `KLPF-for-Safari-Temporary.zip` を取得します。古い一時版が残っている場合は Safari の「機能拡張」で削除し、新しい ZIP を追加してください。

**Xcode 版**は以下の手順で更新します。一時版から切り替える場合は、先に一時版を削除してください。設定が引き継がれるかは未確認です。

1. 必要に応じて設定をエクスポートし、安全な場所に保存します。
2. [最新の ZIP](https://github.com/labeixna/KLPF-for-Safari/archive/refs/heads/main.zip) を新しいフォルダに展開します。Git で管理している場合は手元の変更を確認してから最新版を取り込みます。
3. 更新したフォルダの `Safari/KLPF.xcodeproj` を開き、前回と同じ Team と Bundle Identifier を指定します。識別子を変更していた場合は `ViewController.swift` の値も確認してください。
4. 実行対象を KLPF にして ⌘R を押し、Safari の「機能拡張」で有効化とサイトへの許可を確認してから KU-LMS を再読み込みします。

しばらく使わないときは Safari の「設定」→「機能拡張」でチェックを外します。削除するときは、Xcode の「Products」で KLPF.app を右クリックして「Show in Finder」を選び、該当するアプリをゴミ箱に移します。

## 動作確認の状況

| 環境 | 確認できたこと |
| --- | --- |
| macOS 27.2.1、Xcode 27.2 | GitHub のソース ZIP から Team を指定して Debug ビルドと自動署名を確認。別途 Release ビルド、署名検証、JavaScript の静的検査も実施 |
| WebKit テスト環境 | ZIP と展開したフォルダを個別に読み込み、バックグラウンドページと設定画面の読み込み、8 本の動的スクリプトの登録、サンプル HTML のシラバス解析 |

Xcode の最小 OS 設定は macOS 15 です。旧バージョンでの動作、Safari 本体での有効化、大学の実際の認証や各ページでの操作、Google Meet・GAS・Webhook 連携は未検証です。

## 開発者向け

### 一時インストール用 ZIP の作成

Git で取得したリポジトリのルートで `sh Safari/package-temporary.sh` を実行します。現在のコミット（HEAD）から拡張機能のファイルとライセンスを取り出し、`KLPF-for-Safari-Temporary.zip` を生成して SHA-256 を表示します。未コミットの変更は入りません。

Safari 版はリポジトリ直下の JavaScript、HTML、CSS を Xcode から直接参照します。変更後は KLPF ターゲットをビルドし直し、Safari で対象のページを再読み込みしてください。

| 変更したいもの | 主なファイル |
| --- | --- |
| アプリと拡張機能に同梱するファイル | [Xcode プロジェクト](Safari/KLPF.xcodeproj/project.xcproj) |
| 起動時の案内と Safari 設定を開く処理 | [Main.html](Safari/KLPF/Resources/Base.lproj/Main.html)、[ViewController.swift](Safari/KLPF/ViewController.swift) |
| 拡張機能の権限、ツールバー、起動ページ | [manifest.json](manifest.json)、[background.html](background.html)、[background.js](background.js) |
| KU-PORT の応答解析 | [kuport-runtime.js](background/modules/kuport-runtime.js)、[kuportParser.js](offscreen/kuportParser.js) |

<details>
<summary>ファイル構成と各モジュールの役割を開く</summary>


### 全体の階層

主要なファイルを抜粋しています。共通部品の詳細は各フォルダの説明を参照してください。

```text
KLPF-for-Safari/
├─ Safari/
│  ├─ KLPF.xcodeproj/
│  ├─ KLPF/
│  └─ KLPF Extension/
├─ manifest.json
├─ background.html
├─ background.js
├─ background/
│  ├─ modules/
│  │  ├─ auth-access.js
│  │  ├─ kuport-account.js
│  │  ├─ kuport-runtime.js
│  │  ├─ kuport-job-state.js
│  │  ├─ kuport-job-timeouts.js
│  │  ├─ kuport-form.js
│  │  └─ priority-queue.js
│  └─ kuport/
│     ├─ syllabus.js
│     ├─ syllabus-matching.js
│     └─ bulletin.js
├─ scripts.config.js
├─ features/
│  ├─ modules/
│  │  ├─ feature-state.js
│  │  ├─ kuport-access.js
│  │  └─ syllabus-cache.js
│  ├─ pageWorld/
│  ├─ AutoLogin.js
│  ├─ attend.js
│  ├─ homeAttendance.js
│  ├─ attendanceRate.js
│  ├─ syllabus.js
│  ├─ syllabusSessionBridge.js
│  ├─ bulletinBoard.js
│  ├─ bulletinSessionBridge.js
│  ├─ homeDashboard.js
│  ├─ homework.js
│  ├─ lmsInlineSettings.js
│  ├─ customImageTheme.js
│  ├─ kuportDialogClose.js
│  ├─ kyozaiopen.js
│  ├─ LMSlogoutblock.js
│  ├─ meet.js
│  ├─ subject.js
│  └─ time.js
├─ offscreen/
│  └─ kuportParser.js
├─ setting/
│  ├─ main.js
│  ├─ options.html
│  ├─ options.css
│  └─ modules/
│     ├─ backup.js
│     ├─ backup-format.js
│     ├─ settings.js
│     ├─ ui.js
│     └─ updatecheck.js
├─ gas/
├─ icon/
├─ docs/
│  ├─ privacypolicy/
│  ├─ terms/
│  └─ totp/
├─ templates/
├─ vendor/
├─ .github/workflows/check.yml
├─ eslint.config.js
├─ package.json
├─ package-lock.json
└─ README.md
```

### 主要ファイルの役割

#### `manifest.json`
拡張機能の入口です。権限、バックグラウンドスクリプト、オプションページ、`web_accessible_resources` を定義します。<br>
`features/pageWorld/` 配下のような page world 用スクリプトをページへ注入するときも、ここで公開設定が必要です。

#### `background.js`
Safari が `background.html` から読み込む ES モジュールです。ツールバーのボタンから設定ページを開きます。初回設定、右クリックメニュー、GAS送信、KU-PORTへの一時ログイン画面、出席情報のバックグラウンド取得、競合時の中断を拡張機能のイベントへ接続します。シラバス・掲示板の通信は`background/kuport/`、共通の画面・解析管理は`background/modules/kuport-runtime.js`へ分離しています。

取得ジョブの期限は`background/modules/kuport-job-timeouts.js`で監視します。認証待ちも含めた開始時刻を保存し、バックグラウンドページの起動時に監視を復元します。`chrome.alarms`の利用に必要な`alarms`権限を宣言しています。

動的content script登録、出席取得状態、更新通知、外部URL検証は`background/modules/`へ分離されています。登録内容が変わっていない場合は不要な解除・再登録を行いません。

#### `background/modules/` と `background/kuport/`

- `modules/auth-access.js`
  認証設定と一括OFF状態を確認し、自動ログインの送信履歴・停止状態を管理します。
- `modules/kuport-account.js`
  キャッシュ所有IDの変更時に取得を終了し、旧キャッシュと取得済み状態を削除します。
- `modules/kuport-runtime.js`
  取得用ウィンドウの所有確認、通常のKU-PORTタブとの競合検知、解析モジュールの呼び出しを共通化します。
- `modules/kuport-job-timeouts.js`
  保存済みジョブの開始時刻と`chrome.alarms`を使い、認証待ちから取得終了までの期限を監視します。
- `modules/kuport-job-state.js`
  3機能のジョブ作成・更新・終了を直列化し、古い更新による復活を防ぎます。
- `modules/kuport-form.js`
  JSFフォームの送信内容を組み立て、直接通信に必要な情報を扱います。
- `modules/priority-queue.js`
  優先順位と受付順に従って、取得処理を直列化します。
- `kuport/syllabus.js`, `kuport/syllabus-matching.js`
  時間割とシラバスの直接通信、対象科目の照合を担当します。
- `kuport/bulletin.js`
  掲示板の全表示への切り替えと、上位5件の本文取得を担当します。

#### `scripts.config.js`
機能一覧の定義ファイルです。<br>
各機能について

- `storageKey`
- 読み込む JS
- どの URL に注入するか
- デフォルトで ON か
- オプション画面のどのパネルに対応するか

をまとめています。`CONTENT_SCRIPTS_CONFIG`は動的注入の定義、`FEATURE_SETTINGS_CONFIG`は静的注入のシラバス・掲示板を含む設定用の一覧です。オプションページとKU-LMS内設定、一括OFFで同じ保存キーと既定値を共有します。

静的注入のスクリプトは`manifest.json`の`content_scripts`に記載します。共有モジュールを先に読み込み、画面側で有効状態を判定します。

### `features/` フォルダ

KU-LMS / KU-PORT / Meet上で動くcontent scriptです。動的注入は`scripts.config.js`、静的注入は`manifest.json`で定義します。シラバス・掲示板は表示と通信を分け、画面側からruntimeメッセージで取得を依頼します。

主なファイルは次のとおりです。

- `AutoLogin.js`
  自動ログイン処理。
- `LMSlogoutblock.js`
  KU-LMS のセッション切れ対策。
- `homework.js`
  ホーム画面の課題集約表示と Webhook 連携。
- `subject.js`
  ホーム画面の講義フィルタ保存と自動適用。
- `homeAttendance.js`
  ホーム画面の出席判定、出席バッジ表示、出席ポップアップ起動の content script 側本体。
- `attendanceRate.js`
  所有確認済みのKU-PORT取得用タブから認証フォームを渡し、KU-LMSでは今年度の授業カードへ出席情報と更新状態を表示します。年度内の各クォーターの直接通信・キャッシュ保存は`background.js`、出席表の解析は`kuportParser.js`が担当します。
- `syllabus.js`
  今年度の授業カードのボタン、進捗・本文ポップアップ、30日キャッシュ、再取得を管理します。
- `bulletinBoard.js`
  ホームの掲示板欄と本文ポップアップ、キャッシュ表示と更新状態を管理します。
- `syllabusSessionBridge.js`, `bulletinSessionBridge.js`
  拡張機能が所有する認証用タブからフォーム情報を受け渡します。通常のKU-PORTタブは利用しません。
- `homeDashboard.js`
  ホーム左カラムの並び替え・表示切り替え、非表示にした課題の復元、課題カレンダーの表示と編集UIを管理します。課題データは`homework.js`が生成したDOMを再利用します。
- `lmsInlineSettings.js`
  KU-LMS内のKLPF設定パネル、テーマカラー変更、ホーム編集、出席状況の手動更新、シラバス・掲示板の切り替えメニューを管理します。再評価時も同じUIを再利用し、重複挿入を防ぎます。
- `customImageTheme.js`
  カスタム背景画像と透過・ぼかし・明るさなどの表示設定を管理。
- `attend.js`
  β機能の自動出席。
- `meet.js`
  Meet 参加前のミュート制御。
- `kyozaiopen.js`
  教材一括開封。
- `kuportDialogClose.js`
  KU-PORT のポップアップを枠外クリックで閉じやすくする機能。
- `time.js`
  授業時間表示。
- `darkmode.js`
  ダークモード。

### `features/modules/` フォルダ

複数機能で使う共通部品です。

- `constants.js`
  LMS URL、ストレージキー、時間割定義などの共通定数。
- `dom-utils.js`
  `waitForElement`、`safeQuerySelector` などの DOM ユーティリティ。
- `attendance-utils.js`
  科目名の正規化、出席率、最終カードタッチ日の解析をまとめた共通処理。KU-PORTのcontent scriptとバックグラウンドページの両方から同じ実装を読み込みます。
- `form-utils.js`
  フォーム項目の直列化とaction URL解決をまとめた共通処理。ホーム出席表示とバックグラウンドページで、従来の戻り値形式を維持して再利用します。
- `totp.js`
  自動ログインで使うTOTP生成処理。
- `kuport-access.js`
  バックグラウンドから認証情報を含まない利用可否を取得し、3機能の表示と設定UIへ通知します。
- `feature-state.js`
  自動出席・Meet・時刻表示・自動ログアウト防止の設定と一括OFFを監視し、変更時の停止と履歴キャッシュからの復帰を通知します。
  更新直後に古い動的スクリプト登録が残っても利用できるよう、KU-LMS・Meetでは`manifest.json`から先に読み込みます。読み込むだけでは監視や自動操作を開始しません。
- `syllabus-cache.js`
  シラバスのキー・保存形式・30日の有効期限を共有します。表示側は読み取り、バックグラウンドページはジョブ操作内で保存します。
- `version-utils.js`
  リリースタグを含むバージョン文字列を解析・比較します。

新しい機能を書くときに、複数ファイルで同じ DOM 待機や定数が必要ならここへ寄せます。

### `features/pageWorld/` フォルダ

ページ自身の JavaScript と同じ world で動かす補助スクリプトです。<br>
content script からは直接触れないページ関数を呼ぶときに使います。

現状は次があります。

- `logoutBlock.js`
  自動ログアウト無効機能から注入し、LMSのページ関数でセッションタイマーの延長を補助します。
- `homeAttendance.js`
  `features/homeAttendance.js` から渡されたイベントを受けて、LMS ページ側の `dispIframe()` や `Postprocess` に合わせて出席ポップアップを開閉します。

つまり、

- `features/homeAttendance.js` = 拡張側の UI / 通信
- `features/pageWorld/homeAttendance.js` = LMS ページ関数との橋渡し

という分担です。

### `setting/` フォルダ

オプション画面です。

- `options.html`
  設定画面の構造。
- `options.css`
  設定画面のスタイル。
- `main.js`
  設定画面の起動入口。
- `modules/settings.js`
  設定の読み書き、デフォルト値反映、トグル状態管理。
- `modules/ui.js`
  並び替えや表示更新など UI 制御。
- `modules/backup.js`
  設定のインポート / エクスポート。
- `modules/backup-format.js`
  バックアップのKLPF識別子、schemaVersion、sync/local領域の形式を検証。
- `modules/updatecheck.js`
  更新確認。

機能のON/OFFを`chrome.storage.sync`、認証情報を`chrome.storage.local`へ保存します。動的注入の登録は`background.js`が反映し、静的注入の機能は画面側でも変更を監視します。シラバス・掲示板のスイッチはKU-LMS内設定と同期します。

出席率表示を初めてONにするときは、オプションページとKU-LMS内設定のどちらから操作しても同じ確認画面が表示されます。OKを押すまで機能は有効になりません。

### `offscreen/` フォルダ

フォルダ名は本家から引き継いでいます。Safari 版の `kuportParser.js` は共通モジュールを import し、バックグラウンドページの DOMParser で HTML と JSF 部分応答を解析します。フォーム、出席表、シラバス、掲示板の一覧と本文を扱います。認証や通信は行いません。

### `gas/` フォルダ

Google Apps Script 連携用です。<br>
主に課題通知やセットアップ補助で使います。

### `docs/` フォルダ

本家の紹介サイト、プライバシーポリシー、利用規約、TOTP 設定ガイドのソースを収録しています。Safari 版の導入方法はこの README を参照してください。

### `icon/` フォルダ

拡張機能アイコンです。`manifest.json` から参照されます。

### `templates/` フォルダ

OSS コントリビュータ向けの追加テンプレートです。<br>
「新しい機能を最短で追加する」ことだけに絞った雛形を置いています。

- `templates/feature/contentScript.template.js`
  content script の最小テンプレート。
- `templates/feature/pageWorld.template.js`
  page world が必要な場合のテンプレート。
- `templates/feature/scripts.config.template.txt`
  `scripts.config.js` に貼る登録雛形。

</details>

## 仕組みの流れ

### 基本フロー

1. Safariが`manifest.json`を読み、静的なcontent scriptとバックグラウンドページを用意する
2. `background.js`が保存設定と`scripts.config.js`を参照し、有効な動的content scriptを登録する
3. 対象URLを開くと、静的・動的の各スクリプトが注入される
4. 各機能が設定・認証条件・一括OFF状態を確認し、表示や操作を行う
5. KU-PORT取得はruntimeメッセージで依頼し、待機キュー、専用認証画面、直接通信、DOM 解析を経て保存・通知する

### KU-PORT取得の流れ

出席率・シラバス・掲示板の表示側は、`chrome.runtime`のメッセージでバックグラウンドページへ取得を依頼します。

1. 設定と認証情報、対象年度、通常のKU-PORTタブの有無を確認します。
2. 共通キューで実行中の取得が終わるのを待ち、優先順位と受付順に従って開始します。
3. 認証が必要な場合は専用の最小化ウィンドウを作成し、所有するタブから送信先とフォーム情報を読み取ります。最小化ウィンドウを作成できない場合は非アクティブタブを使います。
4. 認証用画面を閉じ、Cookieを伴う直接通信で必要な画面へPOSTします。バックグラウンドページで応答のHTML・JSF部分応答を解析し、次の送信に必要なフォーム情報を更新します。
5. 取得結果を保存して表示側へ通知します。

| 機能 | 認証後の直接通信 |
| --- | --- |
| 出席率 | 出席画面へ遷移し、今年度の取得可能な1Q〜4Qを順番に取得する |
| シラバス | 学生時間割へ遷移し、年度・学期を選んで対象科目のシラバスボタンへPOSTする。対象の時間割が既に表示されていれば、表示ボタンへのPOSTを省く |
| 掲示板 | 掲示板へ遷移して全表示に切り替え、上位5件の掲示IDへ順番に詳細POSTを送る |

`background.js`がジョブ、保存、取消、拡張機能のイベントを管理します。`background/kuport/`の通信処理には、進捗通知と継続可否の確認をコールバックで渡します。表示側へは認証情報を含まない利用可否と取得結果を返します。

#### 終了処理とタイムアウト

3機能の取得ジョブは、認証待ちを含めて開始から2分の期限を設けています。開始時刻を`chrome.storage.session`へ保存し、バックグラウンドページの起動時に期限監視を復元します。バックグラウンドページが動作している間のタイマーと`chrome.alarms`を併用します。PCのスリープなどでアラームが遅れた場合は、復帰後に期限切れを処理します。

設定OFF、通常のKU-PORTタブの出現、取得元タブの終了、取消、タイムアウトでは、取得を中止して所有する画面を閉じます。終了操作に失敗して画面が残っている場合はジョブ情報を保持し、期限監視から再試行します。同じジョブの終了処理はPromiseを共有し、タブ削除通知による二重実行を防ぎます。

`kuport-job-state.js`でジョブの作成・更新・終了とキャッシュ保存を直列化します。終了後の進捗通知や所有タブの更新では、削除済みのジョブを作り直しません。`kuport-account.js`はログインID変更時の終了とキャッシュ削除を管理し、途中でバックグラウンドページが再起動した場合も変更の反映を再開します。

#### 通信処理を変更するときの注意点

- 通常のKU-PORTタブからフォームを取得したり、そのタブを取得用として再利用したりしません。
- 閉じる対象は、明示的に作成したウィンドウと追跡する所有タブです。子タブの`windowId`だけでウィンドウ全体の所有権を判断しません。
- 同じKU-PORTセッションへのPOSTは順番に送信します。JSFの`ViewState`とフォームフィールドは応答から更新します。
- 取得した内容は解析済みの文字列として`textContent`へ設定し、KU-LMS上に表示します。
- `parseKuportDocument` が `parseDocumentRequest` を直接呼びます。別の文書を作成する必要がないため、`ensureKuportParser` と `closeKuportParser` は呼び出し側との互換性のために残しています。
- 設定キー、runtimeメッセージ名、キャッシュ形式を変更するときは、送信側・受信側・保存済みデータの扱いを合わせて更新します。

### 例: ホーム出席表示

1. `scripts.config.js` で `homeAttendance.js` が KU-LMS ホームに登録される
2. `features/homeAttendance.js` がホームカードを集める
3. `linkKougi` を順に叩いて、出席ボタンが存在する授業だけバッジを付ける
4. バッジ押下時は page world 側の `features/pageWorld/homeAttendance.js` に event を送る
5. page world 側が `dispIframe('#iframeCosa')` 相当を実行して、出席ポップアップを開く

### ストレージの使い分け

- `chrome.storage.sync`
  機能のON/OFF、出席率表示への同意、表示設定など。Safari での端末間同期は未確認です。
- `chrome.storage.local`
  ユーザー名、パスワード、TOTP秘密鍵、出席情報、シラバス・掲示板のキャッシュ、課題データ、一括OFFと復元用の設定など端末内に保存する情報
- `chrome.storage.session`
  3機能の取得ジョブ、ブラウザ起動中の取得済み状態、手動更新の待ち時間、自動ログインの送信履歴・停止状態など。ページの再読み込みやバックグラウンドページの再起動をまたいで保持する状態
- `sessionStorage`
  `homeAttendance.js` のようなページ内だけで十分な短時間キャッシュ
- ページ側 `localStorage`
  `attend.js` の一時状態管理など、特定機能がページ上で使う一時データ

## どこから読めばいいか

- 機能追加の入口を知りたい<br>
  → `scripts.config.js`
- 機能の登録や初期化の流れを知りたい<br>
  → `background.js` と `background/modules/`
- 設定画面を触りたい<br>
  → `setting/options.html` と `setting/modules/settings.js`
- KU-LMSホームのUIを見たい
  → `features/homework.js`, `features/homeDashboard.js`, `features/lmsInlineSettings.js`
- KU-PORT取得と認証条件を変更したい
  → `background/kuport/`, `background/modules/kuport-runtime.js`, `background/modules/auth-access.js`
- page world が絡む実装を見たい<br>
  → `features/homeAttendance.js` と `features/pageWorld/homeAttendance.js`

## 新機能の追加

<details>
<summary>追加手順、テンプレート、命名規則を開く</summary>


### 最短手順

1. `templates/feature/contentScript.template.js` を `features/YourFeature.js` にコピー
2. `scripts.config.js` の「新機能追加テンプレート」コメントをコピーして有効化
3. `id`, `storageKey`, `TodoFeature.js`, `matches`, `optionsPanelId` を自分の機能名に置換
4. `features/YourFeature.js` の TODO を埋める
5. 設定画面が必要なら `setting/options.html` と `setting/modules/settings.js` に項目を追加
6. page worldが必要なら`templates/feature/pageWorld.template.js`を`features/pageWorld/YourFeature.js`へコピーし、`manifest.json`の`web_accessible_resources`に追加

この手順は動的注入の機能向けです。静的注入を使う場合は、manifestへの登録と`FEATURE_SETTINGS_CONFIG`への設定定義の追加、注入済み画面でのON/OFF変更の監視を組み合わせます。

### 追加パターンの目安

- 普通の DOM 改変だけで完結する
  → `contentScript.template.js` だけで十分
- ページの関数を直接呼びたい
  例: `dispIframe()`, `closeIframe()`, ページのグローバル変数
  → `pageWorld.template.js` も使う
- 設定 UI を増やしたい
  → `setting/options.html` と `setting/modules/settings.js` を合わせて編集する

### `scripts.config.js` の登録テンプレート

`scripts.config.js` には、配列末尾にそのまま使えるコメントテンプレートを入れてあります。<br>
コメントアウトを外して名前を置き換えれば登録できます。

```js
{
    id: 'TodoFeatureScript',
    storageKey: 'todoFeature',
    js: [MODULES.CONSTANTS, MODULES.DOM_UTILS, `${PATHS.FEATURES}TodoFeature.js`],
    matches: [URLS.KOGAKUIN_LMS],
    runAt: 'document_end',
    enabledByDefault: false,
    optionsPanelId: 'todo-feature-options',
},
```

### 新機能を追加するときの命名ルール

- `id`
  `Background` から見た script の一意名。`TodoFeatureScript` のように `Script` を付けると分かりやすいです。
- `storageKey`
  機能 ON/OFF を保存するキー。`todoFeature` のように lowerCamelCase を使います。
- `optionsPanelId`
  オプション画面の対応パネル ID。`todo-feature-options` のように kebab-case を使います。
- `features/` 配下のファイル名
  `TodoFeature.js` のように機能名ベースで揃えると追いやすいです。

### 最小実装の考え方

最初から複雑にしない方が保守しやすいです。基本は次の順番で追加します。

1. `features/YourFeature.js` を 1 本作る
2. `scripts.config.js` に登録する
3. 動作確認する
4. 必要なら設定 UI を足す
5. 必要なら `features/modules/` や `features/pageWorld/` に分離する

つまり、最初は「コメントアウトを戻す」「名前を置換する」「JS の中身を書く」の 3 ステップで始められる状態にしています。

### 説明コメントの書き方

- コメントは日本語で書き、API名・識別子・型・ライセンスの原文は維持します。
- JavaScriptの先頭に`@file`を置き、目的、実行環境、使うDOM・WebExtensions API・保存値・共通モジュール、他のファイルへ委譲する処理を説明します。
- 共通関数や機能の開始・終了処理にはJSDocを付け、何をするか、必要な引数と型、省略時の扱い、戻り値、失敗時の条件を記載します。時刻・時間・割合は単位も明記します。
- 処理中のコメントには、所有権、取消との競合、注入順、フォーム情報の更新など、その実装が必要な理由を書きます。
- CSS・HTMLの先頭には対象ページ、読み込むファイル、対応する表示状態を説明します。JSONの構成説明はREADMEへ記載します。
- コードを変更したら関連する説明も更新し、既に十分な説明へ重複するコメントを足さないようにします。

</details>

## 開発時の検証

Node.jsのActive LTSとnpmを用意し、リポジトリ直下で次を実行します。

```sh
npm ci
npm run check
```

`npm run check`は、ESLintで自作のJavaScriptを静的に検査します。`npm run lint`でも同じ検査を実行できます。`vendor/`、`node_modules/`、ローカルのブラウザ操作データは検査対象外です。GitHub Actions が有効な場合は push と Pull Request でも検査します。

| ファイル | 開発時の用途 |
| --- | --- |
| `package.json`, `package-lock.json` | 検査コマンドと開発用ライブラリ、そのバージョンを管理する |
| `eslint.config.js` | JavaScriptの静的検査ルールを設定する |
| `.github/workflows/check.yml` | push・Pull Request時に`npm ci`と`npm run check`を実行する |

これらの開発用ファイルは、拡張機能の通常動作からは読み込みません。

CIの静的検査だけでは、画面操作・認証・通信の動作は確認できません。これらは次の手動確認で確認してください。

### 実サービスの手動回帰確認

認証情報や大学サービスへの接続が必要な機能はCIから実行しません。リリース前にテスト用アカウントまたは自身の環境で、次を確認してください。

1. Xcode からアプリを起動して Safari で拡張機能を有効にし、バックグラウンドページに起動時エラーがない。
2. 設定画面で各機能のON/OFF、並び順、バックアップのエクスポート・再インポートが維持される。
3. KU-LMSで課題、科目絞り込み、出席バッジ、出席率、シラバス、掲示板、テーマ、ホーム編集が重複表示されない。
4. 出席率・シラバスは今年度のみ表示・取得し、シラバスの「その他」カードにはボタンが出ない。
5. KU-PORT取得の成功・取消・既存タブ・途中で開かれた外部タブ・同時要求・元のLMSタブ終了を確認する。
6. シラバスの30日キャッシュ・日時・再取得と、掲示板の同一起動中のキャッシュ利用・次回起動時の更新を確認する。
7. 認証情報が空、自動ログインOFF、一括OFF、ログイン再送停止中に取得しない。設定の同期・復元も確認する。
8. 認証ページの再読み込みでも再送上限が保持され、手動ログインできる。KU-PORTの枠外クリックも確認する。
9. Google Meetのミュート参加、自動出席、教材一括開封を個別に確認する。
10. GASセットアップとWebhook通知をテストデータで確認し、実際の認証情報をIssueやログへ残さない。
11. 自動操作の待機中にOFFへ切り替え、後からボタンが押されない。ホームから移動して「戻る」操作で復帰した際に、講義の強調表示・出席率・ホーム編集の監視が再開する。
12. 保存したログインIDを変更し、旧キャッシュと取得済み状態が残らず、変更中の取得も中止する。

## バージョンとライセンス

Safari 版のベースは [SAYUTIM/KLPF v4.5.1](https://github.com/SAYUTIM/KLPF/releases/tag/v4.5.1) です。機能説明と開発資料は、SAYU 氏の [Chrome 版 README](README.chrome.md) をもとに Safari での変更点を反映しています。

ソースコードは [MIT License](LICENSE) に基づいて公開しています。移植元の Web サイトのコンテンツは本家の表記に従い CC BY 4.0 です。
