'use client'

import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        <button className="mobile-close" onClick={closeMobile}>✕</button>
        <a href="#services" onClick={closeMobile}>服务项目</a>
        <a href="#pricing" onClick={closeMobile}>收费标准</a>
        <a href="#about" onClick={closeMobile}>关于我们</a>
        <a href="#reviews" onClick={closeMobile}>客户评价</a>
        <a href="#contact" onClick={closeMobile}>立即预约</a>
      </div>

      <nav id="nav" className={scrolled ? 'scrolled' : ''}>
        <div className="container nav-inner">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">🐾</div>
            <div className="nav-logo-text">
              毛茸茸宠物洗护
              <span>Pet Grooming SPA</span>
            </div>
          </a>
          <ul className="nav-links">
            <li><a href="#services">服务项目</a></li>
            <li><a href="#pricing">收费标准</a></li>
            <li><a href="#about">关于我们</a></li>
            <li><a href="#reviews">客户评价</a></li>
            <li><a href="#contact" className="nav-cta">立即预约</a></li>
          </ul>
          <button
            className="nav-hamburger"
            aria-label="菜单"
            onClick={() => setMobileOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </>
  )
}
