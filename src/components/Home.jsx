

import { useEffect, useState } from "react";

const images = [
  "/images/hero-banner-1.webp",
  "/images/hero-banner-2.png",
  "/images/hero-banner-3.png",
  "/images/hero-banner-4.png",
  "/images/hero-banner-5.png",
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatic slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#001D2B] text-white">

      {/* Background Image Slider */}
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center
              transition-opacity duration-1000 ease-in-out
              ${activeSlide === index ? "opacity-100" : "opacity-0"}
            `}
          />
        ))}
      </div>

      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#001D2B] via-[#001D2B]/90 to-[#001D2B]/45"></div>

      {/* Additional Background Effects */}
      <div className="absolute inset-0 bg-[#001D2B]/15"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center min-h-screen pt-32 pb-20 lg:pt-36">

          {/* LEFT CONTENT */}
          <div className="w-full max-w-[650px]">

            {/* Badge */}
            <div className="inline-flex items-center gap-3 border border-green-400/30 bg-green-500/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>

              <span className="text-green-400 text-xs sm:text-sm font-semibold tracking-[2px]">
                POWERING A SUSTAINABLE FUTURE
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-bold leading-[1.12] tracking-tight">
              <span className="block">Building a</span>
              <span className="block">Brighter</span>
              <span className="block text-[#16C784]">
                Energy Future.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 text-gray-300 text-base sm:text-lg leading-8 max-w-[550px]">
              Reliable solar and electrical solutions for a world
              moving towards cleaner, smarter and more sustainable energy.
              Discover the Entoric Energy product range.
            </p>

            {/* Button */}
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="#products"
                className="group inline-flex items-center gap-3 bg-[#079A50] hover:bg-[#08B65D] text-white px-7 py-4 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-green-900/30"
              >
                Explore Products

                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Slider Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 flex items-center gap-3">

        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? "w-9 bg-[#16C784]"
                : "w-2.5 bg-white/50 hover:bg-white"
            }`}
          />
        ))}

      </div>

      {/* Bottom Green Line */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>

    </section>
  );
};

export default Hero;
