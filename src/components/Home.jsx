
import { useEffect, useState } from "react";

const images = [
  "/images/banner-1.jpeg",
  "/images/banner-2.jpeg",
  "/images/banner-3.jpeg",
  "/images/banner-4.png",
  "/images/banner-5.png",
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
  const interval = setInterval(() => {
    setActiveSlide((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  }, 5000);

  return () => clearInterval(interval);
}, []);

  return (
    <section className="relative h-[100svh] min-h-[500px] w-full overflow-hidden bg-black">

      {/* FULL SCREEN IMAGE SLIDER */}
      {images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt={`Entoric Energy banner ${index + 1}`}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
            activeSlide === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* SLIDER DOTS */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/30 px-5 py-3 backdrop-blur-sm">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === index
                ? "w-9 bg-[#35C76B]"
                : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default Hero;
