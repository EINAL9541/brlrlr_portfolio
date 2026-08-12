import { FOOTER_COLUMNS } from '@/data/site'

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(4,6,12,0.9)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <img src="/logo.png" alt="Br Lr Lr logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-base" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
                Br Lr Lr
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#3D4F6E' }}>
              A development team that ships precise, scalable software from architecture to deployment.
            </p>
            <div className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>
              hello@brlrlr.dev
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <div className="font-mono-label text-xs uppercase tracking-widest mb-5" style={{ color: '#3D4F6E' }}>
                {column.heading}
              </div>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200"
                      style={{ color: '#6B7898' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#E8EDFF')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#6B7898')}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
          <div className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>
            © 2026 Br Lr Lr. All rights reserved.
          </div>
          <div className="font-mono-label text-xs" style={{ color: '#3D4F6E' }}>
            Built with precision by the Br Lr Lr team.
          </div>
        </div>
      </div>
    </footer>
  )
}
