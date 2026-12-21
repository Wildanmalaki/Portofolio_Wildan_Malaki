import { useEffect, useState } from 'react'
import { getLenis } from '../smoothScroll.js'

const navigation = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Karya', href: '#karya' },
  { label: 'Perjalanan', href: '#perjalanan' },
  { label: 'Sertifikat', href: '#sertifikat' },
  { label: 'Kontak', href: '#kontak' },
]

function Header() {
  // State ini mengatur buka-tutup navigasi pada layar kecil.
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  function navigateTo(event, href) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.getElementById(href.slice(1))
    if (!target) {
      return
    }

    event.preventDefault()
    closeMenu()

    const header = document.querySelector('.site-header')
    const headerPosition = header
      ? window.getComputedStyle(header).position
      : 'static'
    const headerOffset =
      headerPosition === 'fixed' || headerPosition === 'sticky'
        ? header.getBoundingClientRect().height
        : 0
    const targetPosition = target.getBoundingClientRect().top + window.scrollY

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    const focusTarget = () => target.focus({ preventScroll: true })
    const lenis = getLenis()

    if (lenis) {
      lenis.start()
      lenis.scrollTo(targetPosition, {
        offset: -headerOffset,
        duration: 1.4,
        onComplete: focusTarget,
      })
    } else {
      window.scrollTo(0, targetPosition - headerOffset)
      focusTarget()
    }
  }

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    getLenis()?.stop()

    return () => getLenis()?.start()
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="site-header__brand"
          href="#atas"
          onClick={(event) => navigateTo(event, '#atas')}
        >
          Wildan Malaki
        </a>
        {/* Klik tombol membalik state menu dan nilai aria-expanded. */}
        <button
          className="site-header__menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>
        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="header-navigation"
          aria-label="Navigasi utama"
        >
          <ul className="site-nav__list">
            {/* Tautan navigasi dibuat dari satu daftar agar label dan tujuan konsisten. */}
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  className="site-nav__link"
                  href={item.href}
                  onClick={(event) => navigateTo(event, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
