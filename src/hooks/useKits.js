import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../utils/supabase'
import { DEFAULT_KIT } from '../components/kit/KitEditor'

// Загружаем все формы из Supabase
export function useKits() {
  const [kits, setKits] = useState({})
  const [loading, setLoading] = useState(true)

  const fetchKits = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('kits')
        .select('*')

      if (error) throw error

      // Преобразуем массив в объект { player_id: kit }
      const kitsMap = {}
      data.forEach(row => {
        kitsMap[row.player_id] = {
          template: row.template,
          primary: row.primary_color,
          secondary: row.secondary_color,
        }
      })
      setKits(kitsMap)
    } catch (err) {
      console.error('Ошибка загрузки форм:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchKits()

    // Подписываемся на изменения в реальном времени
    const channel = supabase
      .channel('kits-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'kits' }, () => {
        fetchKits()
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchKits])

  // Сохранить форму игрока
  const saveKit = useCallback(async (playerId, kit) => {
    try {
      const { error } = await supabase
        .from('kits')
        .upsert({
          player_id: playerId,
          template: kit.template,
          primary_color: kit.primary,
          secondary_color: kit.secondary,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'player_id' })

      if (error) throw error

      // Обновляем локально сразу для быстрого отклика
      setKits(prev => ({ ...prev, [playerId]: kit }))
    } catch (err) {
      console.error('Ошибка сохранения формы:', err)
    }
  }, [])

  const getKit = useCallback((playerId) => {
    return kits[playerId] || { ...DEFAULT_KIT }
  }, [kits])

  return { kits, loading, saveKit, getKit }
}
