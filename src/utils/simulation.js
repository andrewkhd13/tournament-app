// ── Константы симуляции ──
const GOAL_PROB = 0.13      // шанс забить в 10-минутный отрезок
const SEGMENTS = 9          // 9 отрезков по 10 минут = 90 мин
const ADDED_PROB = 0.04     // шанс забить в добавленную минуту (меньше)
const PENALTY_PROB = 0.50   // шанс забить пенальти

// ── Главная функция симуляции матча ──
// Возвращает { hg, ag, events }
// events: [{ minute, team: 'home'|'away', type: 'goal' }]
export function simulateMatch() {
  const events = []

  // 9 отрезков по 10 минут
  for (let seg = 0; seg < SEGMENTS; seg++) {
    const minuteStart = seg * 10

    // Хозяин
    if (Math.random() < GOAL_PROB) {
      const minute = minuteStart + Math.floor(Math.random() * 10) + 1
      events.push({ minute, team: 'home', type: 'goal' })
    }
    // Гость
    if (Math.random() < GOAL_PROB) {
      const minute = minuteStart + Math.floor(Math.random() * 10) + 1
      events.push({ minute, team: 'away', type: 'goal' })
    }
  }

  // Добавленное время: от 1 до 5 минут
  const added = Math.floor(Math.random() * 5) + 1
  for (let i = 1; i <= added; i++) {
    if (Math.random() < ADDED_PROB) {
      events.push({ minute: 90 + i, team: 'home', type: 'goal' })
    }
    if (Math.random() < ADDED_PROB) {
      events.push({ minute: 90 + i, team: 'away', type: 'goal' })
    }
  }

  // Сортируем по минуте
  events.sort((a, b) => a.minute - b.minute)

  const hg = events.filter(e => e.team === 'home').length
  const ag = events.filter(e => e.team === 'away').length

  return { hg, ag, events, addedTime: added }
}

// ── Симуляция одного 10-минутного отрезка матча ──
// segIndex: 0-8 (какой отрезок), existingEvents: уже накопленные события
export function simulateSegment(segIndex, existingEvents = []) {
  const minuteStart = segIndex * 10
  const newEvents = []

  if (Math.random() < GOAL_PROB) {
    const minute = minuteStart + Math.floor(Math.random() * 10) + 1
    newEvents.push({ minute, team: 'home', type: 'goal' })
  }
  if (Math.random() < GOAL_PROB) {
    const minute = minuteStart + Math.floor(Math.random() * 10) + 1
    newEvents.push({ minute, team: 'away', type: 'goal' })
  }

  const allEvents = [...existingEvents, ...newEvents].sort((a, b) => a.minute - b.minute)
  const hg = allEvents.filter(e => e.team === 'home').length
  const ag = allEvents.filter(e => e.team === 'away').length

  return { newEvents, allEvents, hg, ag }
}

// ── Симуляция добавленного времени ──
export function simulateAddedTime(existingEvents = []) {
  const added = Math.floor(Math.random() * 5) + 1
  const newEvents = []

  for (let i = 1; i <= added; i++) {
    if (Math.random() < ADDED_PROB) {
      newEvents.push({ minute: 90 + i, team: 'home', type: 'goal' })
    }
    if (Math.random() < ADDED_PROB) {
      newEvents.push({ minute: 90 + i, team: 'away', type: 'goal' })
    }
  }

  const allEvents = [...existingEvents, ...newEvents].sort((a, b) => a.minute - b.minute)
  const hg = allEvents.filter(e => e.team === 'home').length
  const ag = allEvents.filter(e => e.team === 'away').length

  return { newEvents, allEvents, hg, ag, addedTime: added }
}

