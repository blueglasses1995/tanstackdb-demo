import React, { useState } from 'react';
import { createDB } from '@tanstack/db';
import { DBProvider, useQuery, useMutation } from '@tanstack/react-db';

// ユーザーの型定義
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: Date;
}

// スキーマ定義
const schema = {
  users: {
    id: 'string',
    name: 'string',
    email: 'string',
    role: 'string',
    createdAt: 'Date',
  }
} as const;

// DBインスタンスを作成
const db = createDB({ schema });

// UUID v4の簡易実装（本番環境ではuuidライブラリを使用してください）
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

/**
 * ユーザー一覧表示コンポーネント
 */
function UserList() {
  // クエリでユーザー一覧を取得
  const users = useQuery({
    select: (db) => db.users.getAll(),
  });

  // ユーザー削除のミューテーション
  const deleteUser = useMutation({
    mutate: (db, userId: string) => {
      db.users.delete(userId);
    },
  });

  if (!users) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-list">
      <h3>👥 ユーザー一覧 ({users.length}人)</h3>

      {users.length === 0 ? (
        <p>ユーザーが登録されていません</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>名前</th>
              <th>メール</th>
              <th>役割</th>
              <th>登録日</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user: any) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString('ja-JP')}</td>
                <td>
                  <button
                    onClick={() => deleteUser.mutate(user.id)}
                    className="btn-delete"
                  >
                    🗑️ 削除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/**
 * ユーザー追加フォームコンポーネント
 */
function UserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'admin' | 'user' | 'guest'>('user');

  // ユーザー追加のミューテーション
  const addUser = useMutation({
    mutate: (db, user: User) => {
      db.users.insert(user);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // バリデーション
    if (!name.trim()) {
      alert('名前を入力してください');
      return;
    }

    if (!email.trim() || !email.includes('@')) {
      alert('有効なメールアドレスを入力してください');
      return;
    }

    // ユーザーを追加
    const newUser: User = {
      id: generateId(),
      name: name.trim(),
      email: email.trim(),
      role,
      createdAt: new Date(),
    };

    addUser.mutate(newUser);

    // フォームをリセット
    setName('');
    setEmail('');
    setRole('user');
  };

  return (
    <div className="user-form">
      <h3>➕ 新しいユーザーを追加</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">名前 *</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="山田太郎"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">メールアドレス *</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yamada@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">役割</label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as 'admin' | 'user' | 'guest')}
          >
            <option value="user">User (一般ユーザー)</option>
            <option value="admin">Admin (管理者)</option>
            <option value="guest">Guest (ゲスト)</option>
          </select>
        </div>

        <button type="submit" className="btn-primary">
          ユーザーを追加
        </button>
      </form>
    </div>
  );
}

/**
 * ユーザー統計コンポーネント
 */
function UserStats() {
  const users = useQuery({
    select: (db) => db.users.getAll(),
  });

  if (!users) {
    return null;
  }

  const roleCount = users.reduce((acc: Record<string, number>, user: any) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="user-stats">
      <h3>📊 統計情報</h3>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{users.length}</div>
          <div className="stat-label">総ユーザー数</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{roleCount.admin || 0}</div>
          <div className="stat-label">管理者</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{roleCount.user || 0}</div>
          <div className="stat-label">一般ユーザー</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{roleCount.guest || 0}</div>
          <div className="stat-label">ゲスト</div>
        </div>
      </div>
    </div>
  );
}

/**
 * メインアプリケーションコンポーネント
 */
function Step1App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Step 1: Collections</h1>
        <p>ユーザー管理システム - コレクションの基礎</p>
      </header>

      <div className="app-content">
        <div className="section">
          <UserStats />
        </div>

        <div className="section">
          <UserForm />
        </div>

        <div className="section">
          <UserList />
        </div>
      </div>

      <footer className="app-footer">
        <p>💡 ヒント: ユーザーを追加すると、統計情報とリストがリアルタイムで更新されます</p>
      </footer>
    </div>
  );
}

/**
 * ルートコンポーネント（DBProviderでラップ）
 */
export default function Step1Demo() {
  return (
    <DBProvider db={db}>
      <Step1App />
      <style jsx>{`
        .app-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .app-header {
          text-align: center;
          margin-bottom: 40px;
          padding-bottom: 20px;
          border-bottom: 2px solid #e0e0e0;
        }

        .app-header h1 {
          margin: 0 0 10px 0;
          color: #2c3e50;
        }

        .app-header p {
          margin: 0;
          color: #7f8c8d;
        }

        .section {
          background: white;
          padding: 24px;
          margin-bottom: 24px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .section h3 {
          margin-top: 0;
          margin-bottom: 20px;
          color: #2c3e50;
        }

        /* ユーザー統計 */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
        }

        .stat-card {
          text-align: center;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 8px;
        }

        .stat-value {
          font-size: 2.5em;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 0.9em;
          opacity: 0.9;
        }

        /* フォーム */
        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #2c3e50;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 10px 12px;
          border: 2px solid #e0e0e0;
          border-radius: 4px;
          font-size: 14px;
          transition: border-color 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: #667eea;
        }

        /* ボタン */
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .btn-delete {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-delete:hover {
          background: #c0392b;
        }

        /* テーブル */
        table {
          width: 100%;
          border-collapse: collapse;
        }

        th,
        td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #e0e0e0;
        }

        th {
          background: #f8f9fa;
          font-weight: 600;
          color: #2c3e50;
        }

        tbody tr:hover {
          background: #f8f9fa;
        }

        /* 役割バッジ */
        .role-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
        }

        .role-admin {
          background: #e74c3c;
          color: white;
        }

        .role-user {
          background: #3498db;
          color: white;
        }

        .role-guest {
          background: #95a5a6;
          color: white;
        }

        /* フッター */
        .app-footer {
          text-align: center;
          padding: 20px;
          color: #7f8c8d;
          font-style: italic;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          table {
            font-size: 14px;
          }

          th,
          td {
            padding: 8px;
          }
        }
      `}</style>
    </DBProvider>
  );
}
