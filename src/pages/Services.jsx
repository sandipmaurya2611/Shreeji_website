import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

import ServiceModal from "../components/ServiceModal";
import Loader from "../components/Loader";

const servicesData = [
  {
    id: 1,
    title: "Civil Engineering",
    description:
      "Comprehensive civil works including industrial sheds, fabrication, construction, and project management consultancy.",
    images: [
      "/services photo/construction2.jpg",
      "/services photo/construction1.jpg",
    ],
    content: [
      "Execution of industrial sheds, PEB and LGS structures, and heavy-duty foundations.",
      "Building construction, renovation, modification, strengthening works, and waterproofing.",
      "Specialized flooring, core cutting, grouting, repair works, and painting solutions.",
      "Roads, canals, water management, and government infrastructure projects.",
      "Project Management Consultancy (PMC) for design, quality, and execution monitoring.",
    ],
  },
  {
    id: 2,
    title: "Mechanical & HVAC Solutions",
    description:
      "Cutting-edge HVAC and mechanical services including chiller plants, AHU systems, ducting, and process piping.",
    images: [
      "/services photo/mech1.jpg",
      "/services photo/mech2.jpg",
    ],
    content: [
      "Design and installation of HVAC systems including chillers, AHUs, ducting, and exhaust systems.",
      "Precision cleanroom HVAC and contamination-free process air handling solutions.",
      "Mechanical piping, welding, fabrication, and hot/cold insulation works.",
      "Utility duct design, installation, and long-term O&M support for plants.",
      "Energy-efficient and sustainable HVAC designs for pharma, semiconductor, and food industries.",
    ],
  },
  {
    id: 3,
    title: "Electrical Engineering",
    description:
      "Complete electrical solutions from power distribution to solar, HT/LT substations, wiring, and energy audits.",
    images: [
      "/services photo/electic3.jpg",
      "/services photo/electic4.jpg",
    ],
    content: [
      "Turnkey electrification projects with LT/HT substations up to 66kV.",
      "Panel installation, cabling, wiring, street lighting, and solar plant projects.",
      "Energy-efficient lighting, automation, and renewable energy systems.",
      "Fire alarm, CCTV, data cabling, and ELV system integration.",
      "Electrical safety audits, AMC services, and 24/7 technical support.",
    ],
  },
  {
    id: 4,
    title: "Plumbing Solutions",
    description:
      "Reliable plumbing systems for industrial, commercial, and residential projects including RO, ETP, and STP piping.",
    images: [
      "/services photo/plumber1.jpg",
      "/services photo/plumber2.jpg",
    ],
    content: [
      "Complete water supply and sanitary installations for residential and industrial use.",
      "Piping and installation for RO plants, ETPs, and STPs.",
      "Design and commissioning of drainage, pressurized water, and process pipelines.",
      "Leak-proof and contamination-free piping for pharma and food industries.",
      "Maintenance contracts with a focus on water conservation and sustainability.",
    ],
  },
  {
    id: 5,
    title: "Fire-Fighting Systems",
    description:
      "End-to-end fire safety solutions from system design to installation, testing, and commissioning.",
    images: [
      "/services photo/firefighter1.jpg",
      "/services photo/firefighter2.jpg",
    ],
    content: [
      "Design, fabrication, and installation of hydrants, sprinklers, and pump houses.",
      "Fire alarm systems, emergency lighting, and integrated safety solutions.",
      "Supply and installation of fire pumps, piping, and certified safety equipment.",
      "Compliant with NFPA, IS, and other international fire safety standards.",
      "Testing, commissioning, and AMC services for long-term safety assurance.",
    ],
  },
  {
    id: 6,
    title: "Material Supply",
    description:
      "Trusted supplier of engineering goods, industrial tools, and construction materials with assured quality and delivery.",
    images: [
      "/services photo/material1.jpg",
      "/services photo/material2.jpg",
    ],
    content: [
      "Supply of construction materials including cement, steel, and aggregates.",
      "Electrical goods, piping systems, and mechanical fabrication components.",
      "Industrial consumables, chemicals, and specialized engineering equipment.",
      "Certified vendor network ensuring quality and durability of supplied items.",
      "Customized procurement solutions and on-time delivery for EPC projects.",
    ],
  },
];

