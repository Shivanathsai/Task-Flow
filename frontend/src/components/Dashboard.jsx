import { useState, useEffect } from 'react'
import { getStats, getTasks } from '../services/api'
import { format, isPast } from 'date-fns'
import TaskForm from './TaskForm'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [tasks, setTasks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const name = localStorage.getItem('name') || 'there'

  const load = async () => {
    const [s, t] = await Promise.all([getStats(), getTasks()])
    setStats(s.data)
    setTasks(t.data.slice(0, 5))
  }

  useEffect(() => { load() }, [])

  const statCards = stats ? [
    { label: 'Total Tasks', value: stats.total, color: '#6c63ff' },
    { label: 'To Do', value: stats.todo, color: '#8888aa' },
    { label: 'In Progress', value: stats.inProgress, color: '#ffaa00' },
    { label: 'Completed', value: stats.done, color: '#00d68f' },
    { label: 'Overdue', value: stats.overdue, color: '#ff4d4d' },
    { label: 'High Priority', value: stats.highPriority, color: '#ff6584' },
  ] : []

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Good morning, {name} 👋</h2>
          <p>Here's what's happening with your tasks today.</p>
        </div>
        <button className="btn-add" onClick={() => setShowForm(true)}>+ New Task</button>
      </div>

      <div className="stats-grid">
        {statCards.map(s => (
          <div className="stat-card" key={s.label} style={{ '--accent-color': s.color }}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{ fontFamily: 'Syne', fontSize: 18, marginBottom: 16 }}>Recent Tasks</h3>
        {tasks.length === 0 ? (
          <div style={{ color: 'var(--text2)', fontSize: 14, padding: '40px 0', textAlign: 'center' }}>
            No tasks yet. Create your first task!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tasks.map(task => (
              <div key={task.id} style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{task.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4 }}>
                    Assigned to {task.assignedTo}
                    {task.dueDate && ` · Due ${format(new Date(task.dueDate), 'MMM d')}`}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  <span style={{
                    fontSize: 12,
                    padding: '3px 10px',
                    borderRadius: 6,
                    background: 'var(--surface2)',
                    color: 'var(--text2)'
                  }}>{task.status.replace('_', ' ')}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm onClose={() => setShowForm(false)} onSave={() => { setShowForm(false); load() }} />
      )}
    </div>
  )
}
