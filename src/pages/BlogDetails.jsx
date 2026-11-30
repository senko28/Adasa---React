import { Link, useParams } from 'react-router-dom'
import posts from '../data/posts.json'
import PostCard from '../components/PostCard'
import NotFound from './NotFound'
import formatDate from '../utils/formatDate'

function BlogDetails() {
  const { id } = useParams()
  const post = posts.find((item) => String(item.id) === id)

  if (!post) {
    return <NotFound />
  }

  const paragraphs = post.content.split('\n\n')
  const relatedPosts = posts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3)

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
        <Link to="/" className="transition hover:text-accent">
          الرئيسية
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" className="transition hover:text-accent">
          المدونة
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-stone-300">{post.category}</span>
      </nav>

      <div className="mt-6">
        <Link
          to={`/blog?category=${encodeURIComponent(post.category)}`}
          className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent transition hover:bg-accent/20"
        >
          {post.category}
        </Link>
        <h1 className="mt-4 text-3xl font-black leading-[1.3] text-white sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-base leading-8 text-stone-300">{post.excerpt}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-4 text-sm text-stone-400">
        {post.author && (
          <span className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-xs font-extrabold text-accent">
              {post.author.charAt(0)}
            </span>
            {post.author}
          </span>
        )}
        <span className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="5" width="18" height="16" rx="3" />
            <path d="M8 3v4M16 3v4M3 11h18" strokeLinecap="round" />
          </svg>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </span>
        <span>{post.readTime} دقائق قراءة</span>
      </div>

      <img
        src={post.image}
        alt={post.title}
        className="mt-8 aspect-[16/9] w-full rounded-2xl border border-line object-cover"
      />

      <div className="mt-8 space-y-5 text-base leading-9 text-stone-300 sm:text-lg sm:leading-10">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-sm font-extrabold text-accent">
            {post.author ? post.author.charAt(0) : 'ع'}
          </span>
          <div>
            <p className="text-xs text-stone-500">بقلم</p>
            <p className="text-sm font-bold text-white">{post.author || 'فريق عدسة'}</p>
          </div>
        </div>
        <Link
          to="/blog"
          className="inline-flex items-center justify-center rounded-xl border border-line bg-panel px-5 py-3 text-sm font-bold text-stone-200 transition hover:border-accent/60 hover:text-accent"
        >
          ← العودة إلى المدونة
        </Link>
      </div>

      {relatedPosts.length > 0 && (
        <section className="mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-accent">اقرأ أيضًا</span>
              <h2 className="mt-2 text-2xl font-extrabold text-white">مقالات من القسم نفسه</h2>
            </div>
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="shrink-0 text-sm font-bold text-accent transition hover:text-accent-soft"
            >
              كل مقالات {post.category} ←
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <PostCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}

export default BlogDetails
