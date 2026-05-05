'use client'

import { useEffect, useRef } from 'react'

function animateCount(el: HTMLElement, target: number, suffix: string) {
  let start = 0
  const step = target / (1500 / 16)
  const timer = setInterval(() => {
    start = Math.min(start + step, target)
    el.textContent = Math.floor(start) + suffix
    if (start >= target) clearInterval(timer)
  }, 16)
}

export default function Hero() {
  const stat0 = useRef<HTMLSpanElement>(null)
  const stat1 = useRef<HTMLSpanElement>(null)
  const stat2 = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (stat0.current) animateCount(stat0.current, 3000, '+')
      if (stat1.current) animateCount(stat1.current, 98, '%')
      if (stat2.current) animateCount(stat2.current, 8, '')
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero">
      <div className="hero-blob blob-1"></div>
      <div className="hero-blob blob-2"></div>
      <div className="hero-blob blob-3"></div>
      <div className="paw-float" style={{ left: '8%', top: '70%', fontSize: '1.5rem', animationDuration: '6s', animationDelay: '0s' }}>🐾</div>
      <div className="paw-float" style={{ left: '20%', top: '80%', animationDuration: '8s', animationDelay: '2s' }}>🐾</div>
      <div className="paw-float" style={{ left: '75%', top: '75%', fontSize: '1.2rem', animationDuration: '7s', animationDelay: '1s' }}>🐾</div>
      <div className="paw-float" style={{ left: '90%', top: '60%', animationDuration: '9s', animationDelay: '3s' }}>🐾</div>

      <div className="container">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span>🐶</span> 北京朝阳区 · 专业宠物SPA
            </div>
            <h1 className="hero-title">
              让毛孩子<br />
              <span className="accent">焕然一新</span>
              <span className="line2">每次出浴都是惊喜</span>
            </h1>
            <p className="hero-desc">
              专业的宠物美容师团队，使用天然有机洗护产品，为您的爱宠提供最贴心的护理体验。从洗澡到造型，每一步都精心照料。
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">🗓 立即预约</a>
              <a href="#services" className="btn-secondary">了解服务 →</a>
            </div>
            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">
                  <span ref={stat0}>3000</span>
                  <span style={{ fontSize: '1.2rem' }}>+</span>
                </div>
                <div className="hero-stat-label">服务宠物数量</div>
              </div>
              <div>
                <div className="hero-stat-num">
                  <span ref={stat1}>98</span>
                  <span style={{ fontSize: '1.2rem' }}>%</span>
                </div>
                <div className="hero-stat-label">客户满意度</div>
              </div>
              <div>
                <div className="hero-stat-num">
                  <span ref={stat2}>8</span>
                </div>
                <div className="hero-stat-label">年行业经验</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-main">
              <div className="hero-card-main-inner">
                <div className="hero-pet-emoji">🐩</div>
                <p style={{ fontSize: '.9rem', color: 'var(--brown-mid)', fontFamily: "'Noto Serif SC',serif" }}>
                  泡泡浴 · 精油护毛 · 美容造型
                </p>
              </div>
              <div className="hero-card-badge badge-open">
                <div className="badge-dot"></div>
                今日营业中
              </div>
              <div className="hero-card-badge badge-award">
                🏆 2024年度最佳宠物店
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
