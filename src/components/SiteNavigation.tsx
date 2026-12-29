import { useEffect, useRef, useState } from 'react'

const sections = [
  { id: 'home', label: 'Главная' },
  { id: 'projects', label: 'Проекты' },
  { id: 'about', label: 'Обо мне' },
  { id: 'skills', label: 'Навыки' },
  { id: 'contacts', label: 'Контакты' },
]

export function SiteNavigation({ isCase }: { isCase: boolean }) {
  const [activeId, setActiveId] = useState(isCase ? 'projects' : sections[0].id)
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (isCase) return
    const header = navRef.current?.closest('header')
    const targets = sections
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    // A direct fragment navigation can run before React mounts the sections.
    // Leave restored scroll positions and history traversal to the browser.
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigation?.type === 'navigate' && window.scrollY === 0) {
      targets.find(target => '#' + target.id === window.location.hash)?.scrollIntoView({ behavior: 'instant' })
    }

    const last = targets.at(-1)
    let frame = 0

    function updateActiveSection() {
      frame = 0
      // Reflow can move an anchor without changing scrollY or the URL.
      const top = header?.getBoundingClientRect().bottom ?? 0
      let mostVisible = 0
      let current = sections[0].id
      for (const target of targets) {
        const rect = target.getBoundingClientRect()
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, top)
        if (visible > mostVisible) {
          mostVisible = visible
          current = target.id
        }
      }

      // Keep the last navigation target active at the document end, including the footer.
      const viewportBottom = window.scrollY + window.innerHeight
      if (last && window.scrollY > 0 && viewportBottom >= document.documentElement.scrollHeight - 2) {
        current = last.id
      }
      setActiveId(current)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    if (header) observer.observe(header)
    targets.forEach(target => observer.observe(target))
    scheduleUpdate()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [isCase])

  return (
    <div
      className="site-navigation"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !isOpen) return
        event.preventDefault()
        setIsOpen(false)
        buttonRef.current?.focus()
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="nav-toggle"
        aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={isOpen}
        aria-controls="site-navigation"
        onClick={() => setIsOpen(open => !open)}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d={isOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
        </svg>
      </button>
      <nav ref={navRef} id="site-navigation" className="nav-panel" aria-label="Основная навигация" data-open={isOpen}>
        {sections.map(({ id, label }) => (
          <a key={id} href={`${isCase ? '/' : ''}#${id}`} aria-current={activeId === id ? 'location' : undefined} onClick={() => setIsOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}
