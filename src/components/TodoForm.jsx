function TodoForm({ onAdd, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const input = form.elements.text;
    const text = input.value.trim();
    if (!text) return;

    onAdd(text);
    input.value = '';
    input.focus();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="text"
        className="todo-input"
        placeholder="할일을 입력하세요"
        maxLength={200}
        disabled={disabled}
        autoComplete="off"
      />
      <button type="submit" className="btn btn-primary" disabled={disabled}>
        추가
      </button>
    </form>
  );
}

export default TodoForm;
