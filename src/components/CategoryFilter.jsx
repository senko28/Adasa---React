const ALL_CATEGORIES = 'الكل'

function CategoryFilter({ categories, value, onChange }) {
  const options = [ALL_CATEGORIES, ...categories]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية المقالات حسب القسم">
      {options.map((category) => {
        const isActive = category === value

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              isActive
                ? 'border-accent bg-accent text-ink'
                : 'border-line bg-panel text-stone-300 hover:border-accent/60 hover:text-accent'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter
