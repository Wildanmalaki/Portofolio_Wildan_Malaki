function PhoneFrame({ projectName, screen, screenNumber }) {
  return (
    <div className="phone-frame">
      <div className="phone-frame__screen">
        {/* Nilai null berarti screenshot belum tersedia. */}
        {screen ? (
          <img
            className="phone-frame__image"
            src={screen}
            alt={`${projectName}, screenshot ${screenNumber}`}
            width="240"
            height="490"
            loading="lazy"
          />
        ) : (
          <span className="phone-frame__placeholder">
            Screenshot menyusul
          </span>
        )}
      </div>
    </div>
  )
}

export default PhoneFrame
