import styles from './MatchDetail.module.css'

export default function MatchDetail({ match, homeName, awayName, onClose }) {
  if (!match) return null

  const events = match.events || []
  const addedTime = match.addedTime
  const isPartial = !match.addedSimulated && match.simulatedSegments > 0

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.panel} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.teams}>
            <span className={styles.teamName}>{homeName}</span>
            <span className={styles.score}>
              {match.hg != null ? match.hg : '—'} : {match.ag != null ? match.ag : '—'}
            </span>
            <span className={styles.teamName}>{awayName}</span>
          </div>
          {addedTime != null && match.addedSimulated && (
            <p className={styles.addedTime}>+ {addedTime} мин. добавленного времени</p>
          )}
          {isPartial && (
            <p className={styles.addedTime}>идёт матч · {match.simulatedSegments * 10}'</p>
          )}
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Серия пенальти */}
        {match.ph != null && (
          <div className={styles.penaltyBlock}>
            <p className={styles.penaltyTitle}>серия пенальти — {match.ph}:{match.pa}</p>
            {match.penaltyEvents && match.penaltyEvents.length > 0 && (
              <div className={styles.penaltyRows}>
                {match.penaltyEvents.map((p, i) => (
                  <div key={i} className={styles.penaltyRow}>
                    <span className={styles.penRound}>
                      {p.extra ? `+${p.round - 5}` : p.round}
                    </span>
                    <span className={`${styles.penResult} ${p.homePen ? styles.scored : styles.missed}`}>
                      {homeName} — {p.homePen ? 'гол ✓' : 'мимо ✗'}
                    </span>
                    <span className={`${styles.penResult} ${p.awayPen ? styles.scored : styles.missed}`}>
                      {awayName} — {p.awayPen ? 'гол ✓' : 'мимо ✗'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* События матча */}
        {events.length === 0 ? (
          <p className={styles.noEvents}>{match.addedSimulated ? 'голов нет' : 'ещё не симулировано'}</p>
        ) : (
          <div className={styles.timeline}>
            {events.map((e, i) => {
              const isHome = e.team === 'home'
              const isAdded = e.minute > 90
              return (
                <div key={i} className={`${styles.event} ${isHome ? styles.eventHome : styles.eventAway}`}>
                  <span className={styles.minute}>
                    {isAdded ? `90+${e.minute - 90}'` : `${e.minute}'`}
                  </span>
                  <span className={styles.eventIcon}>⚽</span>
                  <span className={styles.eventTeam}>
                    {isHome ? homeName : awayName}
                  </span>
                </div>
              )
            })}
          </div>
        )}

        {/* Прогресс отрезков */}
        {!match.addedSimulated && (
          <div className={styles.segProgress}>
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className={`${styles.seg} ${i < (match.simulatedSegments || 0) ? styles.segDone : ''}`}>
                {(i + 1) * 10}'
              </div>
            ))}
            <div className={`${styles.seg} ${match.addedSimulated ? styles.segDone : ''}`}>90+</div>
          </div>
        )}
      </div>
    </div>
  )
}
