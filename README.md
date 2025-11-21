# TanStack DB カリキュラム & ハンズオン教材

TanStack DBの技術原理、思想、メリット・デメリット、ユースケース、機能詳細を学べる包括的なカリキュラムとReactハンズオン教材です。

## 📚 概要

このリポジトリは、TanStack DB（リアクティブクライアントストア）を段階的に学習できる教材です。理論と実践を組み合わせ、各機能をステップバイステップで習得できます。

### TanStack DBとは

- **リアクティブクライアントストア**: フロントエンド向けデータベース
- **Differential Dataflowエンジン**: サブミリ秒のパフォーマンス
- **型安全**: TypeScriptによる完全な型サポート
- **楽観的更新**: 即座のUI反映
- **リアルタイム同期**: マルチデバイス対応

## 🚀 クイックスタート

```bash
# リポジトリをクローン
git clone <repository-url>
cd tanstackdb-demo

# 依存関係をインストール
cd demo-app
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで `http://localhost:5173` を開いて、インタラクティブなカリキュラムを確認できます。

## 📂 プロジェクト構造

```
tanstackdb-demo/
├── curriculum/              # 📖 カリキュラムドキュメント
│   └── 00-overview.md      # 技術原理・思想・メリット・デメリット・ユースケース
│
├── hands-on/               # 💻 ハンズオン教材
│   ├── README.md           # ハンズオン概要
│   ├── step1-collections/  # Step 1: コレクション
│   │   ├── README.md       # 理論と演習
│   │   └── Step1Demo.tsx   # デモアプリ
│   ├── step2-queries/      # Step 2: クエリ
│   │   ├── README.md
│   │   └── Step2Demo.tsx
│   ├── step3-mutations/    # Step 3: ミューテーション
│   │   └── README.md
│   ├── step4-relationships/# Step 4: リレーションシップ
│   │   └── README.md
│   ├── step5-optimistic-updates/ # Step 5: 楽観的更新
│   │   └── README.md
│   └── step6-realtime-sync/# Step 6: リアルタイム同期
│       └── README.md
│
└── demo-app/               # 🎯 統合デモアプリ
    ├── src/
    │   ├── App.tsx         # メインアプリケーション
    │   ├── App.css         # スタイル
    │   └── main.tsx        # エントリーポイント
    └── package.json
```

## 📖 カリキュラム内容

### [概要 - 技術原理と思想](./curriculum/00-overview.md)

- ✅ TanStack DBとは何か
- ✅ Differential Dataflowの技術原理
- ✅ Local-Firstアーキテクチャの思想
- ✅ メリット（パフォーマンス、開発者体験、UX、スケーラビリティ）
- ✅ デメリット（学習コスト、技術的制約、適用範囲）
- ✅ ユースケース（コラボレーション、ダッシュボード、オフライン対応、E-commerce、SNS）

### 機能別ステップ

#### [Step 1: Collections (コレクション)](./hands-on/step1-collections/)
**学習目標**: データの基本構造とCRUD操作

- コレクションの概念
- スキーマ定義と型安全性
- 基本的なCRUD操作
- バリデーションとエラーハンドリング

**デモ**: ユーザー管理システム

---

#### [Step 2: Queries (クエリ)](./hands-on/step2-queries/)
**学習目標**: リアクティブなデータ取得

- useQueryフックの使い方
- フィルタリングとソート
- ページネーションと検索
- 集計クエリ

**デモ**: タスク管理とフィルタリング

---

#### [Step 3: Mutations (ミューテーション)](./hands-on/step3-mutations/)
**学習目標**: データの変更処理

- useMutationフックの使い方
- データの作成・更新・削除
- トランザクション処理
- エラーハンドリングとロールバック

**デモ**: 完全なCRUD機能

---

#### [Step 4: Relationships (リレーションシップ)](./hands-on/step4-relationships/)
**学習目標**: コレクション間の関連付け

- 1対1、1対多、多対多のリレーション
- JOINとネスト構造
- 参照整合性の保持
- 正規化と非正規化

---

#### [Step 5: Optimistic Updates (楽観的更新)](./hands-on/step5-optimistic-updates/)
**学習目標**: 即座のUI反映

