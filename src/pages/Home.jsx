import { Link } from 'react-router-dom'
import posts from '../data/posts.json'
import PostCard from '../components/PostCard'
import SectionHeading from '../components/SectionHeading'

function Home() {
  const categories = [...new Set(posts.map((post) => post.category))]
  const authors = [...new Set(posts.map((post) => post.author))]
  const totalMinutes = posts.reduce((total, post) => total + post.readTime, 0)

  const featuredPosts = posts.filter((post) => post.featured).slice(0, 3)
  const latestPosts = [...posts]
    .filter((post) => !post.featured)
    .sort((first, second) => new Date(second.date) - new Date(first.date))
    .slice(0, 3)

  const categoryCards = categories.map((name) => {
    const categoryPosts = posts.filter((post) => post.category === name)

    return { name, count: categoryPosts.length, image: categoryPosts[0].image }
  })

  const stats = [
    { value: posts.length, label: 'مقالة منشورة' },
    { value: categories.length, label: 'قسمًا مصوّرًا' },
    { value: authors.length, label: 'كاتبًا محترفًا' },
    { value: totalMinutes, label: 'دقيقة قراءة' },
  ]

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line">
        <img
          src={posts[1].image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/25" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            مدونة عربية للتصوير الفوتوغرافي
          </span>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.2] text-white sm:text-5xl lg:text-6xl">
            نصوّر الضوء،
            <br />
            ونحكي ما لا تقوله الكلمات
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-stone-300 sm:text-lg">
            من ضوء الساعة الذهبية إلى همس الشوارع القديمة؛ هنا تجد تقنيات عملية، وحكايات مصوّرين،
            وكل ما يجعلك ترى المشهد قبل أن تلتقطه.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/blog"
              className="rounded-xl bg-accent px-7 py-3.5 text-center text-sm font-extrabold text-ink transition hover:bg-accent-soft"
            >
              تصفح المقالات
            </Link>
            <a
              href="#categories"
              className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-center text-sm font-bold text-stone-100 backdrop-blur transition hover:border-accent/60 hover:text-accent"
            >
              استكشف الأقسام
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-panel px-4 py-6 text-center">
              <p dir="ltr" className="text-2xl font-black text-white sm:text-3xl">
                {stat.value}
                <span className="text-accent">+</span>
              </p>
              <p className="mt-1 text-xs font-semibold text-stone-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="مختارات المحرر"
          title="مقالات مميزة"
          description="ثلاث قراءات نبدأ بها معك: الضوء، والمكان، واللحظة."
          linkTo="/blog"
          linkLabel="كل المقالات"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section
        id="categories"
        className="scroll-mt-24 border-y border-line bg-panel/30 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="اختر مسارك"
            title="الأقسام"
            description="لكل نوع تصوير أسلوبه وأدواته. اختر ما يشبه عينك وابدأ من هناك."
          />
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {categoryCards.map((category) => (
              <Link
                key={category.name}
                to={`/blog?category=${encodeURIComponent(category.name)}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <div>
                    <h3 className="text-base font-extrabold text-white sm:text-lg">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-400">{category.count} مقالات</p>
                  </div>
                  <span className="text-lg text-accent transition group-hover:-translate-x-1">←</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="جديد المدونة"
          title="أحدث المقالات"
          description="آخر ما وصل إلى عدسة من نصائح وحكايات."
          linkTo="/blog?view=list"
          linkLabel="عرض القائمة"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-accent/25 bg-gradient-to-bl from-accent/20 via-panel to-panel px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-black text-white sm:text-4xl">
              هل أنت مستعد لالتقاط قصتك القادمة؟
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-stone-300 sm:text-base">
              ابدأ من مقال واحد، وجرّب فكرة واحدة هذا الأسبوع. الفرق بين صورة وأخرى يبدأ بقرار
              صغير.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/blog"
                className="rounded-xl bg-accent px-7 py-3.5 text-sm font-extrabold text-ink transition hover:bg-accent-soft"
              >
                تصفح كل المقالات
              </Link>
              <Link
                to={`/blog?category=${encodeURIComponent('بورتريه')}`}
                className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-stone-100 transition hover:border-accent/60 hover:text-accent"
              >
                ابدأ بقسم البورتريه
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
