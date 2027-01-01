
import { ArrowRight } from "lucide-react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section relative py-24 overflow-hidden">

      {/* Background effects */}
      <div className="about-glow"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="about-content">

            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[#35C76B]"></span>
              <span className="text-[#35C76B] text-sm font-semibold tracking-[3px] uppercase">
                About Entoric
              </span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              Powering Progress
              <br />
              <span className="text-[#35C76B]">
                Through Innovation.
              </span>
            </h2>

            <p className="text-gray-400 text-sm lg:text-base leading-7 mt-6 max-w-2xl">
           Entoric Energy delivers reliable solar and electrical products,
          including solar DC cables, connectors, protection systems and
          essential solar accessories for a growing renewable energy market.
          </p>

            <p className="text-gray-400 text-base leading-8 mt-4">
               Our product range is designed to support
              solar installers, dealers and distribution partners.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-6 mt-9">

              <div className="flex items-start gap-3">
                <div className="about-check">✓</div>
                <div>
                  <h4 className="text-white font-semibold">
                    Reliable Products
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Solutions you can depend on.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="about-check">✓</div>
                <div>
                  <h4 className="text-white font-semibold">
                    Customer Focus
                  </h4>
                  <p className="text-gray-500 text-sm mt-1">
                    Built around your requirements.
                  </p>
                </div>
                

              </div>
              <div className="mt-9">
  <a
    href="#products"
    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#35C76B] to-[#1AAA4A] px-7 py-4 text-sm font-bold tracking-wide text-[#081B2D] shadow-lg shadow-green-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/20"
  >
    Explore Product Categories

    <ArrowRight
      size={18}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </a>
</div>

            </div>

             
          

          </div>

          {/* RIGHT IMAGE */}
          <div className="about-image-wrapper relative">

            <div className="about-image-border"></div>

            <img
              src="/images/about-solar.webp"
              alt="Solar energy infrastructure"
              className="about-image relative z-10"
            />

            {/* Floating card */}
            <div className="about-floating-card">
              <div className="w-11 h-11 rounded-full bg-green-500/15 flex items-center justify-center text-[#35C76B] text-2xl">
                ☀
              </div>

              <div>
                <p className="text-white font-bold text-lg">
                  Clean Energy
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Building a sustainable tomorrow
                </p>
              </div>
            </div>

          </div>

        </div>
 

      </div>
    </section>
  );
};

export default About;