- 楽観的更新の実装
- ロールバック処理
- サーバーとの同期
- エラーリカバリー

---

#### [Step 6: Real-time Sync (リアルタイム同期)](./hands-on/step6-realtime-sync/)
**学習目標**: マルチデバイス同期

- WebSocketによる同期
- Electric SQL統合
- 競合解決戦略
- オフライン対応

---

## 🎯 学習の進め方

### 推奨学習パス

```
1. カリキュラム概要を読む
   └─> curriculum/00-overview.md

2. ステップを順番に進める
   └─> Step 1 → Step 2 → ... → Step 6

3. 各ステップで
   ├─> READMEで理論を学ぶ
   ├─> デモコードを実行
   └─> 演習問題を解く

4. 統合デモアプリで確認
   └─> demo-app/ を起動
```

### 学習時間の目安

- **概要**: 30分
- **Step 1-3**: 各1-2時間
- **Step 4-6**: 各2-3時間
- **総学習時間**: 10-15時間（演習含む）

## 💻 デモアプリの使い方

### 統合デモアプリ

すべてのステップを統合したインタラクティブなWebアプリ:

```bash
cd demo-app
npm run dev
```

- 左側のナビゲーションからステップを選択
- 各ステップの説明とコード例を確認
- 詳細ドキュメントへのリンク

### 個別デモの実行

特定のステップのデモを単独で実行する場合:

```typescript
// demo-app/src/App.tsx を編集
import Step1Demo from '../../hands-on/step1-collections/Step1Demo';

function App() {
  return <Step1Demo />;
}
```

## 🔧 技術スタック

| 技術 | バージョン | 用途 |
|------|------------|------|
| TanStack DB | 0.5.3+ | クライアントDBエンジン |
| React | 18+ | UIフレームワーク |
| TypeScript | 5+ | 型安全な開発 |
| Vite | Latest | 高速ビルドツール |

## 📚 主な機能一覧

### コア機能

1. **Collections** - データの格納と管理
2. **Queries** - リアクティブなデータ取得
3. **Mutations** - データの作成・更新・削除
4. **Relationships** - コレクション間の関連
5. **Optimistic Updates** - 即座のUI更新
6. **Real-time Sync** - リアルタイム同期

### パフォーマンス特性

- ⚡ **サブミリ秒**: 複雑なクエリも高速
- 🔄 **差分更新**: 変更部分のみ再計算
- 💾 **メモリ効率**: 正規化によるデータ重複削減
- 📊 **スケーラブル**: 大規模データに対応

## 🎓 学習リソース

### 公式ドキュメント

- [TanStack DB 公式サイト](https://tanstack.com/db/latest)
- [GitHub リポジトリ](https://github.com/TanStack/db)
- [npm パッケージ](https://www.npmjs.com/package/@tanstack/db)

### 関連技術

- [TanStack Query](https://tanstack.com/query/latest) - サーバーステート管理
- [Electric SQL](https://electric-sql.com/) - リアルタイム同期
- [Differential Dataflow](https://github.com/TimelyDataflow/differential-dataflow) - コア技術

## ❓ トラブルシューティング

### インストールエラー

```bash
# キャッシュクリアして再インストール
rm -rf node_modules package-lock.json
npm install
```

### ビルドエラー

```bash
# 型チェック
npm run type-check

# ビルド
npm run build
```

### ポートが使用中

```bash
# 別のポートで起動
npm run dev -- --port 3000
```

## 🤝 貢献

このカリキュラムの改善にご協力ください:

1. Issue を作成して問題を報告
2. Pull Request で修正を提案
3. フィードバックを共有

## 📄 ライセンス

MIT License

## 🙏 謝辞

- TanStack DBチーム
- TanStackコミュニティ
- すべての貢献者の皆様

---

## 🚀 次のステップ

1. **カリキュラムを開始**: [curriculum/00-overview.md](./curriculum/00-overview.md)
2. **ハンズオンを開始**: [hands-on/README.md](./hands-on/README.md)
3. **デモアプリを起動**: `cd demo-app && npm run dev`

**Happy Learning! 🎓**
