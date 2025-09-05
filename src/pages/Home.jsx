import React, { useEffect, useState, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

// ---------------- DotIndicator Component ----------------
const DotIndicator = ({ currentSlide, totalSlides, autoplayDelay = 2000, onDotClick }) => {
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    setProgress(0);
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + (100 / (autoplayDelay / 100));
      });
    }, 100);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentSlide, autoplayDelay]);

  return (
    <div className="flex justify-center items-center mt-8 mb-6 space-x-3">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onDotClick && onDotClick(index)}
          aria-label={`Go to slide ${index + 1}`}
          className={`relative w-3 h-3 rounded-full transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer ${
            index === currentSlide
              ? "bg-gradient-to-r from-yellow-500 to-yellow-300 shadow-lg shadow-yellow-400/40"
              : "bg-gray-300 hover:bg-gray-400 shadow-md"
          }`}
        >
          {index === currentSlide && (
            <span
              className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 opacity-90"
              style={{
                clipPath: `inset(0 ${100 - progress}% 0 0)`,
                transition: "clip-path 0.1s linear",
              }}
            />
          )}
          {index === currentSlide && (
            <span className="absolute inset-0 rounded-full border-2 border-yellow-400/60 animate-pulse" />
          )}
        </button>
      ))}
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef(null);

  const services = [
    {
      img: "/images/Import-export.jpg",
      title: "International Export",

      desc: "We export quality products worldwide from agriculture and garments to medicines and industrial goods.",

    },
    {
      img: "/images/Electrical Work.jpg",
      title: "Electrical Work",

      desc: "Complete electrical solutions for homes, offices, and industries with a focus on safety and efficiency.",
    },
    {
      img: "/images/construction-site-sunset.jpg",
      title: "Civil Engineering",
      desc: "End-to-end civil engineering services including design, development, and project management.",
    },
    {
      img: "/images/Mechanical Work.jpg",
      title: "Mechanical (HVAC & Piping)",
      desc: "Expert HVAC and piping services from installation to maintenance for industrial and commercial projects.",

    },
    {
      img: "/images/Plumbing.jpg",
      title: "Plumbing",

      desc: "Reliable plumbing services covering water supply, sanitary systems, repairs, and maintenance.",
    },
    {
      img: "/images/Material Supply.jpg",
      title: "Material Supply",
      desc: "Supplying premium construction materials and industrial equipment with assured quality and delivery.",
    },
    {
      img: "/images/firefighter.jpg",
      title: "Fire Fighting",
      desc: "Fire safety solutions including hydrants, sprinklers, equipment supply, and regular maintenance.",
    },
  ];

  const chooseUs = [
    "Turnkey Expertise",
    "Multi-Disciplinary Strength",
    "Proven Capability",
    "Safety & Quality Focus",
    "Energy Efficiency & Sustainability",
    "24/7 Customer Support",
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const swiperParams = {
    modules: [Autoplay],
    spaceBetween: 20,
    slidesPerView: 1,
    loop: true,
    autoplay: {
      delay: 1500,
      disableOnInteraction: false,
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
    onSlideChange: (swiper) => setCurrentSlide(swiper.realIndex),
  };

  return (
    <div className="font-sans bg-white text-gray-900">
      {loading && <Loader />}

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        <video
          src="/images/home_bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-3xl mx-auto" data-aos="zoom-in">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white uppercase">
            Shreeji <span className="text-yellow-400">Infrastructure</span>
          </h1>
          <p
            className="mt-6 text-base md:text-lg text-gray-200 leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Powering industries with world-class EPC & MEP expertise from Civil &
            Mechanical to Electrical, HVAC, Plumbing, and Fire-Fighting.
          </p>
          <p
            className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            As a multi-disciplinary contractor, we provide complete design,
            execution, and commissioning services. Our proven solutions support
            critical sectors including power & utilities, pharmaceuticals,
            manufacturing, and high-tech industries.
          </p>
          <button
            className="mt-8 px-8 py-3 bg-yellow-400 text-black font-bold uppercase tracking-wide hover:bg-yellow-500 transition-all duration-300"
            data-aos="fade-up"
            data-aos-delay="600"
            onClick={() => navigate("/ContactUs")}
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 px-6 bg-gray-50 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative ">
          <h2
            className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-12"
            data-aos="fade-up"
          >
            Our <span className="text-yellow-400">Services</span>
          </h2>

          {/* ✅ Swiper Slider */}
          <Swiper {...swiperParams} className="pb-12" onSwiper={(swiper) => (swiperRef.current = swiper)}>
            {services.map((service, i) => (
              <SwiperSlide key={i}>
                <div
                  className="bg-white shadow-lg p-8 mb-3 border-t-4 border-yellow-400 text-left transform transition duration-300 hover:-translate-y-2 hover:shadow-xl h-[400px] flex flex-col"
                  data-aos="zoom-in"
                  data-aos-delay={i * 150}
                >
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-48 object-cover mb-6"
                  />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600 flex-grow">{service.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* ✅ Custom Dots */}
          <DotIndicator
            currentSlide={currentSlide}
            totalSlides={services.length}
            autoplayDelay={2000}
            onDotClick={(index) => swiperRef.current?.slideToLoop(index)}
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 px-6 bg-yellow-400">
        <div className="max-w-5xl mx-auto text-center">
          <h2
            className="text-3xl md:text-4xl font-extrabold uppercase mb-12"
            data-aos="fade-up"
          >
            Why <span className="text-black">Choose Us</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {chooseUs.map((item, i) => (
              <div
                key={i}
                className="p-6 bg-black text-white font-semibold uppercase shadow-lg transform transition duration-300 hover:scale-105"
                data-aos="flip-left"
                data-aos-delay={i * 50}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase tracking-tight mb-12">
            Our <span className="text-yellow-400">Work</span>
          </h2>

          <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Semiconductor Manufacturing Facility Project
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">DI Water Plant</h4>
                    <p className="text-gray-600">Installed a 7000 LPH ultra-pure DIW Plant, meeting the most demanding cleanroom standards for semiconductor tools.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">HVAC – AHU Installation</h4>
                    <p className="text-gray-600">Supplied, installed, and commissioned 6 AHU Units with a total capacity of 125,000 CFM to maintain strict temperature and humidity control.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">Full Ducting Network</h4>
                    <p className="text-gray-600">Designed, fabricated, and installed an airtight ducting system optimized for cleanroom air handling.</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">Chiller Plant</h4>
                    <p className="text-gray-600">Installed and commissioned a 1000 TR Chiller Plant with complete chilled water piping for process cooling.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">Process & Utility Piping</h4>
                    <p className="text-gray-600">Executed chilled water, condensate, and process piping with contamination-free installation methods.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-gray-800">Cleanroom Material Supply</h4>
                    <p className="text-gray-600">Provided multiple specialized materials to support the semiconductor cleanroom infrastructure.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase tracking-tight mb-12">
            Our <span className="text-yellow-400">Clients</span>
          </h2>

          <div className="relative">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={30}
              slidesPerView={2}
              centeredSlides={true}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                480: { slidesPerView: 3 },
                640: { slidesPerView: 4 },
                1024: { slidesPerView: 6 },
              }}
              className="py-6"
            >
              {[
                'Adani_logo_2012.svg.png',
                'CEPT_University_New_Color_Logo.jpg',
                'GETCO_New.png',
                'Micron.jpeg',
                'Reliance.png',
                'Sterling-and-Wilson-3-768x349.jpg',
                'THERMAX.NS_BIG-c74c7308.png',
                'Torrent_Pharmaceuticals.svg.png',
                'Torrent_Power_logo.png',
                'amneal.jpg',
                'amns.jpg',
                'emcure.jpg',
                'forest.png',
                'gsrtc.jpg',
                'jio-bp-logo.png',
                'johnson.jpg',
                'mgvcl.jpg',
                'nestle.jpg',
                'pgvcl.png',
                'r&b.webp',
                'torrent- electicial-logo.0ecf58ac.png',
                'ugvcl-logo-text.png'
              ].map((logo, index) => (
                <SwiperSlide
                  key={index}
                  className="flex items-center justify-center p-4 transition-transform duration-500"
                >
                  <div className="relative h-28 w-full flex items-center justify-center">
                    <img
                      src={`/Client Logo/${logo}`}
                      alt={logo.split('.')[0].replace(/[-_]/g, ' ')}
                      className="max-h-full max-w-full object-contain transition-all duration-500 ease-in-out opacity-80
                           hover:opacity-100"
                      loading="lazy"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
      {/* History Section */}
      <section id="history" className="py-12 bg-white">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase tracking-tight mb-12">
          Our <span className="text-yellow-400">History</span>
        </h2>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side - Images */}
          <div className="relative overflow-hidden">
            <img
              src="/images/history_1.jpg"
              alt="Family 1"
              className="w-full max-w-md md:max-w-lg lg:max-w-xl h-auto shadow-lg mx-auto"
            />
         
          </div>

          {/* Right Side - Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 leading-snug">
              Quality & Passion With <br /> Our Services
            </h2>

            <h3 className="text-xl font-semibold text-gray-900 mt-6">
              Departure performed exquisite
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              SHREEJI INFRASTRUCTURE was established in 2010 with the aim of
              providing a reliable and quality service to our customers.
              Since then we have been diligently and intellectually working in various
              fields.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our modus operandi is quite clear that perseverance, dedication and
              honesty lead us to quench our thirst of providing a hassle-free service
              to our customers.{" "}
              <span className="font-semibold text-gray-900">reasonable</span>{" "}
              companions an. Amounted repeated as believed in confined juvenile.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
