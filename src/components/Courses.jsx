import Reveal from './Reveal'

const COURSES = [
  { num: '01', title: 'Basic Makeup Course' },
  { num: '02', title: 'Advance Makeup Course' },
  { num: '03', title: 'Prosthetic & SFX Makeup Course' },
  { num: '04', title: 'Basic Hair Styles Course' },
  { num: '05', title: 'Basic to Advance Hair Styles Course' },
]

export default function Courses() {
  return (
    <section id="courses" className="section-alt">
      <div className="container">
        <Reveal direction="left" className="section-kicker center">
          <span className="eyebrow">Learn With Us</span>
          <h2 className="section-title">Courses that train working artists</h2>
          <p style={{ maxWidth: 560 }}>
            Taught by a working professional artist and trainer — each course
            moves from technique to portfolio-ready skill.
          </p>
        </Reveal>

        <Reveal>
          <div className="courses-rail">
            {COURSES.map((c) => (
              <div className="course-card" key={c.num}>
                <span className="course-num">{c.num}</span>
                <h4>{c.title}</h4>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
