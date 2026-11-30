import { Link } from 'react-router-dom'
import posts from '../data/posts.json'

const categories = [...new Set(posts.map((post) => post.category))]

function Footer() {
  return (
    <footer className="border-t border-line bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="sm:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="شعار عدسة" className="h-11 w-11 rounded-xl object-contain" />
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-extrabold text-white">عدسة</span>
              <span className="text-xs text-stone-400">عالم التصوير الفوتوغرافي</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-stone-400">
            مدونة عربية تُعنى بفن التصوير الفوتوغرافي: نشارك التقنيات، ونحكي قصص الصور، ونرتّب
            لك طريقك من أول لقطة إلى أول معرض.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-white">روابط سريعة</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            <li>
              <Link to="/" className="transition hover:text-accent">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link to="/blog" className="transition hover:text-accent">
                المدونة
              </Link>
            </li>
            <li>
              <Link to="/blog?view=list" className="transition hover:text-accent">
                قائمة المقالات
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold text-white">الأقسام</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-400">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  to={`/blog?category=${encodeURIComponent(category)}`}
                  className="transition hover:text-accent"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} عدسة — جميع الحقوق محفوظة.</p>
          <p>صُنع بشغف لمحبي الضوء والظل.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
