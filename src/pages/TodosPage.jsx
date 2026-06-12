import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchTodosByUser } from '../api.js'
import { getTodos, setTodos } from '../storage.js'
import TodoForm from '../components/TodoForm.jsx'

function TodosPage() {
  const { userId } = useParams()
  const navigate = useNavigate()

  const [todos, setTodosState] = useState([])
  const [loading, setLoading] = useState(true)


  const [showForm, setShowForm] = useState(false)

  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    const saved = getTodos(userId)

    if (saved) {

      setTodosState(saved)
      setLoading(false)
    } else {
      fetchTodosByUser(userId)
        .then((data) => {
          setTodosState(data)
          setTodos(userId, data)
          setLoading(false)
        })
        .catch((err) => {
          alert(err.message)
          setLoading(false)
        })
    }
  }, [userId])

  function updateTodos(newTodos) {
    setTodosState(newTodos)
    setTodos(userId, newTodos)
  }

  function handleAdd() {
    setEditingTodo(null)
    setShowForm(true)
  }

  function handleEdit(todo) {
    setEditingTodo(todo)
    setShowForm(true)
  }

  function handleDelete(todoId) {
    setTimeout(() => {
      const newTodos = todos.filter((t) => t.id !== todoId)
      updateTodos(newTodos)
      alert('Задачу видалено')
    }, 1000)
  }

  function handleSave(formData) {
    setTimeout(() => {
      try {
        let newTodos

        if (editingTodo) {
          newTodos = todos.map((t) =>
            t.id === editingTodo.id
              ? { ...t, title: formData.title, completed: formData.completed }
              : t
          )
        } else {
          const newTodo = {
            userId: Number(userId),
            id: Date.now(),
            title: formData.title,
            completed: formData.completed,
          }
          newTodos = [...todos, newTodo]
        }

        updateTodos(newTodos)
        setShowForm(false)
        setEditingTodo(null)
        alert('Дані збережено')
      } catch (err) {
        alert('Помилка збереження: ' + err.message)
      }
    }, 1000)
  }

  function handleCancel() {
    setShowForm(false)
    setEditingTodo(null)
  }

  if (loading) {
    return <p className="info">Завантаження...</p>
  }

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate('/')}>
        ← До користувачів
      </button>

      <h1>Задачі користувача #{userId}</h1>

      <button className="btn btn-add" onClick={handleAdd}>
        Додати
      </button>

      <ul className="todos-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-card">
            <div className="todo-text">
              <span className="todo-title">{todo.title}</span>
              <span className={todo.completed ? 'status done' : 'status'}>
                {todo.completed ? 'Виконано' : 'Не виконано'}
              </span>
            </div>
            <div className="todo-buttons">
              <button className="btn btn-edit" onClick={() => handleEdit(todo)}>
                Редагувати
              </button>
              <button
                className="btn btn-delete"
                onClick={() => handleDelete(todo.id)}
              >
                Видалити
              </button>
            </div>
          </li>
        ))}
      </ul>

      {todos.length === 0 && <p className="info">Задач поки немає</p>}

      {showForm && (
        <TodoForm
          todo={editingTodo}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}

export default TodosPage
