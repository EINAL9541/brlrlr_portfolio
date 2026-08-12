import { SERVICES, TECH_STACK } from '@/data/site'

function ServiceCard({ num, title, tags, body }: { num: string; title: string; tags: string[]; body: string }) {
  return (
    <div className="p-8 cursor-default transition-all duration-300 relative overflow-hidden" style={{ background: '#060810' }}>
      <div className="font-mono-label text-5xl font-bold mb-8 transition-colors duration-300" style={{ color: 'rgba(255,255,255,0.05)', letterSpacing: '-0.04em' }}>
        {num}
      </div>
      <h3 className="font-bold text-lg mb-3 transition-colors duration-300" style={{ fontFamily: 'Outfit, sans-serif', color: '#B0BDDB' }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed mb-5" style={{ color: '#6B7898' }}>
        {body}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="font-mono-label text-xs px-2 py-0.5" style={{ color: '#7C3AED', background: 'rgba(124,58,237,0.12)' }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 30% 30%, rgba(0,212,255,0.05) 0%, transparent 60%)' }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-widest mb-4" style={{ color: '#00D4FF' }}>
              02 — Services
            </div>
            <h2 className="text-5xl lg:text-6xl font-black leading-tight" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', color: '#E8EDFF' }}>
              What We
              <br />
              Deliver
            </h2>
          </div>
          <p className="text-base max-w-sm" style={{ color: '#6B7898' }}>
            End-to-end software services for startups and scale-ups. We pick up wherever you need us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.06)' }}>
          {SERVICES.map((service) => (
            <ServiceCard key={service.num} {...service} />
          ))}
        </div>

        <div className="mt-20 pt-16 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="font-mono-label text-xs uppercase tracking-widest mb-8 text-center" style={{ color: '#3D4F6E' }}>
            Technologies we work with
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="font-mono-label text-xs px-3 py-1.5 border transition-all duration-200"
                style={{ color: '#6B7898', borderColor: 'rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#00D4FF'
                  e.currentTarget.style.borderColor = 'rgba(0,212,255,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#6B7898'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
