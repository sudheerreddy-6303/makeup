import Reveal from './Reveal'

// Sample look-inspiration photos (free-to-use stock photography from
// Pexels — https://www.pexels.com/license/ — swap these for your own
// portfolio shots whenever you're ready; see README).
const LOOKS = [
  { src: 'https://images.pexels.com/photos/34955448/pexels-photo-34955448.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Bridal Glam' },
  { src: 'https://images.pexels.com/photos/37710473/pexels-photo-37710473.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Bridal Prep' },
  { src: 'https://images.pexels.com/photos/10561323/pexels-photo-10561323.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Floral Updo' },
  { src: 'https://images.pexels.com/photos/11742214/pexels-photo-11742214.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Traditional Glam' },
  { src: 'https://images.pexels.com/photos/33945853/pexels-photo-33945853.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Artistry In Progress' },
  { src: 'https://images.pexels.com/photos/9941096/pexels-photo-9941096.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Elegant Updo' },
  { src: 'https://images.pexels.com/photos/7605002/pexels-photo-7605002.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Party Glam' },
  { src: 'https://images.pexels.com/photos/33945859/pexels-photo-33945859.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Glitter Eyes' },
  { src: 'https://images.pexels.com/photos/355063/pexels-photo-355063.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Floral Hair Vine' },
  { src: 'https://images.pexels.com/photos/30809480/pexels-photo-30809480.jpeg?auto=compress&cs=tinysrgb&w=700', caption: 'Bridal Radiance' },
]

// Duplicated once so the marquee track can loop seamlessly.
const TRACK = [...LOOKS, ...LOOKS]

export default function Gallery() {
  return (
    <section id="gallery" className="section-alt">
      <div className="container">
        <Reveal direction="left" className="section-kicker center">
          <span className="eyebrow">Look Book</span>
          <h2 className="section-title">Sample looks</h2>
          <p style={{ maxWidth: 560 }}>
            A moving preview of the makeup and hair styles on offer —
            drifting by, left to right, non-stop.
          </p>
        </Reveal>

        <Reveal>
          <div className="gallery-marquee">
            <div className="gallery-track">
              {TRACK.map((look, i) => (
                <div className="gallery-card" key={`${look.caption}-${i}`}>
                  <img src={look.src} alt={look.caption} loading="lazy" />
                  <span className="gallery-caption">{look.caption}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <p className="gallery-note">
          Sample look-inspiration images — swap in your own portfolio photos any time (see README).
        </p>
      </div>
    </section>
  )
}
