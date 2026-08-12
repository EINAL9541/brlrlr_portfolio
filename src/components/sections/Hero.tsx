export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden" style={{ paddingTop: '72px' }}>
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(0,212,255,0.09) 0%, transparent 65%), radial-gradient(ellipse 50% 45% at 20% 90%, rgba(124,58,237,0.12) 0%, transparent 55%), radial-gradient(ellipse 40% 40% at 80% 80%, rgba(0,212,255,0.06) 0%, transparent 55%)',
      }} />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }} />

      {/* Corner accent lines */}
      <div className="absolute top-28 left-0 w-32 h-px pointer-events-none" style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.3))' }} />
      <div className="absolute top-28 right-0 w-32 h-px pointer-events-none" style={{ background: 'linear-gradient(to left, transparent, rgba(0,212,255,0.3))' }} />

      {/* Main content — centered */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 relative z-10 flex flex-col items-center text-center">

        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 mb-10 font-mono-label text-xs uppercase tracking-widest border"
          style={{ color: '#00D4FF', borderColor: 'rgba(0,212,255,0.25)', background: 'rgba(0,212,255,0.06)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          Available for Projects — 2026
        </div>

        <h1
          className="font-black leading-none mb-8 w-full"
          style={{
            fontFamily: 'Outfit, sans-serif',
            letterSpacing: '-0.03em',
            fontSize: 'clamp(3.5rem, 10vw, 9rem)',
            color: '#E8EDFF',
          }}
        >
          We Build{' '}
          <span style={{
            background: 'linear-gradient(90deg, #00D4FF 0%, #7C3AED 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Digital
          </span>
          <br />
          Products
        </h1>

        <p className="text-lg lg:text-xl leading-relaxed mb-12 max-w-2xl" style={{ color: '#6B7898' }}>
          Br Lr Lr is a development team that ships precise, scalable software — from architecture to deployment. We turn complex requirements into clean, maintainable code.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 font-semibold text-sm transition-all duration-200 hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #00D4FF, #0097B2)', color: '#060810', fontFamily: 'Outfit, sans-serif' }}
          >
            Explore Services
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 font-semibold text-sm border transition-all duration-200"
            style={{ color: '#E8EDFF', borderColor: 'rgba(255,255,255,0.15)', fontFamily: 'Outfit, sans-serif', background: 'rgba(255,255,255,0.04)' }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(0,212,255,0.4)')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)')}
          >
            Contact Us →
          </button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-px w-full border-y" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          {[
            { n: '120+', label: 'Projects Shipped' },
            { n: '8yr', label: 'In Operation' },
            { n: '40+', label: 'Happy Clients' },
            { n: '99.9%', label: 'Uptime SLA' },
          ].map((s) => (
            <div
              key={s.label}
              className="flex-1 min-w-36 py-8 px-6 border-x"
              style={{ borderColor: 'rgba(255,255,255,0.07)' }}
            >
              <div className="text-4xl font-black mb-1.5" style={{ fontFamily: 'Outfit, sans-serif', color: '#00D4FF' }}>
                {s.n}
              </div>
              <div className="font-mono-label text-xs uppercase tracking-wider" style={{ color: '#6B7898' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="font-mono-label text-xs uppercase tracking-widest" style={{ color: '#3D4F6E' }}>scroll</div>
        <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, rgba(0,212,255,0.5), transparent)' }} />
      </div>
    </section>
  )
}