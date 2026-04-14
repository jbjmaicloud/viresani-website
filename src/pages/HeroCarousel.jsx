import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "./HeroCarousel.css";

export default function HeroCarousel() {
  return (
    <section className="hero">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4500 }}
        loop
      >
        {/* SLIDE 1 */}
        <SwiperSlide>
          <div className="slide s1">
            <div className="overlay" />
            <div className="content">
              <h1>
                Professional <span>Computer Repair</span>
              </h1>
              <p>
                Trusted solutions for laptops, desktops & printers
              </p>
              <button>Get Free Quote</button>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 2 */}
        <SwiperSlide>
          <div className="slide s2">
            <div className="overlay" />
            <div className="content">
              <h1>
                Enterprise <span>IT Solutions</span>
              </h1>
              <p>
                System integration & networking services
              </p>
              <button>Contact Us</button>
            </div>
          </div>
        </SwiperSlide>

        {/* SLIDE 3 */}
        <SwiperSlide>
          <div className="slide s3">
            <div className="overlay" />
            <div className="content">
              <h1>
                Rental <span>Laptops & Desktops</span>
              </h1>
              <p>
                Affordable rentals for business & events
              </p>
              <button>View Plans</button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
