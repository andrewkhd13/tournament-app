import { createContext, useContext, useEffect, useRef } from 'react'
import { PLAYERS as BASE_PLAYERS } from '../data/db'
import { useCustomPlayers } from '../hooks/useCustomPlayers'
import { useActiveTournament } from '../hooks/useActiveTournament'
import { useTournamentHistory } from '../hooks/useTournamentHistory'
import {
  simulateMatch, simulateSegment, simulateAddedTime, simulatePenalties,
  nextSegment, scoreFromEvents,
  generateRoundRobin, computeStandings, generatePlayoffBracket
} from '../utils/simulation'

const TournamentContext = createContext(null)

export function TournamentProvider({ children }) {
  const { customPlayers, addPlayer: addPlayerRemote, loading: playersLoading } = useCustomPlayers()
  const { tournament, setTournament, setTournamentQuiet, flushTournament, loading: tournamentLoading } = useActiveTournament()
  const { finishedTournaments, saveFinishedTournament } = useTournamentHistory()
  const loading = playersLoading || tournamentLoading

  // Чтобы не сохранять один и тот же завершённый турнир в историю повторно
  const savedFinishedIds = useRef(new Set())

  // Автосохранение завершённого турнира в историю (в Supabase)
  useEffect(() => {
    if (tournament?.stage === 'finished' && !tournament.isTest && !savedFinishedIds.current.has(tournament.id)) {
      savedFinishedIds.current.add(tournament.id)
      saveFinishedTournament(tournament)
    }
  }, [tournament?.stage, tournament?.id, tournament?.isTest, saveFinishedTournament])

  const allPlayers = [...BASE_PLAYERS, ...customPlayers]

  const addPlayer = async (name) => {
    return await addPlayerRemote(name)
  }

  // ── Создание турнира ──
  const createTournament = ({ name, participantIds, playoffFormat, isTest = false }) => {
    const matches = generateRoundRobin(participantIds, 1).map((m, i) => ({
      id: `g${i}`,
      stage: 'group',
      round: m.round,
      home: m.home,
      away: m.away,
      hg: null, ag: null,
      events: null,
      simulatedSegments: 0,
      addedSimulated: false,
      addedTime: null,
    }))
    setTournament({
      id: Date.now(),
      name: name || 'Новый турнир',
      participantIds,
      playoffFormat,
      stage: 'group',
      matches,
      playoffMatches: [],
      isTest,
      createdAt: new Date().toISOString(),
    })
  }

  const deleteTournament = () => setTournament(null)

  // ── Симуляция одного матча группы целиком ──
  const simulateGroupMatch = (matchId) => {
    setTournament(prev => {
      if (!prev) return prev
      return {
        ...prev,
        matches: prev.matches.map(m => {
          if (m.id !== matchId) return m
          const { hg, ag, events, addedTime } = simulateMatch()
          return { ...m, hg, ag, events, addedTime, simulatedSegments: 9, addedSimulated: true }
        })
      }
    })
  }

  // ── Симуляция одного 10-минутного отрезка ──
  const simulateMatchSegment = (matchId) => {
    const current = tournament?.matches.find(m => m.id === matchId)
    // Этот клик добавит время и завершит матч (девятый отрезок уже сыгран)
    const willFinish = !!current && (current.simulatedSegments ?? 0) >= 9 && !current.addedSimulated

    setTournamentQuiet(prev => {
      if (!prev) return prev
      return {
        ...prev,
        matches: prev.matches.map(m => {
          if (m.id !== matchId) return m
          const seg = m.simulatedSegments ?? 0
          if (seg >= 9 && m.addedSimulated) return m // уже всё сыграно

          if (seg < 9) {
            const { allEvents, hg, ag } = simulateSegment(seg, m.events || [])
            return { ...m, events: allEvents, hg, ag, simulatedSegments: seg + 1 }
          } else {
            // Добавленное время
            const { allEvents, hg, ag, addedTime } = simulateAddedTime(m.events || [])
            return { ...m, events: allEvents, hg, ag, addedSimulated: true, addedTime }
          }
        })
      }
    })

    if (willFinish) flushTournament()
  }

  // ── Симуляция следующего тура группы ──
  const simulateNextRound = () => {
    setTournament(prev => {
      if (!prev) return prev
      const pending = prev.matches.find(m => !m.addedSimulated)
      if (!pending) return prev
      const round = pending.round
      return {
        ...prev,
        matches: prev.matches.map(m => {
          if (m.round !== round || m.addedSimulated) return m
          const { hg, ag, events, addedTime } = simulateMatch()
          return { ...m, hg, ag, events, addedTime, simulatedSegments: 9, addedSimulated: true }
        })
      }
    })
  }

  // ── Симуляция всего группового этапа ──
  const simulateAllGroup = () => {
    setTournament(prev => {
      if (!prev) return prev
      return {
        ...prev,
        matches: prev.matches.map(m => {
          if (m.addedSimulated) return m
          const { hg, ag, events, addedTime } = simulateMatch()
          return { ...m, hg, ag, events, addedTime, simulatedSegments: 9, addedSimulated: true }
        })
      }
    })
  }

  // ── Переход к плей-офф ──
  const advanceToPlayoff = () => {
    setTournament(prev => {
      if (!prev || prev.stage !== 'group') return prev
      if (!prev.matches.every(m => m.addedSimulated)) return prev

      const standings = computeStandings(prev.participantIds, prev.matches)
      const size = prev.playoffFormat === 'classic8' ? 8 : 6
      const qualified = standings.slice(0, size)
      const bracket = generatePlayoffBracket(qualified, prev.playoffFormat)

      const playoffMatches = []
      bracket.quarterfinals.forEach(qf => {
        playoffMatches.push(
          { id: `${qf.pair}-1`, stage: 'quarterfinal', pair: qf.pair, leg: 1, home: qf.home, away: qf.away, hg: null, ag: null, events: null, simulatedSegments: 0, addedSimulated: false },
          { id: `${qf.pair}-2`, stage: 'quarterfinal', pair: qf.pair, leg: 2, home: qf.away, away: qf.home, hg: null, ag: null, events: null, simulatedSegments: 0, addedSimulated: false },
        )
      })

      return { ...prev, stage: 'playoff', standings, bracket, playoffMatches }
    })
  }

  // ── Победитель двухматчевой серии ──
  const getTieWinner = (pairMatches) => {
    if (!pairMatches.length || pairMatches.some(m => !m.addedSimulated)) return null
    const m1 = pairMatches[0]
    let sA = 0, sB = 0
    pairMatches.forEach(m => {
      if (m.home === m1.home) { sA += m.hg; sB += m.ag }
      else { sA += m.ag; sB += m.hg }
    })
    if (sA !== sB) return sA > sB ? m1.home : m1.away
    const pen = pairMatches.find(m => m.ph != null)
    if (!pen) return 'NEEDS_PENALTY'
    const phIsA = pen.home === m1.home
    const ph = phIsA ? pen.ph : pen.pa
    const pa = phIsA ? pen.pa : pen.ph
    return ph > pa ? m1.home : m1.away
  }

  // ── Симуляция одного матча плей-офф ──
  const simulatePlayoffMatch = (matchId) => {
    setTournament(prev => {
      if (!prev) return prev
      let playoffMatches = prev.playoffMatches.map(m => {
        if (m.id !== matchId) return m
        const { hg, ag, events, addedTime } = simulateMatch()
        return { ...m, hg, ag, events, addedTime, simulatedSegments: 9, addedSimulated: true }
      })
      playoffMatches = checkAndAddPenalties(playoffMatches, matchId)
      return { ...prev, playoffMatches }
    })
  }

  // ── Симуляция одного отрезка матча плей-офф ──
  const simulatePlayoffSegment = (matchId) => {
    const current = tournament?.playoffMatches.find(m => m.id === matchId)
    const willFinish = !!current && (current.simulatedSegments ?? 0) >= 9 && !current.addedSimulated

    setTournamentQuiet(prev => {
      if (!prev) return prev
      let playoffMatches = prev.playoffMatches.map(m => {
        if (m.id !== matchId) return m
        const seg = m.simulatedSegments ?? 0
        if (seg >= 9 && m.addedSimulated) return m
        if (seg < 9) {
          const { allEvents, hg, ag } = simulateSegment(seg, m.events || [])
          return { ...m, events: allEvents, hg, ag, simulatedSegments: seg + 1 }
        } else {
          const { allEvents, hg, ag, addedTime } = simulateAddedTime(m.events || [])
          return { ...m, events: allEvents, hg, ag, addedSimulated: true, addedTime }
        }
      })
      playoffMatches = checkAndAddPenalties(playoffMatches, matchId)
      return { ...prev, playoffMatches }
    })

    if (willFinish) flushTournament()
  }

  function checkAndAddPenalties(playoffMatches, matchId) {
    const target = playoffMatches.find(m => m.id === matchId)
    if (!target) return playoffMatches
    const pairMatches = playoffMatches.filter(m => m.pair === target.pair && m.stage === target.stage)
    const allLegsPlayed = pairMatches.every(m => m.addedSimulated)
    if (!allLegsPlayed) return playoffMatches
    const winner = getTieWinner(pairMatches)
    if (winner === 'NEEDS_PENALTY') {
      const { ph, pa, penaltyEvents } = simulatePenalties()
      return playoffMatches.map(m =>
        m.id === pairMatches[pairMatches.length - 1].id ? { ...m, ph, pa, penaltyEvents } : m
      )
    }
    return playoffMatches
  }

  // ── Продвинуть турнир: создать следующую стадию плей-офф ──
  const advancePlayoffStage = () => {
    setTournament(prev => {
      if (!prev) return prev
      return advancePlayoffStageSync(prev)
    })
  }

  function advancePlayoffStageSync(state) {
    const { bracket, playoffFormat } = state
    let pm = [...state.playoffMatches]

    const pairsByStage = (stage) => {
      const pairs = [...new Set(pm.filter(m => m.stage === stage).map(m => m.pair))]
      return pairs.map(pair => pm.filter(m => m.pair === pair && m.stage === stage))
    }

    const makeMatch = (id, stage, pair, leg, home, away) => ({
      id, stage, pair, leg, home, away,
      hg: null, ag: null, events: null,
      simulatedSegments: 0, addedSimulated: false
    })

    const qfPairs = pairsByStage('quarterfinal')
    const qfDone = qfPairs.length > 0 && qfPairs.every(p => p.every(m => m.addedSimulated) && getTieWinner(p) !== 'NEEDS_PENALTY')
    const hasSF = pm.some(m => m.stage === 'semifinal')
    const hasFinal = pm.some(m => m.stage === 'final')

    if (qfDone && !hasSF) {
      const winners = {}
      qfPairs.forEach(p => { winners[p[0].pair] = getTieWinner(p) })
      let sf1H, sf1A, sf2H, sf2A
      if (playoffFormat === 'classic8') {
        sf1H = winners['QF1']; sf1A = winners['QF2']
        sf2H = winners['QF3']; sf2A = winners['QF4']
      } else {
        const [s1, s2] = bracket.semiSeeded
        sf1H = s1; sf1A = winners['QF2']
        sf2H = s2; sf2A = winners['QF1']
      }
      pm = [...pm,
        makeMatch('SF1-1','semifinal','SF1',1,sf1H,sf1A),
        makeMatch('SF1-2','semifinal','SF1',2,sf1A,sf1H),
        makeMatch('SF2-1','semifinal','SF2',1,sf2H,sf2A),
        makeMatch('SF2-2','semifinal','SF2',2,sf2A,sf2H),
      ]
      return { ...state, playoffMatches: pm }
    }

    const sfPairs = pairsByStage('semifinal')
    const sfDone = sfPairs.length > 0 && sfPairs.every(p => p.every(m => m.addedSimulated) && getTieWinner(p) !== 'NEEDS_PENALTY')

    if (sfDone && !hasFinal) {
      const winners = {}, losers = {}
      sfPairs.forEach(p => {
        const w = getTieWinner(p)
        winners[p[0].pair] = w
        losers[p[0].pair] = w === p[0].home ? p[0].away : p[0].home
      })
      pm = [...pm,
        makeMatch('THIRD-1','third_place','THIRD',1,losers['SF1'],losers['SF2']),
        makeMatch('FINAL-1','final','FINAL',1,winners['SF1'],winners['SF2']),
      ]
      return { ...state, playoffMatches: pm }
    }

    const finalM = pm.find(m => m.stage === 'final')
    const thirdM = pm.find(m => m.stage === 'third_place')
    if (finalM?.hg != null) {
      const gold = getTieWinner([finalM])
      const silver = gold === finalM.home ? finalM.away : finalM.home
      const bronze = thirdM?.hg != null ? getTieWinner([thirdM]) : null
      return { ...state, stage: 'finished', results: { gold, silver, bronze } }
    }

    return state
  }

  // ── Симулировать всё в плей-офф разом ──
  const simulateAllPlayoff = () => {
    setTournament(prev => {
      if (!prev) return prev
      let current = prev
      for (let i = 0; i < 100; i++) {
        const pending = current.playoffMatches.find(m => !m.addedSimulated)
        if (pending) {
          let pm = current.playoffMatches.map(m => {
            if (m.id !== pending.id) return m
            const { hg, ag, events, addedTime } = simulateMatch()
            return { ...m, hg, ag, events, addedTime, simulatedSegments: 9, addedSimulated: true }
          })
          const target = pm.find(m => m.id === pending.id)
          const pairMs = pm.filter(m => m.pair === target.pair && m.stage === target.stage)
          if (pairMs.every(m => m.addedSimulated)) {
            const w = getTieWinner(pairMs)
            if (w === 'NEEDS_PENALTY') {
              const { ph, pa, penaltyEvents } = simulatePenalties()
              pm = pm.map(m => m.id === pairMs[pairMs.length-1].id ? { ...m, ph, pa, penaltyEvents } : m)
            }
          }
          current = { ...current, playoffMatches: pm }
        } else {
          const next = advancePlayoffStageSync(current)
          if (next.stage === 'finished') return next
          if (next === current) break
          current = next
        }
      }
      return current
    })
  }

  return (
    <TournamentContext.Provider value={{
      allPlayers, customPlayers, addPlayer, loading,
      finishedTournaments,
      tournament, createTournament, deleteTournament,
      simulateGroupMatch, simulateMatchSegment,
      simulateNextRound, simulateAllGroup,
      advanceToPlayoff,
      simulatePlayoffMatch, simulatePlayoffSegment,
      advancePlayoffStage, simulateAllPlayoff,
      getTieWinner,
    }}>
      {children}
    </TournamentContext.Provider>
  )
}

export const useTournament = () => useContext(TournamentContext)
