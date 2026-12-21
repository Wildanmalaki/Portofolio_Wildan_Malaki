import PhoneFrame from './PhoneFrame.jsx'

function AppPanel({ project }) {
  return (
    <article className={`project-card project-card--${project.theme}`}>
      <div className="project-card__copy">
        <h4 className="project-card__title">{project.name}</h4>
        <p className="project-card__description">{project.description}</p>
        <p className="project-card__stack">{project.stack}</p>
        <nav className="project-card__links" aria-label={`Tautan ${project.name}`}>
          {/* Tautan dipetakan dari data; URL null hanya menjadi label teks. */}
          {project.links.map((link) =>
            link.url ? (
              <a
                className="project-card__link"
                href={link.url}
                key={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <span className="project-card__pending" key={link.label}>
                Menyusul
              </span>
            ),
          )}
        </nav>
      </div>
      <div
        className="project-card__phones"
        role="group"
        aria-label={`Tampilan aplikasi ${project.name}`}
      >
        {/* Setiap nilai null tetap memakai placeholder Screenshot menyusul. */}
        {project.screens.map((screen, index) => (
          <div
            className={
              index === 1
                ? 'project-card__phone project-card__phone--offset'
                : 'project-card__phone'
            }
            key={`${project.name}-${index}`}
          >
            <PhoneFrame
              projectName={project.name}
              screen={screen}
              screenNumber={index + 1}
            />
          </div>
        ))}
      </div>
    </article>
  )
}

export default AppPanel
