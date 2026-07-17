import { useState } from 'react'
import { SEASONS, getPlayer, computeGroupTable, getSeasonMatches, computeOverallRating, getAllTimeTopScorers, getSeasonTopScorer } from '../../data/db'
import { useAuth } from '../../context/AuthContext'
import { useSettings } from '../../context/SettingsContext'
import Medal from '../../components/ui/Medal'
import { Pencil, Check, X } from 'lucide-react'
import styles from './History.module.css'

const MEDAL_TYPES = ['gold', 'silver', 'bronze']

const STAGE_LABELS = {
  group: 'Групповой этап',
  quarterfinal: '1/4 финала',
  semifinal: '1/2 финала',
  third_place: 'Матч за 3-е место',
  final: 'Финал',
}

const STAGE_ORDER = ['group', 'quarterfinal', 'semifinal', 'third_place', 'final']

export default function History() {
  const [mainTab, setMainTab] = useState('seasons') // seasons | rating | scorers
  const [activeSeason, setActiveSeason] = useState(SEASONS[SEASONS.length - 1].id)
  const [activeTab, setActiveTab] = useState('table')
  const { isAdmin } = useAuth()
  const { getSeasonName, renameSeason } = useSettings()
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState('')

  const season = SEASONS.find(s => s.id === activeSeason)
  const table = computeGroupTable(activeSeason)
  const allMatches = getSeasonMatches(activeSeason)
  const topScorer = getSeasonTopScorer(activeSeason)
  const rating = computeOverallRating()
  const allTimeScorers = getAllTimeTopScorers()

  const playoffMatches = allMatches.filter(m => m.stage !== 'group')
  const groupMatches = allMatches.filter(m => m.stage === 'group')
  const rounds = [...new Set(groupMatches.map(m => m.round))].sort((a,b) => a-b)

  const stages = [...new Set(playoffMatches.map(m => m.stage))]
    .sort((a,b) => STAGE_ORDER.indexOf(a) - STAGE_ORDER.indexOf(b))

  const startEditName = () => {
    setNameInput(getSeasonName(season.id))
    setEditingName(true)
  }

  const saveEditName = () => {
    if (nameInput.trim()) renameSeason(season.id, nameInput.trim())
    setEditingName(false)
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>история турниров</h1>
        <p className={styles.sub}>сезоны · рейтинг · бомбардиры</p>
      </div>

      {/* Main tabs */}
      <div className={styles.mainTabs}>
        <button className={`${styles.mainTab} ${mainTab === 'seasons' ? styles.mainTabActive : ''}`} onClick={() => setMainTab('seasons')}>сезоны</button>
        <button className={`${styles.mainTab} ${mainTab === 'rating' ? styles.mainTabActive : ''}`} onClick={() => setMainTab('rating')}>общий рейтинг</button>
        <button className={`${styles.mainTab} ${mainTab === 'scorers' ? styles.mainTabActive : ''}`} onClick={() => setMainTab('scorers')}>бомбардиры</button>
      </div>

      {mainTab === 'rating' && (
        <div className={`${styles.card} fade-up`}>
          <p className={styles.ratingFormula}>
            золото 3 · серебро 2 · бронза 1 · участие 0.5 · победа 0.05 · гол 0.02
          </p>
          <div className={styles.ratingTableWrap}>
            <div className={styles.ratingHead}>
              <span>#</span><span>игрок</span><span>сезонов</span><span>медали</span><span>побед</span><span>голов</span><span>очки</span>
            </div>
            {rating.map((r, i) => (
              <div key={r.playerId} className={styles.ratingTableRow}>
                <span className={styles.pos}>{i+1}</span>
                <span className={styles.name}>{getPlayer(r.playerId)?.name}</span>
                <span className={styles.ratingSeasons}>{r.seasonsPlayed}</span>
                <span className={styles.ratingMedalsCell}>
                  {r.gold > 0 && <span className={styles.medalChip}><Medal type="gold" size="sm" />{r.gold}</span>}
                  {r.silver > 0 && <span className={styles.medalChip}><Medal type="silver" size="sm" />{r.silver}</span>}
                  {r.bronze > 0 && <span className={styles.medalChip}><Medal type="bronze" size="sm" />{r.bronze}</span>}
                </span>
                <span>{r.wins}</span>
                <span>{r.goals}</span>
                <span className={styles.pts}>{r.points}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {mainTab === 'scorers' && (
        <div className={`${styles.card} fade-up`}>
          <div className={styles.scorersTable}>
            {allTimeScorers.slice(0, 15).map((s, i) => (
              <div key={s.playerId} className={styles.scorerRow}>
                <span className={styles.pos}>{i+1}</span>
                <span className={styles.name}>{getPlayer(s.playerId)?.name}</span>
                <span className={styles.scorerGoals}>{s.goals} голов</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {mainTab === 'seasons' && (
        <>
      {/* Season tabs */}
      <div className={styles.seasonTabs}>
        {SEASONS.map(s => (
          <button
            key={s.id}
            className={`${styles.seasonTab} ${activeSeason === s.id ? styles.active : ''}`}
            onClick={() => { setActiveSeason(s.id); setActiveTab('table') }}
          >
            {getSeasonName(s.id)}
          </button>
        ))}
      </div>

      {/* Season info */}
      <div className={styles.seasonInfo}>
        <div className={styles.seasonMeta}>
          {editingName ? (
            <div className={styles.nameEditRow}>
              <input
                className={styles.nameInput}
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && saveEditName()}
                autoFocus
              />
              <button className={styles.nameConfirm} onClick={saveEditName}><Check size={14} strokeWidth={2} /></button>
              <button className={styles.nameCancel} onClick={() => setEditingName(false)}><X size={14} strokeWidth={2} /></button>
            </div>
          ) : (
            <div className={styles.nameDisplayRow}>
              <h2 className={styles.seasonName}>{getSeasonName(season.id)}</h2>
              {isAdmin && (
                <button className={styles.nameEditBtn} onClick={startEditName}>
                  <Pencil size={12} strokeWidth={1.5} />
                </button>
              )}
            </div>
          )}
          <p className={styles.seasonFormat}>{season.format}</p>
          {topScorer && (
            <p className={styles.topScorerLine}>
              👟 золотая бутса: {getPlayer(topScorer.playerId)?.name} ({topScorer.goals} голов)
            </p>
          )}
        </div>
        <div className={styles.medals}>
          {[season.gold, season.silver, season.bronze].map((pid, i) => (
            <div key={i} className={styles.medal}>
              <Medal type={MEDAL_TYPES[i]} size="lg" />
              <span className={styles.medalName}>{getPlayer(pid)?.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'table' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('table')}
        >таблица</button>
        <button
          className={`${styles.tab} ${activeTab === 'matches' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('matches')}
        >матчи</button>
        {playoffMatches.length > 0 && (
          <button
            className={`${styles.tab} ${activeTab === 'playoff' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('playoff')}
          >плей-офф</button>
        )}
      </div>

      {/* Table */}
      {activeTab === 'table' && (
        <div className={`${styles.card} fade-up`}>
          <div className={styles.tableWrap}>
            <div className={styles.tableHead}>
              <span>#</span>
              <span>игрок</span>
              <span>И</span>
              <span>В</span>
              <span>Н</span>
              <span>П</span>
              <span>Голы</span>
              <span>+/-</span>
              <span>Очки</span>
            </div>
            {table.map((row, i) => {
              const diff = row.gf - row.ga
              const isGold = season.gold === row.playerId
              const isSilver = season.silver === row.playerId
              const isBronze = season.bronze === row.playerId
              return (
                <div key={row.playerId}
                  className={`${styles.tableRow} ${isGold ? styles.gold : isSilver ? styles.silver : isBronze ? styles.bronze : ''}`}
                >
                  <span className={styles.pos}>{i + 1}</span>
                  <span className={styles.name}>
                    {isGold && <Medal type="gold" />}
                    {isSilver && <Medal type="silver" />}
                    {isBronze && <Medal type="bronze" />}
                    {getPlayer(row.playerId)?.name}
                  </span>
                  <span>{row.played}</span>
                  <span className={styles.winCell}>{row.wins}</span>
                  <span className={styles.drawCell}>{row.draws}</span>
                  <span className={styles.lossCell}>{row.losses}</span>
                  <span className={styles.goalsCell}>{row.gf}:{row.ga}</span>
                  <span className={diff > 0 ? styles.pos_diff : diff < 0 ? styles.neg_diff : ''}>
                    {diff > 0 ? '+' : ''}{diff}
                  </span>
                  <span className={styles.pts}>{row.points}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Group matches */}
      {activeTab === 'matches' && (
        <div className={`fade-up`}>
          {rounds.map(round => {
            const roundMatches = groupMatches.filter(m => m.round === round)
            return (
              <div key={round} className={styles.roundBlock}>
                <p className={styles.roundLabel}>{round} тур</p>
                <div className={styles.matchList}>
                  {roundMatches.map(m => (
                    <MatchRow key={m.id} match={m} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Playoff bracket */}
      {activeTab === 'playoff' && (
        <div className={`fade-up`}>
          <PlayoffBracket stages={stages} playoffMatches={playoffMatches} />
        </div>
      )}
      </>
      )}
    </div>
  )
}

function PlayoffBracket({ stages, playoffMatches }) {
  const thirdPlace = playoffMatches.find(m => m.stage === 'third_place')
  const bracketStages = stages.filter(s => s !== 'third_place')

  return (
    <div className={styles.bracket}>
      <div className={styles.bracketColumns}>
        {bracketStages.map(stage => {
          const stageMatches = playoffMatches.filter(m => m.stage === stage)
          const rounds = [...new Set(stageMatches.map(m => m.round))].sort((a,b)=>a-b)
          return (
            <div key={stage} className={styles.bracketColumn}>
              <p className={styles.bracketStageLabel}>{STAGE_LABELS[stage]}</p>
              <div className={styles.bracketTies}>
                {rounds.map(round => {
                  const tieMatches = stageMatches.filter(m => m.round === round)
                  return <BracketTie key={round} matches={tieMatches} />
                })}
              </div>
            </div>
          )
        })}
      </div>

      {thirdPlace && (
        <div className={styles.thirdPlaceBlock}>
          <p className={styles.bracketStageLabel}>{STAGE_LABELS.third_place}</p>
          <BracketTie matches={[thirdPlace]} />
        </div>
      )}
    </div>
  )
}

function BracketTie({ matches }) {
  // Группируем результаты двух матчей одной пары (если их 2)
  const m1 = matches[0]
  const m2 = matches[1]

  // Определяем участников пары (могут меняться домашний/гостевой между матчами)
  const playerA = getPlayer(m1.home)?.name
  const playerB = getPlayer(m1.away)?.name

  let scoreA = m1.hg, scoreB = m1.ag
  if (m2) {
    // во втором матче считаем относительно той же пары A/B
    if (m2.home === m1.home) { scoreA += m2.hg; scoreB += m2.ag }
    else { scoreA += m2.ag; scoreB += m2.hg }
  }

  // Победитель по пенальти учитываем по последнему матчу с пенальти
  const penaltyMatch = matches.find(m => m.ph != null)
  let winnerIsA = scoreA > scoreB
  let penaltyLabel = null
  if (scoreA === scoreB && penaltyMatch) {
    const pHomeIsA = penaltyMatch.home === m1.home
    const pA = pHomeIsA ? penaltyMatch.ph : penaltyMatch.pa
    const pB = pHomeIsA ? penaltyMatch.pa : penaltyMatch.ph
    winnerIsA = pA > pB
    penaltyLabel = `пен. ${pA}:${pB}`
  }

  return (
    <div className={styles.tie}>
      <div className={`${styles.tieRow} ${winnerIsA ? styles.tieWinner : ''}`}>
        <span className={styles.tieName}>{playerA}</span>
        <span className={styles.tieScore}>{scoreA}</span>
      </div>
      <div className={`${styles.tieRow} ${!winnerIsA ? styles.tieWinner : ''}`}>
        <span className={styles.tieName}>{playerB}</span>
        <span className={styles.tieScore}>{scoreB}</span>
      </div>
      {penaltyLabel && <p className={styles.tiePenalty}>{penaltyLabel}</p>}
      {matches.length > 1 && (
        <p className={styles.tieSub}>
          {matches.map((m, i) => `${m.hg}:${m.ag}`).join(' · ')}
        </p>
      )}
    </div>
  )
}

function MatchRow({ match: m, showPenalty }) {
  const home = getPlayer(m.home)?.name
  const away = getPlayer(m.away)?.name
  const homeWin = m.hg > m.ag || (m.ph && m.ph > m.pa)
  const awayWin = m.ag > m.hg || (m.pa && m.pa > m.ph)

  return (
    <div className={styles.matchRow}>
      <span className={`${styles.matchTeam} ${styles.matchHome} ${homeWin ? styles.matchWinner : ''}`}>
        {home}
      </span>
      <div className={styles.matchScore}>
        <span className={homeWin ? styles.scoreWin : awayWin ? styles.scoreLose : ''}>
          {m.hg}
        </span>
        <span className={styles.scoreSep}>:</span>
        <span className={awayWin ? styles.scoreWin : homeWin ? styles.scoreLose : ''}>
          {m.ag}
        </span>
        {showPenalty && m.ph != null && (
          <span className={styles.penalty}>({m.ph}:{m.pa})</span>
        )}
      </div>
      <span className={`${styles.matchTeam} ${styles.matchAway} ${awayWin ? styles.matchWinner : ''}`}>
        {away}
      </span>
    </div>
  )
}
