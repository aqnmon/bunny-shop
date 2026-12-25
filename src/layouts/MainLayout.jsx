import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Container from '../components/Container.jsx'
import ScrollToTop from '../components/ScrollToTop.jsx'


export default function MainLayout() {
  return (
    <div className="layout">
      <ScrollToTop />
      <a href="#main" className="skip-link">Перейти к содержимому</a>
      <Header />
      <main id="main" className="layout__main" tabIndex={-1}>
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  )
}
