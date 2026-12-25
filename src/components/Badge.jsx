
export default function Badge({ label, colorScheme = 'pink' }) {
  return <span className={`badge badge--${colorScheme}`}>{label}</span>
}
