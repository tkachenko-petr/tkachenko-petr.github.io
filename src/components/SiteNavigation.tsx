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
  const disclosureRef = useRef<HTMLDetailsElement>(null)
  const buttonRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = navRef.current?.closest('header')
    if (!header) return
    const root = document.documentElement
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--header-height', header.offsetHeight + 'px')
    })
    observer.observe(header)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--header-height')
    }
  }, [])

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

  useEffect(() => {
    const disclosure = disclosureRef.current!
    const button = buttonRef.current!
    const observer = new ResizeObserver(() => {
      if (!button.getClientRects().length) disclosure.open = false
    })
    // WebKit can blur the toggle before a click inside the panel.
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && disclosure.open && !disclosure.parentElement?.contains(event.target)) {
        disclosure.open = false
      }
    }
    observer.observe(button)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      observer.disconnect()
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [])

  function closeMenu() {
    if (disclosureRef.current) disclosureRef.current.open = false
  }

  return (
    <div
      className="site-navigation"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu()
      }}
      onKeyDown={event => {
        if (!disclosureRef.current?.open) return
        if (event.key === 'Escape') {
          event.preventDefault()
          closeMenu()
          buttonRef.current?.focus()
          return
        }

        // Some browser settings skip links in the native Tab sequence.
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('nav a'))
        const index = links.findIndex(link => link === event.target)
        const next = event.key === 'ArrowDown' ? index + 1 : index < 0 ? links.length - 1 : index - 1
        event.preventDefault()
        links[next]?.focus()
      }}
    >
      {/* Keep the panel outside details so desktop links are always accessible.
          The browser owns open, including interactions before hydration. */}
      <details ref={disclosureRef}>
        <summary
          ref={buttonRef}
          className="nav-toggle"
          aria-label="Меню"
          aria-controls="site-navigation"
          onClick={event => event.currentTarget.focus({ preventScroll: true })}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </summary>
      </details>
      <nav ref={navRef} id="site-navigation" className="nav-panel" aria-label="Основная навигация"
        onFocus={event => {
          if (disclosureRef.current?.open) event.target.scrollIntoView({ block: 'nearest', behavior: 'instant' })
        }}>
        {sections.map(({ id, label }) => (
          <a key={id} href={`${isCase ? '/' : ''}#${id}`} aria-current={activeId === id ? 'location' : undefined} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}
