import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import { PLAYERS as BASE_PLAYERS } from '../data/db'

// Список добавленных вручную игроков — хранится в Supabase (таблица custom_players),
// чтобы быть видимым на всех устройствах, а не только в браузере, где игрока добавили.
export function useCustomPlayers() {
  const [customPlayers, setCustomPlayers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPlayers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('custom_players')
        .select('*')
        .order('id', { ascending: true })

      if (error) throw error
      setCustomPlayers(data.map(row => ({ id: row.id, name: row.name })))
    } catch (err) {
      console.error('Ошибка загрузки игроков:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPlayers()

    const channel = supabase
      .channel('custom-players-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'custom_players' }, () => {
        fetchPlayers()
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchPlayers])

  // Добавить нового игрока. Возвращает промис с созданным игроком (или null при ошибке).
  const addPlayer = useCallback(async (name) => {
    const trimmed = name.trim()
    if (!trimmed) return null

    try {
      // Пересчитываем максимальный id прямо перед вставкой, чтобы не задваивать id
      // при почти одновременном добавлении с двух устройств.
      const { data: freshRows, error: fetchError } = await supabase
        .from('custom_players')
        .select('id')
      if (fetchError) throw fetchError

      const allIds = [...BASE_PLAYERS.map(p => p.id), ...freshRows.map(r => r.id)]
      const maxId = allIds.reduce((max, id) => Math.max(max, id), 0)
      const newPlayer = { id: maxId + 1, name: trimmed }

      const { error: insertError } = await supabase
        .from('custom_players')
        .insert(newPlayer)
      if (insertError) throw insertError

      setCustomPlayers(prev => [...prev, newPlayer])
      return newPlayer
    } catch (err) {
      console.error('Ошибка добавления игрока:', err)
      return null
    }
  }, [])

  return { customPlayers, loading, addPlayer }
}
