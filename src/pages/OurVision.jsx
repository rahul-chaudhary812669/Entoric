

import {
  LuSunMedium,
  LuZap,
  LuSun,
  LuCable,
  LuLeaf,
} from "react-icons/lu";

const OurMission = () => {
  const missionPoints = [
    {
      icon: LuZap,
      title: "Reliable Energy Solutions",
      description:
        "Deliver dependable electrical and solar products designed for safety, efficiency and long-term performance.",
    },
    {
      icon: LuSun,
      title: "Renewable Energy Growth",
      description:
        "Support the adoption of solar energy through quality products and solutions for evolving energy requirements.",
    },
    {
      icon: LuCable,
      title: "Quality Infrastructure",
      description:
        "Provide reliable electrical infrastructure products that support modern power distribution and installations.",
    },
    {
      icon: LuLeaf,
      title: "Sustainable Progress",
      description:
        "Contribute to a more energy-efficient future through responsible business practices and sustainable solutions.",
    },
  ];

  return (
    <section className="overflow-hidden bg-[#F5F7F8] mt-19 pb-16 md:pb-24">

      {/* Center Heading */}
      <div className="mx-auto mb-10 mt-10 w-full px-5 text-center md:mb-12 md:mt-14">

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#35C76B]">
          What Drives Us
        </p>

        <h2 className="text-3xl font-bold text-[#081B2D] md:text-5xl">
          Our Vision
        </h2>

        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#35C76B]" />

      </div>

      {/* Full Width Mission Section */}
      <div className="w-full bg-[#081B2D]">

        <div className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-8 md:grid-cols-2 md:gap-10 md:px-10 md:py-10 lg:px-12">

          {/* Mission Content */}
          <div className="flex flex-col justify-center">

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#35C76B]/15 text-[#35C76B]">
              <LuSunMedium size={25} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#35C76B]">
              Our Purpose
            </p>

            <h3 className="text-2xl font-bold leading-snug text-white md:text-3xl lg:text-4xl">
              Powering Progress Through Reliable Energy Solutions
            </h3>

            <p className="mt-4 text-sm leading-7 text-gray-300 md:text-base md:leading-8">
              Our mission is to provide reliable, high-quality and
              innovative electrical and solar infrastructure
              solutions that empower businesses, strengthen energy
              accessibility and support sustainable development.
              We strive to create lasting value through quality
              products, customer-focused service and continuous
              improvement.
            </p>

            <div className="mt-5 h-1 w-14 rounded-full bg-[#35C76B]" />

          </div>

          {/* Mission Image */}
          <div className="relative h-[220px] overflow-hidden rounded-xl md:h-[290px] lg:h-[320px]">

            <img
              src="/images/regional-offices/office.png"
              alt="Solar panels and renewable energy infrastructure"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#081B2D]/70 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xl font-bold text-white md:text-2xl">
                Building a Stronger Energy Future
              </p>

              <p className="mt-1 text-sm text-gray-200">
                Reliable products. Sustainable progress.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Mission Pillars */}
      <div className="mx-auto mt-12 grid max-w-7xl gap-5 px-5 sm:grid-cols-2 md:px-10 lg:mt-16 lg:grid-cols-4">

        {missionPoints.map((point, index) => {
          const Icon = point.icon;

          return (
            <div
              key={index}
              className="rounded-xl border border-gray-200 bg-[#061b36]  p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[#051224] text-[#269D50]">
                <Icon size={24} />
              </div>

              <h3 className="text-lg text-white font-bold text-[#081B2D]">
                {point.title}
              </h3>

              <p className="mt-3 text-white text-sm leading-7 text-gray-600">
                {point.description}
              </p>

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default OurMission;
