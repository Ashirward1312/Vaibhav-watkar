import { useState, useEffect } from "react";
import { FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { Mail, Phone, ArrowUp } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#casestudies" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.round(progress));
      setShowButton(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // SVG circle progress values
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <footer className="relative bg-[#f9f7ff] text-gray-800 pt-16 pb-8 px-6 overflow-hidden border-t border-purple-100">
      {/* Background Soft Glows */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-purple-200/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-pink-200/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent inline-block">
            Vaibhav Watkar
          </h2>
          <p className="text-gray-600 leading-relaxed max-w-xs">
            Performance Marketing Strategist helping ambitious brands turn ad spend into predictable revenue.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Links</h3>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-gray-600 hover:text-purple-600 transition-colors font-medium hover:translate-x-1 inline-block transition-transform duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Contact</h3>
          <div className="space-y-4">
            <a href="mailto:watkarvaibhav16@gmail.com" className="flex items-center gap-3 text-gray-600 hover:text-purple-600 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-purple-50 group-hover:border-purple-200 transition-all">
                <Mail className="w-4 h-4 text-purple-500" />
              </div>
              <span className="font-medium text-sm">watkarvaibhav16@gmail.com</span>
            </a>
            
            <a href="tel:+918982804998" className="flex items-center gap-3 text-gray-600 hover:text-purple-600 transition-colors group">
              <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center border border-purple-50 group-hover:border-purple-200 transition-all">
                <Phone className="w-4 h-4 text-purple-500" />
              </div>
              <span className="font-medium text-sm">+91 89828 04998</span>
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-purple-200 to-transparent opacity-60 mb-8" />

      {/* Bottom Bar */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm font-medium text-center md:text-left">
          © {new Date().getFullYear()} Vaibhav Watkar. All rights reserved.
        </p>

        
      </div>

      {/* Scroll-to-Top Button with Progress Ring */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-8 right-8 z-50 group transition-all duration-500 ${
          showButton ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
        }`}
      >
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-300 scale-110" />

        {/* SVG Progress Ring */}
        <svg width="56" height="56" className="relative z-10 -rotate-90 drop-shadow-lg">
          {/* Track */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="white"
            stroke="#e9d5ff"
            strokeWidth="4"
          />
          {/* Progress arc */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="url(#progressGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-200"
          />
          <defs>
            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        {/* Arrow Icon centered inside ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <ArrowUp className="w-5 h-5 text-purple-600 group-hover:text-pink-600 group-hover:-translate-y-0.5 transition-all duration-300" />
        </div>

        {/* Percentage tooltip */}
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg">
          {scrollProgress}% scrolled
        </span>
      </button>
    </footer>
  );
}

export default Footer;
