# Step 6: Real-time Sync (リアルタイム同期)

## 学習目標

- ✅ リアルタイム同期の概念を理解する
- ✅ マルチデバイス同期を実装できる
- ✅ 競合解決を理解する
- ✅ オフライン対応を実装できる

## リアルタイム同期とは

複数のクライアント間でデータを自動的に同期し、常に最新の状態を保つ仕組みです。

### 主な用途

1. **コラボレーションツール**: リアルタイムドキュメント編集
2. **チャットアプリ**: メッセージの即時配信
3. **ダッシュボード**: データの自動更新

## 基本的な実装

### WebSocketによる同期

```typescript
import { createDB } from '@tanstack/db';

const db = createDB({
  schema,
  sync: {
    url: 'ws://localhost:3000/sync',
    onConnect: () => console.log('Connected'),
    onDisconnect: () => console.log('Disconnected'),
    onUpdate: (changes) => {
      // サーバーからの変更を反映
      changes.forEach(change => {
        db.apply(change);
      });
    },
  },
});
```

### Electric SQLとの統合

```typescript
import { electro } from '@electric-sql/client';

const db = createDB({
  schema,
  collections: {
    tasks: electro({
      url: 'https://your-electric-server.com',
    }),
  },
});

// 自動的にリアルタイム同期される
const tasks = useQuery({
  select: (db) => db.tasks.getAll()
});
```

### 競合解決

```typescript
// Last Write Wins (LWW) 戦略
const resolveConflict = (local: any, remote: any) => {
  return local.updatedAt > remote.updatedAt ? local : remote;
};

// カスタム競合解決
const db = createDB({
  schema,
  sync: {
    conflictResolver: (local, remote) => {
      // ビジネスロジックに基づいた解決
      if (local.priority > remote.priority) {
        return local;
      }
      return remote;
    },
  },
});
```

## オフライン対応

```typescript
const syncStatus = useQuery({
  select: (db) => db.getSyncStatus()
});

return (
  <div>
    {syncStatus.isOnline ? (
      <span>🟢 オンライン</span>
    ) : (
      <span>🔴 オフライン - {syncStatus.pendingChanges}件の変更を保留中</span>
    )}
  </div>
);
```

## 参照資料

- [Electric SQL](https://electric-sql.com/)
- [CRDTs](https://crdt.tech/)
- [Operational Transformation](https://en.wikipedia.org/wiki/Operational_transformation)
