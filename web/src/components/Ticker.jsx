import { profile } from '../data/profile.js'

// Salinan pita ditandai agar tidak dibacakan dua kali oleh pembaca layar.
function TickerGroup({ duplicate = false }) {
  return (
    <div className="ticker__group" aria-hidden={duplicate || undefined}>
      {/* Urutan item mengikuti data ticker di profile.js. */}
      {profile.ticker.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
          <span className="ticker__separator" aria-hidden="true" />
        </span>
      ))}
    </div>
  )
}

function Ticker() {
  return (
    <div className="ticker" role="region" aria-label="Bidang dan teknologi">
      <div className="ticker__track">
        <TickerGroup />
        {/* Grup kedua memungkinkan animasi berulang tanpa jeda visual. */}
        <TickerGroup duplicate />
      </div>
    </div>
  )
}

export default Ticker
