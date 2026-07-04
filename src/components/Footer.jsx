import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo} alt="Artist Makeup's A2Z logo" />
            <span>Artist Makeup's A2Z</span>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h5>Explore</h5>
              <a href="#services">Services</a>
              <a href="#courses">Courses</a>
              <a href="#profile">Profile</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-col">
              <h5>Studio</h5>
              <p>1/5468, St. No. 16, Balbir Nagar Extension</p>
              <p>Shahdara, Delhi – 32</p>
              <p>Near Chohan Optical</p>
            </div>
            <div className="footer-col">
              <h5>Contact</h5>
              <a href="tel:7310016001">7310016001</a>
              <a href="mailto:atmakeupsstudio@gmail.com">atmakeupsstudio@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Artist Makeup's A2Z. All rights reserved.</span>
          <span>Doorstep makeup &amp; hair studio, Delhi.</span>
        </div>
      </div>
    </footer>
  )
}
