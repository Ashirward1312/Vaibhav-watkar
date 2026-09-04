import React, { useState, useRef } from "react";
import certificateImg from '../Images/certificate.png';
// import certificateImg2 from '../Images/certificate2.png';
import certificateImg3 from '../Images/certificate3.jpeg';
import certificateImg4 from '../Images/certificate4.jpeg';
// import websiteImg from '../Images/Website.png';

// Dynamically import all images and videos from the Images folder
const imageModules = import.meta.glob('../Images/*.{png,jpg,jpeg,PNG,JPG,JPEG}', { eager: true });
const allImages = Object.values(imageModules)
  .map(mod => mod.default)
  .filter(src => {
    const lowerSrc = src.toLowerCase();
    return !lowerSrc.includes('download') && !lowerSrc.includes('vaibhav') && !lowerSrc.includes('website') && !lowerSrc.includes('certificate');
  });

const videoModules = import.meta.glob('../Images/*.mp4', { eager: true });
const allVideos = Object.values(videoModules).map(mod => mod.default);

// Filter logic for SEO and Meta
const seoImages = allImages.filter(src => !src.toLowerCase().includes('meta'));
const metaImages = allImages.filter(src => src.toLowerCase().includes('meta'));

const seoVideos = allVideos.filter(src => !src.toLowerCase().includes('meta'));
const metaVideos = allVideos.filter(src => src.toLowerCase().includes('meta'));