// ── Серия пенальти с детализацией ──
// Возвращает { ph, pa, penaltyEvents: [{index, team, scored}] }
export function simulatePenalties() {
  const penaltyEvents = []
  let homeScore = 0, awayScore = 0
  let round = 0

  // 5 основных ударов
  for (let i = 0; i < 5; i++) {
    const hScored = Math.random() < PENALTY_PROB
    const aScored = Math.random() < PENALTY_PROB
    if (hScored) homeScore++
    if (aScored) awayScore++
    penaltyEvents.push({ round: i + 1, homePen: hScored, awayPen: aScored })
  }

  // Дополнительные раунды
  while (homeScore === awayScore) {
    round++
    const hScored = Math.random() < PENALTY_PROB
    const aScored = Math.random() < PENALTY_PROB
    if (hScored) homeScore++
    if (aScored) awayScore++
    penaltyEvents.push({ round: 5 + round, homePen: hScored, awayPen: aScored, extra: true })
  }

  return { ph: homeScore, pa: awayScore, penaltyEvents }
}

// ── Вычислить текущий счёт из событий ──
export function scoreFromEvents(events) {
  const hg = (events || []).filter(e => e.team === 'home').length
  const ag = (events || []).filter(e => e.team === 'away').length
  return { hg, ag }
}

// ── Определить следующий отрезок для симуляции ──
// Возвращает номер следующего отрезка (0-8) или 'added' или 'done'
export function nextSegment(match) {
  const seg = match.simulatedSegments ?? 0
  if (seg < SEGMENTS) return seg
  if (!match.addedSimulated) return 'added'
  return 'done'
}

// ── Генерация расписания кругового турнира (round-robin) ──
export function generateRoundRobin(participantIds, circles = 1) {
  const players = [...participantIds]
  const hasBye = players.length % 2 !== 0
  if (hasBye) players.push(null)

  const totalPlayers = players.length
  const roundsPerCircle = totalPlayers - 1
  const half = totalPlayers / 2
  const schedule = []
  let arr = [...players]

  for (let round = 0; round < roundsPerCircle; round++) {
    for (let i = 0; i < half; i++) {
      const home = arr[i]
      const away = arr[totalPlayers - 1 - i]
      if (home != null && away != null) {
        if (round % 2 === 0) schedule.push({ round: round + 1, home, away })
        else schedule.push({ round: round + 1, home: away, away: home })
      }
    }
    const last = arr.pop()
    arr.splice(1, 0, last)
  }

  if (circles === 2) {
    const second = schedule.map(m => ({ round: m.round + roundsPerCircle, home: m.away, away: m.home }))
    return [...schedule, ...second]
  }

  return schedule
}

// ── Таблица группового этапа ──
export function computeStandings(participantIds, matches) {
  const table = {}
  participantIds.forEach(id => {
    table[id] = { playerId: id, played: 0, wins: 0, draws: 0, losses: 0, gf: 0, ga: 0, points: 0 }
  })

  matches.forEach(m => {
    if (m.hg == null || m.ag == null) return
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

// ── Генерация сетки плей-офф ──
export function generatePlayoffBracket(standings, format) {
  const ids = standings.map(s => s.playerId)

  if (format === 'classic8') {
    const [p1, p2, p3, p4, p5, p6, p7, p8] = ids
    return {
      quarterfinals: [
        { pair: 'QF1', home: p1, away: p8 },
        { pair: 'QF2', home: p4, away: p5 },
        { pair: 'QF3', home: p3, away: p6 },
        { pair: 'QF4', home: p2, away: p7 },
      ],
      semiPairing: [['QF1', 'QF2'], ['QF3', 'QF4']],
    }
  }

  if (format === 'top6') {
    const [p1, p2, p3, p4, p5, p6] = ids
    return {
      quarterfinals: [
        { pair: 'QF1', home: p3, away: p6 },
        { pair: 'QF2', home: p4, away: p5 },
      ],
      semiSeeded: [p1, p2],
      semiPairing: 'seeded',
    }
  }

  return null
}

export const PLAYOFF_FORMATS = {
  classic8: { label: '8 участников · классика (1-8, 2-7, 3-6, 4-5)', size: 8 },
  top6: { label: '6 участников · топ-2 в полуфинал (как сезон 4)', size: 6 },
}
