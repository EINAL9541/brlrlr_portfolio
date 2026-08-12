import { BLOG_POSTS } from '@/data/site'

function BlogCard({
  date,
  readTime,
  tag,
  title,
  excerpt,
  author,
  role,
  img,
  onOpen,
}: {
  date: string
  readTime: string
  tag: string
  title: string
  excerpt: string
  author: string
  role: string
  img: string
  onOpen: () => void
}) {
  return (
    <article
      onClick={onOpen}
      className="border cursor-pointer transition-all duration-300 overflow-hidden group flex flex-col"
      style={{
        borderColor: 'rgba(255,255,255,0.07)',
        background: 'rgba(12,16,24,0.4)',
      }}
    >
      <div className="relative overflow-hidden" style={{ height: '200px' }}>
        <img
          src={`https://images.unsplash.com/${img}?w=600&h=300&fit=crop&auto=format`}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: 'scale(1)', filter: 'brightness(0.5) saturate(0.5)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(6,8,16,0.9) 100%)' }} />
        <span
          className="absolute top-4 left-4 font-mono-label text-xs px-2 py-1"
          style={{ background: 'rgba(0,212,255,0.15)', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.3)' }}
        >
          {tag}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>{date}</span>
          <span style={{ color: '#1E2A40' }}>·</span>
          <span className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>{readTime} read</span>
        </div>

        <h3 className="font-bold text-base mb-3 leading-snug transition-colors duration-200" style={{ fontFamily: 'Outfit, sans-serif', color: '#B0BDDB' }}>
          {title}
        </h3>

        <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: '#6B7898' }}>
          {excerpt}
        </p>

        <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div
            className="w-7 h-7 flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #00D4FF, #7C3AED)', color: '#060810', fontFamily: 'Outfit' }}
          >
            {author[0]}
          </div>
          <div>
            <div className="text-xs font-semibold" style={{ color: '#E8EDFF', fontFamily: 'Outfit, sans-serif' }}>{author}</div>
            <div className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>{role}</div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Blog({ onOpenPost }: { onOpenPost: (id: string) => void }) {
  return (
    <section id="blog" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-widest mb-4" style={{ color: '#00D4FF' }}>
              03 — Blog
            </div>
            <h2 className="text-5xl lg:text-6xl font-black leading-tight" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', color: '#E8EDFF' }}>
              From the
              <br />
              Trenches
            </h2>
          </div>
          <button
            className="self-start lg:self-auto font-mono-label text-xs uppercase tracking-widest border px-5 py-2.5 transition-all duration-200"
            style={{ color: '#6B7898', borderColor: 'rgba(255,255,255,0.1)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#00D4FF'
              e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#6B7898'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
            }}
          >
            All Posts →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} {...post} onOpen={() => onOpenPost(post.id)} />
          ))}
        </div>
      </div>
    </section>
  )
}
