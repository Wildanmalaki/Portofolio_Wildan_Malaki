import { profile } from '../data/profile.js'

function Contact() {
  const [emailName, emailDomain] = profile.email.split('@')

  return (
    <footer
      className="contact"
      id="kontak"
      tabIndex="-1"
      aria-labelledby="contact-title"
    >
      <div className="contact__layout">
        <h2 className="contact__title" id="contact-title">
          Hubungi saya
        </h2>
        <a className="contact__email" href={`mailto:${profile.email}`}>
          {emailName}
          <wbr />
          <span className="contact__email-domain">@{emailDomain}</span>
        </a>
        <nav className="contact__links" aria-label="Kontak dan dokumen">
          <a
            className="contact__link"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="contact__link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a className="contact__link" href={profile.cv} download>
            Unduh CV
          </a>
        </nav>
        <p className="contact__location">Wildan Malaki, Jakarta</p>
      </div>
    </footer>
  )
}

export default Contact
