import { useHydrated } from '../useHydrated'
import { LightboxProvider } from './Lightbox'
import { useLayoutEffect, useRef, useState } from 'react'
import { BrandMark } from './BrandMark'
import { SiteFooter } from './SiteFooter'
import { SiteNavigation } from './SiteNavigation'
import { setupPageMotion } from '../motion'
import { applyTheme, getInitialTheme } from '../theme'
import '../App.css'
import type { ReactNode } from 'react'

export function SiteLayout({ children, isCase = false }: { children: ReactNode; isCase?: boolean }) {
  const pageRef = useRef<HTMLDivElement>(null)
  // Prepare hidden card states before the first paint, without hiding the page.
  useLayoutEffect(() => {
    if (pageRef.current) {
      pageRef.current.dataset.ready = 'true'
      return setupPageMotion(pageRef.current)
    }
  }, [])

  return (
    <div className="design-page" ref={pageRef}>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <div className="page-shell">
        <header className="site-header">
          <a href={isCase ? "/#home" : "#main"} className="identity intro-enter intro-brand">
            <BrandMark />
            <span className="identity-copy">
              <span className="identity-name">Ткаченко Пётр</span>
              <span className="identity-role">Веб-разработчик</span>
            </span>
            <span className="sr-only">{isCase ? 'На главную' : 'К началу страницы'}</span>
          </a>
          <SiteNavigation isCase={isCase} />
          <div className="header-actions">
            <ThemeToggle />
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <LightboxProvider>{children}</LightboxProvider>
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}

function ThemeToggle() {
  const hydrated = useHydrated()
  const [selected, setTheme] = useState<ReturnType<typeof getInitialTheme>>()
  const theme = selected ?? (hydrated ? getInitialTheme() : 'dark')
  const themeAction = theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    setTheme(nextTheme)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={themeAction}
      title={themeAction}
      onClick={toggleTheme}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : (
          <path d="M20.5 13.1A8.6 8.6 0 0 1 10.9 3.5a8.6 8.6 0 1 0 9.6 9.6Z" />
        )}
      </svg>
    </button>
  )
}
