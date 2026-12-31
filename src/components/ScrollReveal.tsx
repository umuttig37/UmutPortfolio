import { useEffect } from 'react'

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const root = document.documentElement
    const targets = document.querySelectorAll<HTMLElement>('.reveal-target')
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      }
    })

    // Reset beyond the slide-in distance so the transition cannot trigger itself.
    const reset = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.classList.remove('is-visible')
      }
    }, { rootMargin: '32px 0px' })

    root.classList.add('reveal-enabled')
    targets.forEach((target) => {
      reveal.observe(target)
      reset.observe(target)
    })

    return () => {
      reveal.disconnect()
      reset.disconnect()
      root.classList.remove('reveal-enabled')
    }
  }, [])

  return null
}
