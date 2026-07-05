import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onUpdate, onDelete, disabled }) {
  if (todos.length === 0) {
    return <p className="empty-message">등록된 할일이 없습니다.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
          disabled={disabled}
        />
      ))}
    </ul>
  );
}

export default TodoList;
