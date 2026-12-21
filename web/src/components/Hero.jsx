import { profile } from '../data/profile.js'

function Hero() {
  const nameParts = profile.name.split(' ')

  return (
    <section
      className="hero"
      id="atas"
      tabIndex="-1"
      aria-labelledby="hero-name"
    >
      <div className="hero__blue">
        <div className="hero__content">
          <h1 className="hero__name" id="hero-name">
            {/* Setiap kata menjadi satu baris sesuai susunan nama di hero. */}
            {nameParts.map((part) => (
              <span className="hero__name-mask" key={part}>
                <span className="hero__name-line">{part}</span>
              </span>
            ))}
          </h1>
          <img
            className="hero__portrait"
            src="/foto/foto-hero.webp"
            alt="Wildan Malaki mengenakan seragam hitam"
            width="463"
            height="600"
          />
          <div className="hero__details">
            <p className="hero__roles">
              <span>{profile.role1}</span>
              <span>{profile.role2}</span>
            </p>
            <nav className="hero__links" aria-label="Kontak dan profil">
              <a className="hero__link" href={profile.cv} download>
                Unduh CV
              </a>
              <a
                className="hero__link"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="hero__link"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a className="hero__link" href={`mailto:${profile.email}`}>
                Email
              </a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
