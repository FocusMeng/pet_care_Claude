'use client'

import { useEffect } from 'react'

export default function ClientEffects() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document
      .querySelectorAll('.reveal, .reveal-left, .reveal-right')
      .forEach((el) => io.observe(el))

    const handleAnchorClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || href === '#') return
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        const offset =
          target.getBoundingClientRect().top + window.scrollY - 80
        window.scrollTo({ top: offset, behavior: 'smooth' })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      io.disconnect()
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [])

  return null
}
