import { useEffect, useState } from 'react'

import { NAV_LINKS } from '@/data/site'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id: string) => {
    setMobileOpen(false)
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(6,8,16,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-18" style={{ height: '72px' }}>
        <button onClick={() => scrollTo('home')} className="flex items-center gap-2.5 group">
          <img src="/logo.png" alt="Br Lr Lr logo" className="w-9 h-9 object-contain" />
          <span className="font-bold text-xl tracking-tight" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
            Br Lr Lr
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((label) => (
            <li key={label}>
              <button
                onClick={() => scrollTo(label === 'Contact' ? 'contact' : label.toLowerCase())}
                className="font-mono-label text-xs uppercase tracking-widest transition-colors duration-200"
                style={{ color: '#6B7898' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#00D4FF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7898')}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => scrollTo('contact')}
            className="px-5 py-2.5 text-sm font-semibold transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #00D4FF, #7C3AED)',
              color: '#060810',
              fontFamily: 'Outfit, sans-serif',
              clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            Get in Touch
          </button>
        </div>

        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className="block h-px w-6 transition-all duration-300"
              style={{
                background: '#00D4FF',
                transform:
                  mobileOpen
                    ? index === 0
                      ? 'rotate(45deg) translate(3px, 3px)'
                      : index === 2
                        ? 'rotate(-45deg) translate(3px, -3px)'
                        : 'scaleX(0)'
                    : 'none',
              }}
            />
          ))}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t" style={{ background: 'rgba(6,8,16,0.98)', borderColor: 'rgba(255,255,255,0.07)' }}>
          {NAV_LINKS.map((label) => (
            <button
              key={label}
              onClick={() => scrollTo(label === 'Contact' ? 'contact' : label.toLowerCase())}
              className="block w-full text-left px-6 py-4 font-mono-label text-xs uppercase tracking-widest border-b transition-colors"
              style={{ color: '#6B7898', borderColor: 'rgba(255,255,255,0.04)' }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
