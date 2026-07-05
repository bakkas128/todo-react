import { useState } from 'react';

function TodoItem({ todo, onToggle, onUpdate, onDelete, disabled }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = async (e) => {
    e.preventDefault();
    const text = editText.trim();
    if (!text) return;

    await onUpdate(todo.id, { text });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const startEdit = () => {
    setEditText(todo.text);
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            maxLength={200}
            disabled={disabled}
            autoFocus
          />
          <div className="edit-actions">
            <button type="submit" className="btn btn-save" disabled={disabled}>
              저장
            </button>
            <button
              type="button"
              className="btn btn-cancel"
              onClick={handleCancel}
              disabled={disabled}
            >
              취소
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
          disabled={disabled}
        />
        <span className="checkmark" />
      </label>
      <span className="todo-text">{todo.text}</span>
      <div className="todo-actions">
        <button
          type="button"
          className="btn btn-edit"
          onClick={startEdit}
          disabled={disabled}
        >
          수정
        </button>
        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(todo.id)}
          disabled={disabled}
        >
          삭제
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
