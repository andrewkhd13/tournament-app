import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTournament } from '../../context/TournamentContext'
import { useKitsContext } from '../../context/KitsContext'
import { computeOverallRating, getPlayerAllTimeStats } from '../../data/db'
import { KitSVG } from '../../components/kit/KitEditor'
import KitIcon from '../../components/ui/KitIcon'
import Medal from '../../components/ui/Medal'
import { ChevronRight } from 'lucide-react'
import styles from './Dashboard.module.css'

function computeAllStandings(tournament) {
  const table = {}
  tournament.participantIds.forEach(id => {
    table[id] = { playerId: id, played:0, wins:0, draws:0, losses:0, gf:0, ga:0, points:0 }
  })
  tournament.matches.forEach(m => {
    if (m.hg == null) return
    const h = table[m.home], a = table[m.away]
    if (!h || !a) return
    h.played++; a.played++
    h.gf += m.hg; h.ga += m.ag
    a.gf += m.ag; a.ga += m.hg
    if (m.hg > m.ag) { h.wins++; h.points += 3; a.losses++ }
    else if (m.hg < m.ag) { a.wins++; a.points += 3; h.losses++ }
    else { h.draws++; a.draws++; h.points++; a.points++ }
  })
  return Object.values(table).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    const diff = (b.gf - b.ga) - (a.gf - a.ga)
    if (diff !== 0) return diff
    return b.gf - a.gf
  })
}

function computeStandingFor(tournament, playerId) {
  const sorted = computeAllStandings(tournament)
  const pos = sorted.findIndex(r => r.playerId === playerId) + 1
  const row = sorted.find(r => r.playerId === playerId)
  return row ? { ...row, pos } : null
}

export default function Dashboard() {
  const { user, isAdmin } = useAuth()
  const t = useTournament()
  const { getKit } = useKitsContext()

  const myKit = getKit(user?.playerId)
  const allTime = user?.playerId ? getPlayerAllTimeStats(user.playerId) : null
  const rating = computeOverallRating()
  const getName = (id) => t.allPlayers.find(p => p.id === id)?.name || '?'

  const visibleTournament = t.tournament && (!t.tournament.isTest || isAdmin) ? t.tournament : null
  const inTournament = visibleTournament?.participantIds?.includes(user?.playerId)
  const myStanding = inTournament ? computeStandingFor(visibleTournament, user.playerId) : null

  return (
    <div className={styles.root}>
      {/* Горизонтальная карточка клуба */}
      <div className={styles.clubCard}>
        <div className={styles.clubKit}>
          <KitSVG template={myKit.template} primary={myKit.primary} secondary={myKit.secondary} />
        </div>
        <div className={styles.clubMain}>
          <p className={styles.clubLabel}>мой клуб</p>
          <h2 className={styles.clubName}>{user?.playerName}</h2>
          <div className={styles.clubStats}>
            {myStanding ? (
              <>
                <span className={styles.clubStat}><span className={styles.clubStatVal}>#{myStanding.pos}</span><span className={styles.clubStatLbl}>место</span></span>
                <span className={styles.clubStatDiv} />
                <span className={styles.clubStat}><span className={`${styles.clubStatVal} ${styles.win}`}>{myStanding.wins}</span><span className={styles.clubStatLbl}>победы</span></span>
                <span className={styles.clubStat}><span className={styles.clubStatVal}>{myStanding.draws}</span><span className={styles.clubStatLbl}>ничьи</span></span>
                <span className={styles.clubStat}><span className={`${styles.clubStatVal} ${styles.loss}`}>{myStanding.losses}</span><span className={styles.clubStatLbl}>поражения</span></span>
                <span className={styles.clubStat}><span className={styles.clubStatVal}>{myStanding.gf}:{myStanding.ga}</span><span className={styles.clubStatLbl}>голы</span></span>
              </>
            ) : allTime ? (
              <>
                <span className={styles.clubStat}><span className={`${styles.clubStatVal} ${styles.win}`}>{allTime.wins}</span><span className={styles.clubStatLbl}>побед</span></span>
                <span className={styles.clubStat}><span className={styles.clubStatVal}>{allTime.draws}</span><span className={styles.clubStatLbl}>ничьих</span></span>
                <span className={styles.clubStat}><span className={`${styles.clubStatVal} ${styles.loss}`}>{allTime.losses}</span><span className={styles.clubStatLbl}>поражений</span></span>
                <span className={styles.clubStat}><span className={styles.clubStatVal}>{allTime.gf}</span><span className={styles.clubStatLbl}>голов</span></span>
              </>
            ) : null}
          </div>
        </div>
        <Link to="/my-club" className={styles.clubLink}>мой клуб <ChevronRight size={14} /></Link>
      </div>

      {/* Нижний ряд */}
      <div className={styles.bottomRow}>
        {/* Текущий турнир */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>{visibleTournament ? visibleTournament.name : 'текущий турнир'}</span>
            <Link to="/tournament" className={styles.cardLink}>открыть <ChevronRight size={13} /></Link>
          </div>
          {!visibleTournament ? (
            <p className={styles.emptyText}>турнир ещё не создан</p>
          ) : visibleTournament.stage === 'group' ? (
            <>
              <p className={styles.stageBadge}>групповой этап</p>
              <div className={styles.standHead}>
                <span>#</span><span></span><span>И</span><span>В</span><span>П</span><span>Голы</span><span>Очки</span>
              </div>
              {computeAllStandings(visibleTournament).map((row, i) => (
                <div key={row.playerId} className={styles.standRow}>
                  <span className={styles.standPos}>{i+1}</span>
                  <span className={styles.standNameCell}>
                    <KitIcon playerId={row.playerId} size={18} />
                    <span>{getName(row.playerId)}</span>
                  </span>
                  <span>{row.played}</span>
                  <span className={styles.win}>{row.wins}</span>
                  <span className={styles.loss}>{row.losses}</span>
                  <span className={styles.goalsCell}>{row.gf}:{row.ga}</span>
                  <span className={styles.pts}>{row.points}</span>
                </div>
              ))}
            </>
          ) : visibleTournament.stage === 'playoff' ? (
            <p className={styles.playoffHint}>идёт плей-офф <Link to="/tournament" className={styles.playoffLink}>смотреть сетку →</Link></p>
          ) : (
            <p className={styles.finishedHint}>турнир завершён</p>
          )}
        </div>

        {/* Общий рейтинг */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>общий рейтинг</span>
            <Link to="/history" className={styles.cardLink}>подробнее <ChevronRight size={13} /></Link>
          </div>
          <div className={styles.ratingList}>
            {rating.map((r, i) => (
              <div key={r.playerId} className={`${styles.ratingRow} ${r.playerId === user?.playerId ? styles.ratingRowMe : ''}`}>
                <span className={styles.ratingPos}>{i+1}</span>
                <span className={styles.ratingName}>{getName(r.playerId)}</span>
                <span className={styles.ratingMedals}>
                  {r.gold > 0 && <span className={styles.medalChip}><Medal type="gold" size="sm" />{r.gold}</span>}
                  {r.silver > 0 && <span className={styles.medalChip}><Medal type="silver" size="sm" />{r.silver}</span>}
                  {r.bronze > 0 && <span className={styles.medalChip}><Medal type="bronze" size="sm" />{r.bronze}</span>}
                </span>
                <span className={styles.ratingPts}>{r.points}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
