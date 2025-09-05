import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = React.useRef(null);
  const step = Math.ceil(end / (duration / 1));


  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) observer.observe(counterRef.current);
    return () => {
      if (counterRef.current) observer.unobserve(counterRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let currentCount = 0;
    const timer = setInterval(() => {
      currentCount += step;
      if (currentCount >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(currentCount);
      }
    }, 1);
    return () => clearInterval(timer);
  }, [isVisible, end, step]);

  return <span ref={counterRef}>{count}</span>;
};

export default function Aboutus() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize AOS animations
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });

    // Set loading to false after 1900ms to match Home page
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  // Reusable button classes
  const btnBase =
    "inline-flex items-center justify-center px-5 py-2.5 font-medium text-sm uppercase tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 active:scale-95";

  const btnPrimary =
    "bg-yellow-400 text-black hover:bg-yellow-500 hover:shadow-[0_0_15px_rgba(253,228,40,0.7)] hover:scale-105 transition-all duration-300";

  const btnDark =
    "bg-black text-yellow-400 border border-yellow-400 hover:bg-gray-900 hover:text-white hover:scale-105 hover:shadow-[0_0_15px_rgba(253,228,40,0.7)] transition-transform duration-300";


  const imgHoverClasses =
    "w-full h-64 object-cover transition-transform duration-300 ease-out group-hover:scale-105";
  const imgOverlay =
    "absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 bg-black transition-opacity duration-300";

  return (
    <div className="font-sans">
      {loading && <Loader />}

      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: "url('/images/aboutus_bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-4" data-aos="fade-up">
          <h1 className="text-6xl font-bold mb-4">ABOUT <span className="text-yellow-400">COMPANY</span></h1>
          <p className="text-lg opacity-90">
            From Project Initiation For Management To Civil Service With Site-specific
          </p>
          <p className="text-lg opacity-90">Technology, We Provide Total Project Solutions.</p>
        </div>
      </section>

      {/* Our History Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-12" data-aos="fade-right">
            <p className="text-sm text-yellow-400 font-semibold mb-2">About Us</p>
            <h2 className="text-3xl font-bold text-gray-800">
              Shreeji Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="group relative overflow-hidden rounded-lg" data-aos="zoom-in">
              <img
                src="images/Shreeji Infrastructure_ABUS.jpg"
                alt="Construction Building 1"
                className={imgHoverClasses}
              />
              <div className={imgOverlay} />
            </div>
            <div
              className="group relative overflow-hidden rounded-lg"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <img
                src="/images/our_mission.jpg"
                alt="Construction Building 2"
                className={imgHoverClasses}
              />
              <div className={imgOverlay} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div data-aos="fade-up-right">
              <p className="text-gray-600 mb-4">
                At Shreeji Infrastructure, one of our proudest milestones is the successful execution of the Swift
                Project for Micron Semiconductor Technology India Pvt. Ltd. at their Sanand Plant.
                This project showcased our ability to design, execute, and commission highly complex,
                precision-driven EPC and MEP works for a global semiconductor manufacturer under
                stringent timelines and quality requirements.
              </p>
              <p className="text-gray-600">
                The project scope covered a 1000 TR Chiller Plant, cleanroom HVAC ducting, 7000 LPH DI water systems,
                and contamination-free utility piping all executed under strict global semiconductor standards.
                This reinforced our role as a trusted partner for mission-critical industrial projects.
              </p>

            </div>
            <div data-aos="fade-up-left" data-aos-delay="200">
              <p className="text-gray-600 mb-4">
                Established in 2010, SHREEJI INFRASTRUCTURE has been at the forefront of providing
                reliable and quality services to our valued customers. Over the years, we have
                expanded our expertise across various sectors, consistently delivering excellence
                through dedication and hard work.
              </p>
              <p className="text-gray-600">
                Our foundation is built on the principles of perseverance, dedication, and
                unwavering honesty. These core values guide us in our mission to provide
                hassle-free, top-tier services that exceed our clients' expectations in every
                project we undertake.
              </p>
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
          <div className="mb-12" data-aos="fade-right">
            <p className="text-sm text-yellow-400 font-semibold mb-2">
              SHREEJI INFRASTRUCTURE </p>
            <h2 className="text-3xl font-bold text-gray-800">Built on Three Steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="text-center" data-aos="flip-left">
              <div className="group relative mb-6 overflow-hidden rounded-lg">
                <img
                  src="/images/How_we_work.jpg"
                  alt="Our People"
                  className={imgHoverClasses}
                />
                <div className={imgOverlay} />
                <div className="absolute bottom-4 left-4 bg-yellow-400 text-black px-3 py-1 text-sm font-bold">
                  01
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">OUR PEOPLE</h3>
              <p className="text-sm text-gray-600">
                Expert specialists with dedication to deliver quality infrastructure solutions.
              </p>
            </div>

            {/* Card 2 */}
            <div className="text-center" data-aos="flip-left" data-aos-delay="200">
              <div className="group relative mb-6 overflow-hidden rounded-lg">
                <img
                  src="/images/Shreeji Infrastructure_ABUS.jpg"
                  alt="Our Process"
                  className={imgHoverClasses}
                />
                <div className={imgOverlay} />
                <div className="absolute bottom-4 left-4 bg-yellow-400 text-black px-3 py-1 text-sm font-bold">
                  02
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">OUR PROCESS</h3>
              <p className="text-sm text-gray-600">
                Customer-centric service approach with innovation and advanced technology.
              </p>
            </div>

            {/* Card 3 */}
            <div className="text-center" data-aos="flip-left" data-aos-delay="400">
              <div className="group relative mb-6 overflow-hidden rounded-lg">
                <img
                  src="/images/our_mission.jpg"
                  alt="Materialise"
                  className={imgHoverClasses}
                />
                <div className={imgOverlay} />
                <div className="absolute bottom-4 left-4 bg-yellow-400 text-black px-3 py-1 text-sm font-bold">
                  03
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">MATERIALISE</h3>
              <p className="text-sm text-gray-600">
                Quality and reliability in every project execution with precision and safety.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 -lg shadow-lg" data-aos="fade-right">
            <p className="text-gray-800 mb-6">
              "SHREEJI INFRASTRUCTURE delivered exceptional quality in our electrical installation
              project. Their team's professionalism and attention to detail exceeded our
              expectations. We highly recommend their services."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-400 -full flex items-center justify-center mr-4">
                <span className="font-bold text-black">RS</span>
              </div>
              <div>
                <div className="font-semibold">Satisfied Client</div>
                <div className="text-sm text-gray-500">Construction Project</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 -lg shadow-lg" data-aos="fade-left">
            <p className="text-gray-800 mb-6">
              "Working with SHREEJI INFRASTRUCTURE on our export logistics was seamless. Their
              innovative approach and reliable service helped us expand our business internationally
              with confidence."
            </p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-400 -full flex items-center justify-center mr-4">
                <span className="font-bold text-black">HC</span>
              </div>
              <div>
                <div className="font-semibold">Happy Customer</div>
                <div className="text-sm text-gray-500">Export Business</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Side - Specialization */}
          <div data-aos="fade-up-right">
            <div className="mb-12">
              <p className="text-3xl text-yellow-400 font-semibold mb-2">Specialization</p>
              <h2 className="text-2xl font-bold text-gray-800">
                We are adept at delivering a variety of industrial and commercial projects,
                including but not limited to:
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">✔</span>
                Power plant operation, piping & structure works
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">✔</span>
                Plant erection, utility duct design & installation
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">✔</span>
                Industrial and commercial wiring, cabling, and panel installation
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">✔</span>
                Fire fighting system design, installation, and commissioning
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-2">✔</span>
                Industrial shed, canopy fabrication, and construction
              </li>
            </ul>
          </div>

          {/* Right Side - Call to Action */}
          <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-lg" data-aos="fade-up-left">
            <h3 className="text-xl font-bold mb-4">NEXT STEP</h3>
            <p className="text-sm mb-6">
              Ready to start your next project with <span className="font-semibold">SHREEJI INFRASTRUCTURE</span>?
              Contact our team of experts for consultation and move your project forward with quality assurance.
            </p>
            <button
              className={`${btnBase} ${btnPrimary}`}
              onClick={() => navigate("/ContactUs")}
            >
              CONTACT US
            </button>
          </div>
        </div>
      </section>
      {/* Yellow CTA Section */}
      <section className="py-16 bg-yellow-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center">
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0" data-aos="fade-right">
            <h2 className="text-3xl font-bold text-black mb-4">
              The first thing we build is relationships
            </h2>
            <p className="text-black mb-6">
              At SHREEJI INFRASTRUCTURE, we believe that strong relationships are the foundation of
              successful projects. Our customer-centric approach ensures lasting partnerships built
              on trust and excellence.
            </p>
            <button className={`${btnBase} ${btnDark}`} onClick={() => navigate("/ContactUs")}>BUILD WITH US</button>
          </div>

          <div className="w-full lg:w-1/2" data-aos="fade-left">
            <div className="group relative overflow-hidden -lg">
              <img
                src="../images/How_we_work.jpg"
                alt="Building Relationships"
                className="w-full h-64 object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 bg-black transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-12 text-center" data-aos="fade-up">
            <p className="text-sm text-yellow-400 font-semibold mb-2">Leadership</p>
            <h2 className="text-3xl font-bold text-gray-800">Meet Our Founders</h2>
            <p className="text-gray-600 mt-2">
              The visionaries who established Shreeji Infrastructure and continue
              to drive its success with passion, dedication, and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Founder 1 */}
            <div
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              data-aos="fade-right"
            >
              <img
                src="/images/founder1.jpg"
                alt="Founder 1"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-800">Mr. Rajesh Patel</h3>
                <p className="text-yellow-500 font-medium mb-3">Founder & Managing Director</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  As the visionary founder of Shreeji Infrastructure, Mr. Patel has
                  led the company from its inception to becoming a trusted EPC & MEP
                  solutions provider. His strategic thinking and decades of industry
                  expertise continue to guide the organization.
                </p>
              </div>
            </div>

            {/* Founder 2 */}
            <div
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              data-aos="fade-left"
            >
              <img
                src="/images/founder2.jpg"
                alt="Founder 2"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-800">Mr. Kiran Shah</h3>
                <p className="text-yellow-500 font-medium mb-3">Co-Founder & Director</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Co-founder of Shreeji Infrastructure, Mr. Shah plays a key role in
                  operations and project execution. His leadership ensures quality,
                  timely delivery, and customer satisfaction across all major projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