// Custom Video Component to handle click-to-play functionality
const VideoCard = ({ src }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  // Check if it's a GST/Tallyzone video (mobile vertical format)
  const isMobileFormat = src.toLowerCase().includes('tallyzone') || src.toLowerCase().includes('gst');

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div
      className={`relative rounded-3xl overflow-hidden shadow-xl border border-purple-100 bg-black flex items-center justify-center group cursor-pointer hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 mx-auto ${isMobileFormat ? 'w-full max-w-[280px] h-[500px] md:h-[550px]' : 'w-full h-72'
        }`}
      onClick={handlePlayPause}
    >
      <video
        ref={videoRef}
        src={src}
        className={`w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-100' : 'opacity-80 group-hover:opacity-90'}`}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        controls={isPlaying} // Show controls only when playing so user can seek/fullscreen
      />

      {/* Play Button Overlay (Visible only when paused) */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-300">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full p-5 shadow-[0_0_30px_rgba(168,85,247,0.6)] transform group-hover:scale-110 transition-transform duration-300">
            <svg className="w-10 h-10 ml-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 4l12 6-12 6z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

function Casestudies() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAllSeoImages, setShowAllSeoImages] = useState(false);

  const [showAllEdu, setShowAllEdu] = useState(false);
  const [showAllRealEstate, setShowAllRealEstate] = useState(false);
  const [showAllHealth, setShowAllHealth] = useState(false);
  const [showAllIndustry, setShowAllIndustry] = useState(false);
  const [showAllOther, setShowAllOther] = useState(false);

  const eduVideos = seoVideos.filter(src => {
    const lower = src.toLowerCase();
    return lower.includes('school') || lower.includes('tallyzone') || lower.includes('gst');
  });
  const realEstateVideos = seoVideos.filter(src => src.toLowerCase().includes('mahesh'));
  const healthVideos = seoVideos.filter(src => src.toLowerCase().includes('hospital'));
  const industryVideos = seoVideos.filter(src => src.toLowerCase().includes('ssgt'));

  const otherVideos = seoVideos.filter(src => {
    const lower = src.toLowerCase();
    return !lower.includes('school') && !lower.includes('tallyzone') && !lower.includes('gst') &&
           !lower.includes('mahesh') && !lower.includes('hospital') && !lower.includes('ssgt');
  });

  const displayedSeoImages = showAllSeoImages ? seoImages : seoImages.slice(0, 4); // 4 images for 1 row on medium/large screens

  const renderVideoSection = (title, videos, showAll, setShowAll, colorClass) => {
    if (videos.length === 0) return null;
    const displayedVideos = showAll ? videos : videos.slice(0, 3);
    return (
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <span className={`w-8 h-1 ${colorClass} rounded-full`}></span>
          {title}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedVideos.map((vid, idx) => (
            <VideoCard key={idx} src={vid} />
          ))}
        </div>
        {videos.length > 3 && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 rounded-full border border-purple-300 text-purple-600 font-semibold hover:bg-purple-50 transition-colors duration-300"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="relative py-28 bg-[#f9f7ff] text-gray-800 px-6 min-h-screen overflow-hidden">
      {/* Soft Gradient Glow (Matching About Theme) */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-purple-300/40 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-pink-300/40 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-purple-600 tracking-widest uppercase text-xs md:text-sm mb-4 font-semibold">
            My Portfolio
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Real Campaigns,{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Proven Growth
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed text-lg">
            A showcase of successful SEO, paid media, and content marketing campaigns that transformed marketing investments into measurable business growth and lasting impact.          </p>
        </div>

        {/* ================= SEO SECTION ================= */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="inline-block text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 border-b-4 border-purple-200 pb-2">
              SEO WORK
            </h2>
          </div>

          {/* SEO Video Categories */}
          {renderVideoSection("Education", eduVideos, showAllEdu, setShowAllEdu, "bg-blue-500")}
          {renderVideoSection("Real Estate", realEstateVideos, showAllRealEstate, setShowAllRealEstate, "bg-green-500")}
          {renderVideoSection("Health Care", healthVideos, showAllHealth, setShowAllHealth, "bg-red-500")}
          {renderVideoSection("Industries", industryVideos, showAllIndustry, setShowAllIndustry, "bg-yellow-500")}
          {renderVideoSection("Other Campaigns", otherVideos, showAllOther, setShowAllOther, "bg-purple-500")}

          {/* SEO Images */}
          {seoImages.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-pink-600 rounded-full"></span>
                Google Search Console Data
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {displayedSeoImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative group overflow-hidden rounded-2xl shadow-md cursor-pointer border border-pink-100 bg-white hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt={`SEO Creative ${idx}`}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 z-10 pointer-events-none"></div>
                  </div>
                ))}
              </div>
              {seoImages.length > 4 && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setShowAllSeoImages(!showAllSeoImages)}
                    className="px-6 py-2 rounded-full border border-pink-300 text-pink-600 font-semibold hover:bg-pink-50 transition-colors duration-300"
                  >
                    {showAllSeoImages ? "Show Less" : "Show More"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent my-16"></div>

        {/* ================= META SECTION ================= */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="inline-block text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 border-b-4 border-pink-200 pb-2">
              Meta Campaigns Results
            </h2>
          </div>

          {/* Meta Videos */}
          {metaVideos.length > 0 && (
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-purple-600 rounded-full"></span>
                Meta Ads Dashboard
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {metaVideos.map((vid, idx) => (
                  <VideoCard key={idx} src={vid} />
                ))}
              </div>
            </div>
          )}

          {/* Meta Images */}
          {metaImages.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                <span className="w-8 h-1 bg-pink-600 rounded-full"></span>
                Ads Campaigns & Results
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {metaImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative group overflow-hidden rounded-2xl shadow-md cursor-pointer border border-pink-100 bg-white hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300"
                    onClick={() => setSelectedImage(img)}
                  >
                    <img
                      src={img}
                      alt={`Meta Creative ${idx}`}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 z-10 pointer-events-none"></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent my-16"></div>

        {/* ================= CERTIFICATE SECTION ================= */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="inline-block text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 border-b-4 border-purple-200 pb-2">
              Certifications
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center max-w-7xl mx-auto px-4">
            <div
              className="relative group overflow-hidden rounded-md shadow-lg cursor-pointer border border-purple-100 bg-white hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 w-full"
              onClick={() => setSelectedImage(certificateImg)}
            >
              <img
                src={certificateImg}
                alt="Certificate 1"
                className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 p-2"
              />
            </div>

            {/* <div
              className="relative group overflow-hidden rounded-md shadow-lg cursor-pointer border border-purple-100 bg-white hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 w-full"
              onClick={() => setSelectedImage(certificateImg2)}
            >
              <img
                src={certificateImg2}
                alt="Certificate 2"
                className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 p-2"
              />
            </div> */}

            <div
              className="relative group overflow-hidden rounded-md shadow-lg cursor-pointer border border-purple-100 bg-white hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 w-full"
              onClick={() => setSelectedImage(certificateImg3)}
            >
              <img
                src={certificateImg3}
                alt="Certificate 3"
                className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 p-2"
              />
            </div>

            <div
              className="relative group overflow-hidden rounded-md shadow-lg cursor-pointer border border-purple-100 bg-white hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 w-full"
              onClick={() => setSelectedImage(certificateImg4)}
            >
              <img
                src={certificateImg4}
                alt="Certificate 4"
                className="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 p-2"
              />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-purple-300 to-transparent my-16"></div>

        {/* ================= WEBSITE SECTION ================= */}
        {/* <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="inline-block text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 border-b-4 border-pink-200 pb-2">
              Website Projects
            </h2>
          </div>
          <div className="flex justify-center">
            <a
              href="https://coldfistfitnessclub.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-2xl shadow-xl border border-purple-100 bg-white hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 max-w-4xl w-full block"
            >
              <img
                src={websiteImg}
                alt="Coldfist Fitness Club Website"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-10 backdrop-blur-[2px]">
                <span className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Visit Website →
                </span>
              </div>
            </a>
          </div>
        </div> */}

      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 transition-opacity"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center">
            <button
              className="absolute -top-12 right-0 text-white/70 hover:text-white font-bold text-5xl transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              &times;
            </button>
            <img
              src={selectedImage}
              alt="Expanded Creative"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Casestudies;
