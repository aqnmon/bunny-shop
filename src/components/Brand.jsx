import { Link } from 'react-router-dom'

export default function Brand({ className = '' }) {
  return (
    <Link to="/" className={`brand ${className}`} aria-label="BUNNY — главная">
      <span>BUNNY</span>
    </Link>
  )
}
