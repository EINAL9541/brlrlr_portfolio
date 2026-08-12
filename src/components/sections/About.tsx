import { ABOUT_VALUES } from '@/data/site'

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(124,58,237,0.06) 0%, transparent 65%)' }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-widest mb-4" style={{ color: '#00D4FF' }}>
              01 — About
            </div>
            <h2
              className="text-5xl lg:text-6xl font-black leading-tight mb-8"
              style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', color: '#E8EDFF' }}
            >
              A team that ships, <span style={{ color: '#7C3AED' }}>not&nbsp;just&nbsp;talks</span>
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: '#6B7898' }}>
              Br Lr Lr is a compact, senior-led development team. We founded this studio in 2018 with one belief: great software is the sum of sharp technical decisions made consistently over time.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#6B7898' }}>
              We've built internal tools, customer-facing products, data pipelines, and cloud-native platforms — always with the same obsession over code quality, delivery speed, and long-term maintainability.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: 'Founded', value: '2018' },
                { label: 'Team Size', value: '12 engineers' },
                { label: 'Avg. Delivery', value: '6 weeks' },
                { label: 'Retention Rate', value: '94%' },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 pl-4" style={{ borderColor: '#00D4FF' }}>
                  <div className="font-mono-label text-xs uppercase tracking-wider mb-1" style={{ color: '#3D4F6E' }}>
                    {stat.label}
                  </div>
                  <div className="text-2xl font-bold" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {ABOUT_VALUES.map((value) => (
              <div
                key={value.title}
                className="p-6 border transition-all duration-300 group cursor-default"
                style={{ background: 'rgba(12,16,24,0.6)', borderColor: 'rgba(255,255,255,0.07)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(0,212,255,0.25)'
                  e.currentTarget.style.background = 'rgba(0,212,255,0.04)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                  e.currentTarget.style.background = 'rgba(12,16,24,0.6)'
                }}
              >
                <div className="flex items-start gap-5">
                  <div className="text-2xl mt-0.5" style={{ color: '#00D4FF' }}>{value.icon}</div>
                  <div>
                    <div className="font-bold text-base mb-2" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
                      {value.title}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: '#6B7898' }}>
                      {value.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="relative overflow-hidden border" style={{ borderColor: 'rgba(255,255,255,0.07)', height: '180px' }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=300&fit=crop&auto=format"
                alt="Br Lr Lr development team collaborating"
                className="w-full h-full object-cover"
                style={{ filter: 'brightness(0.55) saturate(0.6)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(90deg, rgba(6,8,16,0.7) 0%, transparent 50%, rgba(6,8,16,0.7) 100%)' }}
              />
              <div className="absolute bottom-4 left-5 font-mono-label text-xs" style={{ color: '#00D4FF' }}>
                — The Br Lr Lr Team, 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