const Services = () => {
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    // Initialize AOS animations
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out"
    });

    // Set loading to false after 1900ms to match Home page
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const handleServiceClick = (service) => {
    setSelectedService(service);
    document.body.style.overflow = "hidden";
  };

  const handleCloseModal = () => {
    setSelectedService(null);
    document.body.style.overflow = "auto";
  };

  const Counter = ({ end, duration = 2 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const increment = end / (duration * 60);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);

      return () => clearInterval(timer);
    }, [end, duration]);

    return <span>{count}</span>;
  };

  return (
    <div className="font-sans">
      {loading && <Loader />}

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0">
          <img
            src="/images/services_bg.jpg"
            alt="Services Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div
          className="relative z-10 max-w-4xl mx-auto px-4"
          data-aos="fade-up"
        >
          <h1 className="text-6xl font-bold mb-4">SERVICES</h1>
          <p className="text-lg opacity-90">
            From Project Initiation For Management To Civil Service With
            Site-specific
          </p>
          <p className="text-lg opacity-90">
            Technology, We Provide Total Project Solutions.
          </p>
        </div>
      </section>

      {/* Three Main Services */}
      <section className="py-20 bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                className="flex flex-col justify-between text-center bg-white p-8 rounded-lg shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300"
                onClick={() => handleServiceClick(service)}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div>
                  <h3 className="text-xl font-bold mb-4 text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Button */}
                <div className="mt-6 flex items-center justify-center">
                  <button className="w-12 h-10 bg-black text-white font-semibold rounded-md hover:bg-gray-800 transition-colors flex items-center justify-center text-lg">
                    →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Service Modal */}
      {selectedService && (
        <ServiceModal service={selectedService} onClose={handleCloseModal} />
      )}

      {/* Construction Services Section */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img
            src="/images/services_bg.jpg"
            alt="Construction Services Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div
              className="w-full lg:w-1/2 mb-8 lg:mb-0"
              data-aos="fade-right"
            >
              <img
                src="/images/services_infra.jpg"
                alt="Construction Services"
                className="w-full h-96 object-cover"
              />
            </div>
            <div
              className="w-full lg:w-1/2 lg:pl-12"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <div className="bg-white p-8 shadow-lg">
                <h2 className="text-3xl font-bold mb-4">
                  Shreeji Infrastructure Services
                </h2>
                <p className="text-gray-600 mb-6">
                  In this day to day work offering you fast materials supported,
                  fast, high quality consulting for increasing your business
                  productivity
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "International Export",
                    "Material Supply",
                    "Mechanical Work",
                    "Civil Engineering",
                    "Plumbing Work",
                    "Electrical Work",
                    "Fire Fighting",
                  ].map((item, i) => (
                    <li className="flex items-center" key={i}>
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <button className="bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-gray-800 transition-colors" onClick={() => navigate("/ContactUs")}>
                  GET STARTED
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4">
          <div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center text-black"
            data-aos="fade-up"
          >
            {/* Successful Projects */}
            <div>
              <div className="text-4xl font-bold text-black mb-2">
                <Counter end={142} />
                <span className="text-black">+</span>
              </div>
              <div className="text-sm font-semibold text-black mb-1">
                Successful Projects
              </div>
              <div className="text-xs text-gray-800">
                Delivered across Civil, Mechanical, Electrical, HVAC, and Utilities.
              </div>
            </div>

            {/* Years of Excellence */}
            <div data-aos="fade-up" data-aos-delay="200">
              <div className="text-4xl font-bold text-black mb-2">
                <Counter end={15} />
                <span className="text-black">+</span>
              </div>
              <div className="text-sm font-semibold text-black mb-1">
                Years of Excellence
              </div>
              <div className="text-xs text-gray-800">
                Providing turnkey EPC & MEP solutions since 2010.
              </div>
            </div>

            {/* Industry Leaders */}
            <div data-aos="fade-up" data-aos-delay="400">
              <div className="text-4xl font-bold text-black mb-2">
                22<span className="text-black">+</span>
              </div>
              <div className="text-sm font-semibold text-black mb-1">
                Industry Leaders
              </div>
              <div className="text-xs text-gray-800">
                Adani, Reliance, Micron, Torrent, Zydus, Nestle & more.
              </div>
            </div>

            {/* Happy Clients */}
            <div data-aos="fade-up" data-aos-delay="600">
              <div className="text-4xl font-bold text-black mb-2">
                <Counter end={200} />
                <span className="text-black">+</span>
              </div>
              <div className="text-sm font-semibold text-black mb-1">
                Happy Clients
              </div>
              <div className="text-xs text-gray-800">
                Long-term partnerships built on trust and quality.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built on Three Steps */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-12" data-aos="fade-up">
            <p className="text-sm text-yellow-400 font-semibold mb-2">
              SHREEJI INFRASTURE
            </p>
            <h2 className="text-3xl font-bold text-gray-800">
              Built on Three Steps
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "OUR PEOPLE", img: "/images/people.jpg", num: "01" },
              { title: "OUR PROCESS", img: "/images/process.jpg", num: "02" },
              { title: "MATERIALISE", img: "/images/material.jpg", num: "03" },
            ].map((step, index) => (
              <div className="text-center" key={index} data-aos="zoom-in" data-aos-delay={index * 200}>
                <div className="relative mb-6">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute bottom-4 left-4 bg-yellow-400 text-black px-3 py-1 text-sm font-bold">
                    {step.num}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">
                  Appropriately emphasize technically sound benefits for
                  economically sound opportunities.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="relative py-16">
        <div className="absolute inset-0">
          <img
            src="/images/services_bg.jpg"
            alt="Capabilities Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div
              className="w-full lg:w-1/2 text-white mb-8 lg:mb-0"
              data-aos="fade-right"
            >
              <h2 className="text-3xl font-bold mb-6">
                Capabilities Deliver
                <br />
                Optimal Results
              </h2>
              <div className="space-y-2">
                {[
                  "Turnkey Expertise",
                  "Multi-Disciplinary Strength",
                  "Proven Capability",
                  "Safety & Quality Focus",
                  "Energy Efficiency & Sustainability",
                  "24/7 Customer Support",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="group p-4 rounded-lg transition-all duration-300 cursor-pointer border-l-4 hover:bg-gray-700/50 hover:border-yellow-400"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                      <h3 className="text-white font-semibold group-hover:text-yellow-300 transition-colors duration-300">
                        {item}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-300 mt-6">
              Our portfolio reflects over a decade of EPC & MEP excellence, 
              delivering projects that embody innovation, precision, 
              and sustainable infrastructure solutions across diverse industries.
              </p>
            </div>
            <div
              className="w-full lg:w-1/2"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <img
                src="/images/service_container.jpg"
                alt="Construction worker"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
