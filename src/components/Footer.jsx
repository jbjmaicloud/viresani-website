import "./Footer.css";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-overlay"></div>

      <div className="container footer-grid">

        {/* BRAND */}
        <div className="footer-box">
          <h3>Viresani Technologies</h3>
          <p>
            Your trusted IT service partner for
            repair, networking, AMC and hardware solutions.
          </p>

          <div className="social">
            <a href="#"><FaFacebookF/></a>
            <a href="#"><FaTwitter/></a>
            <a href="#"><FaLinkedinIn/></a>
            <a href="#"><FaInstagram/></a>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footer-box">
          <h4>Contact</h4>

          <p><FaPhoneAlt/> +91 8275116547</p>
          <p><FaEnvelope/> info@sriganntech.com</p>
          <p><FaMapMarkerAlt/> Pune, Maharashtra</p>
        </div>

        {/* HOURS */}
        <div className="footer-box">
          <h4>Opening Hours</h4>

          <div className="hours">
            <span>Monday - Friday</span>
            <span>06.00 AM - 10.00 PM</span>
          </div>

          <div className="hours">
            <span>Saturday </span>
            <span>08.00 AM - 06.00 PM</span>
          </div>

          <div className="hours">
            <span>Sunday</span>
            <span className="closed">Closed</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 JBJMAI Cloud Pvt Ltd | All Rights Reserved
      </div>

    </footer>
  );
}
