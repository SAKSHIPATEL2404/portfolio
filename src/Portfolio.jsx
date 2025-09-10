// src/Portfolio.jsx
import React, { useRef, useState, useEffect } from "react";

import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import profilePic from "./assets/profile.jpg";
import project1 from "./assets/profile1.jpg";
import project2 from "./assets/profile2.png";
import geminiProject from "./assets/profile4 (1).png";
import project4 from "./assets/profile5.png";



const Portfolio = () => {
  const form = useRef();
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Section refs for smooth scrolling
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_pv2xotl",
        "template_5p8rrpk",
        form.current,
        "3uUsY4XBKhAizjYxj"
      )
      .then(
        (result) => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send. Please try again.");
        }
      );
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowTopBtn(true);
      else setShowTopBtn(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "Python", level: 70 },
    { name: "AI/ML", level: 60 },
  ];

  return (
    <div className="font-sans bg-gray-100 text-gray-800 relative">

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="font-bold text-xl text-purple-600 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Sakshi Patel
          </div>
          <div className="space-x-6">
            <button onClick={() => scrollToSection(aboutRef)} className="hover:text-purple-600 transition">About</button>
            <button onClick={() => scrollToSection(projectsRef)} className="hover:text-purple-600 transition">Projects</button>
            <button onClick={() => scrollToSection(skillsRef)} className="hover:text-purple-600 transition">Skills</button>
            <button onClick={() => scrollToSection(testimonialsRef)} className="hover:text-purple-600 transition">Testimonials</button>
            <button onClick={() => scrollToSection(contactRef)} className="hover:text-purple-600 transition">Contact</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-gradient-x text-white p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full opacity-10 animate-bounce-slow"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full opacity-10 animate-bounce-slow"></div>
        <img
          src={profilePic}
          alt="Profile"
          className="w-36 h-36 rounded-full mb-4 border-4 border-white shadow-lg transform hover:scale-110 transition duration-500"
        />
        <h1 className="text-5xl font-extrabold mb-2 animate-bounce">
          Sakshi Patel
        </h1>
        <p className="text-2xl mb-2 animate-pulse">
          Frontend Developer | React.js Enthusiast
        </p>
        <p className="text-md text-gray-200 animate-fadeIn delay-300 max-w-xl">
          Building interactive & responsive UIs with modern technologies
        </p>
        <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg shadow-lg font-medium hover:bg-gray-200 hover:scale-105 transition duration-300 animate-bounce">
          Download Resume
        </button>
      </section>

      {/* About Me Section */}
      <section ref={aboutRef} className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto">
          <img
            src={profilePic}
            alt="About Me"
            className="w-48 h-48 rounded-full shadow-lg"
          />
          <div className="text-gray-700 space-y-4">
            <p>
              Hi! I'm Sakshi Patel, a passionate Frontend Developer who loves
              creating clean, user-friendly, and responsive web applications
              using React.js and Tailwind CSS.
            </p>
            <p>
              Experienced in integrating APIs, building AI-powered tools, and
              optimizing web performance. I enjoy turning design concepts into
              fully functional websites.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 justify-items-center">
          {[project1, project2, geminiProject, project4].map((proj, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-500"
            >
              <img
                src={proj}
                alt={`Project ${i + 1}`}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold mb-2">
                  {i === 0
                    ? "Weather App"
                    : i === 1
                    ? "AI Voice Assistant"
                    : i === 2
                    ? "Gemini AI Chatbot"
                    : "QR Code Generator"}
                </h3>
                <p className="text-gray-600 text-sm">
                  {i === 0
                    ? "Real-time weather app using React & OpenWeather API"
                    : i === 1
                    ? "Smart assistant with speech-to-text & task automation"
                    : i === 2
                    ? "Real-time weather forecasts with Gemini AI"
                    : "Generate QR codes for URLs, text, email, or phone number"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="py-16 px-8 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {skills.map((skill, i) => (
            <div key={i}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                <div
                  className="h-4 bg-purple-600 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="py-16 px-8 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-500">
            <p>
              "Sakshi is an amazing developer! The UI she built was very
              responsive and user-friendly."
            </p>
            <p className="mt-2 font-semibold">- Client A</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition duration-500">
            <p>
              "Gemini AI Chatbot project was implemented perfectly, with smooth
              integration of real-time weather data."
            </p>
            <p className="mt-2 font-semibold">- Client B</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-16 px-8 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Contact Me</h2>
        <form
          ref={form}
          onSubmit={sendEmail}
          className="max-w-lg mx-auto bg-gray-50 p-8 rounded-xl shadow-md"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full mb-4 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full mb-4 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            required
            className="w-full mb-4 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-600 bg-gray-100">
        © 2025 Sakshi Patel | All rights reserved
      </footer>

      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 bg-purple-600 text-white p-4 rounded-full shadow-lg hover:bg-purple-700 transition"
        >
          ↑ Top
        </button>
      )}
    </div>
  );
};

export default Portfolio;
