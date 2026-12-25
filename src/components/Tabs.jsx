import { useId } from 'react'

export default function Tabs({ tabs, activeTab, onChange, children }) {
  const idPrefix = useId()

  const handleKeyDown = (event, index) => {
    let nextIndex
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = tabs.length - 1
    else return

    event.preventDefault()
    onChange(tabs[nextIndex].id)
    event.currentTarget.parentElement.children[nextIndex]?.focus()
  }

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" aria-label="Информация о товаре">
        {tabs.map(({ id, label }, index) => (
          <button key={id} type="button" role="tab" id={`${idPrefix}-tab-${id}`} aria-selected={activeTab === id}
            tabIndex={activeTab === id ? 0 : -1} onKeyDown={(event) => handleKeyDown(event, index)}
            aria-controls={`${idPrefix}-panel`} className={activeTab === id ? 'tabs__tab tabs__tab--active' : 'tabs__tab'}
            onClick={() => onChange(id)}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id={`${idPrefix}-panel`} aria-labelledby={`${idPrefix}-tab-${activeTab}`}
        tabIndex={0} className="tabs__panel">{children}</div>
    </div>
  )
}
