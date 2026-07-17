import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'

// Аккаунты игроков, созданные админом со страницы Players — хранятся в Supabase
// (таблица extra_users), чтобы логиниться можно было с любого устройства.
export function useExtraUsers() {
  const [extraUsers, setExtraUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('extra_users')
        .select('*')
      if (error) throw error
      setExtraUsers(data.map(row => ({
        id: row.id,
        username: row.username,
        password: row.password,
        role: row.role,
        playerId: row.player_id,
        playerName: row.player_name,
      })))
    } catch (err) {
      console.error('Ошибка загрузки аккаунтов:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
    const channel = supabase
      .channel('extra-users-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'extra_users' }, () => {
        fetchUsers()
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [fetchUsers])

  const addUser = useCallback(async (newUser) => {
    try {
      const { error } = await supabase
        .from('extra_users')
        .insert({
          id: newUser.id,
          username: newUser.username,
          password: newUser.password,
          role: newUser.role,
          player_id: newUser.playerId,
          player_name: newUser.playerName,
        })
      if (error) throw error
      setExtraUsers(prev => [...prev, newUser])
      return true
    } catch (err) {
      console.error('Ошибка создания аккаунта:', err)
      return false
    }
  }, [])

  return { extraUsers, loading, addUser }
}
