import { useState } from 'react'
import { useTournament } from '../../context/TournamentContext'
import { useAuth } from '../../context/AuthContext'
import { useKitsContext } from '../../context/KitsContext'
import { computeStandings, PLAYOFF_FORMATS } from '../../utils/simulation'
import Medal from '../../components/ui/Medal'
import KitIcon from '../../components/ui/KitIcon'
import MatchDetail from '../../components/ui/MatchDetail'
import { Play, Zap, Trash2, Check, X, Plus } from 'lucide-react'
import styles from './Tournament.module.css'

const STAGE_LABELS = {
  quarterfinal: '1/4 финала',
  semifinal:    '1/2 финала',
  third_place:  'За 3-е место',
  final:        'Финал',
}

// ══════════════ РОУТЕР ══════════════
export default function TournamentPage() {
  const t = useTournament()
  const { isAdmin } = useAuth()

  if (t.loading) return <LoadingTournament />

  if (!t.tournament) {
    if (!isAdmin) return <EmptyTournament />
    return <CreateTournamentForm />
  }
  if (t.tournament.isTest && !isAdmin) return <EmptyTournament />
  if (t.tournament.stage === 'finished') return <TournamentFinished />
  if (t.tournament.stage === 'playoff') return <PlayoffView />
  return <GroupStageView />
}

function LoadingTournament() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1 className={styles.title}>текущий турнир</h1></div>
      <p className={styles.emptyMessage}>загрузка…</p>
    </div>
  )
}

function EmptyTournament() {
  return (
    <div className={styles.root}>
      <div className={styles.header}><h1 className={styles.title}>текущий турнир</h1></div>
      <p className={styles.emptyMessage}>турнир ещё не создан администратором</p>
    </div>
  )
}

// ══════════════ СОЗДАНИЕ ══════════════
function CreateTournamentForm() {
  const t = useTournament()
  const [name, setName] = useState('')
  const [selected, setSelected] = useState([])
  const [playoffFormat, setPlayoffFormat] = useState('top6')
  const [newPlayerName, setNewPlayerName] = useState('')
  const [showAddPlayer, setShowAddPlayer] = useState(false)
  const [isTest, setIsTest] = useState(false)
  const min = 8, max = 12

  const toggle = (id) => setSelected(prev =>
    prev.includes(id) ? prev.filter(p => p !== id) : prev.length < max ? [...prev, id] : prev
  )

  const handleAddPlayer = () => {
    if (!newPlayerName.trim()) return
    const p = t.addPlayer(newPlayerName)
    if (p) { setSelected(prev => prev.length < max ? [...prev, p.id] : prev); setNewPlayerName(''); setShowAddPlayer(false) }
  }

  const canCreate = selected.length >= min && selected.length <= max

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>создать турнир</h1>
        <p className={styles.sub}>от {min} до {max} участников</p>
      </div>
      <div className={styles.formCard}>
        <div className={styles.field}>
          <label className={styles.label}>название турнира</label>
          <input className={styles.input} value={name} onChange={e => setName(e.target.value)} placeholder="например, Лига 2026" />
        </div>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label className={styles.label}>участники ({selected.length}/{max})</label>
            <button className={styles.addPlayerBtn} onClick={() => setShowAddPlayer(!showAddPlayer)}>
              <Plus size={13} strokeWidth={2} /> новый игрок
            </button>
          </div>
          {showAddPlayer && (
            <div className={styles.addPlayerRow}>
              <input className={styles.input} value={newPlayerName} onChange={e => setNewPlayerName(e.target.value)}
                placeholder="имя" onKeyDown={e => e.key === 'Enter' && handleAddPlayer()} autoFocus />
              <button className={styles.confirmBtn} onClick={handleAddPlayer}><Check size={14} strokeWidth={2} /></button>
              <button className={styles.cancelIconBtn} onClick={() => setShowAddPlayer(false)}><X size={14} strokeWidth={2} /></button>
            </div>
          )}
          <div className={styles.playersGrid}>
            {t.allPlayers.map(p => (
              <button key={p.id}
                className={`${styles.playerChip} ${selected.includes(p.id) ? styles.playerChipActive : ''}`}
                onClick={() => toggle(p.id)}
              >
                <KitIcon playerId={p.id} size={20} />
                {p.name}
              </button>
            ))}
          </div>
          {selected.length < min && <p className={styles.hint}>нужно минимум {min} участников</p>}
        </div>
        <div className={styles.field}>
          <label className={styles.label}>формат плей-офф</label>
          <div className={styles.formatOptions}>
            {Object.entries(PLAYOFF_FORMATS).map(([key, fmt]) => (
              <button key={key}
                className={`${styles.formatOption} ${playoffFormat === key ? styles.formatActive : ''}`}
                onClick={() => setPlayoffFormat(key)}>{fmt.label}</button>
            ))}
          </div>
        </div>
        <label className={styles.testCheckRow}>
          <input type="checkbox" checked={isTest} onChange={e => setIsTest(e.target.checked)} className={styles.testCheckbox} />
          <span>тестовый турнир (не сохранится в истории, не виден игрокам)</span>
        </label>
        <button className={styles.createBtn} disabled={!canCreate}
          onClick={() => canCreate && t.createTournament({ name: name || 'Новый турнир', participantIds: selected, playoffFormat, isTest })}>
          создать турнир
        </button>
      </div>
    </div>
  )
}

