import { Routes, Route, Navigate } from 'react-router-dom'
import UsersPage from './pages/UsersPage.jsx'
import TodosPage from './pages/TodosPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<UsersPage />} />
      <Route path="/users/:userId/todos" element={<TodosPage />} />
      {}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
