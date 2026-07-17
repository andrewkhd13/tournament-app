import { useKitsContext } from '../../context/KitsContext'
import { KitSVG, DEFAULT_KIT } from '../kit/KitEditor'

export default function KitIcon({ playerId, size = 24 }) {
  const { getKit } = useKitsContext()
  const kit = getKit(playerId)

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        flexShrink: 0,
        background: '#f5f5f3',
        border: '1px solid #e8e8e4',
      }}
    >
      <KitSVG
        template={kit.template}
        primary={kit.primary}
        secondary={kit.secondary}
      />
    </span>
  )
}
