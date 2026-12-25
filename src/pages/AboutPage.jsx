import { usePageTitle } from '../hooks/usePageTitle.js'
import Accordion from '../components/Accordion.jsx'
import { faqItems } from '../data/faq.js'

export default function AboutPage() {
  usePageTitle('О нас')

  return (
    <section>
      <h1 className="page-title">О нас</h1>
      <p className="page-text">BUNNY. - интернет-магазин одежды. Мы делаем удобные вещи, которые легко сочетать между собой.</p>

      <div className="product-extra">
        <h2 className="section-title">Частые вопросы</h2>

        <Accordion items={faqItems} multiple />
      </div>
    </section>
  )
}
