import { FiMapPin, FiPhone, FiMail, FiGlobe } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Company</h3>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>News & Media</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li>Petroleum Refining</li>
              <li>Thermal Power Generation</li>
              <li>Gas Management</li>
              <li>Oil Extraction</li>
              <li>Chemical Processing</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Support</h3>
            <ul>
              <li>Technical Support</li>
              <li>Client Portal</li>
              <li>Documentation</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>EnergyCorp</h3>
            <p>Leading provider of comprehensive oil and gas solutions, committed to sustainable energy production and environmental stewardship.</p>
            <div className="contact-info">
              <p><FiMapPin className="icon" /> 123 Lorem Ipsum Way 78 - Australia</p>
              <p><FiPhone className="icon" /> +12 127 3002 001</p>
              <p><FiMail className="icon" /> hello@yourdomain.io</p>
              
            </div>
          </div>
        </div>
        <hr />
        <div className="footer-bottom flex flex-row">
          <div><p>Terms of Service | Privacy Policy | Environmental Policy</p>
          <p>Copyright © 2024 EnergyCorp. All rights reserved.</p></div>
          <div><p><FiGlobe className="icon" /> www.energycorp.com</p></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;