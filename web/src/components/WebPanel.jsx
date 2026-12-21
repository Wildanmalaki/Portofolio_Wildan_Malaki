import BrowserFrame from './BrowserFrame.jsx'

function WebPanel({ project }) {
  const projectDetail = project.status || project.domain

  return (
    <article className={`web-panel web-panel--${project.theme}`}>
      <div className="web-panel__copy">
        <h4 className="web-panel__name">{project.name}</h4>
        <div className="web-panel__meta">
          {projectDetail && <p className="web-panel__detail">{projectDetail}</p>}
          <nav className="web-panel__links" aria-label={`Tautan ${project.name}`}>
            {/* Tautan dipetakan dari data dan URL null tidak menjadi link. */}
            {project.links.map((link) =>
              link.url ? (
                <a
                  className="web-panel__link"
                  href={link.url}
                  key={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <span className="web-panel__pending" key={link.label}>
                  Menyusul
                </span>
              ),
            )}
          </nav>
        </div>
      </div>
      <BrowserFrame
        projectName={project.name}
        domain={project.domain}
        shot={project.shot}
        shotAlt={project.shotAlt}
        logo={project.logo}
      />
    </article>
  )
}

export default WebPanel
