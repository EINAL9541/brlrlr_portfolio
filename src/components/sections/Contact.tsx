import { useState } from 'react'

import { CONTACT_DETAILS } from '@/data/site'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setSent(true)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#E8EDFF',
    outline: 'none',
    width: '100%',
    padding: '12px 16px',
    fontSize: '14px',
    fontFamily: 'Inter, sans-serif',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contact" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124,58,237,0.07) 0%, transparent 65%)' }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-widest mb-4" style={{ color: '#00D4FF' }}>
              04 — Contact
            </div>
            <h2 className="text-5xl lg:text-6xl font-black leading-tight mb-8" style={{ fontFamily: 'Outfit, sans-serif', letterSpacing: '-0.02em', color: '#E8EDFF' }}>
              Let's Build
              <br />
              <span style={{ color: '#7C3AED' }}>Together</span>
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: '#6B7898' }}>
              Tell us about your project and we'll get back to you within one business day. No pitch decks. No discovery calls that go nowhere. Just a straight conversation about what you need.
            </p>

            <div className="flex flex-col gap-5">
              {CONTACT_DETAILS.map((contact) => (
                <div key={contact.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center border text-sm"
                    style={{ borderColor: 'rgba(0,212,255,0.2)', color: '#00D4FF', background: 'rgba(0,212,255,0.06)' }}
                  >
                    {contact.icon}
                  </div>
                  <div>
                    <div className="font-mono-label text-xs uppercase tracking-wider mb-0.5" style={{ color: '#3D4F6E' }}>
                      {contact.label}
                    </div>
                    <div className="text-sm font-medium" style={{ color: '#E8EDFF' }}>{contact.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border p-8" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(12,16,24,0.5)' }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div
                  className="w-16 h-16 flex items-center justify-center text-2xl mb-6"
                  style={{ background: 'rgba(0,212,255,0.1)', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.3)' }}
                >
                  ✓
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Outfit, sans-serif', color: '#E8EDFF' }}>
                  Message Received
                </h3>
                <p className="text-sm" style={{ color: '#6B7898' }}>
                  We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono-label text-xs uppercase tracking-widest block mb-2" style={{ color: '#3D4F6E' }}>
                      Name *
                    </label>
                    <input
                      required
                      style={inputStyle}
                      placeholder="Alex Johnson"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                  <div>
                    <label className="font-mono-label text-xs uppercase tracking-widest block mb-2" style={{ color: '#3D4F6E' }}>
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      style={inputStyle}
                      placeholder="alex@company.io"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                      onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono-label text-xs uppercase tracking-widest block mb-2" style={{ color: '#3D4F6E' }}>
                    Service of Interest
                  </label>
                  <select
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  >
                    <option value="" style={{ background: '#0C1018' }}>Select a service…</option>
                    {['Web Application Development', 'Mobile Engineering', 'Cloud Architecture', 'API & Backend Systems', 'DevOps & CI/CD', 'Technical Consulting'].map((service) => (
                      <option key={service} value={service} style={{ background: '#0C1018' }}>{service}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-mono-label text-xs uppercase tracking-widest block mb-2" style={{ color: '#3D4F6E' }}>
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    placeholder="Describe your project, timeline, and any technical constraints…"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={(e) => (e.target.style.borderColor = 'rgba(0,212,255,0.4)')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 font-bold text-sm transition-all duration-200"
                  style={{
                    background: 'linear-gradient(135deg, #00D4FF, #7C3AED)',
                    color: '#060810',
                    fontFamily: 'Outfit, sans-serif',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
