import styles from './KitEditor.module.css'

const TEMPLATES = [
  { id: 'classic',   label: 'классика' },
  { id: 'stripes',   label: 'полосы' },
  { id: 'diagonal',  label: 'диагональ' },
  { id: 'split',     label: 'половины' },
  { id: 'chevron',   label: 'шеврон' },
  { id: 'lightning', label: 'молния' },
  { id: 'checkers',  label: 'клетка' },
  { id: 'pinstripe', label: 'линия' },
  { id: 'cross',     label: 'крест' },
  { id: 'sleeves',   label: 'рукава' },
]

const SHIRT   = "M30 40 L20 55 L35 58 L35 120 L85 120 L85 58 L100 55 L90 40 L75 50 Q60 55 45 50 Z"
const SLV_L   = "M30 40 L20 55 L35 58 L35 65 L22 62 L15 45 Z"
const SLV_R   = "M90 40 L100 55 L85 58 L85 65 L98 62 L105 45 Z"

export function KitSVG({ template, primary, secondary }) {
  const cid = `c-${template}`

  const Body   = ({ fill }) => <path d={SHIRT} fill={fill} />
  const SlvL   = ({ fill }) => <path d={SLV_L} fill={fill} />
  const SlvR   = ({ fill }) => <path d={SLV_R} fill={fill} />
  const Clip   = () => <clipPath id={cid}><path d={SHIRT} /></clipPath>

  const t = {
    // Классика: однотонное тело, контрастные рукава
    classic: (
      <g>
        <Body fill={primary} />
        <SlvL fill={secondary} />
        <SlvR fill={secondary} />
      </g>
    ),

    // Полосы: симметричные, рукава однотонные
    stripes: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          {/* 3 симметричные полосы относительно центра x=60 */}
          <rect x="53" y="0" width="14" height="140" fill={secondary} />
          <rect x="33" y="0" width="10" height="140" fill={secondary} />
          <rect x="77" y="0" width="10" height="140" fill={secondary} />
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Диагональ: полоса спущена ниже, занимает нижние 2/3
    diagonal: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          <path d="M20 95 L120 55 L120 145 L20 145 Z" fill={secondary} />
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Половины: левая/правая
    split: (
      <g>
        <path d="M30 40 L20 55 L35 58 L35 120 L60 120 L60 48 L45 50 Z" fill={primary} />
        <path d="M60 48 L60 120 L85 120 L85 58 L100 55 L90 40 L75 50 Z" fill={secondary} />
        <SlvL fill={primary} />
        <SlvR fill={secondary} />
      </g>
    ),

    // Шеврон: V-полоса
    chevron: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          <path d="M20 68 L60 88 L100 68 L100 82 L60 102 L20 82 Z" fill={secondary} />
        </g>
        <SlvL fill={secondary} />
        <SlvR fill={secondary} />
      </g>
    ),

    // Молния: толстая единая зигзаг-фигура
    lightning: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          {/* Молния — широкая стрелка: верхняя часть вправо-вниз, нижняя влево-вниз */}
          <path
            d="M54 40 L74 40 L63 70 L78 70 L46 122 L54 122 L80 73 L64 73 L75 43 L54 43 Z"
            fill={secondary}
          />
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Клетка (хорватский стиль): тело в шахматку, рукава однотонные
    checkers: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          {/* Шахматные клетки 10x10 */}
          {Array.from({ length: 9 }).map((_, row) =>
            Array.from({ length: 7 }).map((_, col) => {
              const x = 20 + col * 10
              const y = 40 + row * 10
              if ((row + col) % 2 === 0) return null
              return <rect key={`${row}-${col}`} x={x} y={y} width="10" height="10" fill={secondary} />
            })
          )}
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Линия: вертикальная полоса справа
    pinstripe: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          <rect x="69" y="0" width="9" height="140" fill={secondary} />
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Крест: вертикаль + горизонталь
    cross: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          <rect x="52" y="0" width="16" height="140" fill={secondary} />
          <rect x="0" y="68" width="140" height="14" fill={secondary} />
        </g>
        <SlvL fill={primary} />
        <SlvR fill={primary} />
      </g>
    ),

    // Рукава: контрастные рукава и плечи
    sleeves: (
      <g>
        <Clip />
        <Body fill={primary} />
        <g clipPath={`url(#${cid})`}>
          <path d="M30 40 L60 40 L60 65 L35 58 L20 55 Z" fill={secondary} />
          <path d="M60 40 L90 40 L100 55 L85 58 L60 65 Z" fill={secondary} />
        </g>
        <SlvL fill={secondary} />
        <SlvR fill={secondary} />
      </g>
    ),
  }

  return (
    <svg viewBox="10 30 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      {t[template] || t.classic}
    </svg>
  )
}

export const DEFAULT_KIT = {
  template: 'classic',
  primary: '#3d4147',
  secondary: '#b8c4cc',
}

export default function KitEditor({ value, onChange, readOnly = false }) {
  const kit = value || DEFAULT_KIT
  const update = (key, val) => { if (!readOnly) onChange?.({ ...kit, [key]: val }) }

  return (
    <div className={styles.root}>
      <div className={styles.preview}>
        <KitSVG template={kit.template} primary={kit.primary} secondary={kit.secondary} />
      </div>

      {!readOnly && (
        <div className={styles.controls}>
          <div className={styles.section}>
            <p className={styles.sectionLabel}>шаблон</p>
            <div className={styles.templates}>
              {TEMPLATES.map(t => (
                <button key={t.id}
                  className={`${styles.templateBtn} ${kit.template === t.id ? styles.templateActive : ''}`}
                  onClick={() => update('template', t.id)}
                >
                  <div className={styles.templateMini}>
                    <KitSVG template={t.id} primary={kit.primary} secondary={kit.secondary} />
                  </div>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.sectionLabel}>цвета</p>
            <div className={styles.colors}>
              <ColorPicker label="основной" value={kit.primary}   onChange={v => update('primary', v)} />
              <ColorPicker label="второй"   value={kit.secondary} onChange={v => update('secondary', v)} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ColorPicker({ label, value, onChange }) {
  return (
    <div className={styles.colorPicker}>
      <label className={styles.colorLabel}>{label}</label>
      <div className={styles.colorInput}>
        <input type="color" value={value} onChange={e => onChange(e.target.value)} className={styles.colorSwatch} />
        <span className={styles.colorHex}>{value}</span>
      </div>
    </div>
  )
}
