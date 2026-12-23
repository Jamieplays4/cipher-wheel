
import { useState, useRef } from 'react'
import './App.css'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
const LETTER_STEP = 360 / 26

function App() {
  const [cipherRotation, setCipherRotation] = useState(0)
  const [rotationOffset, setRotationOffset] = useState(0)

  const draggingCipher = useRef(false)
  const previousAngle = useRef(null)

  const normalizeRotation = (rotation) =>
    ((rotation % 360) + 360) % 360

  const getCipherOffset = () =>
    Math.round(cipherRotation / LETTER_STEP) % 26

  const getPointerAngle = (event) => {
    const disk = event.currentTarget.getBoundingClientRect()

    return Math.atan2(
      event.clientY - (disk.top + disk.height / 2),
      event.clientX - (disk.left + disk.width / 2)
    ) * (180 / Math.PI)
  }

  const startCipherDrag = (event) => {
    if (event.button !== undefined && event.button !== 0) return

    draggingCipher.current = true

    previousAngle.current = getPointerAngle(event)

    dragStartRotation.current = latestRotation.current

    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveCipherDrag = (event) => {
    if (!draggingCipher.current) return

    const currentAngle = getPointerAngle(event)

    let difference = currentAngle - previousAngle.current

    if (difference > 180) difference -= 360
    if (difference < -180) difference += 360

    latestRotation.current += difference

    setCipherRotation(
      normalizeRotation(latestRotation.current)
    )

    previousAngle.current = currentAngle
  }

  const endCipherDrag = () => {
    if (!draggingCipher.current) return

    draggingCipher.current = false
    previousAngle.current = null

    const snappedRotation =
      Math.round(latestRotation.current / LETTER_STEP) * LETTER_STEP

    const movement =
      Math.round(
        (snappedRotation - dragStartRotation.current) / LETTER_STEP
      )

    latestRotation.current = snappedRotation

    setCipherRotation(
      normalizeRotation(snappedRotation)
    )

    setRotationOffset((current) => current - movement)
  }

  const rotateCipher = (direction) => {
    latestRotation.current += direction * LETTER_STEP

    setCipherRotation(
      normalizeRotation(latestRotation.current)
    )

    setRotationOffset((current) => current - direction)
  }

  const resetCipher = () => {
    latestRotation.current = 0
    dragStartRotation.current = 0

    setCipherRotation(0)
    setRotationOffset(0)
  }

  return (
    <div className="site">

      {/* HEADER */}

      <header className="header">

        <div className="header-left">
          <a href="#top" className="logo">221B</a>
          <span className="header-divider"></span>
          <span className="header-label">CIPHER ARCHIVE</span>
        </div>

        <nav className="header-nav">
          <a href="#cipher">CIPHER</a>
          <a href="#about">ABOUT</a>
        </nav>

      </header>

      <main id="top">

        {/* HERO */}

        <section className="hero">

          <div className="hero-label">
            <span>221B / CRYPTOGRAPHIC ARCHIVE</span>
            <span>VOL. 001 — EST. 2026</span>
          </div>

          <h1>
            THE
            <br />
            <em>CIPHER.</em>
          </h1>

          <p className="hero-text">
            An interactive alphabet cipher wheel.
            Rotate, align, and explore the mechanics
            of alphabetic substitution.
          </p>

          <div className="hero-line"></div>

          <div className="hero-meta">
            <span>ARCHIVE STATUS</span>
            <strong>ACTIVE</strong>
          </div>

          <div className="hero-meta">
            <span>AVAILABLE LETTERS</span>
            <strong>026</strong>
          </div>

        </section>

        {/* CIPHER WHEEL */}

        <section className="cipher-section" id="cipher">

          <div className="section-heading">
            <span>01 / CIPHER MECHANISM</span>
            <span>ALPHABETIC SUBSTITUTION</span>
          </div>

          <div className="cipher-intro">

            <h2>
              ALPHABET
              <br />
              <em>WHEEL.</em>
            </h2>

            <p>
              A rotating alphabet disk for manual substitution.
              Align the inner and outer alphabets to establish
              a cipher and explore alternative letter mappings.
            </p>

          </div>

          <div className="cipher-tool">

            <div className="cipher-disk">

              {/* RADIAL DIVIDERS */}

              <div className="cipher-dividers">
                {alphabet.map((letter, index) => (
                  <span
                    key={letter}
                    style={{
                      transform: `rotate(${index * LETTER_STEP + LETTER_STEP / 2}deg)`,
                    }}
                  />
                ))}
              </div>

              <div className="cipher-indicator"></div>

              {/* OUTER ALPHABET */}

              <div className="cipher-ring outer-ring">

                {alphabet.map((letter, index) => {
                  const angle = index * LETTER_STEP

                  return (
                    <span
                      key={letter}
                      style={{
                        transform: `
                          rotate(${angle}deg)
                          translateY(-145px)
                          rotate(-${angle}deg)
                        `,
                      }}
                    >
                      {letter}
                    </span>
                  )
                })}

              </div>

              {/* INNER ROTATING ALPHABET */}

              <div
                className="cipher-ring inner-ring"
                style={{
                  transform: `rotate(${cipherRotation}deg)`,
                }}
                onPointerDown={startCipherDrag}
                onPointerMove={moveCipherDrag}
                onPointerUp={endCipherDrag}
                onPointerCancel={endCipherDrag}
                role="slider"
                tabIndex={0}
                aria-label="Cipher wheel rotation"
                aria-valuenow={getCipherOffset()}
                aria-valuemin={0}
                aria-valuemax={25}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    rotateCipher(-1)
                  }

                  if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    rotateCipher(1)
                  }

                  if (event.key === 'Home') {
                    event.preventDefault()
                    resetCipher()
                  }
                }}
              >

                {alphabet.map((letter, index) => {
                  const angle = index * LETTER_STEP

                  return (
                    <span
                      key={letter}
                      style={{
                        transform: `
                          rotate(${angle}deg)
                          translateY(-90px)
                          rotate(-${angle + cipherRotation}deg)
                        `,
                      }}
                    >
                      {letter}
                    </span>
                  )
                })}

              </div>

              <div className="cipher-center">
                221B
              </div>

            </div>

            {/* READOUT */}

            <div className="cipher-readout">
              <div>
                <span>ROTATION OFFSET</span>
                <strong>
                  {rotationOffset > 0 ? '+' : ''}{rotationOffset}
                </strong>
              </div>

              <div>
                <span>INNER ALIGNMENT</span>
                <strong>
                  {alphabet[getCipherOffset()]} / A
                </strong>
              </div>

              <div>
                <span>LETTER POSITIONS</span>
                <strong>026</strong>
              </div>

            </div>

            {/* CONTROLS */}

            <div className="cipher-controls">

              <button
                className="cipher-control-button"
                onClick={() => rotateCipher(-1)}
                aria-label="Rotate counterclockwise"
              >
                −
              </button>

              <button
                className="cipher-reset-button"
                onClick={resetCipher}
              >
                RESET ALIGNMENT
              </button>

              <button
                className="cipher-control-button"
                onClick={() => rotateCipher(1)}
                aria-label="Rotate clockwise"
              >
                +
              </button>

            </div>

            {/* INSTRUCTIONS */}

            <div className="cipher-instruction">

              <span>FIELD INSTRUCTION</span>

              <p>
                Drag the inner alphabet to establish a substitution.
                Release to snap the wheel into its nearest letter
                alignment. Alternatively, use the left and right
                arrow keys or the rotation controls.
              </p>

            </div>

          </div>

        </section>

        {/* ABOUT */}

        <section className="about" id="about">

          <div className="section-heading">
            <span>02 / METHOD</span>
            <span>FIELD NOTES</span>
          </div>

          <div className="about-content">

            <h2>
              Every message
              <br />
              has another meaning.
            </h2>

            <p>
              Cryptography transforms ordinary communication
              into systems of symbols, substitutions, and
              patterns. The cipher wheel explores one of the
              fundamental mechanisms behind coded messages.
            </p>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer>
        <span>221B CIPHER ARCHIVE</span>
        <span>EST. 2026</span>
      </footer>

    </div>
  )
}

export default App
