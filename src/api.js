
const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchUsers() {
  const response = await fetch(`${BASE_URL}/users`)
  if (!response.ok) {
    throw new Error('Не вдалося завантажити користувачів')
  }
  return await response.json()
}

export async function fetchTodosByUser(userId) {
  const response = await fetch(`${BASE_URL}/todos?userId=${userId}`)
  if (!response.ok) {
    throw new Error('Не вдалося завантажити задачі')
  }
  return await response.json()
}
