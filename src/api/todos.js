const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/api/todos`;

async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || '요청에 실패했습니다.');
  }

  return data;
}

export async function fetchTodos() {
  const data = await apiRequest(API_BASE);
  return data.map((todo) => ({ ...todo, id: todo._id }));
}

export async function createTodo(text) {
  const todo = await apiRequest(API_BASE, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
  return { ...todo, id: todo._id };
}

export async function updateTodo(id, updates) {
  const todo = await apiRequest(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updates),
  });
  return { ...todo, id: todo._id };
}

export async function deleteTodo(id) {
  return apiRequest(`${API_BASE}/${id}`, { method: 'DELETE' });
}
