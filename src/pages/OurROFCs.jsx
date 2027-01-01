
import { useState } from "react";

const offices = [
  {
    id: 1,
    city: "Delhi",
    region: "North India",
    address:
      "Godown No. MJ-10-A, J. R Complex, Gate No. 2, Sewadham Road, Mandoli, New Delhi, Delhi - 110093",
    position: { top: "28%", left: "39%" },
    label: { top: "-24px", left: "13px" },
  },
  {
    id: 2,
    city: "Kanpur",
    region: "North India",
    address:
      "Plot No. B 385, Rajeev Nagar, Gangapur Colony, Yashoda Nagar, Kanpur Nagar, Uttar Pradesh - 208011",
    position: { top: "40%", left: "46%" },
    label: { top: "-23px", left: "13px" },
  },
  {
    id: 3,
    city: "Patna",
    region: "East India",
    address:
      "Plot No. 149, Near Subham Transport, Zero Mile, Transport Nagar, Patna, Bihar - 800007",
    position: { top: "41%", left: "56%" },
    label: { top: "-23px", left: "13px" },
  },
  {
    id: 4,
    city: "Jodhpur",
    region: "West India",
    address:
      "Plot No. 68/69, Puri Pal Road Extension, Basni 2nd Phase, Jodhpur, Rajasthan - 342005",
    position: { top: "40%", left: "30%" },
    label: { top: "-23px", left: "-5px" },
  },
  {
    id: 5,
    city: "Guwahati",
    region: "North East India",
    address:
      "House No. 6, Ananda Ram Baruah Upapath, Sewali Path, Hatigaon, Dispur, Guwahati, Assam - 781038",
    position: { top: "38%", left: "68%" },
    label: { top: "-23px", left: "13px" },
  },
  {
    id: 6,
    city: "Bhiwandi",
    region: "West India",
    address:
      "House No. 2243/2, Room 02, GR Floor, Building B-2, Vinayak Apartment, Opposite Vinit Complex, Kalher, Bhiwandi, Thane, Maharashtra - 421302",
    position: { top: "64%", left: "33%" },
    label: { top: "11px", left: "-12px" },
  },
  {
  id: 7,
  city: "Gurugram",
  region: "Corporate Office",
  address:
    "911, 1st Floor, Vipul Business Park, Sector-48, Gurugram, Haryana - 122018",
  position: { top: "33%", left: "38%" },
  label: { top: "12px", left: "-5px" },
},
];

const PinIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

