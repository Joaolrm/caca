import { useState, useRef, useCallback } from 'react'
import { nicknames, photos } from './data'
import './App.css'

function FloatingHearts() {
  return (
    <div className="hearts-bg" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} className="heart" style={{ '--i': i } as React.CSSProperties}>
          💗
        </span>
      ))}
    </div>
  )
}

function PhotoCarousel() {
  const [current, setCurrent] = useState(0)
  const touchStart = useRef(0)
  const touchEnd = useRef(0)

  const goTo = useCallback((index: number) => {
    setCurrent(((index % photos.length) + photos.length) % photos.length)
  }, [])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current
    if (Math.abs(diff) > 50) {
      goTo(diff > 0 ? current + 1 : current - 1)
    }
  }

  return (
    <section className="carousel-section">
      <h2 className="section-title">Nossas memórias 📸</h2>
      <p className="section-subtitle">Desliza pra ver mais →</p>

      <div
        className="carousel"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {photos.map((photo, i) => (
            <div key={photo.src ?? photo.caption} className="carousel-slide">
              <div className="polaroid">
                {photo.src ? (
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                ) : (
                  <div className="polaroid-placeholder">
                    <span className="placeholder-emoji">{photo.placeholder}</span>
                    <p className="placeholder-text">
                      Era pra ter a nossa árvore aqui,
                      mas eu não tenho foto 🥺
                    </p>
                  </div>
                )}
                <div className="polaroid-caption">
                  <span className="polaroid-date">{photo.date}</span>
                  <span className="polaroid-text">{photo.caption}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-dots">
        {photos.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Foto ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

function NicknamesSection() {
  const [revealed, setRevealed] = useState(false)

  return (
    <section className="nicknames-section">
      <h2 className="section-title">Apelidos carinhosos 🥰</h2>
      <p className="section-subtitle">Todos eles são jeitos carinhosos de incomodar o meu bixinho</p>

      <div className="nickname-cards">
        {nicknames.map((nick, i) => (
          <div
            key={nick.name}
            className="nickname-card"
            style={{
              '--card-color': nick.color,
              '--delay': `${i * 0.15}s`,
            } as React.CSSProperties}
          >
            <span className="nickname-emoji">{nick.emoji}</span>
            <span className="nickname-name">{nick.name}</span>
          </div>
        ))}
      </div>

      <button
        className={`fifty-btn ${revealed ? 'revealed' : ''}`}
        onClick={() => setRevealed(true)}
      >
        {revealed ? (
          <span className="fifty-message">
            Os meus 50% eu tinha 😂<br />
            <span className="fifty-sub">(Agora é muito facil dizer que tu que arquitetou tudo)</span>
            <span className="fifty-extra">
              Lembra do portal que a gente passou na praia?<br />
              vai ter que casar...
            </span>
          </span>
        ) : (
          <span>Clique aqui pra uma surpresa 👀</span>
        )}
      </button>
    </section>
  )
}

const SPOTIFY_TRACK_URL =
  'https://open.spotify.com/track/55PZTNK5UmUqWktzQtU1uI?si=B85rWAuNSumHqJjOI_pRNg'

function MusicSection() {
  return (
    <section className="music-section">
      <h2 className="section-title">Nossa música 🎵</h2>
      <p className="section-subtitle">Essa foi um divisor de águas</p>

      <div className="music-card">
        <span className="music-icon">🌊</span>
        <div className="music-info">
          <span className="music-song">Reggae Das Tramanda</span>
          <span className="music-artist">Armandinho</span>
        </div>
        <a
          className="spotify-btn"
          href={SPOTIFY_TRACK_URL}
          rel="noopener noreferrer"
          onClick={(e) => {
            // WebViews (WhatsApp, Instagram, etc.) não abrem apps externos com target="_blank"
            e.preventDefault()
            window.location.assign(SPOTIFY_TRACK_URL)
          }}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"
            />
          </svg>
          Ouvir no Spotify
        </a>
      </div>
    </section>
  )
}

function LoveLetter() {
  return (
    <section className="letter-section">
      <div className="letter-card">
        <div className="letter-seal">💌</div>
        <h2 className="letter-title">Pra você, Biblinha</h2>
        <p className="letter-text">
          Cada foto aqui é um pedacinho da nossa história.
          A gente tomou banho de rio, teve sushi, oficializou,
          passou o primeiro mês, Ketchup e Mostarda na praia, jogou boliche,
          teve a rave, picadão caseiro, andou de motoca, foi ao Ninho das Águias e teve fondue —
          tava bom demais tudo isso com você.
        </p>
        <p className="letter-text">
          Ervilha, Biblinha, Cacasha, Caca, Bixinho...
          não importa o apelido, você é a pessoa
          que faz meu coração bater mais forte.
        </p>
        <p className="letter-sign">Com todo meu amor 💗</p>
        <p className="letter-date">João</p>
      </div>
    </section>
  )
}

export default function App() {
  const [opened, setOpened] = useState(false)

  if (!opened) {
    return (
      <div className="envelope-screen">
        <FloatingHearts />
        <div className="envelope-content">
          <div className="envelope-icon">💌</div>
          <h1 className="envelope-title">Tem uma cartinha pra você...</h1>
          <p className="envelope-subtitle">Da sua pessoa favorita (tomara) 😊</p>
          <button className="open-btn" onClick={() => setOpened(true)}>
            Abrir 💕
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <FloatingHearts />

      <header className="hero">
        <p className="hero-eyebrow">Dia dos Namorados 💕</p>
        <h1 className="hero-title">
          Para a minha
          <span className="hero-highlight"> Biblinha</span>
        </h1>
        <p className="hero-subtitle">Nossa história em fotos e apelidos fofos</p>
      </header>

      <PhotoCarousel />
      <MusicSection />
      <NicknamesSection />
      <LoveLetter />

      <footer className="footer">
        <p>Feito com amor, só pra você 🫶</p>
      </footer>
    </div>
  )
}
