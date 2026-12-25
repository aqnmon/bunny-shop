import { useState } from 'react'

export default function Accordion({ items, multiple = false }) {
  const [openIds, setOpenIds] = useState([])

  const toggle = (id) => {
    setOpenIds((previous) => {
      if (previous.includes(id)) return previous.filter((item) => item !== id)
      return multiple ? [...previous, id] : [id]
    })
  }

  return (
    <div className="accordion">
      {items.map(({ id, question, answer }) => {
        const isOpen = openIds.includes(id)
        return (
          <div key={id} className="accordion__item">
            <h3 className="accordion__heading">
              <button type="button" className="accordion__button" aria-expanded={isOpen} aria-controls={`accordion-${id}`} onClick={() => toggle(id)}>
                {question}<span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            <div id={`accordion-${id}`} className="accordion__content" hidden={!isOpen}>{answer}</div>
          </div>
        )
      })}
    </div>
  )
}
