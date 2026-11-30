function ViewToggle({ value, onChange }) {
  const optionClass = (isActive) =>
    `flex h-9 w-9 items-center justify-center rounded-lg transition ${
      isActive ? 'bg-accent text-ink' : 'text-stone-400 hover:text-white'
    }`

  return (
    <div
      className="flex items-center gap-1 rounded-xl border border-line bg-panel p-1"
      role="group"
      aria-label="طريقة عرض المقالات"
    >
      <button
        type="button"
        onClick={() => onChange('grid')}
        aria-pressed={value === 'grid'}
        aria-label="عرض شبكي"
        title="عرض شبكي"
        className={optionClass(value === 'grid')}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" />
          <rect x="3" y="13" width="8" height="8" rx="2" />
          <rect x="13" y="13" width="8" height="8" rx="2" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => onChange('list')}
        aria-pressed={value === 'list'}
        aria-label="عرض قائمة"
        title="عرض قائمة"
        className={optionClass(value === 'list')}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <rect x="3" y="4" width="18" height="4" rx="2" />
          <rect x="3" y="10" width="18" height="4" rx="2" />
          <rect x="3" y="16" width="18" height="4" rx="2" />
        </svg>
      </button>
    </div>
  )
}

export default ViewToggle
