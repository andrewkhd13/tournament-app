import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useTournament } from '../../context/TournamentContext'
import { useSettings } from '../../context/SettingsContext'
import { useKitsContext } from '../../context/KitsContext'
import { getPlayerAllTimeStats, getPlayerAwards } from '../../data/db'
import KitEditor, { DEFAULT_KIT } from '../../components/kit/KitEditor'
import Medal from '../../components/ui/Medal'
import { Award, Calendar, TrendingUp } from 'lucide-react'
import styles from './MyClub.module.css'

export default function MyClub() {
  const { user, isAdmin } = useAuth()
  const t = useTournament()
  const { getSeasonName } = useSettings()
  const { getKit, saveKit, loading } = useKitsContext()

  const playerId = user?.playerId
  const myKit = getKit(playerId)

  const handleKitChange = (newKit) => {
    saveKit(playerId, newKit)
  }

  const allTime = getPlayerAllTimeStats(playerId)
  const awards = getPlayerAwards(playerId)

  const visibleTournament = t.tournament && (!t.tournament.isTest || isAdmin) ? t.tournament : null
  const inCurrentTournament = visibleTournament?.participantIds?.includes(playerId)
  const currentStanding = inCurrentTournament ? computeStandingFor(visibleTournament, playerId) : null
  const upcomingMatches = inCurrentTournament
    ? visibleTournament.matches.filter(m => (m.home === playerId || m.away === playerId) && !m.addedSimulated)
    : []

  const getName = (id) => t.allPlayers.find(p => p.id === id)?.name || '?'

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>мой клуб</h1>
        <p className={styles.sub}>{user?.playerName}</p>
      </div>

      <div className={styles.layout}>
        {/* Редактор формы */}
        <div className={styles.card}>
          <p className={styles.cardLabel}>игровая форма</p>
          {loading ? (
            <p style={{color:'var(--text-muted)',fontSize:'0.84rem'}}>загрузка...</p>
          ) : (
            <KitEditor value={myKit} onChange={handleKitChange} />
          )}
        </div>

        {/* Текущий турнир */}
        {visibleTournament && inCurrentTournament && (
          <div className={styles.card}>
            <p className={styles.cardLabel}>
              <Calendar size={13} strokeWidth={1.5} /> {visibleTournament.name}
            </p>
            {currentStanding && (
              <div className={styles.standingBox}>
                <span className={styles.standingPos}>#{currentStanding.pos}</span>
                <div className={styles.standingStats}>
                  <span>И {currentStanding.played}</span>
                  <span className={styles.win}>В {currentStanding.wins}</span>
                  <span>Н {currentStanding.draws}</span>
                  <span className={styles.loss}>П {currentStanding.losses}</span>
                  <span>{currentStanding.gf}:{currentStanding.ga}</span>
                </div>
              </div>
            )}
            {upcomingMatches.length > 0 && (
              <div className={styles.upcoming}>
                <p className={styles.upcomingLabel}>предстоящие матчи</p>
                {upcomingMatches.slice(0, 5).map(m => (
                  <div key={m.id} className={styles.upcomingRow}>
                    <span>тур {m.round}</span>
                    <span className={styles.upcomingVs}>
                      {getName(m.home)} — {getName(m.away)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Статистика */}
        <div className={styles.card}>
          <p className={styles.cardLabel}>
            <TrendingUp size={13} strokeWidth={1.5} /> моя статистика
          </p>
          <div className={styles.statsGrid}>
            <Stat label="матчей"    value={allTime.played} />
            <Stat label="побед"     value={allTime.wins}   color="win" />
            <Stat label="ничьих"    value={allTime.draws} />
            <Stat label="поражений" value={allTime.losses} color="loss" />
            <Stat label="голы"      value={`${allTime.gf}:${allTime.ga}`} />
            <Stat label="разница"
              value={`${allTime.gf - allTime.ga > 0 ? '+' : ''}${allTime.gf - allTime.ga}`}
              color={allTime.gf > allTime.ga ? 'win' : allTime.gf < allTime.ga ? 'loss' : ''} />
          </div>
        </div>

        {/* Зал наград */}
        <div className={`${styles.card} ${styles.cardWide}`}>
          <p className={styles.cardLabel}>
            <Award size={13} strokeWidth={1.5} /> зал наград
          </p>
          {awards.medals.length === 0 && awards.goldenBoots.length === 0 ? (
            <p className={styles.emptyAwards}>пока нет наград — покажи себя в следующем сезоне</p>
          ) : (
            <div className={styles.awardsGrid}>
              {awards.medals.map((a, i) => (
                <div key={`m${i}`} className={styles.awardCard}>
                  <Medal type={a.type} size="lg" />
                  <div>
                    <p className={styles.awardTitle}>
                      {a.type === 'gold' ? '1 место' : a.type === 'silver' ? '2 место' : '3 место'}
                    </p>
                    <p className={styles.awardSeason}>{getSeasonName(a.seasonId)}</p>
                  </div>
                </div>
              ))}
              {awards.goldenBoots.map((a, i) => (
                <div key={`b${i}`} className={styles.awardCard}>
                  <span className={styles.bootIcon}>👟</span>
                  <div>
                    <p className={styles.awardTitle}>золотая бутса · {a.goals} голов</p>
                    <p className={styles.awardSeason}>{getSeasonName(a.seasonId)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className={styles.statCard}>
      <span className={`${styles.statVal} ${color ? styles[color] : ''}`}>{value}</span>
      <span className={styles.statLbl}>{label}</span>
    </div>
  )
}

function computeStandingFor(tournament, playerId) {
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
  const sorted = Object.values(table).sort((a,b) => {
    if (b.points !== a.points) return b.points - a.points
    const diff = (b.gf-b.ga)-(a.gf-a.ga)
    if (diff !== 0) return diff
    return b.gf - a.gf
  })
  const pos = sorted.findIndex(r => r.playerId === playerId) + 1
  return { ...sorted.find(r => r.playerId === playerId), pos }
}
