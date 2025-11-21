# Step 5: Optimistic Updates (楽観的更新)

## 学習目標

- ✅ 楽観的更新の概念を理解する
- ✅ 即座のUI反映を実装できる
- ✅ ロールバック処理を習得する
- ✅ サーバー同期を実装できる

## 楽観的更新とは

ユーザーのアクションに対して、サーバーのレスポンスを待たずにUIを即座に更新する手法です。

### メリット

1. **高速なUX**: 待ち時間なし
2. **スムーズな操作感**: ストレスフリー
3. **オフライン対応**: ネットワークなしでも動作

## 基本的な実装

### いいね機能

```typescript
const toggleLike = useMutation({
  mutate: async (db, postId: string) => {
    const post = db.posts.getById(postId);

    // 1. 楽観的にUIを更新
    db.posts.update(postId, {
      isLiked: !post.isLiked,
      likes: post.isLiked ? post.likes - 1 : post.likes + 1,
    });

    // 2. サーバーに送信
    try {
      await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
    } catch (error) {
      // 3. エラー時にロールバック
      db.posts.update(postId, {
        isLiked: post.isLiked,
        likes: post.likes,
      });
      throw error;
    }
  },
});
```

### コメント投稿

```typescript
const addComment = useMutation({
  mutate: async (db, { postId, content }: any) => {
    const tempId = `temp-${Date.now()}`;

    // 1. 楽観的に追加
    db.comments.insert({
      id: tempId,
      postId,
      content,
      createdAt: new Date(),
      isPending: true, // 送信中フラグ
    });

    // 2. サーバーに送信
    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        body: JSON.stringify({ postId, content }),
      });
      const data = await response.json();

      // 3. 実際のIDに更新
      db.comments.delete(tempId);
      db.comments.insert({
        ...data,
        isPending: false,
      });
    } catch (error) {
      // 4. エラー時に削除
      db.comments.delete(tempId);
      throw error;
    }
  },
});
```

## 参照資料

- [Optimistic UI Patterns](https://www.apollographql.com/docs/react/performance/optimistic-ui/)
