const screenshotDimensions = {
  '/projects/bookcase-1.webp': { width: 1356, height: 592 },
  '/projects/techinsight-1.webp': { width: 1360, height: 632 },
}

function BrowserFrame({ projectName, domain, shot, shotAlt, logo }) {
  const dimensions = shot ? screenshotDimensions[shot] : null
  const screenModifier = logo
    ? ' browser-frame__screen--logo'
    : !shot
      ? ' browser-frame__screen--placeholder'
      : ''

  if (shot && (!dimensions || !shotAlt)) {
    throw new Error(`Dimensi atau teks alternatif screenshot ${projectName} belum tersedia.`)
  }

  return (
    <div className="browser-frame">
      <div className="browser-frame__toolbar" aria-hidden="true">
        <span className="browser-frame__dots">
          <span />
          <span />
          <span />
        </span>
        <span className="browser-frame__address">
          {domain || 'Belum online'}
        </span>
      </div>
      <div className={`browser-frame__screen${screenModifier}`}>
        {shot ? (
          <img
            className="browser-frame__image"
            src={shot}
            alt={shotAlt}
            width={dimensions.width}
            height={dimensions.height}
            loading="lazy"
          />
        ) : logo ? (
          <img
            className="browser-frame__logo"
            src={logo}
            alt={`Logo ${projectName}`}
            width="225"
            height="225"
            loading="lazy"
          />
        ) : (
          <span className="browser-frame__placeholder">Screenshot menyusul</span>
        )}
      </div>
    </div>
  )
}

export default BrowserFrame
