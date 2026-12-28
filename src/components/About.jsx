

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

            </div>

            {/* Button */}
            <a
              href="#products"
              className="inline-flex items-center gap-3 mt-10 bg-[#079A32] hover:bg-[#08b640] text-white px-7 py-4 rounded-lg font-semibold transition-all duration-300"
            >
              Explore Our Products
              <span className="text-xl">→</span>
            </a>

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

        {/* BOTTOM VALUES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-28 pt-12 border-t border-white/10">

          <div className="about-value">
            <span className="about-value-number">01</span>
            <h3>Quality First</h3>
            <p>Committed to dependable solar and electrical solutions.</p>
          </div>

          <div className="about-value">
            <span className="about-value-number">02</span>
            <h3>Innovation Driven</h3>
            <p>Supporting the evolving needs of renewable energy.</p>
          </div>

          <div className="about-value">
            <span className="about-value-number">03</span>
            <h3>Growing Together</h3>
            <p>Building lasting relationships with our business partners.</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
