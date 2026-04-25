import { useState, useEffect } from 'react'
import { getTasks, deleteTask, updateStatus } from '../services/api'
import { format, isPast, parseISO } from 'date-fns'
import TaskForm from './TaskForm'
import toast from 'react-hot-toast'

const COLUMNS = [
  { key: 'TODO', label: 'To Do', color: '#8888aa' },
  { key: 'IN_PROGRESS', label: 'In Progress', color: '#ffaa00' },
  { key: 'DONE', label: 'Done', color: '#00d68f' },
]

export default function Board() {
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const load = async () => {
    const { data } = await getTasks()
    setTasks(data)
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return
    await deleteTask(id)
    toast.success('Task deleted')
    load()
  }

  const handleMove = async (id, status) => {
    await updateStatus(id, status)
    load()
  }

  const getTasksForColumn = (status) => tasks.filter(t => t.status === status)

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Kanban Board</h2>
          <p>Drag tasks across stages to track progress.</p>
        </div>
        <button className="btn-add" onClick={() => { setEditTask(null); setShowForm(true) }}>
          + New Task
        </button>
      </div>

      <div className="board">
        {COLUMNS.map(col => {
          const colTasks = getTasksForColumn(col.key)
          return (
            <div className="column" key={col.key}>
              <div className="column-header">
                <span className="column-title" style={{ color: col.color }}>{col.label}</span>
                <span className="column-count">{colTasks.length}</span>
              </div>
              <div className="task-list">
                {colTasks.map(task => (
                  <div className="task-card" key={task.id}>
                    <div className="task-card-title">{task.title}</div>
                    {task.description && (
                      <div className="task-card-desc">{task.description.slice(0, 80)}{task.description.length > 80 ? '...' : ''}</div>
                    )}
                    <div className="task-card-footer">
                      <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                      {task.dueDate && (
                        <span className={`task-due ${isPast(parseISO(task.dueDate)) && task.status !== 'DONE' ? 'overdue' : ''}`}>
                          {format(parseISO(task.dueDate), 'MMM d')}
                        </span>
                      )}
                    </div>
                    <div className="status-actions">
                      {COLUMNS.filter(c => c.key !== col.key).map(c => (
                        <button key={c.key} className="btn-status" onClick={() => handleMove(task.id, c.key)}>
                          Move to {c.label}
                        </button>
                      ))}
                    </div>
                    <div className="task-actions">
                      <button className="btn-sm btn-ghost" onClick={() => { setEditTask(task); setShowForm(true) }}>
                        Edit
                      </button>
                      <button className="btn-sm btn-danger-sm" onClick={() => handleDelete(task.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                {colTasks.length === 0 && (
                  <div style={{ color: 'var(--text2)', fontSize: 13, textAlign: 'center', padding: '32px 0' }}>
                    No tasks here
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {showForm && (
        <TaskForm
          task={editTask}
          onClose={() => { setShowForm(false); setEditTask(null) }}
          onSave={() => { setShowForm(false); setEditTask(null); load() }}
        />
      )}
    </div>
  )
}
