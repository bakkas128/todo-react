import { useCallback, useEffect, useState } from 'react';
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  updateTodo,
} from './api/todos';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadTodos = useCallback(async () => {
    try {
      setError('');
      const data = await fetchTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const runAction = async (action) => {
    try {
      setBusy(true);
      setError('');
      await action();
      await loadTodos();
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setBusy(false);
    }
  };

  const handleAdd = (text) => runAction(() => createTodo(text));

  const handleToggle = (id, completed) =>
    runAction(() => updateTodo(id, { completed }));

  const handleUpdate = (id, updates) =>
    runAction(() => updateTodo(id, updates));

  const handleDelete = (id) => {
    if (!window.confirm('이 할일을 삭제하시겠습니까?')) return;
    runAction(() => deleteTodo(id));
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>할일 목록</h1>
          <p className="todo-count">
            {loading ? '불러오는 중...' : `${todos.length}개의 할일`}
          </p>
        </header>

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <TodoForm onAdd={handleAdd} disabled={busy || loading} />

        {loading ? (
          <p className="loading-message">할일 목록을 불러오는 중...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            disabled={busy}
          />
        )}
      </div>
    </div>
  );
}

export default App;
