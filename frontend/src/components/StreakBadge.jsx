const StreakBadge = ({ completedCount, totalCount, streakDays }) => {
  const completionRate = totalCount === 0
    ? 0
    : Math.round((completedCount / totalCount) * 100)

  return (
    <div className="streak-group">
      <span className="pill pill-streak">Streak: {streakDays} day{streakDays === 1 ? '' : 's'}</span>
      <span className="pill pill-progress">
        {completedCount}/{totalCount} Done ({completionRate}%)
      </span>
    </div>
  )
}

export default StreakBadge
