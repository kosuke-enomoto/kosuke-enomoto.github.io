# 🐕 ベチィ プロダクション (BECHI PRODUCTION)

Google Play 向けの個人開発スタジオ **「ベチィ プロダクション」** の公式開発者ページ（GitHub Pages）です。

- 公開サイト: https://kosuke-enomoto.github.io/
- お問い合わせ: support.kishudensan@gmail.com

---

## 📁 フォルダ構成（複数アプリ運用ルール）

```text
.
├── index.html                  # ベチィ プロダクション 公式トップページ
├── app-ads.txt                 # Google AdMob 用（ドメイン直下に配置・全アプリ共通）
├── privacy-policy.html         # World Radio のプライバシーポリシー（公開済み URL 維持）
├── assets/
│   └── logo-shiba.png          # ベチィ プロダクション ローポリ柴犬ロゴ
├── css/
│   └── style.css               # スタイル＆スクロールアニメーション
├── js/
│   └── main.js                 # スクロール連動表示＆ロゴクリック演出
└── apps/                       # アプリごとの個別ディレクトリ
    └── worldradio/
        └── assets/
            └── icon.png        # World Radio アプリアイコン
```

### 新しいアプリを追加するとき

1. `apps/<アプリ名>/` フォルダを作成します（例：`apps/my-game/`）。
2. その中に `privacy-policy.html` や `assets/icon.png` を配置します。
   - Google Play Console に登録するプライバシーポリシー URL は  
     `https://kosuke-enomoto.github.io/apps/<アプリ名>/privacy-policy.html` になります。
3. `index.html` の `#apps` セクションにアプリカードを1つ追加して `git push` すれば反映されます。

---

## 📱 Apps

### 🌍 World Radio（Google Play 公開準備中）
> **ボタンひとつで、世界中のラジオとローポリ 3D 風景を旅するアプリ**

- 🎲 ランダム選局 & 聴取履歴戻し
- 🏙️ 現地の天気・太陽高度と連動するローポリ 3D 風景
- 🌐 3D 地球儀 ⇔ 2D 世界地図ビュー
- 🎧 バックグラウンド再生 ON / OFF 切り替え & お気に入り保存
- 📄 [プライバシーポリシー / Privacy Policy](https://kosuke-enomoto.github.io/privacy-policy.html)

---

## 🛠️ Tech Stack (Apps)
- Kotlin / Jetpack Compose / OpenGL ES 3.0 / Media3 (ExoPlayer)
