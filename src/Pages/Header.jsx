import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Case Studies", href: "#casestudies" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => link.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-[#0b0b12]/90 border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Name */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className="text-lg md:text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          Vaibhav Watkar
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`relative py-1 font-medium transition-colors duration-300 hover:text-purple-400 group ${
                activeSection === link.href.replace("#", "") ? "text-purple-400" : "text-gray-300"
              }`}
            >
              {link.label}
              {/* Active underline */}
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300 ${
                  activeSection === link.href.replace("#", "") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}

          {/* CTA */}
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="ml-4 px-5 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-600/30"
          >
            Let's Talk
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-1">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0b0b12]/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 space-y-4 text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`block py-2 font-medium border-b border-white/5 transition-colors duration-200 ${
                activeSection === link.href.replace("#", "") ? "text-purple-400" : "hover:text-purple-400"
              }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="block mt-4 text-center px-5 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium"
          >
            Let's Talk
          </a>
        </div>
      )}
    </header>
  );
}

export default Header;