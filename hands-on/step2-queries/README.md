# Step 2: Queries (クエリ)

## 学習目標

このステップでは、TanStack DBの**クエリ**について学びます。

- ✅ クエリの概念を理解する
- ✅ useQueryフックの使い方を習得する
- ✅ フィルタリング、ソート、ページネーションを実装できる
- ✅ 複雑なクエリ条件を組み立てられる

---

## クエリとは

クエリは、コレクションからデータを取得し、リアクティブに監視する仕組みです。データが変更されると、自動的にUIが更新されます。

### 特徴

1. **リアクティブ**: データ変更を自動検知
2. **宣言的**: 何が欲しいかを記述するだけ
3. **高速**: Differential Dataflowによる最適化
4. **型安全**: TypeScriptの型推論

---

## 基本的な使い方

### 1. 全データの取得

```typescript
import { useQuery } from '@tanstack/react-db';

function UserList() {
  const users = useQuery({
    select: (db) => db.users.getAll()
  });

  return (
    <ul>
      {users?.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### 2. 単一レコードの取得

```typescript
function UserProfile({ userId }: { userId: string }) {
  const user = useQuery({
    select: (db) => db.users.getById(userId)
  });

  if (!user) return <div>ユーザーが見つかりません</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

### 3. 条件付き取得

```typescript
function AdminList() {
  const admins = useQuery({
    select: (db) =>
      db.users.where((user) => user.role === 'admin')
  });

  return <div>管理者: {admins?.length}人</div>;
}
```

---

## フィルタリング

### 1. 単純なフィルタリング

```typescript
// 年齢が18歳以上のユーザー
const adults = useQuery({
  select: (db) =>
    db.users.where((user) => user.age >= 18)
});

// 特定のメールドメインのユーザー
const gmailUsers = useQuery({
  select: (db) =>
    db.users.where((user) => user.email.endsWith('@gmail.com'))
});
```

### 2. 複数条件のフィルタリング

```typescript
// ANDの条件
const activeAdmins = useQuery({
  select: (db) =>
    db.users.where((user) =>
      user.role === 'admin' && user.isActive === true
    )
});

// ORの条件
const priorityUsers = useQuery({
  select: (db) =>
    db.users.where((user) =>
      user.role === 'admin' || user.isPremium === true
    )
});
```

### 3. 配列を含む条件

```typescript
// タグを含むかチェック
const reactPosts = useQuery({
  select: (db) =>
    db.posts.where((post) =>
      post.tags.includes('react')
    )
});

// 複数のタグのいずれかを含む
const techPosts = useQuery({
  select: (db) =>
    db.posts.where((post) =>
      post.tags.some(tag => ['react', 'vue', 'angular'].includes(tag))
    )
});
```

---

## ソート

### 1. 単一カラムのソート

```typescript
// 昇順
const usersByName = useQuery({
  select: (db) =>
    db.users.getAll().sort((a, b) => a.name.localeCompare(b.name))
});

// 降順
const newestUsers = useQuery({
  select: (db) =>
    db.users.getAll().sort((a, b) =>
      b.createdAt.getTime() - a.createdAt.getTime()
    )
});
```

### 2. 複数カラムのソート

```typescript
// 役割で昇順、その後名前で昇順
const sortedUsers = useQuery({
  select: (db) =>
    db.users.getAll().sort((a, b) => {
      if (a.role !== b.role) {
        return a.role.localeCompare(b.role);
      }
      return a.name.localeCompare(b.name);
    })
});
```

---

## ページネーション

### 1. オフセットベース

```typescript
function UserPagination({ page = 1, pageSize = 10 }) {
  const users = useQuery({
    select: (db) => {
      const allUsers = db.users.getAll();
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      return allUsers.slice(start, end);
    }
  });

  const totalCount = useQuery({
    select: (db) => db.users.getAll().length
  });

  const totalPages = Math.ceil((totalCount || 0) / pageSize);

  return (
    <div>
      <ul>
        {users?.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <div>
        ページ {page} / {totalPages}
      </div>
    </div>
  );
}
```

### 2. カーソルベース

```typescript
function InfiniteUserList({ limit = 20 }) {
  const [lastId, setLastId] = useState<string | null>(null);

  const users = useQuery({
    select: (db) => {
      let query = db.users.getAll()
        .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

      if (lastId) {
        const lastIndex = query.findIndex(u => u.id === lastId);
        query = query.slice(lastIndex + 1);
      }

      return query.slice(0, limit);
    }
  });

  const loadMore = () => {
    if (users && users.length > 0) {
      setLastId(users[users.length - 1].id);
    }
  };

  return (
    <div>
      <ul>
        {users?.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button onClick={loadMore}>さらに読み込む</button>
    </div>
  );
}
```

---

## 集計クエリ

### 1. カウント

```typescript
// 総数
const userCount = useQuery({
  select: (db) => db.users.getAll().length
});

// 条件付きカウント
const adminCount = useQuery({
  select: (db) =>
    db.users.where((u) => u.role === 'admin').length
});
```

### 2. グループ化

```typescript
// 役割ごとのカウント
const usersByRole = useQuery({
  select: (db) => {
    const users = db.users.getAll();
    return users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }
});
```

### 3. 合計・平均

```typescript
// 平均年齢
const averageAge = useQuery({
  select: (db) => {
    const users = db.users.getAll();
    if (users.length === 0) return 0;
    const sum = users.reduce((acc, user) => acc + user.age, 0);
    return sum / users.length;
  }
});

// 最大・最小
const ageRange = useQuery({
  select: (db) => {
    const users = db.users.getAll();
    const ages = users.map(u => u.age);
    return {
      min: Math.min(...ages),
      max: Math.max(...ages)
    };
  }
});
```

---

## 検索機能

### 1. テキスト検索

```typescript
function UserSearch() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = useQuery({
    select: (db) => {
      if (!searchTerm) return db.users.getAll();

      const term = searchTerm.toLowerCase();
      return db.users.where((user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term)
      );
    }
  });

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="名前またはメールで検索..."
      />

      <ul>
        {filteredUsers?.map(user => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>
    </div>
  );
}
```

### 2. ファジー検索

```typescript
// 簡易的なファジー検索
function fuzzyMatch(text: string, search: string): boolean {
  const searchLower = search.toLowerCase();
  const textLower = text.toLowerCase();

  let searchIndex = 0;
  for (let i = 0; i < textLower.length && searchIndex < searchLower.length; i++) {
    if (textLower[i] === searchLower[searchIndex]) {
      searchIndex++;
    }
  }

  return searchIndex === searchLower.length;
}

function FuzzyUserSearch() {
  const [searchTerm, setSearchTerm] = useState('');

  const results = useQuery({
    select: (db) => {
      if (!searchTerm) return [];

      return db.users.where((user) =>
        fuzzyMatch(user.name, searchTerm)
      );
    }
  });

  return <div>{/* ... */}</div>;
}
```

---

## ハンズオン演習

### 演習1: タスク検索・フィルター機能

**目標**: タスク管理アプリに検索とフィルター機能を実装する

#### タスク

1. テキスト検索（タイトル・説明）
2. ステータスフィルター
3. 優先度フィルター
4. 期限でソート
5. ページネーション

#### スターターコード

`Step2Demo.tsx` ファイルを参照してください。

---

### 演習2: ダッシュボード統計

**目標**: リアルタイムで更新されるダッシュボードを作成する

#### タスク

1. 総タスク数
2. ステータスごとの内訳
3. 優先度の分布
4. 今週追加されたタスク数
5. 期限切れタスク数

---

## パフォーマンス最適化

### 1. メモ化

```typescript
import { useMemo } from 'react';

function UserList() {
  const users = useQuery({
    select: (db) => db.users.getAll()
  });

  // 重い計算をメモ化
  const sortedUsers = useMemo(() => {
    if (!users) return [];
    return [...users].sort((a, b) => a.name.localeCompare(b.name));
  }, [users]);

  return <div>{/* ... */}</div>;
}
```

### 2. 依存配列の最適化

```typescript
function FilteredUsers({ role }: { role: string }) {
  // roleが変わらない限り、クエリは再実行されない
  const users = useQuery({
    select: (db) =>
      db.users.where((user) => user.role === role)
  });

  return <div>{/* ... */}</div>;
}
```

---

## ベストプラクティス

### 1. クエリの分離

```typescript
// ❌ 悪い例: 1つのクエリで全て取得
const data = useQuery({
  select: (db) => ({
    users: db.users.getAll(),
    posts: db.posts.getAll(),
    comments: db.comments.getAll()
  })
});

// ✅ 良い例: 必要なデータだけ取得
const users = useQuery({
  select: (db) => db.users.getAll()
});
```

### 2. 条件付きクエリ

```typescript
// ❌ 悪い例: 常にクエリを実行
const user = useQuery({
  select: (db) => userId ? db.users.getById(userId) : null
});

// ✅ 良い例: 必要な時だけクエリ
const user = userId ? useQuery({
  select: (db) => db.users.getById(userId)
}) : null;
```

### 3. エラーハンドリング

```typescript
function SafeUserList() {
  const users = useQuery({
    select: (db) => {
      try {
        return db.users.getAll();
      } catch (error) {
        console.error('Failed to fetch users:', error);
        return [];
      }
    }
  });

  if (!users) return <div>読み込み中...</div>;
  if (users.length === 0) return <div>ユーザーがいません</div>;

  return <ul>{/* ... */}</ul>;
}
```

---

## よくある問題と解決策

### Q1: クエリが更新されない

**A**: selectメソッドが適切に依存関係を追跡しているか確認してください。

```typescript
// ❌ 間違い: 外部変数を参照
const users = useQuery({
  select: (db) => db.users.where(() => role === 'admin') // roleが追跡されない
});

// ✅ 正しい: Propsとして渡す
function FilteredUsers({ role }: { role: string }) {
  const users = useQuery({
    select: (db) => db.users.where((user) => user.role === role)
  });
}
```

### Q2: パフォーマンスが遅い

**A**: 不要な計算を避け、インデックスを活用してください。

```typescript
// ❌ 遅い: 毎回全データをフィルタリング
const filtered = useQuery({
  select: (db) =>
    db.users.getAll().filter(u => u.age > 18).filter(u => u.role === 'admin')
});

// ✅ 速い: 条件を結合
const filtered = useQuery({
  select: (db) =>
    db.users.where(u => u.age > 18 && u.role === 'admin')
});
```

---

## 確認テスト

1. useQueryフックの役割は何ですか？
2. フィルタリングとソートの違いは何ですか？
3. ページネーションの2つの方法を説明してください
4. クエリのパフォーマンスを最適化する方法を3つ挙げてください

---

## 次のステップ

クエリの使い方を習得したら、次は**Step 3: Mutations**に進みましょう。

ミューテーションを使用することで、データの作成、更新、削除を効率的に実装できます。

📚 [Step 3: Mutations](../step3-mutations/README.md)

---

## 参考資料

- [TanStack DB Queries API](https://tanstack.com/db/latest/docs/queries)
- [React Hooks](https://react.dev/reference/react)
- [Array Methods (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
