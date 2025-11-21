import React, { useState } from 'react';
import { createDB } from '@tanstack/db';
import { DBProvider, useQuery } from '@tanstack/react-db';

// タスクの型定義
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 1 | 2 | 3 | 4 | 5;
  dueDate: Date;
  createdAt: Date;
}

// スキーマ定義
const schema = {
  tasks: {
    id: 'string',
    title: 'string',
    description: 'string',
    status: 'string',
    priority: 'number',
    dueDate: 'Date',
    createdAt: 'Date',
  }
} as const;

// DBインスタンスを作成
const db = createDB({ schema });

// サンプルデータを挿入
const generateId = () => Math.random().toString(36).substr(2, 9);

const sampleTasks: Task[] = [
  {
    id: generateId(),
    title: 'Reactコンポーネントを作成',
    description: 'ユーザーダッシュボードのUIコンポーネント実装',
    status: 'in-progress',
    priority: 5,
    dueDate: new Date(2025, 10, 25),
    createdAt: new Date(2025, 10, 20),
  },
  {
    id: generateId(),
    title: 'APIエンドポイントのドキュメント作成',
    description: 'RESTful APIの仕様書を作成する',
    status: 'todo',
    priority: 3,
    dueDate: new Date(2025, 10, 28),
    createdAt: new Date(2025, 10, 19),
  },
  {
    id: generateId(),
    title: 'ユニットテストを書く',
    description: 'ユーザー認証機能のテストカバレッジを80%以上にする',
    status: 'todo',
    priority: 4,
    dueDate: new Date(2025, 10, 22),
    createdAt: new Date(2025, 10, 18),
  },
  {
    id: generateId(),
    title: 'データベースマイグレーション',
    description: '新しいカラムを追加するマイグレーションスクリプト',
    status: 'done',
    priority: 5,
    dueDate: new Date(2025, 10, 20),
    createdAt: new Date(2025, 10, 15),
  },
  {
    id: generateId(),
    title: 'コードレビュー',
    description: 'チームメンバーのプルリクエストをレビュー',
    status: 'done',
    priority: 2,
    dueDate: new Date(2025, 10, 21),
    createdAt: new Date(2025, 10, 17),
  },
];

// 初期データを挿入
sampleTasks.forEach(task => {
  db.tasks.insert(task);
});

/**
 * タスクフィルターコンポーネント
 */
function TaskFilters({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy
}: any) {
  return (
    <div className="filters">
      <div className="filter-group">
        <label>🔍 検索</label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="タイトルまたは説明で検索..."
        />
      </div>

      <div className="filter-group">
        <label>📊 ステータス</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">すべて</option>
          <option value="todo">Todo</option>
          <option value="in-progress">進行中</option>
          <option value="done">完了</option>
        </select>
      </div>

      <div className="filter-group">
        <label>⭐ 優先度</label>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">すべて</option>
          <option value="5">最高 (5)</option>
          <option value="4">高 (4)</option>
          <option value="3">中 (3)</option>
          <option value="2">低 (2)</option>
          <option value="1">最低 (1)</option>
        </select>
      </div>

      <div className="filter-group">
        <label>↕️ ソート</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="dueDate">期限日</option>
          <option value="priority">優先度</option>
          <option value="createdAt">作成日</option>
          <option value="title">タイトル</option>
        </select>
      </div>
    </div>
  );
}

/**
 * タスク統計コンポーネント
 */
function TaskStats() {
  const totalTasks = useQuery({
    select: (db) => db.tasks.getAll().length
  });

  const todoCount = useQuery({
    select: (db) =>
      db.tasks.where((t) => t.status === 'todo').length
  });

  const inProgressCount = useQuery({
    select: (db) =>
      db.tasks.where((t) => t.status === 'in-progress').length
  });

  const doneCount = useQuery({
    select: (db) =>
      db.tasks.where((t) => t.status === 'done').length
  });

  const overdueCount = useQuery({
    select: (db) =>
      db.tasks.where((t) =>
        t.status !== 'done' && new Date(t.dueDate) < new Date()
      ).length
  });

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-value">{totalTasks}</div>
        <div className="stat-label">総タスク数</div>
      </div>

      <div className="stat-card stat-todo">
        <div className="stat-value">{todoCount}</div>
        <div className="stat-label">Todo</div>
      </div>

      <div className="stat-card stat-progress">
        <div className="stat-value">{inProgressCount}</div>
        <div className="stat-label">進行中</div>
      </div>

      <div className="stat-card stat-done">
        <div className="stat-value">{doneCount}</div>
        <div className="stat-label">完了</div>
      </div>

      <div className="stat-card stat-overdue">
        <div className="stat-value">{overdueCount}</div>
        <div className="stat-label">期限切れ</div>
      </div>
    </div>
  );
}

