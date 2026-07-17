import { useState, useEffect, useCallback, useRef } from 'react'
import { supabase } from '../utils/supabase'

const ROW_ID = 'singleton'

// Активный турнир — одна общая строка в Supabase (active_tournament),
// видимая на всех устройствах.
export function useActiveTournament() {
  const [tournament, setTournamentState] = useState(null)
  const [loading, setLoading] = useState(true)
  const writeTimer = useRef(null)
  // JSON последних данных, которые мы САМИ отправили в Supabase — чтобы
  // отличать реальные изменения с других устройств от эха своей же записи
  const lastPushed = useRef(null)
  // Всегда содержит самое свежее состояние турнира (в отличие от React state,
  // которое обновляется асинхронно) — нужно для flushTournament()
  const tournamentRef = useRef(null)

  const applyLocal = useCallback((updater) => {
    setTournamentState(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      tournamentRef.current = next
      return next
    })
  }, [])

  const pushToSupabase = useCallback(async (value) => {
    lastPushed.current = JSON.stringify(value)
    try {
      if (value) {
        const { error } = await supabase
          .from('active_tournament')
          .upsert({ id: ROW_ID, data: value, updated_at: new Date().toISOString() })
        if (error) throw error
      } else {
        const { error } = await supabase
          .from('active_tournament')
          .delete()
          .eq('id', ROW_ID)
        if (error) throw error
      }
    } catch (err) {
      console.error('Ошибка сохранения турнира:', err)
    }
  }, [])

  const fetchTournament = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('active_tournament')
        .select('data')
        .eq('id', ROW_ID)
        .maybeSingle()

      if (error) throw error
      const value = data ? data.data : null
      tournamentRef.current = value
      setTournamentState(value)
    } catch (err) {
      console.error('Ошибка загрузки турнира:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTournament()

    const channel = supabase
      .channel('active-tournament-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'active_tournament' }, (payload) => {
        const incoming = payload.eventType === 'DELETE' ? null : (payload.new?.data ?? null)
        // Эхо нашей же собственной записи — уже применено локально, повторно применять не нужно
        if (JSON.stringify(incoming) === lastPushed.current) return
        tournamentRef.current = incoming
        setTournamentState(incoming)
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchTournament])

  // Обычное изменение — применяется локально сразу и с небольшой задержкой
  // (дебаунс) уходит в Supabase, чтобы не спамить запросами при частых кликах.
  const setTournament = useCallback((updater) => {
    applyLocal(updater)
    clearTimeout(writeTimer.current)
    writeTimer.current = setTimeout(() => pushToSupabase(tournamentRef.current), 350)
  }, [applyLocal, pushToSupabase])

  // "Тихое" изменение — применяется только локально, БЕЗ отправки в Supabase.
  // Нужно для промежуточных шагов симуляции (отдельных десятиминуток), чтобы
  // другие устройства не видели каждый отрезок матча, а только финальный результат.
  const setTournamentQuiet = useCallback((updater) => {
    applyLocal(updater)
  }, [applyLocal])

  // Немедленно (без задержки) отправить текущее состояние в Supabase.
  // Вызывается в момент, когда матч/тур завершён — чтобы результат сразу стал виден всем.
  const flushTournament = useCallback(() => {
    clearTimeout(writeTimer.current)
    pushToSupabase(tournamentRef.current)
  }, [pushToSupabase])

  return { tournament, setTournament, setTournamentQuiet, flushTournament, loading }
}
