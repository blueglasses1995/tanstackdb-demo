# Step 3: Mutations (ミューテーション)

## 学習目標

このステップでは、TanStack DBの**ミューテーション**について学びます。

- ✅ ミューテーションの概念を理解する
- ✅ useMutationフックの使い方を習得する
- ✅ CRUD操作を実装できる
- ✅ トランザクションとエラーハンドリングを理解する

---

## ミューテーションとは

ミューテーションは、データの作成(Create)、更新(Update)、削除(Delete)を行う仕組みです。

### 特徴

1. **トランザクション**: 複数の操作をアトミックに実行
2. **楽観的更新**: UI を即座に更新
3. **ロールバック**: エラー時に自動的に元に戻す
4. **型安全**: TypeScriptの型チェック

---

## 基本的な使い方

### 1. データの作成

```typescript
import { useMutation } from '@tanstack/react-db';

function CreateUser() {
  const [name, setName] = useState('');

  const createUser = useMutation({
    mutate: (db, userData: User) => {
      db.users.insert(userData);
    },
  });

  const handleSubmit = () => {
    createUser.mutate({
      id: generateId(),
      name,
      createdAt: new Date(),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button type="submit">作成</button>
    </form>
  );
}
```

### 2. データの更新

```typescript
function UpdateUser({ userId }: { userId: string }) {
  const updateUser = useMutation({
    mutate: (db, { id, updates }: { id: string; updates: Partial<User> }) => {
      db.users.update(id, updates);
    },
  });

  const handleUpdate = () => {
    updateUser.mutate({
      id: userId,
      updates: { name: 'New Name' }
    });
  };

  return <button onClick={handleUpdate}>更新</button>;
}
```

### 3. データの削除

```typescript
function DeleteUser({ userId }: { userId: string }) {
  const deleteUser = useMutation({
    mutate: (db, id: string) => {
      db.users.delete(id);
    },
  });

  const handleDelete = () => {
    if (confirm('本当に削除しますか？')) {
      deleteUser.mutate(userId);
    }
  };

  return <button onClick={handleDelete}>削除</button>;
}
```

---

## トランザクション

### 1. 複数の操作を同時実行

```typescript
const createPostWithTags = useMutation({
  mutate: (db, { post, tags }: { post: Post; tags: Tag[] }) => {
    // トランザクション内で複数操作
    db.posts.insert(post);
    tags.forEach(tag => {
      db.tags.insert(tag);
      db.postTags.insert({
        postId: post.id,
        tagId: tag.id,
      });
    });
  },
});
```

### 2. 条件付き更新

```typescript
const incrementLikes = useMutation({
  mutate: (db, postId: string) => {
    const post = db.posts.getById(postId);
    if (post) {
      db.posts.update(postId, {
        likes: post.likes + 1,
        updatedAt: new Date(),
      });
    }
  },
});
```

---

## エラーハンドリング

### 1. 基本的なエラーハンドリング

```typescript
function CreateUser() {
  const createUser = useMutation({
    mutate: (db, user: User) => {
      // バリデーション
      if (!user.email || !user.email.includes('@')) {
        throw new Error('Invalid email');
      }

      // 重複チェック
      const existing = db.users.where(u => u.email === user.email);
      if (existing.length > 0) {
        throw new Error('Email already exists');
      }

      db.users.insert(user);
    },
    onError: (error) => {
      console.error('Failed to create user:', error);
      alert(error.message);
    },
    onSuccess: () => {
      alert('ユーザーを作成しました');
    },
  });

  return <div>{/* ... */}</div>;
}
```

### 2. try-catch パターン

```typescript
const updateUser = useMutation({
  mutate: async (db, { id, updates }: any) => {
    try {
      const user = db.users.getById(id);
      if (!user) {
        throw new Error('User not found');
      }

      db.users.update(id, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (error) {
      console.error('Update failed:', error);
      throw error;
    }
  },
});
```

---

## 楽観的更新

### 1. 基本的な楽観的更新

```typescript
const toggleLike = useMutation({
  mutate: (db, postId: string) => {
    const post = db.posts.getById(postId);
    if (post) {
      db.posts.update(postId, {
        isLiked: !post.isLiked,
        likes: post.isLiked ? post.likes - 1 : post.likes + 1,
      });
    }
  },
  // UIは即座に更新される
  optimistic: true,
});
```

### 2. ロールバック付き楽観的更新

```typescript
const updateTask = useMutation({
  mutate: async (db, { id, status }: any) => {
    // 楽観的にUIを更新
    const task = db.tasks.getById(id);
    const oldStatus = task.status;

    db.tasks.update(id, { status });

    // サーバーに送信
    try {
      await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch (error) {
      // エラー時にロールバック
      db.tasks.update(id, { status: oldStatus });
      throw error;
    }
  },
});
```

---

## バッチ操作

### 1. 一括挿入

```typescript
const importUsers = useMutation({
  mutate: (db, users: User[]) => {
    users.forEach(user => {
      db.users.insert({
        ...user,
        createdAt: new Date(),
      });
    });
  },
});

// 使用例
importUsers.mutate([
  { id: '1', name: 'Alice', email: 'alice@example.com' },
  { id: '2', name: 'Bob', email: 'bob@example.com' },
]);
```

### 2. 一括更新

```typescript
const archiveCompletedTasks = useMutation({
  mutate: (db) => {
    const completedTasks = db.tasks.where(t => t.status === 'done');
    completedTasks.forEach(task => {
      db.tasks.update(task.id, {
        archived: true,
        archivedAt: new Date(),
      });
    });
  },
});
```