/**
 * タスクリストコンポーネント
 */
function TaskList({
  searchTerm,
  statusFilter,
  priorityFilter,
  sortBy
}: any) {
  const tasks = useQuery({
    select: (db) => {
      let result = db.tasks.getAll();

      // テキスト検索
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        result = result.filter((task: any) =>
          task.title.toLowerCase().includes(term) ||
          task.description.toLowerCase().includes(term)
        );
      }

      // ステータスフィルター
      if (statusFilter !== 'all') {
        result = result.filter((task: any) => task.status === statusFilter);
      }

      // 優先度フィルター
      if (priorityFilter !== 'all') {
        result = result.filter((task: any) =>
          task.priority === parseInt(priorityFilter)
        );
      }

      // ソート
      result = [...result].sort((a: any, b: any) => {
        switch (sortBy) {
          case 'dueDate':
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
          case 'priority':
            return b.priority - a.priority;
          case 'createdAt':
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          case 'title':
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });

      return result;
    }
  });

  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 条件に一致するタスクがありません</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task: any) => {
        const isOverdue = task.status !== 'done' && new Date(task.dueDate) < new Date();

        return (
          <div key={task.id} className={`task-card ${isOverdue ? 'overdue' : ''}`}>
            <div className="task-header">
              <h3>{task.title}</h3>
              <div className="task-badges">
                <span className={`status-badge status-${task.status}`}>
                  {task.status === 'todo' && '📋 Todo'}
                  {task.status === 'in-progress' && '🔄 進行中'}
                  {task.status === 'done' && '✅ 完了'}
                </span>
                <span className="priority-badge">
                  {'⭐'.repeat(task.priority)}
                </span>
              </div>
            </div>

            <p className="task-description">{task.description}</p>

            <div className="task-footer">
              <span className="task-date">
                📅 期限: {new Date(task.dueDate).toLocaleDateString('ja-JP')}
              </span>
              {isOverdue && <span className="overdue-label">⚠️ 期限切れ</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * メインアプリケーションコンポーネント
 */
function Step2App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Step 2: Queries</h1>
        <p>タスク管理システム - クエリとフィルタリング</p>
      </header>

      <div className="app-content">
        <section className="section">
          <TaskStats />
        </section>

        <section className="section">
          <TaskFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </section>

        <section className="section">
          <TaskList
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            sortBy={sortBy}
          />
        </section>
      </div>

      <footer className="app-footer">
        <p>💡 ヒント: フィルターを変更すると、リアルタイムで結果が更新されます</p>
      </footer>
    </div>
  );
}

/**
 * ルートコンポーネント
 */
export default function Step2Demo() {
  return (
    <DBProvider db={db}>
      <Step2App />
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
        }

        .section {
          background: white;
          padding: 24px;
          margin-bottom: 24px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        /* 統計 */
        .stats-container {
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
        }

        .stat-todo { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
        .stat-progress { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
        .stat-done { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
        .stat-overdue { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }

        /* フィルター */
        .filters {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .filter-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
        }

        .filter-group input,
        .filter-group select {
          width: 100%;
          padding: 10px;
          border: 2px solid #e0e0e0;
          border-radius: 4px;
        }

        /* タスクリスト */
        .task-list {
          display: grid;
          gap: 16px;
        }

        .task-card {
          padding: 20px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .task-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .task-card.overdue {
          border-color: #e74c3c;
          background: #fff5f5;
        }

        .task-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 12px;
        }

        .task-header h3 {
          margin: 0;
          color: #2c3e50;
        }

        .task-badges {
          display: flex;
          gap: 8px;
        }

        .status-badge {
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
        }

        .status-todo { background: #f093fb; color: white; }
        .status-in-progress { background: #4facfe; color: white; }
        .status-done { background: #43e97b; color: white; }

        .priority-badge {
          font-size: 14px;
        }

        .task-description {
          color: #7f8c8d;
          margin: 12px 0;
        }

        .task-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 14px;
          color: #95a5a6;
        }

        .overdue-label {
          color: #e74c3c;
          font-weight: 600;
        }

        .empty-state {
          text-align: center;
          padding: 40px;
          color: #95a5a6;
        }

        .app-footer {
          text-align: center;
          padding: 20px;
          color: #7f8c8d;
        }
      `}</style>
    </DBProvider>
  );
}
