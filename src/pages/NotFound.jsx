import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <span className="text-7xl font-black leading-none text-accent sm:text-9xl">404</span>
      <h1 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
        الصفحة التي تبحث عنها غير موجودة
      </h1>
      <p className="mt-4 max-w-md text-sm leading-8 text-stone-400 sm:text-base">
        ربما تغيّر الرابط أو حُذف المقال. لا بأس، عد إلى الصفحة الرئيسية أو تصفّح المدونة للعثور على
        ما تبحث عنه.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="rounded-xl bg-accent px-6 py-3 text-sm font-extrabold text-ink transition hover:bg-accent-soft"
        >
          العودة إلى الرئيسية
        </Link>
        <Link
          to="/blog"
          className="rounded-xl border border-line bg-panel px-6 py-3 text-sm font-bold text-stone-200 transition hover:border-accent/60 hover:text-accent"
        >
          تصفح المدونة
        </Link>
      </div>
    </section>
  )
}

export default NotFound
