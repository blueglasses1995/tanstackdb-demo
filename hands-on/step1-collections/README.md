# Step 1: Collections (コレクション)

## 学習目標

このステップでは、TanStack DBの基礎となる**コレクション**について学びます。

- ✅ コレクションの概念を理解する
- ✅ コレクションの定義方法を習得する
- ✅ 型安全なデータ構造を作成できる
- ✅ 基本的なCRUD操作を実装できる

---

## コレクションとは

コレクションは、TanStack DBにおけるデータの基本単位です。データベースのテーブルに相当します。

### 特徴

1. **型安全**: TypeScriptの型システムを活用
2. **正規化**: データの重複を避ける
3. **リアクティブ**: 変更を自動的に追跡
4. **スキーマ定義**: データ構造を明示的に定義

---

## 基本的な使い方

### 1. DBインスタンスの作成

```typescript
import { createDB } from '@tanstack/db';

// スキーマを定義
const schema = {
  users: {
    id: 'string',
    name: 'string',
    email: 'string',
    age: 'number',
    createdAt: 'Date',
  },
  posts: {
    id: 'string',
    title: 'string',
    content: 'string',
    authorId: 'string',
    publishedAt: 'Date',
  }
};

// DBインスタンスを作成
const db = createDB({ schema });
```

### 2. コレクションへのアクセス

```typescript
// コレクションへの参照を取得
const usersCollection = db.users;
const postsCollection = db.posts;
```

### 3. データ型のサポート

TanStack DBは以下のデータ型をサポートします:

| 型 | 説明 | 例 |
|---|---|---|
| `string` | 文字列 | `"John Doe"` |
| `number` | 数値 | `25` |
| `boolean` | 真偽値 | `true` |
| `Date` | 日時 | `new Date()` |
| `array` | 配列 | `["tag1", "tag2"]` |
| `object` | オブジェクト | `{ key: "value" }` |

---

## コレクションの設計パターン

### 1. 基本的なエンティティ

```typescript
const schema = {
  users: {
    id: 'string',           // 主キー
    name: 'string',         // 必須フィールド
    email: 'string',        // 一意な識別子
    avatar: 'string',       // オプショナル
    createdAt: 'Date',      // タイムスタンプ
  }
};
```

### 2. リレーションシップの設計

```typescript
const schema = {
  users: {
    id: 'string',
    name: 'string',
  },
  posts: {
    id: 'string',
    title: 'string',
    authorId: 'string',  // users.idへの外部キー
  },
  comments: {
    id: 'string',
    content: 'string',
    postId: 'string',    // posts.idへの外部キー
    userId: 'string',    // users.idへの外部キー
  }
};
```

### 3. インデックス設計

```typescript
const schema = {
  users: {
    id: 'string',
    email: 'string',
    name: 'string',
  }
};

// インデックスを定義（パフォーマンス最適化）
const indexes = {
  users: {
    byEmail: ['email'],           // 単一カラムインデックス
    byNameAndEmail: ['name', 'email']  // 複合インデックス
  }
};
```

---

## コレクションの操作

### 1. データの挿入

```typescript
// 単一レコードの挿入
db.users.insert({
  id: '1',
  name: 'Alice',
  email: 'alice@example.com',
  age: 28,
  createdAt: new Date(),
});

// 複数レコードの挿入
db.users.insertMany([
  { id: '2', name: 'Bob', email: 'bob@example.com', age: 32, createdAt: new Date() },
  { id: '3', name: 'Charlie', email: 'charlie@example.com', age: 25, createdAt: new Date() },
]);
```

### 2. データの取得

```typescript
// 全レコードを取得
const allUsers = db.users.getAll();

// IDで取得
const user = db.users.getById('1');

// 条件で取得
const adults = db.users.where({ age: (age) => age >= 18 });
```

### 3. データの更新

```typescript
// IDで更新
db.users.update('1', {
  name: 'Alice Smith',
  age: 29,
});

// 条件で更新
db.users.updateWhere(
  { email: 'alice@example.com' },
  { age: 30 }
);
```

### 4. データの削除

```typescript
// IDで削除
db.users.delete('1');

// 条件で削除
db.users.deleteWhere({ age: (age) => age < 18 });

// 全削除
db.users.clear();
```

