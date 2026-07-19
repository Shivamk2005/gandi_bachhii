function QualitySwitcher({ qualities, currentQuality, onQualityChange }) {
  const qualityOptions = Object.keys(qualities).sort(
    (a, b) => {
      const order = { '480p': 1, '720p': 2, '1080p': 3 }
      return (order[a] || 99) - (order[b] || 99)
    }
  )

  return (
    <div className="quality-switcher" role="radiogroup" aria-label="Video quality">
      {qualityOptions.map((q) => (
        <button
          key={q}
          role="radio"
          aria-checked={q === currentQuality}
          className={`quality-option ${q === currentQuality ? 'active' : ''}`}
          onClick={() => onQualityChange(q)}
        >
          {q === currentQuality && <span className="quality-dot" />}
          <span className="quality-label">{q}</span>
        </button>
      ))}
    </div>
  )
}

export default QualitySwitcher
