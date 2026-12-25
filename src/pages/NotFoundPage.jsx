import { usePageTitle } from '../hooks/usePageTitle.js'
import { Link } from 'react-router-dom'


export default function NotFoundPage() {
  usePageTitle('Страница не найдена')
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Такой страницы нет. Возможно, ссылка устарела.</p>
      <Link to="/" className="btn btn--primary">На главную</Link>
    </section>
  )
}
