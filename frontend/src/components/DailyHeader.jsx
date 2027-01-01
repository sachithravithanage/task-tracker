import StreakBadge from './StreakBadge'

const DailyHeader = ({ dateLabel, completedCount, totalCount, streakDays }) => {
  const progressPercent = totalCount === 0
    ? 0
    : Math.round((completedCount / totalCount) * 100)

  return (
    <header className="daily-header">
      <div className="header-top">
        <div>
          <p className="eyebrow">Dynamic Timetable &amp; Activity Tracker</p>
          <h1>{dateLabel}</h1>
        </div>
        <StreakBadge
          completedCount={completedCount}
          totalCount={totalCount}
          streakDays={streakDays}
        />
      </div>

      <div className="progress-track" aria-label="Daily completion progress">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  )
}

export default DailyHeader
