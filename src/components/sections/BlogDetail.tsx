import { useEffect } from 'react'

import Footer from '@/components/layout/Footer'
import { BLOG_POSTS } from '@/data/site'

function RelatedCard({ post, onOpen }: { post: (typeof BLOG_POSTS)[number]; onOpen: () => void }) {
  return (
    <article
      className="flex gap-5 border p-5 cursor-pointer transition-all duration-300"
      style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(12,16,24,0.4)' }}
      onClick={onOpen}
    >
      <div className="flex-shrink-0 overflow-hidden" style={{ width: '100px', height: '80px' }}>
        <img
          src={`https://images.unsplash.com/${post.img}?w=200&h=160&fit=crop&auto=format`}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-300"
          style={{ filter: 'brightness(0.5) saturate(0.5)' }}
        />
      </div>
      <div className="flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono-label text-xs" style={{ color: '#00D4FF' }}>{post.tag}</span>
            <span style={{ color: '#2A3650' }}>·</span>
            <span className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>{post.readTime} read</span>
          </div>
          <h3 className="font-bold text-sm leading-snug transition-colors duration-200" style={{ fontFamily: 'Outfit, sans-serif', color: '#B0BDDB' }}>
            {post.title}
          </h3>
        </div>
        <div className="font-mono-label text-xs mt-3" style={{ color: '#3D4F6E' }}>
          {post.author} · {post.date}
        </div>
      </div>
    </article>
  )
}

export default function BlogDetail({ postId, onBack, onOpenPost }: { postId: string; onBack: () => void; onOpenPost: (id: string) => void }) {
  const post = BLOG_POSTS.find((entry) => entry.id === postId)!

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [postId])

  const related = BLOG_POSTS.filter((entry) => entry.id !== postId)

  return (
    <div style={{ background: '#060810', minHeight: '100vh' }}>
      <div
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-8"
        style={{
          height: '64px',
          background: 'rgba(6,8,16,0.92)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-widest transition-colors duration-200"
          style={{ color: '#6B7898' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#00D4FF')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7898')}
        >
          <span style={{ fontSize: '16px', lineHeight: 1 }}>←</span>
          Back to Blog
        </button>

        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Br Lr Lr logo" className="w-7 h-7 object-contain" />
          <span className="font-bold text-sm" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>Br Lr Lr</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>{post.readTime} read</span>
        </div>
      </div>

      <div className="relative overflow-hidden" style={{ height: '480px', paddingTop: '64px' }}>
        <img
          src={`https://images.unsplash.com/${post.img}?w=1400&h=600&fit=crop&auto=format`}
          alt={post.title}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.35) saturate(0.5)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,8,16,0.2) 0%, rgba(6,8,16,0.85) 100%)' }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 80%, rgba(0,212,255,0.07) 0%, transparent 65%)' }} />

        <div className="absolute bottom-0 left-0 right-0 max-w-3xl mx-auto px-6 lg:px-8 pb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono-label text-xs px-2.5 py-1 border" style={{ color: '#00D4FF', borderColor: 'rgba(0,212,255,0.3)', background: 'rgba(0,212,255,0.08)' }}>
              {post.tag}
            </span>
            <span className="font-mono-label text-xs" style={{ color: '#6B7898' }}>{post.date}</span>
            <span style={{ color: '#2A3650' }}>·</span>
            <span className="font-mono-label text-xs" style={{ color: '#6B7898' }}>{post.readTime} read</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black leading-tight" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', color: '#E8EDFF' }}>
            {post.title}
          </h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center gap-4 pb-10 mb-10 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="w-11 h-11 flex items-center justify-center text-base font-bold flex-shrink-0" style={{ background: 'linear-gradient(135deg, #00D4FF, #7C3AED)', color: '#060810', fontFamily: 'Outfit' }}>
            {post.author[0]}
          </div>
          <div>
            <div className="font-semibold text-sm" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
              {post.author}
            </div>
            <div className="font-mono-label text-xs mt-0.5" style={{ color: '#6B7898' }}>{post.role} · Br Lr Lr</div>
          </div>
          <div className="ml-auto flex gap-3">
            {['X', 'in', '⧉'].map((icon) => (
              <button
                key={icon}
                className="w-8 h-8 flex items-center justify-center border text-xs transition-all duration-200 font-mono-label"
                style={{ borderColor: 'rgba(255,255,255,0.1)', color: '#6B7898' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
                  e.currentTarget.style.color = '#00D4FF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.color = '#6B7898'
                }}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {post.content.map((block, index) => {
            if (block.type === 'lead') {
              return (
                <p key={index} className="text-xl leading-relaxed font-light" style={{ color: '#B0BDDB', fontFamily: 'Inter, sans-serif' }}>
                  {block.text}
                </p>
              )
            }

            if (block.type === 'h2') {
              return (
                <h2 key={index} className="text-2xl font-bold mt-6" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF', letterSpacing: '-0.01em' }}>
                  {block.text}
                </h2>
              )
            }

            if (block.type === 'p') {
              return (
                <p key={index} className="text-base leading-relaxed" style={{ color: '#8A97B8' }}>
                  {block.text}
                </p>
              )
            }

            if (block.type === 'callout') {
              return (
                <blockquote key={index} className="border-l-2 pl-6 py-2 my-2" style={{ borderColor: '#00D4FF', background: 'rgba(0,212,255,0.04)' }}>
                  <p className="text-base leading-relaxed italic" style={{ color: '#B0BDDB' }}>
                    {block.text}
                  </p>
                </blockquote>
              )
            }

            if (block.type === 'code') {
              return (
                <div key={index} className="overflow-x-auto border my-2" style={{ borderColor: 'rgba(0,212,255,0.15)', background: 'rgba(12,16,24,0.9)' }}>
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    {['#FF5F57', '#FEBC2E', '#28C840'].map((dot) => (
                      <span key={dot} className="w-2.5 h-2.5 rounded-full" style={{ background: dot }} />
                    ))}
                    <span className="font-mono-label text-xs ml-2" style={{ color: '#3D4F6E' }}>{block.lang}</span>
                  </div>
                  <pre className="p-5 font-mono-label text-sm leading-7" style={{ color: '#A8BFDA' }}>
                    {block.text}
                  </pre>
                </div>
              )
            }

            return null
          })}
        </div>

        <div className="mt-14 pt-10 border-t flex flex-wrap items-center justify-between gap-4" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono-label text-xs uppercase tracking-widest" style={{ color: '#3D4F6E' }}>Tags</span>
            {[post.tag, 'Br Lr Lr', 'Development'].map((tag) => (
              <span key={tag} className="font-mono-label text-xs px-2.5 py-1 border" style={{ color: '#6B7898', borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
                {tag}
              </span>
            ))}
          </div>
          <button className="font-mono-label text-xs uppercase tracking-widest px-4 py-2 border transition-all duration-200" style={{ color: '#00D4FF', borderColor: 'rgba(0,212,255,0.3)', background: 'rgba(0,212,255,0.06)' }}>
            Share Post ↗
          </button>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="font-mono-label text-xs uppercase tracking-widest mb-10" style={{ color: '#3D4F6E' }}>
            More from the Blog
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {related.map((entry) => (
              <RelatedCard key={entry.id} post={entry} onOpen={() => onOpenPost(entry.id)} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
