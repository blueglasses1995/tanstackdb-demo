# Step 4: Relationships (リレーションシップ)

## 学習目標

- ✅ コレクション間の関連付けを理解する
- ✅ JOINとネスト構造を実装できる
- ✅ 参照整合性を保つ方法を習得する
- ✅ 正規化と非正規化を使い分けられる

## リレーションシップとは

複数のコレクション間のデータ関連を定義し、効率的にデータを取得・操作する仕組みです。

### 主なリレーションシップの種類

1. **1対1** (One-to-One): ユーザーとプロフィール
2. **1対多** (One-to-Many): ユーザーと投稿
3. **多対多** (Many-to-Many): 投稿とタグ

## 基本的な実装

### 1対多のリレーション

```typescript
const schema = {
  users: {
    id: 'string',
    name: 'string',
  },
  posts: {
    id: 'string',
    title: 'string',
    authorId: 'string', // users.idへの外部キー
  }
};

// 投稿と著者を取得
const postsWithAuthors = useQuery({
  select: (db) => {
    const posts = db.posts.getAll();
    return posts.map(post => ({
      ...post,
      author: db.users.getById(post.authorId)
    }));
  }
});
```

### 多対多のリレーション

```typescript
const schema = {
  posts: {
    id: 'string',
    title: 'string',
  },
  tags: {
    id: 'string',
    name: 'string',
  },
  postTags: {
    postId: 'string',
    tagId: 'string',
  }
};

// 投稿とそのタグを取得
const postsWithTags = useQuery({
  select: (db) => {
    const posts = db.posts.getAll();
    return posts.map(post => {
      const postTagLinks = db.postTags.where(pt => pt.postId === post.id);
      const tags = postTagLinks.map(pt => db.tags.getById(pt.tagId));
      return { ...post, tags };
    });
  }
});
```

## 参照資料

- [Database Normalization](https://en.wikipedia.org/wiki/Database_normalization)
- [Foreign Keys](https://en.wikipedia.org/wiki/Foreign_key)
