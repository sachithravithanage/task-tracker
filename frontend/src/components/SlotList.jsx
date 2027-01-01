import SlotCard from './SlotCard'

const SlotList = ({ slots, onToggleDone }) => {
  if (slots.length === 0) {
    return <p className="empty-state">No time slots scheduled for today.</p>
  }

  return (
    <section className="slot-list" aria-label="Daily time slots">
      {slots.map((slot) => (
        <SlotCard
          key={slot.id}
          slot={slot}
          onToggleDone={onToggleDone}
        />
      ))}
    </section>
  )
}

export default SlotList
