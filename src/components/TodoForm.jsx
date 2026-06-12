import { useState } from 'react'

function TodoForm({ todo, onSave, onCancel }) {

  const [title, setTitle] = useState(todo ? todo.title : '')
  const [completed, setCompleted] = useState(todo ? todo.completed : false)
  const [titleError, setTitleError] = useState('')

  function handleSave() {
    if (title.trim() === '') {
      setTitleError('Поле обовʼязкове для заповнення')
      return
    }

    onSave({
      title: title.trim(),
      completed: completed,
    })
  }

  return (
    <div className="form-overlay">
      <div className="form-box">
        <h2>{todo ? 'Редагувати задачу' : 'Додати задачу'}</h2>

        <div className="form-field">
          <label>Назва задачі</label>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value)
              setTitleError('')
            }}
          />
          {titleError && <span className="field-error">{titleError}</span>}
        </div>

        <div className="form-field">
          <label>Статус виконання</label>
          <select
            value={completed ? 'true' : 'false'}
            onChange={(e) => setCompleted(e.target.value === 'true')}
          >
            <option value="false">Не виконано</option>
            <option value="true">Виконано</option>
          </select>
        </div>

        <div className="form-buttons">
          <button className="btn btn-save" onClick={handleSave}>
            Зберегти
          </button>
          <button className="btn btn-cancel" onClick={onCancel}>
            Відміна
          </button>
        </div>
      </div>
    </div>
  )
}

export default TodoForm