### 3. 一括削除

```typescript
const deleteOldTasks = useMutation({
  mutate: (db, daysOld: number) => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    const oldTasks = db.tasks.where(t =>
      t.status === 'done' && new Date(t.completedAt) < cutoffDate
    );

    oldTasks.forEach(task => {
      db.tasks.delete(task.id);
    });
  },
});
```

---

## ミューテーションの状態管理

### 1. ローディング状態

```typescript
function CreateUser() {
  const createUser = useMutation({
    mutate: (db, user: User) => {
      // 時間のかかる処理をシミュレート
      return new Promise(resolve => {
        setTimeout(() => {
          db.users.insert(user);
          resolve(undefined);
        }, 1000);
      });
    },
  });

  return (
    <button
      onClick={() => createUser.mutate(newUser)}
      disabled={createUser.isPending}
    >
      {createUser.isPending ? '作成中...' : 'ユーザーを作成'}
    </button>
  );
}
```

### 2. 成功・エラー状態

```typescript
function UserForm() {
  const createUser = useMutation({
    mutate: (db, user: User) => {
      db.users.insert(user);
    },
  });

  return (
    <div>
      <form onSubmit={handleSubmit}>{/* ... */}</form>

      {createUser.isSuccess && (
        <div className="success">✅ 作成しました</div>
      )}

      {createUser.isError && (
        <div className="error">
          ❌ エラー: {createUser.error.message}
        </div>
      )}
    </div>
  );
}
```

---

## ハンズオン演習

### 演習1: タスク管理のCRUD機能

**目標**: 完全なCRUD機能を持つタスク管理アプリを実装する

#### タスク

1. タスクの作成フォーム
2. タスクのステータス変更
3. タスクの編集機能
4. タスクの削除機能
5. 一括操作（すべて完了、すべて削除）

#### スターターコード

`Step3Demo.tsx` ファイルを参照してください。

---

### 演習2: undo/redo機能

**目標**: ミューテーションの履歴を管理し、undo/redo機能を実装する

#### ヒント

```typescript
const [history, setHistory] = useState<Operation[]>([]);
const [currentIndex, setCurrentIndex] = useState(-1);

const undo = () => {
  if (currentIndex >= 0) {
    const operation = history[currentIndex];
    // 逆の操作を実行
    rollback(operation);
    setCurrentIndex(currentIndex - 1);
  }
};

const redo = () => {
  if (currentIndex < history.length - 1) {
    const operation = history[currentIndex + 1];
    // 操作を再実行
    replay(operation);
    setCurrentIndex(currentIndex + 1);
  }
};
```

---

## ベストプラクティス

### 1. バリデーションは早めに

```typescript
// ❌ 悪い例: データベースに書き込んでからバリデーション
const createUser = useMutation({
  mutate: (db, user: User) => {
    db.users.insert(user); // 無効なデータが入る可能性
    if (!user.email) {
      throw new Error('Email required');
    }
  },
});

// ✅ 良い例: 挿入前にバリデーション
const createUser = useMutation({
  mutate: (db, user: User) => {
    if (!user.email || !user.name) {
      throw new Error('Email and name are required');
    }
    db.users.insert(user);
  },
});
```

### 2. タイムスタンプを必ず更新

```typescript
const updateUser = useMutation({
  mutate: (db, { id, updates }: any) => {
    db.users.update(id, {
      ...updates,
      updatedAt: new Date(), // 必ず更新
    });
  },
});
```

### 3. 関連データも一緒に処理

```typescript
const deleteUser = useMutation({
  mutate: (db, userId: string) => {
    // ユーザーだけでなく、関連データも削除
    db.posts.deleteWhere({ authorId: userId });
    db.comments.deleteWhere({ userId });
    db.users.delete(userId);
  },
});
```

---

## よくある問題と解決策

### Q1: ミューテーションが反映されない

**A**: DBProviderでラップされているか確認してください。

```typescript
// ❌ 間違い: DBProviderなし
<App />

// ✅ 正しい: DBProviderでラップ
<DBProvider db={db}>
  <App />
</DBProvider>
```

### Q2: 楽観的更新が失敗する

**A**: エラーハンドリングとロールバックを実装してください。

```typescript
const mutation = useMutation({
  mutate: async (db, data) => {
    const snapshot = db.getSnapshot(); // 現在の状態を保存

    try {
      db.update(data);
      await syncToServer(data);
    } catch (error) {
      db.restore(snapshot); // エラー時にロールバック
      throw error;
    }
  },
});
```

---

## 確認テスト

1. ミューテーションとクエリの違いは何ですか？
2. トランザクションの利点を2つ挙げてください
3. 楽観的更新とは何ですか？
4. バッチ操作を使うべき場面を説明してください

---

## 次のステップ

ミューテーションを習得したら、次は**Step 4: Relationships**に進みましょう。

リレーションシップを使うことで、複数のコレクション間のデータ関連付けを効率的に管理できます。

📚 [Step 4: Relationships](../step4-relationships/README.md)

---

## 参考資料

- [TanStack DB Mutations API](https://tanstack.com/db/latest/docs/mutations)
- [ACID Transactions](https://en.wikipedia.org/wiki/ACID)
- [Optimistic UI](https://www.apollographql.com/docs/react/performance/optimistic-ui/)
