# TanStack DB ハンズオン教材

## 概要

このハンズオン教材では、TanStack DBの主要機能を段階的に学習します。各ステップには理論説明と実践演習が含まれています。

## 📚 カリキュラム構成

### [Step 1: Collections (コレクション)](./step1-collections/)
- コレクションの基礎概念
- スキーマ定義と型安全性
- 基本的なCRUD操作
- **デモ**: ユーザー管理システム

### [Step 2: Queries (クエリ)](./step2-queries/)
- リアクティブクエリの理解
- フィルタリングとソート
- ページネーションと検索
- **デモ**: タスク管理とフィルタリング

### [Step 3: Mutations (ミューテーション)](./step3-mutations/)
- データの作成・更新・削除
- トランザクション処理
- エラーハンドリング
- **デモ**: 完全なCRUD機能

### [Step 4: Relationships (リレーションシップ)](./step4-relationships/)
- コレクション間の関連付け
- JOINとネスト構造
- 参照整合性
- **デモ**: ブログシステム

### [Step 5: Optimistic Updates (楽観的更新)](./step5-optimistic-updates/)
- 即座のUI反映
- ロールバック処理
- サーバー同期
- **デモ**: リアルタイムいいね機能

### [Step 6: Real-time Sync (リアルタイム同期)](./step6-realtime-sync/)
- マルチデバイス同期
- 競合解決
- オフライン対応
- **デモ**: コラボレーションツール

---

## 🚀 セットアップ

### 前提条件

- Node.js 18+ がインストールされていること
- npm または yarn が使えること
- 基本的なReactの知識

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:5173` を開きます。

---

## 📂 プロジェクト構造

```
tanstackdb-demo/
├── curriculum/               # カリキュラムドキュメント
│   └── 00-overview.md       # 概要と技術原理
├── hands-on/                # ハンズオン教材
│   ├── step1-collections/   # ステップ1: コレクション
│   │   ├── README.md
│   │   └── Step1Demo.tsx
│   ├── step2-queries/       # ステップ2: クエリ
│   │   ├── README.md
│   │   └── Step2Demo.tsx
│   ├── step3-mutations/     # ステップ3: ミューテーション
│   │   ├── README.md
│   │   └── Step3Demo.tsx
│   ├── step4-relationships/ # ステップ4: リレーションシップ
│   ├── step5-optimistic-updates/ # ステップ5: 楽観的更新
│   └── step6-realtime-sync/ # ステップ6: リアルタイム同期
├── src/                     # メインアプリケーション
│   ├── App.tsx             # ルートコンポーネント
│   └── main.tsx            # エントリーポイント
└── package.json
```

---

## 🎯 学習の進め方

### 推奨学習パス

1. **カリキュラムを読む**: `curriculum/00-overview.md` から始める
2. **ステップを順番に進める**: Step 1 → Step 6 の順で学習
3. **デモを動かす**: 各ステップのデモアプリを実行して理解を深める
4. **演習に取り組む**: 各READMEの演習問題を解く
5. **応用に挑戦**: 学んだことを組み合わせて独自のアプリを作成

### 各ステップの学習時間

- Step 1: 1-2時間
- Step 2: 1-2時間
- Step 3: 1-2時間
- Step 4: 2-3時間
- Step 5: 2-3時間
- Step 6: 2-3時間

**総学習時間**: 10-15時間（演習含む）

---

## 💻 デモアプリの実行

### 統合デモアプリ

すべてのステップを統合したデモアプリを実行:

```bash
npm run dev
```

### 個別ステップの実行

特定のステップのみを確認したい場合:

```typescript
// src/App.tsx を編集
import Step1Demo from '../hands-on/step1-collections/Step1Demo';

function App() {
  return <Step1Demo />;
}
```

---

## 🔧 技術スタック

- **TanStack DB** 0.5.3 - クライアント側データベース
- **React** 18+ - UIフレームワーク
- **TypeScript** 5+ - 型安全な開発
- **Vite** - 高速ビルドツール

---

## 📖 学習リソース

### 公式ドキュメント

- [TanStack DB 公式サイト](https://tanstack.com/db/latest)
- [GitHub リポジトリ](https://github.com/TanStack/db)

### 関連技術

- [React 公式ドキュメント](https://react.dev/)
- [TypeScript ハンドブック](https://www.typescriptlang.org/docs/)
- [Differential Dataflow](https://github.com/TimelyDataflow/differential-dataflow)

---

## 🤝 トラブルシューティング

### よくある問題

#### 1. インストールエラー

```bash
# node_modulesとロックファイルを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

#### 2. 型エラー

```bash
# 型定義を再生成
npm run type-check
```

#### 3. ブラウザで開けない

- ポート5173が使用されているか確認
- ファイアウォール設定を確認

---

## 📝 演習の解答例

各ステップの演習には解答例が用意されています:

- `hands-on/step1-collections/solutions/`
- `hands-on/step2-queries/solutions/`
- etc...

まずは自分で考えて実装し、詰まったら解答例を参照してください。

---

## 🎓 修了後の次のステップ

このカリキュラムを修了したら:

1. **実践プロジェクト**: 学んだことを活かして実際のアプリを作成
2. **TanStack Query**: サーバーステート管理を学ぶ
3. **Electric SQL**: リアルタイム同期を深く学ぶ
4. **コミュニティ参加**: Discordで質問や情報交換

---

## ✨ 貢献

このカリキュラムの改善提案やバグ報告は歓迎します:

1. Issue を作成
2. Pull Request を送信
3. フィードバックを共有

---

## 📄 ライセンス

MIT License

---

## 🙏 謝辞

TanStack DBの開発チームとコミュニティの皆様に感謝します。

---

**Happy Learning! 🚀**
