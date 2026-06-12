import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchUsers } from '../api.js'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  function openTodos(userId) {
    navigate(`/users/${userId}/todos`)
  }

  if (loading) {
    return <p className="info">Завантаження...</p>
  }

  if (error) {
    return <p className="info error-text">{error}</p>
  }

  return (
    <div className="container">
      <h1>Користувачі</h1>
      <ul className="users-list">
        {users.map((user) => (
          <li
            key={user.id}
            className="user-card"
            onClick={() => openTodos(user.id)}
          >
            <div className="user-name">{user.name}</div>
            <div className="user-info">Компанія: {user.company.name}</div>
            <div className="user-info">Email: {user.email}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UsersPage
