import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "../components/Loader";

const Contact = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Match About page loader duration
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Initialize AOS animations
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="font-sans bg-white text-gray-900">
      {loading && <Loader />} {/* ✅ Same as About page */}

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center px-4 overflow-hidden">
        <img
          src="/images/contactus_bg.jpg"
          alt="Contact Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-3xl mx-auto" data-aos="zoom-in">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Get In <span className="text-yellow-400">Touch</span>
          </h1>
          <p
            className="mt-6 text-base md:text-lg text-gray-200 leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Have questions or want to work with us? Reach out today, and let’s
            build something together.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-20 px-6 relative z-20 -mt-24 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div data-aos="fade-right" className="text-gray-800">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase mb-6">
              Contact <span className="text-yellow-400">Details</span>
            </h2>
            <p className="mb-6">
              We’re here to answer your questions and discuss your business
              needs. Contact us through the following channels:
            </p>

            <div className="grid grid-cols-1 gap-6">
              {/* Address Card */}
              <div className="flex items-start space-x-4 bg-white shadow-md p-5 rounded-xl border-l-4 border-yellow-400 hover:shadow-lg transition">
                <span className="text-yellow-400 text-2xl">📍</span>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=FF-2,+Siddhivinayak+complex,+opposite+apparel+park+metro+station+new+cotton+cross+road,+Amraiwadi,+Ahmedabad+380026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline text-gray-700"
                >
                  FF-2, Siddhivinayak complex, opposite apparel park metro
                  station new cotton cross road, Amraiwadi, Ahmedabad 380026
                </a>
              </div>

              {/* Phone Card */}
              <div className="flex items-start space-x-4 bg-white shadow-md p-5 rounded-xl border-l-4 border-yellow-400 hover:shadow-lg transition">
                <span className="text-yellow-400 text-2xl">📞</span>
                <div className="flex flex-col">
                  <a href="tel:+919978210982" className="hover:underline text-gray-700">
                    +91 9978210982
                  </a>
                  <a href="tel:+918511141422" className="hover:underline text-gray-700">
                    +91 85111 41422
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex items-start space-x-4 bg-white shadow-md p-5 rounded-xl border-l-4 border-yellow-400 hover:shadow-lg transition">
                <span className="text-yellow-400 text-2xl">✉️</span>
                <a
                  href="mailto:info@theshreejiinfrastructure.com"
                  className="hover:underline text-gray-700"
                >
                  info@theshreejiinfrastructure.com
                </a>
              </div>
            </div>
          </div>
          {/* Contact Form */}
          <div
            className="bg-white/90 shadow-lg p-8 border-t-4 border-yellow-400"
            data-aos="fade-left"
          >
            <h3 className="text-xl font-bold mb-6 uppercase">
              Send Us a Message
            </h3>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                const form = e.currentTarget;
                const name = form.querySelector('input[placeholder="Your Name"]').value.trim();
                const email = form.querySelector('input[type="email"]').value.trim();
                const subject = form.querySelector('input[placeholder="Subject"]').value.trim();
                const message = form.querySelector('textarea').value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                let errors = [];
                if (!name) errors.push('Name is required');
                if (!emailRegex.test(email)) errors.push('Valid email is required');
                if (!subject) errors.push('Subject is required');
                if (message.length < 10) errors.push('Message must be at least 10 characters');
                if (errors.length) {
                  e.preventDefault();
                  alert(errors.join('\n'));
                }
              }}
              noValidate
            >
              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <input
                type="text"
                placeholder="Subject"
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                required
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-yellow-400 text-black font-bold uppercase py-3 hover:bg-yellow-500 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] w-full mt-10 mb-12 px-6">
        <iframe
          title="Company Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.101489479943!2d72.61528381543021!3d23.01086648481659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8679d2e6cc1f%3A0x3387214e32fdc10b!2s2J68%2B8XX%20Amraiwadi%20Rd%2C%20Janata%20Nagar%2C%20Amraiwadi%2C%20Ahmedabad%2C%20Gujarat%20380021!5e0!3m2!1sen!2sin!4v1693622400000!5m2!1sen!2sin"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
