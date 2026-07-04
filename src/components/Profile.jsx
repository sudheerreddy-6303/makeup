import profile from '../assets/profile.png'
import Reveal from './Reveal'

const BADGES = [
  'Freelance Makeup Artist',
  'Hair Stylist & Dresser',
  'Makeup Contractor',
  'Prosthetic & SFX Trainer',
]

export default function Profile() {
  return (
    <section id="profile" className="section-dark">
      <div className="container">
        <div className="profile-grid">
          <Reveal direction="left" className="profile-photo-wrap">
            <img src={profile} alt="Rohit Gupta, proprietor and lead makeup artist" />
            <div className="profile-photo-frame" aria-hidden="true" />
          </Reveal>

          <Reveal direction="right">
            <span className="eyebrow on-dark">Professional Profile</span>
            <h2 className="section-title">Rohit Gupta</h2>
            <p style={{ marginTop: 18, maxWidth: 560 }}>
              Proprietor and professional freelance makeup artist, hair
              stylist, hair dresser, makeup contractor, and prosthetic &amp;
              SFX theatre makeup trainer. Rohit leads a team of freelance
              makeup artists and hair stylists across Delhi.
            </p>
            <blockquote className="profile-quote">
              "9 out of 10 customers search us on Google to book our services."
            </blockquote>
            <div className="profile-badges">
              {BADGES.map((b) => (
                <span className="badge" key={b}>{b}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
