import { projects } from '../data/projects.js'
import AppPanel from './AppPanel.jsx'
import NetworkGallery from './NetworkGallery.jsx'
import WebPanel from './WebPanel.jsx'

function Works() {
  const appProjects = projects.filter((project) => project.type === 'app')
  const webProjects = projects.filter((project) => project.type === 'web')

  return (
    <section
      className="works"
      id="karya"
      tabIndex="-1"
      aria-labelledby="works-title"
    >
      <div className="works__layout">
        <h2 className="works__title" id="works-title">
          Karya
        </h2>
        <section className="works__group" aria-labelledby="works-apps-title">
          <h3 className="works__group-title" id="works-apps-title">
            Aplikasi mobile
          </h3>
          <div className="works__projects">
            {/* Data aplikasi dipetakan menjadi panel sesuai urutannya. */}
            {appProjects.map((project) => (
              <AppPanel key={project.name} project={project} />
            ))}
          </div>
        </section>
        <section className="works__group" aria-labelledby="works-web-title">
          <h3 className="works__group-title" id="works-web-title">
            Website
          </h3>
          <div className="works__projects">
            {/* Data website menggunakan panel browser tanpa deskripsi tambahan. */}
            {webProjects.map((project) => (
              <WebPanel key={project.name} project={project} />
            ))}
          </div>
        </section>
        <section className="works__group" aria-labelledby="works-network-title">
          <h3 className="works__group-title" id="works-network-title">
            Jaringan
          </h3>
          <NetworkGallery />
        </section>
      </div>
    </section>
  )
}

export default Works