const OurROFCs = () => {
  const [activeOffice, setActiveOffice] = useState(1);

  const selectedOffice =
    offices.find((office) => office.id === activeOffice) || offices[0];

  const routes = [
    "M30 40 Q34 33 39 31",
  "M39 31 Q42 35 46 40",
  "M46 40 Q51 37 56 40",
  "M33 64 Q38 51 46 40",
    "M56 40 Q62 35 68 38",
    "M38 33 Q42 35 46 40",
  ];

  return (
    <section className=" mt-15 w-full bg-white py-14 md:py-16">
      <div className="mx-auto max-w-[1450px] px-4 md:px-8">

        {/* Center Heading */}
      <div className="mx-auto mt-8 mb-12 w-full px-5 text-center md:mt-12 md:mb-16">

        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#35C76B]">
          Our Nationwide Presence
        </p>

        <h1 className="text-3xl font-bold text-[#1b2125] md:text-5xl">
          Regional 
          <span className="text-green-600 ">
           Offices
          </span>
          
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#202325] md:text-base">
           Our regional offices strengthen our presence across India,
            bringing us closer to our customers and business partners.
        </p>

        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#35C76B]" />
      </div>

        {/* Main dashboard */}
        <div className="grid overflow-hidden rounded-2xl border border-[#E4EEF0] bg-white shadow-[0_12px_40px_rgba(8,27,45,0.06)] lg:grid-cols-[1.35fr_0.85fr]">

          {/* LEFT MAP PANEL */}
          <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-[#e7eaec] px-2 py-3 sm:px-6 md:min-h-[620px]">
            {/* Subtle map background details */}
            <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-white/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-[#CDEBF0]/40 blur-3xl" />

            {/* Map */}
          <div
  className="relative h-[550px] w-[115%] max-w-[850px]"
  style={{
    transform: "scale(1.28)",
    transformOrigin: "center center",
  }}
>
              <img
                src="/images/india-map.svg"
                alt="India map showing Entoric Energy regional offices"
                draggable="false"
                className="absolute inset-0 h-full w-full object-contain"
              />

              {/* Network routes */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {routes.map((route, index) => (
                  <path
                    key={index}
                    d={route}
                    fill="none"
                    stroke="#79B9C6"
                    strokeWidth="0.32"
                    strokeDasharray="0.7 1.3"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                ))}

                {/* Selected route */}
                <path
                  d={
                     activeOffice === 1
      ? "M30 40 Q34 33 39 31"
      : activeOffice === 2
      ? "M39 31 Q42 35 46 40"
      : activeOffice === 3
      ? "M46 40 Q51 37 56 40"
      : activeOffice === 4
      ? "M30 40 Q34 33 39 31"
      : activeOffice === 5
      ? "M56 40 Q62 35 68 38"
      : activeOffice === 6
      ? "M33 64 Q38 51 46 40"
      : activeOffice === 7
      ? "M38 33 Q42 35 46 40"
      : ""
                  }
                  fill="none"
                  stroke="#E91E63"
                  strokeWidth="0.55"
                  strokeLinecap="round"
                  strokeDasharray="2 1.5"
                />
              </svg>

              {/* Regional office dots and labels */}
              {offices.map((office) => {
                const isActive = activeOffice === office.id;

                return (
                  <div
                    key={office.id}
                    className="absolute z-20"
                    style={{
                      top: office.position.top,
                      left: office.position.left,
                      transform: "translate(-50%, -50%)",
                    }}
                    onMouseEnter={() => setActiveOffice(office.id)}
                  >
                    {/* Pink location dot */}
                   <button
  type="button"
  aria-label={`View ${office.city} regional office`}
  onClick={() => setActiveOffice(office.id)}
  className={`relative flex h-[12px] w-[12px] items-center justify-center rounded-full border-[2px] border-white bg-[#E91E63] shadow-[0_1px_5px_rgba(233,30,99,0.3)] transition-all duration-200 ${
    isActive
      ? "scale-110 ring-[3px] ring-[#E91E63]/15"
      : "hover:scale-110"
  }`}
/>

                    {/* City label */}
                    <span
                      className={`absolute z-20 whitespace-nowrap rounded-sm px-1.5 py-0.5 text-[10px] font-bold text-[#081B2D] ${
                        isActive
                          ? "bg-white shadow-sm"
                          : "bg-[#EAF4F6]/85"
                      }`}
                      style={{
                        top: office.label.top,
                        left: office.label.left,
                      }}
                    >
                      {office.city}
                    </span>

                {isActive && (
  <div className="absolute bottom-6 left-1/2 z-40 w-[120px] -translate-x-1/2 rounded-lg border border-gray-100 bg-white  px-3 py-2 shadow-[0_8px_24px_rgba(8,27,45,0.15)]">

    <div className="flex items-center gap-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#faf8f9] text-[#E91E63]">
        <PinIcon size={13} />
      </span>

      <div className="min-w-0">
        <p className="text-xs font-bold leading-tight text-[#081B2D]">
          {office.city}
        </p>
        <p className="text-[9px] font-semibold leading-tight text-[#E91E63]">
          {office.region}
        </p>
      </div>
    </div>
  </div>
)}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANEL - SAME DESIGN */}
          <div className="flex flex-col justify-center bg-[#081B2D] px-6 py-8 sm:px-9 md:px-10">

             {/* Selected Office Address */}
<div className="border-b border-gray-200 py-7">

  {/* Large Location Icon at Top */}
  <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E91E63]/10 text-[#E91E63]">
    <PinIcon size={46} strokeWidth={1.7} />
  </div>

  {/* Office Details */}
  <div>
    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#35C76B]">
      Regional Office
    </p>

    <h4 className="text-2xl font-bold text-white">
      {selectedOffice.city}
    </h4>

    <p className="mt-1 text-xs font-semibold text-[#E91E63]">
      {selectedOffice.region}
    </p>

    {/* Address */}
    <div className="mt-4">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Office Address
      </p>

      <p className="text-sm leading-7 text-[#e9eef1]">
        {selectedOffice.address}
      </p>
    </div>

    {/* Other Information */}
    <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
      <PinIcon size={14} className="text-[#35C76B]" />
      <span>Serving {selectedOffice.region}</span>
    </div>
  </div>

</div>

            {/* Heading */}
            <div className="border-b border-gray-200 mt-3 pb-6">
             

              <h3 className="text-4xl font-extrabold tracking-tight text-[#e7eaee] md:text-[46px]">
                <span className="text-[#E91E63]">
                  {offices.length}
                </span>{" "}
                Locations
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-[#e7eaee]">
                A growing network of regional offices supporting our
                operations and strengthening our reach across India.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3 border-b border-gray-200 py-5">
              <div className="rounded-xl bg-[#EFF7F9] px-4 py-4">
                <p className="text-2xl font-extrabold text-[#061114]">
                  {offices.length}
                </p>
                <p className="mt-1 text-xs text-[#081418]">
                  Regional Offices
                </p>
              </div>

              <div className="rounded-xl bg-[#EFF7F9] px-4 py-4">
                <p className="text-2xl font-extrabold text-[#091416]">
                  4
                </p>
                <p className="mt-1 text-xs text-[#080d0f]">
                  Regions Covered
                </p>
              </div>
            </div>



          </div>
        </div>
      </div>
    </section>
  );
};

export default OurROFCs;
