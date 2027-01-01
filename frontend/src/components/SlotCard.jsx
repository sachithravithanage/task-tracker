const CATEGORY_CLASS = {
  'AI/ML': 'cat-aiml',
  DevOps: 'cat-devops',
  FullStack: 'cat-fullstack',
  Other: 'cat-other',
}

const SlotCard = ({ slot, onToggleDone }) => {
  const isDone = slot.status === 'done'
  const categoryClass = CATEGORY_CLASS[slot.category] || 'cat-other'

  return (
    <article className={`slot-card ${isDone ? 'slot-done' : ''}`}>
      <div className="slot-time">
        <span>{slot.startTime}</span>
        <span className="time-sep">–</span>
        <span>{slot.endTime}</span>
      </div>

      <div className="slot-body">
        <div className="slot-meta">
          <span className={`category-pill ${categoryClass}`}>{slot.category}</span>
          {isDone && <span className="status-label">Completed</span>}
        </div>
        <h2 className="slot-title">{slot.title}</h2>
      </div>

      <div className="slot-actions">
        <button
          type="button"
          className={`btn-toggle ${isDone ? 'btn-done' : 'btn-pending'}`}
          onClick={() => onToggleDone(slot.id)}
        >
          {isDone ? 'Done ✓' : 'Mark as Done'}
        </button>
      </div>
    </article>
  )
}

export default SlotCard
