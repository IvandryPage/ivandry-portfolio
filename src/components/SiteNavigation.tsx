'use client'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { usePathname } from '@/i18n/routing'
import { NAV_LINKS } from '@/contents/navigation'

function LocaleSwitch({
  locale,
  pathname,
  className = '',
}: {
  locale: string
  pathname: string
  className?: string
}) {
  const localeHref = (targetLocale: 'en' | 'id') =>
    `/${targetLocale}${pathname === '/' ? '' : pathname}`

  return (
    <div
      role="group"
      className={`flex shrink-0 items-center rounded-full border border-border/60 bg-background-surface/40 p-0.5 ${className}`}
      aria-label={locale === 'id' ? 'Pilih bahasa' : 'Choose language'}
    >
      {(['en', 'id'] as const).map((item) => (
        <a
          key={item}
          href={localeHref(item)}
          aria-current={locale === item ? 'page' : undefined}
          className={`flex h-8 min-w-9 items-center justify-center rounded-full px-2 text-[9px] font-bold uppercase tracking-[0.1em] transition-colors duration-200 ${
            locale === item
              ? 'bg-brand text-brand-foreground'
              : 'text-foreground-muted hover:text-foreground'
          }`}
        >
          {item}
        </a>
      ))}
    </div>
  )
}

export function SiteNavigation() {
  const t = useTranslations('common.nav')
  const author = useTranslations('common.author')
  const locale = useLocale()
  const pathname = usePathname()
  const sectionHref = (href: string) =>
    pathname === '/' ? href : `/${locale}/${href}`
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const navScale = useTransform(scrollY, [0, 100], [1, 0.9])
  const navY = useTransform(scrollY, [0, 100], [0, 10])

  useEffect(() => {
    const unsub = scrollY.on('change', v => setIsScrolled(v > 50))
    return () => unsub()
  }, [scrollY])

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const menu = menuRef.current
    const focusableElements = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    focusableElements?.[0]?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        return
      }

      if (event.key !== 'Tab' || !focusableElements?.length) return
      const first = focusableElements.item(0)
      const last = focusableElements.item(focusableElements.length - 1)
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [isOpen])

  return (
    <>
      <div className="fixed top-10 md:top-6 inset-x-0 z-60 flex justify-center px-6 pointer-events-none">
        <motion.nav
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 0.8, 
            delay: 1,
            ease: [0.22, 1, 0.36, 1] 
          }}
          style={{ scale: navScale, y: navY }}
          className={`
            pointer-events-auto relative flex items-center justify-between
            rounded-full border border-border/50
            transition-[width,background-color,border-color,box-shadow] duration-300 ease-[0.22, 1, 0.36, 1]
            ${isScrolled 
              ? 'bg-background-surface/80 shadow-lg w-full max-w-md px-4 py-2 md:w-fit md:max-w-[calc(100vw-3rem)]'
              : 'bg-transparent border-transparent w-full max-w-7xl px-6 py-3'}
          `}
        >
          {/* Noise Overlay */}
          {isScrolled && (
            <div className="absolute inset-0 rounded-full opacity-[0.03] pointer-events-none" />
          )}

          <motion.a href={`/${locale}`} className={`flex min-h-11 shrink-0 items-center text-[10px] font-bold text-foreground uppercase transition-[letter-spacing] duration-300 ${isScrolled ? 'tracking-[0.2em]' : 'tracking-[0.4em]'}`}>
            {author('name')}<span className="text-brand">.</span>
          </motion.a>

          {/* Desktop Links - i18n Applied */}
          <div className={`hidden md:flex shrink-0 items-center ${isScrolled ? 'gap-0' : 'gap-2'}`}>
            {NAV_LINKS.map(link => (
              <motion.a
                key={link.id}
                href={sectionHref(link.href)}
                className={`flex min-h-11 shrink-0 items-center py-1.5 text-[10px] tracking-widest uppercase text-foreground-secondary hover:text-brand transition-colors duration-200 rounded-full relative group ${isScrolled ? 'px-2' : 'px-4'}`}
              >
                <span className="relative z-10">{t(link.id)}</span>
                <motion.div className="absolute inset-0 bg-brand/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            ))}
            <LocaleSwitch locale={locale} pathname={pathname} />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <LocaleSwitch locale={locale} pathname={pathname} />
            <button
              onClick={() => setIsOpen(true)}
              aria-label={locale === 'id' ? 'Buka menu navigasi' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls={isOpen ? "site-menu" : undefined}
              className="md:hidden flex h-11 w-11 items-center justify-center flex-col gap-1 px-2"
            >
              <div className="w-4 h-px bg-brand" />
              <div className="w-4 h-px bg-foreground-muted" />
            </button>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={locale === 'id' ? 'Menu navigasi' : 'Navigation menu'}
            className="fixed inset-0 z-100 bg-background flex items-center justify-center"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 flex h-11 items-center px-3 text-[10px] tracking-[0.25em] text-foreground-muted hover:text-brand uppercase transition-colors duration-200 md:right-10"
            >
              {t('close')} [×]
            </button>

            <div className="flex flex-col gap-8 text-center">
              {NAV_LINKS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={sectionHref(item.href)}
                  onClick={() => setIsOpen(false)}
                  className="group relative overflow-hidden"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <span className="block text-5xl md:text-8xl font-medium tracking-tighter text-foreground group-hover:text-brand transition-all duration-500">
                    {t(item.id)}
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-px bg-brand translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500" />
                </motion.a>
              ))}
            </div>

            <div className="absolute bottom-12 flex gap-12 text-[9px] tracking-[0.3em] uppercase text-foreground-muted font-mono">
              <span>Yogyakarta / 2027</span>
              <span className="text-brand">{t('status')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}