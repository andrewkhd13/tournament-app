import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PLAYERS, SEASONS, getPlayer, getPlayerAllTimeStats, getH2H, getSeasonMatches, computeGroupTable, getPlayerAwards } from '../../data/db'
import { useSettings } from '../../context/SettingsContext'
import Medal from '../../components/ui/Medal'
import { ArrowLeft, Award } from 'lucide-react'
import styles from './PlayerDetail.module.css'

export default function PlayerDetail() {
  const { playerId } = useParams()
  const navigate = useNavigate()
  const { getSeasonName } = useSettings()
  const id = Number(playerId)
  const [h2hTarget, setH2hTarget] = useState(null)

  const player = getPlayer(id)
  const allTime = getPlayerAllTimeStats(id)
  const awards = getPlayerAwards(id)

  const seasonStats = SEASONS.map(s => {
    if (!s.participants.includes(id)) return null
    const matches = getSeasonMatches(s.id, 'group').filter(m => m.home === id || m.away === id)
    let w=0, d=0, l=0, gf=0, ga=0
    matches.forEach(m => {
      const myG = m.home === id ? m.hg : m.ag
      const oppG = m.home === id ? m.ag : m.hg
      gf += myG; ga += oppG
      if (myG > oppG) w++
      else if (myG === oppG) d++
      else l++
    })
    const table = computeGroupTable(s.id)
    const pos = table.findIndex(r => r.playerId === id) + 1
    const medalType = s.gold === id ? 'gold' : s.silver === id ? 'silver' : s.bronze === id ? 'bronze' : null
    return { season: s, w, d, l, gf, ga, pos, medalType }
  }).filter(Boolean)

  const h2hData = h2hTarget ? getH2H(id, h2hTarget) : null
  const opponents = PLAYERS.filter(p => p.id !== id && getH2H(id, p.id).matches.length > 0)

  if (!player) return null

  return (
    <div className={styles.root}>
      <button className={styles.backBtn} onClick={() => navigate('/players')}>
        <ArrowLeft size={14} strokeWidth={1.5} /> назад к игрокам
      </button>

      <div className={styles.playerHeader}>
        <div className={styles.playerAvatar}>{player.name[0]}</div>
        <div>
          <h1 className={styles.playerName}>{player.name}</h1>
          <p className={styles.playerSub}>{seasonStats.length} сезонов сыграно</p>
        </div>
      </div>

      {/* Награды */}
      {(awards.medals.length > 0 || awards.goldenBoots.length > 0) && (
        <div className={styles.block}>
          <p className={styles.blockLabel}><Award size={13} strokeWidth={1.5} /> награды</p>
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
        </div>
      )}

      {/* Общая статистика */}
      <div className={styles.statsGrid}>
        <StatCard label="матчей" value={allTime.played} />
        <StatCard label="побед" value={allTime.wins} color="win" />
        <StatCard label="ничьих" value={allTime.draws} color="draw" />
        <StatCard label="поражений" value={allTime.losses} color="loss" />
        <StatCard label="голы" value={`${allTime.gf}:${allTime.ga}`} />
        <StatCard label="разница" value={`${allTime.gf - allTime.ga > 0 ? '+' : ''}${allTime.gf - allTime.ga}`}
          color={allTime.gf > allTime.ga ? 'win' : allTime.gf < allTime.ga ? 'loss' : 'draw'} />
      </div>

      {/* По сезонам */}
      <div className={styles.block}>
        <p className={styles.blockLabel}>по сезонам</p>
        <div className={styles.seasonTable}>
          {seasonStats.map(s => (
            <div key={s.season.id} className={styles.seasonRow}>
              <span className={styles.seasonRowName}>{getSeasonName(s.season.id)}</span>
              {s.medalType && <Medal type={s.medalType} />}
              <span className={styles.seasonRowPos}>#{s.pos}</span>
              <span className={styles.seasonRowStat}>В{s.w} Н{s.d} П{s.l}</span>
              <span className={styles.seasonRowGoals}>{s.gf}:{s.ga}</span>
            </div>
          ))}
        </div>
      </div>

      {/* H2H */}
      <div className={styles.block}>
        <p className={styles.blockLabel}>история встреч</p>
        <div className={styles.h2hSelect}>
          {opponents.map(opp => (
            <button
              key={opp.id}
              className={`${styles.oppBtn} ${h2hTarget === opp.id ? styles.oppBtnActive : ''}`}
              onClick={() => setH2hTarget(opp.id)}
            >
              {opp.name}
            </button>
          ))}
        </div>

        {h2hData && h2hTarget && (
          <div className={styles.h2hResult}>
            <div className={styles.h2hPlayers}>
              <span className={styles.h2hPlayer}>{player.name}</span>
              <span className={styles.h2hVs}>vs</span>
              <span className={styles.h2hPlayer}>{getPlayer(h2hTarget)?.name}</span>
            </div>
            <div className={styles.h2hStats}>
              <div className={`${styles.h2hStat} ${styles.win}`}>
                <span className={styles.h2hVal}>{h2hData.wins}</span>
                <span className={styles.h2hLbl}>победы</span>
              </div>
              <div className={`${styles.h2hStat} ${styles.draw}`}>
                <span className={styles.h2hVal}>{h2hData.draws}</span>
                <span className={styles.h2hLbl}>ничьи</span>
              </div>
              <div className={`${styles.h2hStat} ${styles.loss}`}>
                <span className={styles.h2hVal}>{h2hData.losses}</span>
                <span className={styles.h2hLbl}>поражения</span>
              </div>
              <div className={styles.h2hStat}>
                <span className={styles.h2hVal}>{h2hData.gf}:{h2hData.ga}</span>
                <span className={styles.h2hLbl}>голы</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div className={styles.statCard}>
      <span className={`${styles.statVal} ${color ? styles[color] : ''}`}>{value}</span>
      <span className={styles.statLbl}>{label}</span>
    </div>
  )
}
