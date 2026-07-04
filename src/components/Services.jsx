import Reveal from './Reveal'

const GROUPS = [
  {
    title: 'Bridal & Wedding',
    sub: 'The full occasion',
    items: [
      'Bridal makeup',
      'Pre-bridal beauty work',
      'Haldi ceremony makeup',
      'Engagement makeup',
      'Reception makeup',
      'Groom makeup package',
      'Wedding event makeups',
    ],
  },
  {
    title: 'Everyday & Events',
    sub: 'Parties & occasions',
    items: [
      'Basic makeup',
      'Party makeup',
      'Annual school function makeup',
      'Auto expo model makeup',
      'Fashion show makeup',
      'Event show makeup',
      'Other events, on request',
    ],
  },
  {
    title: 'Screen & Stage',
    sub: 'Film, TV & theatre',
    items: [
      'Photoshoot model makeup',
      'Theatre character & actor makeup',
      'Annual Ram Leela makeup',
      'Web series artist makeup',
      'Film & movie artist makeup',
      'News channel makeup contracts',
    ],
  },
  {
    title: 'Hair Styling',
    sub: 'With hair accessories',
    items: [
      'Basic hair style',
      'Party wear hair style',
      'Advance hair style',
      'Every-occasion hair style',
      'Crimping hair style',
      'Ironing curls hair style',
      'Tong curls hair style',
      'Styled with pins, clips, tiaras & accessories',
    ],
  },
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <Reveal direction="left" className="section-kicker center">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-title">Services, A to Z</h2>
          <p style={{ maxWidth: 560 }}>
            One studio, every occasion — from a first haldi ceremony to a
            feature film set, makeup and hair styled to the moment.
          </p>
        </Reveal>

        <Reveal>
          <div className="services-grid">
            {GROUPS.map((g) => (
              <div className="service-card" key={g.title}>
                <span className="sub">{g.sub}</span>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="doorstep-banner">
          <span>💄</span>
          <span><strong>Doorstep studio set-up</strong> at your home, hotel room or venue — no extra charge.</span>
        </Reveal>
      </div>
    </section>
  )
}