// ══════════════ ГРУППОВОЙ ЭТАП ══════════════
function GroupStageView() {
  const t = useTournament()
  const { isAdmin } = useAuth()
  const { tournament } = t
  const [openMatch, setOpenMatch] = useState(null)

  const standings = computeStandings(tournament.participantIds, tournament.matches)
  const getName = (id) => t.allPlayers.find(p => p.id === id)?.name || '?'
  const allDone = tournament.matches.every(m => m.addedSimulated)
  const rounds = [...new Set(tournament.matches.map(m => m.round))].sort((a,b)=>a-b)
  const nextRoundNum = tournament.matches.find(m => !m.addedSimulated)?.round

  const openMatchData = openMatch ? tournament.matches.find(m => m.id === openMatch) : null

  // Определяем зоны плей-офф
  const pfSize = tournament.playoffFormat === 'classic8' ? 8 : 6
  const directSFSize = tournament.playoffFormat === 'top6' ? 2 : 0 // топ-2 сразу в полуфинал

  const getZone = (i) => {
    if (directSFSize > 0 && i < directSFSize) return 'sf' // прямо в полуфинал
    if (i < pfSize) return 'pf' // в плей-офф через 1/4
    return 'none'
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            {tournament.name}
            {tournament.isTest && <span className={styles.testBadge}>тест</span>}
          </h1>
          <p className={styles.sub}>групповой этап · {tournament.participantIds.length} участников</p>
        </div>
        {isAdmin && (
          <div className={styles.headerActions}>
            {!allDone && <button className={styles.simulateAllBtn} onClick={t.simulateAllGroup}><Zap size={14} strokeWidth={2} /> всё разом</button>}
            {allDone && <button className={styles.advanceBtn} onClick={t.advanceToPlayoff}>плей-офф →</button>}
            <button className={styles.deleteBtn} onClick={t.deleteTournament}><Trash2 size={14} strokeWidth={1.5} /></button>
          </div>
        )}
      </div>

      <div className={styles.grid2}>
        {/* Таблица с зонами */}
        <div className={styles.card}>
          <div className={styles.standLegend}>
            {directSFSize > 0 && <span className={styles.legendSF}>● полуфинал</span>}
            <span className={styles.legendPF}>● плей-офф</span>
          </div>
          <div className={styles.standHead}>
            <span className={styles.standPos}>#</span><span></span>
            <span className={styles.colPlayed}>И</span>
            <span className={styles.colWin}>В</span>
            <span className={styles.colDraw}>Н</span>
            <span className={styles.colLoss}>П</span>
            <span className={styles.colGoals}>Голы</span>
            <span className={styles.pts}>Очки</span>
          </div>
          {standings.map((row, i) => {
            const zone = getZone(i)
            return (
              <div key={row.playerId}
                className={`${styles.standRow} ${zone === 'sf' ? styles.zoneSF : zone === 'pf' ? styles.zonePF : ''}`}
              >
                {zone !== 'none' && i === directSFSize && <div className={styles.zoneDiv} />}
                <span className={styles.standPos}>{i+1}</span>
                <span className={styles.standNameCell}>
                  <KitIcon playerId={row.playerId} size={22} />
                  <span>{getName(row.playerId)}</span>
                </span>
                <span className={styles.colPlayed}>{row.played}</span>
                <span className={`${styles.win} ${styles.colWin}`}>{row.wins}</span>
                <span className={styles.colDraw}>{row.draws}</span>
                <span className={`${styles.loss} ${styles.colLoss}`}>{row.losses}</span>
                <span className={`${styles.goals} ${styles.colGoals}`}>{row.gf}:{row.ga}</span>
                <span className={styles.pts}>{row.points}</span>
              </div>
            )
          })}
        </div>

        {/* Матчи */}
        <div className={styles.card}>
          <p className={styles.cardLabel}>матчи</p>
          <div className={styles.roundsScroll}>
            {rounds.map(round => {
              const rMatches = tournament.matches.filter(m => m.round === round)
              const rDone = rMatches.every(m => m.addedSimulated)
              return (
                <div key={round} className={styles.roundGroup}>
                  <div className={styles.roundHeader}>
                    <span className={styles.roundLabel}>{round} тур</span>
                    {isAdmin && !rDone && round === nextRoundNum && (
                      <button className={styles.simRoundBtn} onClick={t.simulateNextRound}>
                        <Play size={11} strokeWidth={2} /> тур
                      </button>
                    )}
                  </div>
                  {rMatches.map(m => (
                    <MatchRowGroup key={m.id} match={m} getName={getName} t={t} isAdmin={isAdmin}
                      onOpen={() => setOpenMatch(m.id)} />
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {openMatchData && (
        <MatchDetail match={openMatchData} homeName={getName(openMatchData.home)}
          awayName={getName(openMatchData.away)} onClose={() => setOpenMatch(null)} />
      )}
    </div>
  )
}

// Исправленный MatchRowGroup — показывает счёт в реальном времени
function MatchRowGroup({ match: m, getName, t, isAdmin, onOpen }) {
  const done = m.addedSimulated
  const inProgress = !done && m.simulatedSegments > 0
  const seg = m.simulatedSegments ?? 0

  // Счёт показываем как только есть хоть один отрезок
  const showScore = done || inProgress
  const scoreLabel = showScore ? `${m.hg ?? 0} : ${m.ag ?? 0}` : '— : —'
  const nextSegLabel = seg < 9 ? `${(seg+1)*10}'` : '90+'

  return (
    <div className={styles.matchRow}>
      <span className={styles.matchHomeCell}>
        <KitIcon playerId={m.home} size={20} />
        <span className={styles.matchHome}>{getName(m.home)}</span>
      </span>
      <span
        className={`${styles.matchScore} ${inProgress ? styles.matchScoreLive : ''}`}
        onClick={(done || inProgress) ? onOpen : undefined}
        style={(done || inProgress) ? {cursor:'pointer'} : {}}
      >
        {scoreLabel}
        {inProgress && <span className={styles.liveMin}>{seg*10}'</span>}
        {done && <span className={styles.detailHint}> ↗</span>}
      </span>
      <span className={styles.matchAwayCell}>
        <span className={styles.matchAway}>{getName(m.away)}</span>
        <KitIcon playerId={m.away} size={20} />
      </span>
      {isAdmin && !done && (
        <div className={styles.matchActions}>
          <button className={styles.segBtn} onClick={() => t.simulateMatchSegment(m.id)}>
            <Play size={10} strokeWidth={2} /> {nextSegLabel}
          </button>
          <button className={styles.simBtn} onClick={() => t.simulateGroupMatch(m.id)}>
            <Zap size={10} strokeWidth={2} />
          </button>
        </div>
      )}
    </div>
  )
}

// ══════════════ ПЛЕЙ-ОФФ ══════════════
function PlayoffView() {
  const t = useTournament()
  const { isAdmin } = useAuth()
  const { tournament } = t
  const [openMatch, setOpenMatch] = useState(null)
  const getName = (id) => id ? t.allPlayers.find(p => p.id === id)?.name || '?' : null

  const allCurrentDone = tournament.playoffMatches.every(m => m.addedSimulated)
  const hasFinal = tournament.playoffMatches.some(m => m.stage === 'final')
  const openMatchData = openMatch ? tournament.playoffMatches.find(m => m.id === openMatch) : null

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>
            {tournament.name}
            {tournament.isTest && <span className={styles.testBadge}>тест</span>}
          </h1>
          <p className={styles.sub}>плей-офф</p>
        </div>
        {isAdmin && (
          <div className={styles.headerActions}>
            <button className={styles.simulateAllBtn} onClick={t.simulateAllPlayoff}><Zap size={14} strokeWidth={2} /> всё разом</button>
            <button className={styles.deleteBtn} onClick={t.deleteTournament}><Trash2 size={14} strokeWidth={1.5} /></button>
          </div>
        )}
      </div>

      <div className={styles.bracketWrap}>
        <PlayoffBracketFull tournament={tournament} getName={getName} t={t} isAdmin={isAdmin} onOpen={setOpenMatch} />
      </div>

      {isAdmin && allCurrentDone && !hasFinal && (
        <button className={styles.advanceBtn} onClick={t.advancePlayoffStage}>следующая стадия →</button>
      )}
      {isAdmin && allCurrentDone && hasFinal && (
        <button className={styles.advanceBtn} onClick={t.advancePlayoffStage}>завершить турнир →</button>
      )}

      {openMatchData && (
        <MatchDetail match={openMatchData} homeName={getName(openMatchData.home)}
          awayName={getName(openMatchData.away)} onClose={() => setOpenMatch(null)} />
      )}
    </div>
  )
}

// Сетка плей-офф со связывающими линиями
function PlayoffBracketFull({ tournament, getName, t, isAdmin, onOpen }) {
  const { bracket, playoffFormat, playoffMatches } = tournament
  const getPairMatches = (pair, stage) => playoffMatches.filter(m => m.pair === pair && m.stage === stage)
  const getQFWinner = (pair) => {
    const ms = getPairMatches(pair, 'quarterfinal')
    if (!ms.length) return null
    const w = t.getTieWinner(ms)
    return (w && w !== 'NEEDS_PENALTY') ? w : null
  }

  const sf1Ms = getPairMatches('SF1', 'semifinal')
  const sf2Ms = getPairMatches('SF2', 'semifinal')
  const finalMs = getPairMatches('FINAL', 'final')
  const thirdMs = getPairMatches('THIRD', 'third_place')
  const qfPairs = bracket?.quarterfinals?.map(qf => qf.pair) || []

  return (
    <div className={styles.bracketGrid}>
      {/* QF */}
      {qfPairs.length > 0 && (
        <div className={styles.bracketCol}>
          <p className={styles.bracketColLabel}>1/4 финала</p>
          <div className={styles.bracketTies}>
            {bracket.quarterfinals.map(qf => (
              <BracketTieBox key={qf.pair}
                matches={getPairMatches(qf.pair, 'quarterfinal')}
                homeId={qf.home} awayId={qf.away}
                getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen}
              />
            ))}
          </div>
        </div>
      )}

      {/* Линии QF→SF */}
      {qfPairs.length > 0 && (
        <BracketConnector count={qfPairs.length} />
      )}

      {/* SF */}
      <div className={styles.bracketCol}>
        <p className={styles.bracketColLabel}>1/2 финала</p>
        <div className={styles.bracketTies}>
          {/* SF1 */}
          {(() => {
            if (playoffFormat === 'top6') {
              return <BracketTieBox matches={sf1Ms} homeId={bracket.semiSeeded?.[0]} awayId={getQFWinner('QF2')} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} />
            }
            return <BracketTieBox matches={sf1Ms} homeId={getQFWinner('QF1')} awayId={getQFWinner('QF2')} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} />
          })()}
          {/* SF2 */}
          {(() => {
            if (playoffFormat === 'top6') {
              return <BracketTieBox matches={sf2Ms} homeId={bracket.semiSeeded?.[1]} awayId={getQFWinner('QF1')} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} />
            }
            return <BracketTieBox matches={sf2Ms} homeId={getQFWinner('QF3')} awayId={getQFWinner('QF4')} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} />
          })()}
        </div>
      </div>

      {/* Линии SF→Final */}
      <BracketConnector count={2} />

      {/* Финал */}
      <div className={styles.bracketCol}>
        <p className={styles.bracketColLabel}>финал</p>
        <div className={styles.bracketTies}>
          {(() => {
            const sf1w = sf1Ms.length ? (t.getTieWinner(sf1Ms) !== 'NEEDS_PENALTY' ? t.getTieWinner(sf1Ms) : null) : null
            const sf2w = sf2Ms.length ? (t.getTieWinner(sf2Ms) !== 'NEEDS_PENALTY' ? t.getTieWinner(sf2Ms) : null) : null
            return <BracketTieBox matches={finalMs} homeId={sf1w} awayId={sf2w} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} isFinal />
          })()}
        </div>
      </div>

      {/* Матч за 3-е */}
      <div className={styles.bracketCol}>
        <p className={styles.bracketColLabel}>за 3-е место</p>
        <div className={styles.bracketTies}>
          {(() => {
            const getLoser = (ms) => {
              if (!ms.length) return null
              const w = t.getTieWinner(ms)
              if (!w || w === 'NEEDS_PENALTY') return null
              return w === ms[0]?.home ? ms[0]?.away : ms[0]?.home
            }
            return <BracketTieBox matches={thirdMs} homeId={getLoser(sf1Ms)} awayId={getLoser(sf2Ms)} getName={getName} t={t} isAdmin={isAdmin} onOpen={onOpen} />
          })()}
        </div>
      </div>
    </div>
  )
}

// Компонент связывающих линий
function BracketConnector({ count }) {
  return (
    <div className={styles.bracketConnector}>
      <svg width="32" height="100%" style={{overflow:'visible'}}>
        {count === 4 && (
          <>
            <line x1="0" y1="12.5%" x2="16" y2="12.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="0" y1="37.5%" x2="16" y2="37.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="12.5%" x2="16" y2="37.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="25%" x2="32" y2="25%" stroke="var(--border)" strokeWidth="1.5" />

            <line x1="0" y1="62.5%" x2="16" y2="62.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="0" y1="87.5%" x2="16" y2="87.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="62.5%" x2="16" y2="87.5%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="75%" x2="32" y2="75%" stroke="var(--border)" strokeWidth="1.5" />
          </>
        )}
        {count === 2 && (
          <>
            <line x1="0" y1="25%" x2="16" y2="25%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="0" y1="75%" x2="16" y2="75%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="25%" x2="16" y2="75%" stroke="var(--border)" strokeWidth="1.5" />
            <line x1="16" y1="50%" x2="32" y2="50%" stroke="var(--border)" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </div>
  )
}

function BracketTieBox({ matches, homeId, awayId, getName, t, isAdmin, onOpen, isFinal }) {
  const winner = matches?.length ? t.getTieWinner(matches) : null
  const needsPen = winner === 'NEEDS_PENALTY'
  const m1 = matches?.[0]

  const totalHome = matches?.reduce((s, m) => s + (m.home === m1?.home ? (m.hg ?? 0) : (m.ag ?? 0)), 0) ?? 0
  const totalAway = matches?.reduce((s, m) => s + (m.home === m1?.home ? (m.ag ?? 0) : (m.hg ?? 0)), 0) ?? 0
  const hasScore = matches?.some(m => m.simulatedSegments > 0)

  return (
    <div className={`${styles.tieBox} ${isFinal ? styles.tieBoxFinal : ''}`}>
      <div className={`${styles.tieSlot} ${winner && winner === homeId ? styles.tieSlotWinner : winner && winner !== homeId && !needsPen ? styles.tieSlotLoser : ''}`}>
        {homeId ? (
          <>
            <KitIcon playerId={homeId} size={20} />
            <span className={styles.tieSlotName}>{getName(homeId)}</span>
            {hasScore && <span className={styles.tieSlotScore}>{totalHome}</span>}
          </>
        ) : <span className={styles.tieSlotEmpty}>–</span>}
      </div>
      <div className={`${styles.tieSlot} ${winner && winner === awayId ? styles.tieSlotWinner : winner && winner !== awayId && !needsPen ? styles.tieSlotLoser : ''}`}>
        {awayId ? (
          <>
            <KitIcon playerId={awayId} size={20} />
            <span className={styles.tieSlotName}>{getName(awayId)}</span>
            {hasScore && <span className={styles.tieSlotScore}>{totalAway}</span>}
          </>
        ) : <span className={styles.tieSlotEmpty}>–</span>}
      </div>

      {matches && matches.length > 0 && (
        <div className={styles.tieMatches}>
          {matches.map(m => {
            const inProgress = !m.addedSimulated && m.simulatedSegments > 0
            const showScore = m.addedSimulated || inProgress
            return (
              <div key={m.id} className={styles.tieMatchRow}>
                <span className={styles.tieLeg}>матч {m.leg}</span>
                <span
                  className={`${styles.tieScore} ${inProgress ? styles.matchScoreLive : ''}`}
                  onClick={showScore ? () => onOpen(m.id) : undefined}
                  style={showScore ? {cursor:'pointer'} : {}}
                >
                  {showScore ? `${m.hg ?? 0}:${m.ag ?? 0}` : '—:—'}
                  {inProgress && <span className={styles.liveMin}> {(m.simulatedSegments??0)*10}'</span>}
                  {m.addedSimulated && <span className={styles.detailHint}> ↗</span>}
                  {m.ph != null && <span className={styles.penSmall}> пен.{m.ph}:{m.pa}</span>}
                </span>
                {isAdmin && !m.addedSimulated && homeId && awayId && (
                  <div className={styles.tieActions}>
                    <button className={styles.segBtn} onClick={() => t.simulatePlayoffSegment(m.id)}>
                      <Play size={10} strokeWidth={2} /> {(m.simulatedSegments??0) < 9 ? `${((m.simulatedSegments??0)+1)*10}'` : '90+'}
                    </button>
                    <button className={styles.simBtn} onClick={() => t.simulatePlayoffMatch(m.id)}>
                      <Zap size={10} strokeWidth={2} />
                    </button>
                  </div>
                )}
              </div>
            )
          })}
          {needsPen && <p className={styles.tiePen}>нужны пенальти</p>}
        </div>
      )}
    </div>
  )
}

// ══════════════ ЗАВЕРШЁННЫЙ ТУРНИР ══════════════
function TournamentFinished() {
  const t = useTournament()
  const { isAdmin } = useAuth()
  const { tournament } = t
  const getName = (id) => t.allPlayers.find(p => p.id === id)?.name || '?'
  const { gold, silver, bronze } = tournament.results || {}

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>{tournament.name}</h1>
          <p className={styles.sub}>турнир завершён{tournament.isTest ? ' (тестовый)' : ''}</p>
        </div>
        {isAdmin && <button className={styles.deleteBtn} onClick={t.deleteTournament}><Trash2 size={14} strokeWidth={1.5} /> новый турнир</button>}
      </div>
      <div className={styles.podiumCard}>
        {gold && <div className={styles.podiumItem}><Medal type="gold" size="lg" /><span className={styles.podiumName}>{getName(gold)}</span></div>}
        {silver && <div className={styles.podiumItem}><Medal type="silver" size="lg" /><span className={styles.podiumName}>{getName(silver)}</span></div>}
        {bronze && <div className={styles.podiumItem}><Medal type="bronze" size="lg" /><span className={styles.podiumName}>{getName(bronze)}</span></div>}
      </div>
    </div>
  )
}
