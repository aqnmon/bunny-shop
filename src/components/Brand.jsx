import { Link } from 'react-router-dom'

export default function Brand({ className = '', onClick }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="BUNNY — главная" onClick={onClick}>
      <span>BUNNY</span>
    </Link>
  )
}
