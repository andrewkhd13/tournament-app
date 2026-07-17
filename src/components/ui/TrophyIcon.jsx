// Минималистичный кубок в кружке с белым фоном и золотым цветом
export default function TrophyIcon({ size = 34 }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      borderRadius: '50%',
      background: '#ffffff',
      border: '1px solid #e8e4dc',
      flexShrink: 0,
    }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Кубок */}
        <path d="M5 2 H15 V10 Q15 16 10 17 Q5 16 5 10 Z" fill="#c8a96e" />
        {/* Ручки */}
        <path d="M5 4 Q2 4 2 7 Q2 10 5 10" stroke="#c8a96e" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
        <path d="M15 4 Q18 4 18 7 Q18 10 15 10" stroke="#c8a96e" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
        {/* Ножка */}
        <rect x="9" y="17" width="2" height="3" fill="#c8a96e" rx="0.5"/>
        {/* Подставка */}
        <rect x="6" y="20" width="8" height="1.5" fill="#c8a96e" rx="0.75"/>
      </svg>
    </span>
  )
}
