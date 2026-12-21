import { useEffect, useRef } from 'react'
import { getLenis } from '../smoothScroll.js'

function CertLightbox({ certification, onClose, triggerRef }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    const triggerElement = triggerRef.current

    // Kunci halaman di belakang dialog dan pindahkan fokus ke tombol tutup.
    getLenis()?.stop()
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return
      }

      const focusableElements = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) {
        event.preventDefault()
        dialogRef.current.focus()
      } else if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault()
        lastElement.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      getLenis()?.start()
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      triggerElement?.focus()
    }
  }, [onClose, triggerRef])

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="cert-lightbox" onMouseDown={handleBackdropClick}>
      <section
        className="cert-lightbox__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-lightbox-title"
        ref={dialogRef}
        tabIndex="-1"
      >
        <button
          className="cert-lightbox__close"
          type="button"
          onClick={onClose}
          ref={closeButtonRef}
        >
          Tutup
        </button>
        {certification.image ? (
          <img
            className="cert-lightbox__image"
            src={`/certs/${certification.image}`}
            alt={`Sertifikat ${certification.title}`}
            width="300"
            height="220"
            loading="lazy"
          />
        ) : (
          <div className="cert-lightbox__placeholder">Menyusul</div>
        )}
        <div className="cert-lightbox__details">
          <div>
            <h2 className="cert-lightbox__title" id="cert-lightbox-title">
              {certification.title}
            </h2>
            <p className="cert-lightbox__issuer">{certification.issuer}</p>
          </div>
          {certification.verifyUrl && (
            <a
              className="cert-lightbox__verify"
              href={certification.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka halaman verifikasi
            </a>
          )}
        </div>
      </section>
    </div>
  )
}

export default CertLightbox
