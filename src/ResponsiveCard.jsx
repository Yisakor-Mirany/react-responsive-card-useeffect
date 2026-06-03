import { useState, useEffect } from 'react'
import './ResponsiveCard.css'

const MOBILE_BREAKPOINT = 768

function ResponsiveCard() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  // The dependency array is empty ([]) so this effect runs only once on mount
  // and cleans up on unmount. The resize handler reads from window directly,
  // so no dependencies are needed. If the dependency array were omitted entirely,
  // the effect would re-run after every render, attaching a new listener each
  // time without removing the previous one — causing a memory leak and
  // degraded performance.
  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const isMobile = windowSize.width < MOBILE_BREAKPOINT

  return (
    <div className={`card ${isMobile ? 'card--mobile' : 'card--desktop'}`}>
      <div className="card__header">
        <h1 className="card__title">
          {isMobile ? '📱 Mobile View' : '🖥️ Desktop View'}
        </h1>
      </div>

      <div className="card__body">
        <div className="card__dimensions">
          <div className="card__dimension">
            <span className="card__label">Width</span>
            <span className="card__value">{windowSize.width}px</span>
          </div>
          <div className="card__dimension">
            <span className="card__label">Height</span>
            <span className="card__value">{windowSize.height}px</span>
          </div>
        </div>

        <div className="card__breakpoint">
          <span className="card__badge">
            Breakpoint: {MOBILE_BREAKPOINT}px
          </span>
        </div>

        <p className="card__hint">
          Resize your browser window to see the card respond in real time.
        </p>
      </div>
    </div>
  )
}

export default ResponsiveCard
