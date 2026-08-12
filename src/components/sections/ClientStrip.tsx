import { CLIENTS } from '@/data/site'

export default function ClientStrip() {
  return (
    <div className="border-y py-6 overflow-hidden" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(12,16,24,0.6)' }}>
      <div className="font-mono-label text-xs uppercase tracking-widest text-center mb-5" style={{ color: '#3D4F6E' }}>
        Trusted by teams at
      </div>
      <div className="flex gap-12 flex-wrap justify-center px-8">
        {CLIENTS.map((client) => (
          <span
            key={client}
            className="font-semibold text-sm whitespace-nowrap transition-colors duration-200"
            style={{ color: '#3D4F6E', fontFamily: 'Outfit, sans-serif' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#E8EDFF')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#3D4F6E')}
          >
            {client}
          </span>
        ))}
      </div>
    </div>
  )
}
