import { useState } from 'react'

import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import About from '@/components/sections/About'
import Blog from '@/components/sections/Blog'
import BlogDetail from '@/components/sections/BlogDetail'
import ClientStrip from '@/components/sections/ClientStrip'
import Contact from '@/components/sections/Contact'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'

export default function App() {
  const [activeBlogId, setActiveBlogId] = useState<string | null>(null)

  if (activeBlogId) {
    return <BlogDetail postId={activeBlogId} onBack={() => setActiveBlogId(null)} onOpenPost={setActiveBlogId} />
  }

  return (
    <div style={{ background: '#060810', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <ClientStrip />
      <About />
      <Services />
      <Blog onOpenPost={setActiveBlogId} />
      <Contact />
      <Footer />
    </div>
  )
}
