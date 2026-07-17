import styles from './Medal.module.css'

// type: 'gold' | 'silver' | 'bronze'
export default function Medal({ type, size = 'md' }) {
  if (!type) return null
  return <span className={`${styles.medal} ${styles[type]} ${styles[size]}`} />
}
