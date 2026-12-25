import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import Icon from './Icon.jsx'
import Brand from './Brand.jsx'

export default function Footer({ copyrightText = `© ${new Date().getFullYear()} BUNNY.` }) {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__columns">
          <div><Brand className="footer__brand" /><p>Женская одежда</p></div>
          <div className="footer__column"><strong>Магазин</strong><Link to="/catalog">Каталог</Link><Link to="/favorites">Избранное</Link></div>
          <div className="footer__column"><strong>Информация</strong><Link to="/about">О нас</Link><Link to="/cart">Корзина</Link></div>
          <div className="footer__column"><strong>Соцсети</strong>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Icon name="instagram" size={17} /> Instagram ↗</a>
            <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer"><Icon name="pinterest" size={17} /> Pinterest ↗</a>
          </div>
        </div>
        <div className="footer__bottom">{copyrightText}</div>
      </Container>
    </footer>
  )
}


