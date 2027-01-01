import { useState } from 'react'
import DailyHeader from './components/DailyHeader'
import SlotList from './components/SlotList'
import { initialSlots } from './data/initialSlots'

const App = () => {
  const [slots, setSlots] = useState(initialSlots)

  const handleToggleDone = (slotId) => {
    setSlots((prevSlots) =>
      prevSlots.map((slot) => {
        if (slot.id !== slotId) return slot
        const nextStatus = slot.status === 'done' ? 'pending' : 'done'
        return {
          ...slot,
          status: nextStatus,
          completedAt: nextStatus === 'done' ? new Date().toISOString() : null,
        }
      })
    )
  }

  const completedCount = slots.filter((slot) => slot.status === 'done').length
  const streakDays = completedCount > 0 ? 1 : 0

  return (
    <main className="app-shell">
      <DailyHeader
        dateLabel="Thu, Jan 1, 2027"
        completedCount={completedCount}
        totalCount={slots.length}
        streakDays={streakDays}
      />
      <SlotList slots={slots} onToggleDone={handleToggleDone} />
    </main>
  )
}

export default App
