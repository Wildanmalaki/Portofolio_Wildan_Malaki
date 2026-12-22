import { useCallback, useRef, useState } from 'react'
import { certifications } from '../data/certifications.js'
import CertLightbox from './CertLightbox.jsx'

function Certificates() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const triggerRef = useRef(null)

  function openCertificate(index, event) {
    // Simpan tombol pemicu agar fokus dapat dipulihkan setelah lightbox ditutup.
    triggerRef.current = event.currentTarget
    setSelectedIndex(index)
  }

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  const selectedCertification =
    selectedIndex === null ? null : certifications[selectedIndex]

  return (
    <section
      className="certificates"
      id="sertifikat"
      tabIndex="-1"
      aria-labelledby="certificates-title"
    >
      <div className="certificates__layout">
        <h2 className="certificates__title" id="certificates-title">
          Sertifikat
        </h2>
        <p className="certificates__intro">
          Setiap sertifikat bisa dilihat langsung atau diverifikasi ke
          penerbitnya.
        </p>
        <div className="certificates__grid">
          {/* Setiap tile membuka sertifikat yang sesuai di lightbox. */}
          {certifications.map((certification, index) => (
            <button
              className="certificate-tile"
              type="button"
              key={certification.title}
              aria-label={`Buka sertifikat ${certification.title}`}
              aria-haspopup="dialog"
              onClick={(event) => openCertificate(index, event)}
            >
              {certification.image ? (
                <img
                  className="certificate-tile__image"
                  src={`/certs/${certification.image}`}
                  alt={`Sertifikat ${certification.title}`}
                  width="300"
                  height="220"
                  loading="lazy"
                />
              ) : (
                <span className="certificate-tile__placeholder">
                  {certification.file ? 'Sertifikat PDF' : 'Menyusul'}
                </span>
              )}
              <span className="certificate-tile__title">
                {certification.title}
              </span>
              <span className="certificate-tile__issuer">
                {certification.issuer}
              </span>
            </button>
          ))}
        </div>
      </div>
      {selectedCertification && (
        <CertLightbox
          certification={selectedCertification}
          onClose={closeLightbox}
          triggerRef={triggerRef}
        />
      )}
    </section>
  )
}

export default Certificates
