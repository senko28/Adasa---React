import { Link } from 'react-router-dom'
import formatDate from '../utils/formatDate'

function PostCard({ post, view = 'grid' }) {
  if (view === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition hover:border-accent/50 sm:flex-row">
        <Link
          to={`/blog/${post.id}`}
          className="relative block shrink-0 overflow-hidden sm:w-64 lg:w-72"
        >
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-52 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-full sm:min-h-56"
          />
        </Link>
        <div className="flex flex-1 flex-col justify-center gap-3 p-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-stone-500">
            <Link
              to={`/blog?category=${encodeURIComponent(post.category)}`}
              className="rounded-full bg-accent/10 px-3 py-1 font-bold text-accent"
            >
              {post.category}
            </Link>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{post.readTime} دقائق قراءة</span>
          </div>
          <h3 className="text-xl font-extrabold leading-snug text-white">
            <Link to={`/blog/${post.id}`} className="transition hover:text-accent">
              {post.title}
            </Link>
          </h3>
          <p className="line-clamp-2 text-sm leading-7 text-stone-400">{post.excerpt}</p>
          <div className="mt-1 flex items-center justify-between text-xs text-stone-500">
            <span>{post.author}</span>
            <span className="font-bold text-accent">اقرأ المقال ←</span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-accent/60">
      <Link to={`/blog/${post.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <span className="absolute start-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-accent backdrop-blur">
          {post.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{post.readTime} دقائق قراءة</span>
        </div>
        <h3 className="text-lg font-extrabold leading-snug text-white">
          <Link to={`/blog/${post.id}`} className="transition hover:text-accent">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-7 text-stone-400">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-3 text-xs">
          <span className="text-stone-500">{post.author}</span>
          <span className="font-bold text-accent">اقرأ المزيد ←</span>
        </div>
      </div>
    </article>
  )
}

export default PostCard
