
const PREFIX = 'todos_user_'

export function getTodos(userId) {
  const raw = localStorage.getItem(PREFIX + userId)
  if (!raw) {
    return null
  }
  return JSON.parse(raw)
}

export function setTodos(userId, todos) {
  localStorage.setItem(PREFIX + userId, JSON.stringify(todos))
}
