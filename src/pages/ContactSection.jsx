import "./ContactSection.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className="contact-section">
      <div className="container">
        <div className="row g-5">

          {/* LEFT INFO */}
          <div className="col-lg-4">
            <div className="contact-info">

              <div className="info-item">
                <FaMapMarkerAlt />
                <div>
                  <h6>Office Address</h6>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>

              <div className="info-item">
                <FaPhoneAlt />
                <div>
                  <h6>Call Us</h6>
                  <p>+91 8275116547</p>
                </div>
              </div>

              <div className="info-item">
                <FaEnvelope />
                <div>
                  <h6>Email Us</h6>
                  <p>info@viresani.com</p>
                </div>
              </div>

           

              {/* MAP */}
              <div className="info-map">
                <iframe
                  title="map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2879.4154401310693!2d73.7416711737243!3d18.657009864995207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2ba008dc3f269%3A0xe97c045076365540!2sSignet%20Park!5e0!3m2!1sen!2sin!4v123456"
                  loading="lazy"
                ></iframe>
              </div>

            </div>
          </div>

          {/* FORM */}
          <div className="col-lg-8">
            <div className="contact-form">

              <h3>Get In Touch</h3>
              <p>
                Fill the form and our team will contact you shortly.
              </p>

              <form>
                <div className="form-grid">

                  <input type="text" placeholder="Your Name" />
                  <input type="email" placeholder="Your Email" />
                  <input className="full" type="text" placeholder="Your Subject" />

                  <textarea
                    className="full"
                    rows="5"
                    placeholder="Write Your Message"
                  ></textarea>

                </div>

                <button className="send-btn">
                  Send Message
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
