import logo from '../assets/logo.png'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-grain" aria-hidden="true" />
      <div className="container hero-inner">
        <div>
          <div className="hero-eyebrow">
            <span className="line" aria-hidden="true" />
            <span className="eyebrow on-dark">Shahdara, Delhi · Doorstep Studio</span>
          </div>

          <h1>
            Makeup &amp; hair, <em>drawn to your door.</em>
          </h1>

          <p className="hero-sub">
            Rohit Gupta and a trusted team of freelance makeup artists and hair
            stylists set up a full studio wherever you are — bridal suites,
            green rooms, film sets or your own living room. No extra charge
            for the door step.
          </p>

          {/* Signature flourish — a hand-drawn echo of the "AT" logo's
              connecting swirl, drawn on load to anchor the hero */}
          <svg className="flourish-underline" viewBox="0 0 560 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              className="flourish-path"
              d="M4 30C40 4 70 4 92 22C114 40 140 40 160 20C180 0 210 4 226 18C234 25 232 34 222 34C212 34 214 22 226 16C260 0 320 0 360 20C400 40 440 30 460 12C475 -2 500 6 508 18C514 27 522 30 532 24"
              stroke="#e21c5d"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a consultation</a>
            <a href="#services" className="btn btn-ghost">View services</a>
          </div>

          <div className="hero-stats">
            <div><strong>9/10</strong><span>clients find us on Google</span></div>
            <div><strong>20+</strong><span>services, one artist studio</span></div>
            <div><strong>5</strong><span>professional courses taught</span></div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <img className="hero-logo-wrap" src={logo} alt="" />
        </div>
      </div>
    </section>
  )
}
