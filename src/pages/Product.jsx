import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "../components/Loader";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';

const Products = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const projectDetails = {
    title: "Flagship Achievement  Swift Project for Micron Semiconductor",
    description: "At Shreeji Infrastructure, one of our proudest milestones is the successful execution of the Swift Project for Micron Semiconductor Technology India Pvt. Ltd. at their Sanand Plant. This project showcased our ability to design, execute, and commission highly complex, precision-driven EPC and MEP works for a global semiconductor manufacturer under stringent timelines and quality requirements.",
    scope: [
      "DI Water Plant (Type-1 Water for Semiconductor Tools) – Installed a 7000 LPH ultra-pure DIW Plant, meeting the most demanding cleanroom standards.",
      "HVAC – AHU Installation – Supplied, installed, and commissioned 6 AHU Units with a total capacity of 125,000 CFM to maintain strict temperature and humidity control.",
      "Full Ducting Network – Designed, fabricated, and installed an airtight ducting system optimized for cleanroom air handling.",
      "Chiller Plant – Installed and commissioned a 1000 TR Chiller Plant with complete chilled water piping for process cooling.",
      "Process & Utility Piping – Executed chilled water, condensate, and process piping with contamination-free installation methods.",
      "Cleanroom Material Supply – Provided multiple specialized materials to support the semiconductor cleanroom infrastructure."
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {loading && <Loader />}

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/work_bg.jpg" 
            alt="Our Work Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Work</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Showcasing our expertise in complex industrial and infrastructure projects
          </p>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center uppercase tracking-tight mb-12">
          Our  <span className="text-yellow-400">Project</span>
          </h2>

          <div className="bg-white rounded-xl shadow-lg p-8 md:p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              {projectDetails.title}
            </h3>
            
            <p className="text-gray-700 mb-8 text-center max-w-4xl mx-auto">
              {projectDetails.description}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {projectDetails.scope.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-start" data-aos="fade-up" data-aos-delay={index * 100}>
                    <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-gray-800">
                        {item.split('–')[0].trim()}
                      </h4>
                      <p className="text-gray-600">
                        {item.split('–').slice(1).join('–').trim()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {projectDetails.scope.slice(3).map((item, index) => (
                  <div key={index} className="flex items-start" data-aos="fade-up" data-aos-delay={(index + 3) * 100}>
                    <div className="bg-yellow-100 p-2 rounded-full mr-4 mt-1">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-gray-800">
                        {item.split('–')[0].trim()}
                      </h4>
                      <p className="text-gray-600">
                        {item.split('–').slice(1).join('–').trim()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 text-center">
              <p className="text-gray-600 mb-6">
                For more information about our capabilities and past projects, please contact us.
              </p>
              <button 
                onClick={() => navigate('/ContactUs')}
                className="px-8 py-3 bg-yellow-400 text-black font-semibold  hover:bg-yellow-500 transition-colors duration-300"
              >
                Contact Us
              </button>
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
                        <div className="relative h-20 w-full flex items-center justify-center">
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
    </div>
  );
};

export default Products;
