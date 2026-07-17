import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'

// История завершённых кастомных турниров — таблица tournament_history в Supabase.
export function useTournamentHistory() {
  const [finishedTournaments, setFinishedTournaments] = useState([])

  const fetchHistory = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('tournament_history')
        .select('data')
        .order('created_at', { ascending: true })
      if (error) throw error
      setFinishedTournaments(data.map(row => row.data))
    } catch (err) {
      console.error('Ошибка загрузки истории турниров:', err)
    }
  }, [])

  useEffect(() => {
    fetchHistory()
    const channel = supabase
      .channel('tournament-history-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tournament_history' }, () => {
        fetchHistory()
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchHistory])

  const saveFinishedTournament = useCallback(async (finishedTournament) => {
    try {
      const { error } = await supabase
        .from('tournament_history')
        .upsert({ id: finishedTournament.id, data: finishedTournament }, { onConflict: 'id' })
      if (error) throw error
    } catch (err) {
      console.error('Ошибка сохранения истории турнира:', err)
    }
  }, [])

  return { finishedTournaments, saveFinishedTournament }
}
