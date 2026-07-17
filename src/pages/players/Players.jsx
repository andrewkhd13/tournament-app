import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PLAYERS, getPlayerAllTimeStats, computeOverallRating } from '../../data/db'
import { KitSVG } from '../../components/kit/KitEditor'
import { useKitsContext } from '../../context/KitsContext'
import { useAuth } from '../../context/AuthContext'
import { useTournament } from '../../context/TournamentContext'
import Medal from '../../components/ui/Medal'
import { Plus, X, Check } from 'lucide-react'
import styles from './Players.module.css'

export default function Players() {
  const navigate = useNavigate()
  const { getKit } = useKitsContext()
  const { isAdmin, createPlayerAccount } = useAuth()
  const t = useTournament()
  const rating = computeOverallRating()

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', username: '', password: '1234' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const allPlayers = t.allPlayers
  const getRating = (id) => rating.find(r => r.playerId === id)
  const getMedalType = (id) => {
    const r = getRating(id)
    if (!r) return null
    if (r.gold > 0) return 'gold'
    if (r.silver > 0) return 'silver'
    if (r.bronze > 0) return 'bronze'
    return null
  }

  const [creating, setCreating] = useState(false)

  const handleCreate = async () => {
    if (!form.name.trim() || !form.username.trim()) {
      setError('Заполни имя и логин'); return
    }
    setCreating(true)
    setError('')

    // Добавляем игрока в TournamentContext (custom_players в Supabase)
    const newPlayer = await t.addPlayer(form.name.trim())
    if (!newPlayer) {
      setError('Ошибка создания игрока'); setCreating(false); return
    }

    // Создаём аккаунт (extra_users в Supabase)
    const result = await createPlayerAccount({
      playerName: newPlayer.name,
      playerId: newPlayer.id,
      username: form.username.trim().toLowerCase(),
      password: form.password || '1234',
    })

    setCreating(false)

    if (!result.ok) {
      setError(result.error); return
    }

    setSuccess(`Игрок ${newPlayer.name} создан! Логин: ${form.username}, Пароль: ${form.password || '1234'}`)
    setForm({ name: '', username: '', password: '1234' })
    setTimeout(() => { setShowForm(false); setSuccess('') }, 4000)
  }

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>игроки</h1>
          <p className={styles.sub}>{allPlayers.length} участников за всё время</p>
        </div>
        {isAdmin && (
          <button className={styles.addBtn} onClick={() => { setShowForm(!showForm); setError(''); setSuccess('') }}>
            <Plus size={15} strokeWidth={2} /> добавить игрока
          </button>
        )}
      </div>

      {/* Форма создания */}
      {showForm && (
        <div className={styles.createForm}>
          <h3 className={styles.createTitle}>новый игрок</h3>
          <div className={styles.createFields}>
            <div className={styles.createField}>
              <label className={styles.createLabel}>имя</label>
              <input className={styles.createInput} value={form.name}
                onChange={e => setForm(f => ({...f, name: e.target.value}))}
                placeholder="Имя Фамилия" />
            </div>
            <div className={styles.createField}>
              <label className={styles.createLabel}>логин</label>
              <input className={styles.createInput} value={form.username}
                onChange={e => setForm(f => ({...f, username: e.target.value}))}
                placeholder="username" />
            </div>
            <div className={styles.createField}>
              <label className={styles.createLabel}>пароль</label>
              <input className={styles.createInput} value={form.password}
                onChange={e => setForm(f => ({...f, password: e.target.value}))}
                placeholder="1234" />
            </div>
          </div>
          {error && <p className={styles.createError}>{error}</p>}
          {success && <p className={styles.createSuccess}>{success}</p>}
          <div className={styles.createActions}>
            <button className={styles.createBtn} onClick={handleCreate} disabled={creating}>
              <Check size={14} strokeWidth={2} /> {creating ? 'создаю…' : 'создать'}
            </button>
            <button className={styles.cancelBtn} onClick={() => { setShowForm(false); setError(''); setSuccess('') }}>
              <X size={14} strokeWidth={2} /> отмена
            </button>
          </div>
        </div>
      )}

      <div className={styles.grid}>
        {allPlayers.map(player => {
          const kit = getKit(player.id)
          const stats = getPlayerAllTimeStats(player.id)
          const r = getRating(player.id)
          const medalType = getMedalType(player.id)

          return (
            <button key={player.id} className={styles.card} onClick={() => navigate(`/players/${player.id}`)}>
              <div className={styles.cardTop}>
                <div className={styles.kitPreview}>
                  <KitSVG template={kit.template} primary={kit.primary} secondary={kit.secondary} />
                </div>
                <div className={styles.playerInfo}>
                  <h3 className={styles.playerName}>
                    {medalType && <Medal type={medalType} />}
                    {player.name}
                  </h3>
                  <div className={styles.playerMeta}>
                    <span className={styles.metaItem}>{r?.seasonsPlayed || 0} сезонов</span>
                    {r && <span className={styles.metaItem}>{r.points} очков</span>}
                  </div>
                  {stats.played > 0 && (
                    <div className={styles.miniStats}>
                      <span className={styles.miniStat}><span className={styles.miniVal}>{stats.wins}</span><span className={styles.miniLbl}>победы</span></span>
                      <span className={styles.miniStat}><span className={styles.miniVal}>{stats.draws}</span><span className={styles.miniLbl}>ничьи</span></span>
                      <span className={styles.miniStat}><span className={styles.miniVal}>{stats.losses}</span><span className={styles.miniLbl}>поражения</span></span>
                      <span className={styles.miniStat}><span className={styles.miniVal}>{stats.gf}</span><span className={styles.miniLbl}>голы</span></span>
                    </div>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