---

## ハンズオン演習

### 演習1: ユーザー管理システム

**目標**: ユーザーコレクションを作成し、基本的なCRUD操作を実装する

#### タスク

1. ユーザースキーマを定義
   - id, name, email, role, createdAt

2. 以下の機能を実装
   - ユーザーの追加
   - ユーザー一覧の表示
   - ユーザーの更新
   - ユーザーの削除

3. 動作確認
   - 各操作が正しく動作することを確認

#### スターターコード

`Step1Demo.tsx` ファイルを参照してください。

---

### 演習2: タスク管理アプリ

**目標**: タスクコレクションを作成し、フィルタリング機能を実装する

#### タスク

1. タスクスキーマを定義
   - id, title, description, status, priority, dueDate

2. 以下の機能を実装
   - タスクの追加
   - ステータスでフィルタリング（todo, in-progress, done）
   - 優先度でソート
   - 期限切れタスクの表示

#### ヒント

```typescript
const schema = {
  tasks: {
    id: 'string',
    title: 'string',
    description: 'string',
    status: 'string', // 'todo' | 'in-progress' | 'done'
    priority: 'number', // 1-5
    dueDate: 'Date',
  }
};
```

---

## ベストプラクティス

### 1. IDの生成

```typescript
// UUID v4を使用
import { v4 as uuidv4 } from 'uuid';

const newUser = {
  id: uuidv4(),
  name: 'Alice',
  // ...
};
```

### 2. タイムスタンプの管理

```typescript
// 作成時と更新時を記録
const schema = {
  users: {
    id: 'string',
    name: 'string',
    createdAt: 'Date',
    updatedAt: 'Date',
  }
};

// 挿入時
const now = new Date();
db.users.insert({
  id: uuidv4(),
  name: 'Alice',
  createdAt: now,
  updatedAt: now,
});

// 更新時
db.users.update(userId, {
  name: 'Alice Smith',
  updatedAt: new Date(),
});
```

### 3. バリデーション

```typescript
// 挿入前にバリデーション
function createUser(data: Partial<User>) {
  if (!data.name || !data.email) {
    throw new Error('Name and email are required');
  }

  if (!isValidEmail(data.email)) {
    throw new Error('Invalid email format');
  }

  return db.users.insert({
    id: uuidv4(),
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
}
```

### 4. エラーハンドリング

```typescript
try {
  db.users.insert(newUser);
} catch (error) {
  if (error.code === 'DUPLICATE_KEY') {
    console.error('User already exists');
  } else {
    console.error('Failed to create user:', error);
  }
}
```

---

## よくある問題と解決策

### Q1: IDが重複してしまう

**A**: UUIDライブラリを使用して一意なIDを生成してください。

```bash
npm install uuid
npm install --save-dev @types/uuid
```

### Q2: 型エラーが発生する

**A**: スキーマ定義と実際のデータ型が一致しているか確認してください。

```typescript
// ❌ 間違い
db.users.insert({
  id: 1,  // string型なのにnumberを渡している
  name: 'Alice',
});

// ✅ 正しい
db.users.insert({
  id: '1',  // string型
  name: 'Alice',
});
```

### Q3: データが更新されない

**A**: 正しいIDを使用しているか、条件が正しいか確認してください。

```typescript
// IDが存在するか確認
const user = db.users.getById('1');
if (user) {
  db.users.update('1', { name: 'New Name' });
}
```

---

## 確認テスト

以下の質問に答えて、理解度をチェックしましょう:

1. コレクションとは何ですか？
2. TanStack DBでサポートされているデータ型を3つ挙げてください
3. データの挿入と更新の違いは何ですか？
4. インデックスを使用する利点は何ですか？
5. バリデーションはなぜ重要ですか？

---

## 次のステップ

コレクションの基礎を習得したら、次は**Step 2: Queries**に進みましょう。

クエリを使用することで、コレクションからデータを効率的に取得し、リアクティブに監視できるようになります。

📚 [Step 2: Queries](../step2-queries/README.md)

---

## 参考資料

- [TanStack DB Collections API](https://tanstack.com/db/latest/docs/collections)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [UUID RFC](https://datatracker.ietf.org/doc/html/rfc4122)
