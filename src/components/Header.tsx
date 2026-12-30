import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

export function Header() {
  const [activeSection, setActiveSection] = useState<(typeof navItems)[number]['href']>('#top')

  useEffect(() => {
    const sections = navItems.map(({ href }) => document.getElementById(href.slice(1)))
    function updateSection() {
      const index = sections.findLastIndex(section =>
        section && section.getBoundingClientRect().top <= Math.max(80, window.innerHeight * 0.25))
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      setActiveSection(atEnd ? '#contact' : navItems[Math.max(index, 0)].href)
    }

    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [])

  return (
    <header className="site-header">
      <a className="identity" href="#top" aria-label="Umut Efe Uygur, home">
        <span>Umut Efe Uygur</span>
        <span>Finland</span>
      </a>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            className={activeSection === item.href ? 'active' : undefined}
            key={item.href}
            href={item.href}
            aria-current={activeSection === item.href ? 'location' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
