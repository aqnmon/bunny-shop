export default function Tabs({ tabs, activeTab, onChange, children }) {
  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist">
        {tabs.map(({ id, label }) => (
          <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={activeTab === id}
            aria-controls="product-tab-panel" className={activeTab === id ? 'tabs__tab tabs__tab--active' : 'tabs__tab'}
            onClick={() => onChange(id)}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id="product-tab-panel" aria-labelledby={`tab-${activeTab}`} className="tabs__panel">{children}</div>
    </div>
  )
}
