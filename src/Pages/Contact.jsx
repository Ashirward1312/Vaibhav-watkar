import { Mail, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="relative min-h-screen bg-[#0b0b12] text-white flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-600/30 blur-[150px]" />
      <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-pink-600/30 blur-[150px]" />

      {/* Visible Background Graph (Optional for consistency with Hero) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          <polyline
            fill="none"
            stroke="#a855f7"
            strokeWidth="4"
            points="0,150 80,120 150,140 220,80 300,100 380,60 500,20"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        <p className="text-purple-400 tracking-widest uppercase text-xs md:text-sm mb-4 font-semibold">
          Get in Touch
        </p>

        <h1 className="font-extrabold leading-tight mb-8">
          <span className="block text-[clamp(2.5rem,5vw,4rem)] bg-gradient-to-r from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
            Let's Scale Your Brand
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm md:text-base text-gray-400 leading-7 mb-16">
          Ready to turn ad spend into predictable revenue? Reach out to me and let's discuss how we can grow your business together.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto">
          {/* Email */}
          <a
            href="mailto:watkarvaibhav16@gmail.com"
            className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 group shadow-lg backdrop-blur-sm"
          >
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all duration-300 border border-purple-500/20 group-hover:border-purple-500/50">
              <Mail className="w-7 h-7 text-purple-400 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-200 group-hover:text-white">Email</h3>
            <p className="text-gray-400 text-sm md:text-base text-center group-hover:text-purple-200 transition-colors break-all">
              watkarvaibhav16@gmail.com
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/vaibhav-watkar-b3619a329/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 group shadow-lg backdrop-blur-sm"
          >
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all duration-300 border border-purple-500/20 group-hover:border-purple-500/50">
              <FaLinkedin className="w-7 h-7 text-purple-400 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-200 group-hover:text-white">LinkedIn</h3>
            <p className="text-gray-400 text-sm md:text-base text-center group-hover:text-purple-200 transition-colors">
              Vaibhav Watkar
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+918982804998"
            className="flex flex-col items-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 group shadow-lg backdrop-blur-sm"
          >
            <div className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:from-purple-500/40 group-hover:to-pink-500/40 transition-all duration-300 border border-purple-500/20 group-hover:border-purple-500/50">
              <Phone className="w-7 h-7 text-purple-400 group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-200 group-hover:text-white">Phone</h3>
            <p className="text-gray-400 text-sm md:text-base text-center group-hover:text-purple-200 transition-colors">
              +91 89828 04998
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
