import { networkWorks } from '../data/networkWorks.js'

function NetworkGallery() {
  return (
    <div className="network-gallery">
      {/* Dokumentasi jaringan ditampilkan sesuai urutan sumbernya. */}
      {networkWorks.map((item) => (
        <figure className="network-gallery__item" key={item.src}>
          <img
            className="network-gallery__image"
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
          />
          <figcaption className="network-gallery__caption">
            {item.title}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default NetworkGallery
