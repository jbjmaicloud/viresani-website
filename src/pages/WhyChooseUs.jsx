import "./WhyChooseUs.css";
import { FaUserCog, FaClock, FaCheckCircle } from "react-icons/fa";

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="container">

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-lg-4 col-md-6">
            <div className="why-card">
              <div className="icon-box">
                <FaUserCog />
              </div>

              <h4>Skilled Technicians</h4>
              <p>
                Our certified professionals provide expert computer, printer
                and IT hardware solutions with precision and reliability.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-4 col-md-6">
            <div className="why-card">
              <div className="icon-box">
                <FaClock />
              </div>

              <h4>24/7 Service Support</h4>
              <p>
                We are available round-the-clock to ensure smooth performance
                and uninterrupted business operations.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-lg-4 col-md-6">
            <div className="why-card">
              <div className="icon-box">
                <FaCheckCircle />
              </div>

              <h4>Quality Guarantee</h4>
              <p>
                We deliver premium quality service with complete customer
                satisfaction and long-term reliability.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
