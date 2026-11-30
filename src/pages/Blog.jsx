import { useSearchParams } from 'react-router-dom'
import posts from '../data/posts.json'
import PostCard from '../components/PostCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import ViewToggle from '../components/ViewToggle'
import Pagination from '../components/Pagination'

const POSTS_PER_PAGE = 6
const ALL_CATEGORIES = 'الكل'

function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || ALL_CATEGORIES
  const view = searchParams.get('view') === 'list' ? 'list' : 'grid'
  const requestedPage = Number(searchParams.get('page')) || 1

  const categories = [...new Set(posts.map((post) => post.category))]

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.trim().toLowerCase())
    const matchesCategory = category === ALL_CATEGORIES || post.category === category

    return matchesSearch && matchesCategory
  })

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE))
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages)
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)

  function handleSearch(value) {
    const nextParams = new URLSearchParams(searchParams)

    if (value) {
      nextParams.set('search', value)
    } else {
      nextParams.delete('search')
    }

    nextParams.delete('page')
    setSearchParams(nextParams, { replace: true })
  }

  function handleCategory(value) {
    const nextParams = new URLSearchParams(searchParams)

    if (value === ALL_CATEGORIES) {
      nextParams.delete('category')
    } else {
      nextParams.set('category', value)
    }

    nextParams.delete('page')
    setSearchParams(nextParams)
  }

  function handlePage(page) {
    const nextParams = new URLSearchParams(searchParams)

    if (page === 1) {
      nextParams.delete('page')
    } else {
      nextParams.set('page', String(page))
    }

    setSearchParams(nextParams)
  }

  function handleView(value) {
    const nextParams = new URLSearchParams(searchParams)

    if (value === 'grid') {
      nextParams.delete('view')
    } else {
      nextParams.set('view', value)
    }

    setSearchParams(nextParams)
  }

  function resetFilters() {
    setSearchParams(new URLSearchParams())
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <span className="text-xs font-extrabold tracking-widest text-accent">المدونة</span>
        <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">
          كل ما تحتاجه لتصوير أفضل
        </h1>
        <p className="mt-4 text-sm leading-7 text-stone-400 sm:text-base">
          ابحث بين المقالات، صفِّ حسب القسم، وبدّل طريقة العرض كما تحب. كل اختيار يُحفظ في رابط
          الصفحة، فتبقى النتائج كما هي عند التحديث أو الرجوع.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-panel/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={handleSearch} />
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs font-semibold text-stone-500 sm:hidden">
              طريقة العرض
            </span>
            <ViewToggle value={view} onChange={handleView} />
          </div>
        </div>

        <div className="mt-4">
          <CategoryFilter categories={categories} value={category} onChange={handleCategory} />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-stone-400">
          عدد المقالات المطابقة: <span className="font-extrabold text-white">{filteredPosts.length}</span>
        </p>
        {(search || category !== ALL_CATEGORIES) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-bold text-accent transition hover:text-accent-soft"
          >
            مسح عوامل التصفية ×
          </button>
        )}
      </div>

      {visiblePosts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line bg-panel/40 px-6 py-20 text-center">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="mx-auto h-12 w-12 text-stone-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" strokeLinecap="round" />
          </svg>
          <h2 className="mt-5 text-xl font-extrabold text-white">لا توجد مقالات مطابقة</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-stone-400">
            لم نجد أي مقال يطابق بحثك أو القسم المختار. جرّب كلمة أخرى أو عد إلى كل المقالات.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-7 rounded-xl bg-accent px-6 py-3 text-sm font-extrabold text-ink transition hover:bg-accent-soft"
          >
            عرض كل المقالات
          </button>
        </div>
      ) : (
        <div
          className={
            view === 'grid'
              ? 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
              : 'mt-8 flex flex-col gap-5'
          }
        >
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} view={view} />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePage} />
    </section>
  )
}

export default Blog
