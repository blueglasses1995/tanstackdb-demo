import { useState } from 'react';
import './App.css';

// ステップのデモをインポート（実際のファイルパスに合わせて調整）
// 注: hands-onディレクトリから相対パスでインポートする場合は調整が必要です

function App() {
  const [currentStep, setCurrentStep] = useState<number>(0);

  const steps = [
    {
      id: 0,
      title: '概要',
      description: 'TanStack DB カリキュラムへようこそ',
    },
    {
      id: 1,
      title: 'Step 1: Collections',
      description: 'コレクションの基礎とCRUD操作',
    },
    {
      id: 2,
      title: 'Step 2: Queries',
      description: 'クエリ、フィルタリング、ソート',
    },
    {
      id: 3,
      title: 'Step 3: Mutations',
      description: 'データの作成、更新、削除',
    },
    {
      id: 4,
      title: 'Step 4: Relationships',
      description: 'コレクション間の関連付け',
    },
    {
      id: 5,
      title: 'Step 5: Optimistic Updates',
      description: '楽観的更新とロールバック',
    },
    {
      id: 6,
      title: 'Step 6: Real-time Sync',
      description: 'リアルタイム同期',
    },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 TanStack DB カリキュラム</h1>
        <p>段階的に学ぶインタラクティブ教材</p>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <nav className="step-nav">
            {steps.map((step) => (
              <button
                key={step.id}
                className={`step-button ${currentStep === step.id ? 'active' : ''}`}
                onClick={() => setCurrentStep(step.id)}
              >
                <div className="step-number">{step.id === 0 ? '📚' : step.id}</div>
                <div className="step-info">
                  <div className="step-title">{step.title}</div>
                  <div className="step-desc">{step.description}</div>
                </div>
              </button>
            ))}
          </nav>
        </aside>

        <main className="main-content">
          {currentStep === 0 && <OverviewStep />}
          {currentStep === 1 && <Step1Info />}
          {currentStep === 2 && <Step2Info />}
          {currentStep === 3 && <Step3Info />}
          {currentStep === 4 && <Step4Info />}
          {currentStep === 5 && <Step5Info />}
          {currentStep === 6 && <Step6Info />}
        </main>
      </div>

      <footer className="app-footer">
        <p>💡 各ステップの詳細は hands-on ディレクトリを参照してください</p>
      </footer>
    </div>
  );
}

/**
 * 概要ステップ
 */
function OverviewStep() {
  return (
    <div className="step-content">
      <h2>TanStack DB について</h2>

      <section className="content-section">
        <h3>🚀 TanStack DB とは</h3>
        <p>
          TanStack DBは、フロントエンドアプリケーション向けの<strong>リアクティブクライアントストア</strong>です。
          APIとの連携を最適化し、サブミリ秒のパフォーマンスでリアルタイムなユーザー体験を提供します。
        </p>
      </section>

      <section className="content-section">
        <h3>⚡ 主な特徴</h3>
        <ul className="feature-list">
          <li><strong>サブミリ秒のパフォーマンス</strong>: Differential Dataflowエンジン</li>
          <li><strong>リアクティブ</strong>: データ変更を自動検知</li>
          <li><strong>型安全</strong>: TypeScriptによる完全な型サポート</li>
          <li><strong>楽観的更新</strong>: 即座のUI反映</li>
          <li><strong>リアルタイム同期</strong>: マルチデバイス対応</li>
        </ul>
      </section>

      <section className="content-section">
        <h3>📚 学習内容</h3>
        <div className="learning-path">
          <div className="path-item">
            <div className="path-number">1</div>
            <div className="path-content">
              <strong>Collections</strong>
              <p>データの基本構造とCRUD操作</p>
            </div>
          </div>
          <div className="path-item">
            <div className="path-number">2</div>
            <div className="path-content">
              <strong>Queries</strong>
              <p>データ取得とフィルタリング</p>
            </div>
          </div>
          <div className="path-item">
            <div className="path-number">3</div>
            <div className="path-content">
              <strong>Mutations</strong>
              <p>データの変更とトランザクション</p>
            </div>
          </div>
          <div className="path-item">
            <div className="path-number">4</div>
            <div className="path-content">
              <strong>Relationships</strong>
              <p>コレクション間の関連付け</p>
            </div>
          </div>
          <div className="path-item">
            <div className="path-number">5</div>
            <div className="path-content">
              <strong>Optimistic Updates</strong>
              <p>即座のUI反映とロールバック</p>
            </div>
          </div>
          <div className="path-item">
            <div className="path-number">6</div>
            <div className="path-content">
              <strong>Real-time Sync</strong>
              <p>リアルタイムデータ同期</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <h3>🎯 推奨学習方法</h3>
        <ol>
          <li>左側のナビゲーションから順番にステップを進める</li>
          <li>各ステップのREADME.mdで理論を学ぶ</li>
          <li>デモコードを実行して動作を確認する</li>
          <li>演習問題に取り組む</li>
          <li>次のステップに進む</li>
        </ol>
      </section>

      <section className="content-section cta">
        <h3>さあ、始めましょう！</h3>
        <p>左側のメニューから <strong>Step 1: Collections</strong> を選択してください。</p>
      </section>
    </div>
  );
}

/**
 * Step 1 情報
 */
function Step1Info() {
  return (
    <div className="step-content">
      <h2>Step 1: Collections (コレクション)</h2>

      <section className="content-section">
        <h3>📖 学習内容</h3>
        <ul>
          <li>コレクションの概念と役割</li>
          <li>スキーマ定義と型安全性</li>
          <li>基本的なCRUD操作</li>
          <li>データバリデーション</li>
        </ul>
      </section>

      <section className="content-section">
        <h3>💻 コード例</h3>
        <pre><code>{`import { createDB } from '@tanstack/db';

const schema = {
  users: {
    id: 'string',
    name: 'string',
    email: 'string',
    role: 'string',
    createdAt: 'Date',
  }
};

const db = createDB({ schema });

// データの挿入
db.users.insert({
  id: '1',
  name: 'Alice',
  email: 'alice@example.com',
  role: 'admin',
  createdAt: new Date(),
});`}</code></pre>
      </section>

      <section className="content-section">
        <h3>🎯 演習</h3>
        <p>
          <code>hands-on/step1-collections/Step1Demo.tsx</code> を確認して、
          ユーザー管理システムの実装を学びましょう。
        </p>
      </section>

      <section className="content-section">
        <h3>📚 詳細ドキュメント</h3>
        <p>
          <a href="../hands-on/step1-collections/README.md" target="_blank">
            hands-on/step1-collections/README.md
          </a>
        </p>
      </section>
    </div>
  );
}

/**
 * Step 2 情報
 */
function Step2Info() {
  return (
    <div className="step-content">
      <h2>Step 2: Queries (クエリ)</h2>

      <section className="content-section">
        <h3>📖 学習内容</h3>
        <ul>
          <li>useQueryフックの使い方</li>
          <li>フィルタリングとソート</li>
          <li>ページネーションと検索</li>
          <li>集計クエリ</li>
        </ul>
      </section>

      <section className="content-section">
        <h3>💻 コード例</h3>
        <pre><code>{`import { useQuery } from '@tanstack/react-db';

function TaskList() {
  const tasks = useQuery({
    select: (db) =>
      db.tasks
        .where(t => t.status === 'in-progress')
        .sort((a, b) => a.priority - b.priority)
  });

  return (
    <ul>
      {tasks?.map(task => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  );
}`}</code></pre>
      </section>

      <section className="content-section">
        <h3>🎯 演習</h3>
        <p>
          <code>hands-on/step2-queries/Step2Demo.tsx</code> を確認して、
          タスク管理システムのフィルタリング機能を学びましょう。
        </p>
      </section>

      <section className="content-section">
        <h3>📚 詳細ドキュメント</h3>
        <p>
          <a href="../hands-on/step2-queries/README.md" target="_blank">
            hands-on/step2-queries/README.md
          </a>
        </p>
      </section>
    </div>
  );
}

/**
 * Step 3 情報
 */
function Step3Info() {
  return (
    <div className="step-content">
      <h2>Step 3: Mutations (ミューテーション)</h2>

      <section className="content-section">
        <h3>📖 学習内容</h3>
        <ul>
          <li>useMutationフックの使い方</li>
          <li>データの作成、更新、削除</li>
          <li>トランザクション処理</li>
          <li>エラーハンドリング</li>
        </ul>
      </section>

      <section className="content-section">
        <h3>💻 コード例</h3>
        <pre><code>{`import { useMutation } from '@tanstack/react-db';

function CreateTask() {
  const addTask = useMutation({
    mutate: (db, task: Task) => {
      db.tasks.insert(task);
    },
    onSuccess: () => {
      alert('タスクを作成しました');
    },
    onError: (error) => {
      alert('エラー: ' + error.message);
    },
  });

  return (
    <button onClick={() => addTask.mutate(newTask)}>
      タスクを追加
    </button>
  );
}`}</code></pre>
      </section>

      <section className="content-section">
        <h3>📚 詳細ドキュメント</h3>
        <p>
          <a href="../hands-on/step3-mutations/README.md" target="_blank">
            hands-on/step3-mutations/README.md
          </a>
        </p>
      </section>
    </div>
  );
}

/**
 * Step 4-6 情報（簡易版）
 */
function Step4Info() {
  return (
    <div className="step-content">
      <h2>Step 4: Relationships (リレーションシップ)</h2>
      <p>コレクション間の関連付けとJOINについて学びます。</p>
      <p>詳細: <code>hands-on/step4-relationships/README.md</code></p>
    </div>
  );
}

function Step5Info() {
  return (
    <div className="step-content">
      <h2>Step 5: Optimistic Updates (楽観的更新)</h2>
      <p>即座のUI反映とロールバック処理について学びます。</p>
      <p>詳細: <code>hands-on/step5-optimistic-updates/README.md</code></p>
    </div>
  );
}

function Step6Info() {
  return (
    <div className="step-content">
      <h2>Step 6: Real-time Sync (リアルタイム同期)</h2>
      <p>マルチデバイス同期とオフライン対応について学びます。</p>
      <p>詳細: <code>hands-on/step6-realtime-sync/README.md</code></p>
    </div>
  );
}

export default App;
