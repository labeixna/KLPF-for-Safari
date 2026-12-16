# KLPF for Safari

工学院大学の KU-LMS を使いやすくする [KLPF](https://github.com/SAYUTIM/KLPF) v4.5.1 を、macOS の Safari 用に移植した非公式フォークです。現在は開発版です。大学の公式アプリではありません。

## Mac で試す

1. このリポジトリをダウンロードして展開し、[Safari/KLPF.xcodeproj](Safari/KLPF.xcodeproj) を Xcode で開きます。プロジェクトはリポジトリ直下の拡張機能を参照するため、フォルダ構成を保ってください。
2. KLPF と KLPF Extension の両ターゲットで「Signing & Capabilities」の Team を選びます。必要に応じて識別子を変更し、拡張側の識別子と `Safari/KLPF/ViewController.swift` の `extensionBundleIdentifier` を一致させます。
3. 実行先を My Mac にして ⌘R で起動します。アプリ内のボタンから Safari の設定を開き、「拡張機能」で KLPF for Safari をオンにします。
4. [KU-LMS](https://study.ns.kogakuin.ac.jp/) を開き、Safari でサイトへのアクセスを許可して再読み込みします。機能の設定はツールバーの KLPF アイコンから開けます。KU-PORT や Google Meet などは利用する機能に応じて対象サイトの許可が必要です。

署名と有効化の詳細は [Apple の開発者向けガイド](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension) を参照してください。

> [!WARNING]
> 自動ログインに入力したユーザー名、パスワード、TOTP 秘密鍵は元の実装と同じく拡張機能のローカルストレージに保存されます。KLPF 自体は暗号化しません。初回は認証情報を登録せず、手動ログインでの確認をおすすめします。

## 移植内容と検証範囲

- バックグラウンドページの DOMParser で KU-PORT の HTML と XML を解析します。Chrome の offscreen API への依存を取り除きました。
- Safari のツールバーボタンと右クリックメニューから設定を開けるようにしました。
- macOS 27.2.1、Xcode 27.2 でビルドを確認しました。プロジェクトの最小 OS 設定は macOS 15 です。旧バージョンでの動作は未検証です。
- 一時的な WebKit 拡張機能環境で設定画面の読み込み、動的スクリプト登録、サンプルのシラバス解析を確認しました。実際の Safari でのサイト操作、大学の認証、出席情報や掲示板の取得、Meet・GAS との連携は未検証です。

JavaScript の静的検査は `npm ci` に続いて `npm run check` で実行できます。元の機能説明は [Chrome 版の README](README.chrome.md) にあります。そこに記載の導入方法やリリースは Chrome 版向けです。

## ライセンス

原作は SAYU 氏の [SAYUTIM/KLPF](https://github.com/SAYUTIM/KLPF) です。[MIT License](LICENSE) に基づいて公開しています。
