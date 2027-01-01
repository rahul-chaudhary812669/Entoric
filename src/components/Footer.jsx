
import React from "react";
import {
  FaMapMarkerAlt,
  FaArrowRight,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

function Footer() {
  const address =
    "911, 1st Floor, Vipul Business Park, Sector-48, Gurugram, Haryana - 122018";

  const mapAddress = encodeURIComponent(address);
  const phone = "917827927033";

  return (
    <footer className="bg-slate-50 py-16">

      {/* ================= COMPANY STRENGTH ================= */}

<section className="bg-[#061b36] py-10 md:py-12">

  <div className="max-w-7xl mx-auto px-6 lg:px-10">

    {/* SECTION HEADING */}

    <div className="text-center max-w-3xl mx-auto mb-12">

     <p className="text-[#35C76B] uppercase tracking-[3px] font-semibold text-sm">
  Our Growing Network
</p>

<h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
  Strength Built on Trust & Scale
</h2>

<p className="mt-4 leading-7 text-gray-300">
  With a growing product portfolio, manufacturing capabilities
  and an extensive business network, Entoric Energy is
  committed to delivering reliable solutions across India.
</p>
    </div>

    {/* STATISTICS */}

    <div className="grid grid-cols-3 gap-x-3 gap-y-6 md:grid-cols-6 md:gap-5">

  {[
    { number: "10+", title: "Product Categories" },
    { number: "150+", title: "Products" },
    { number: "10+", title: "ROFCs" },
    { number: "6+", title: "Manufacturing Units" },
    { number: "2500+", title: "Dealers" },
    { number: "5000+", title: "Installers" },
  ].map((item, index) => (

    <div
      key={index}
      className="text-center"
    >

      <div className="text-2xl font-extrabold text-[#d7dbdf] md:text-3xl">
        {item.number}
      </div>

      <div className="mx-auto my-2 h-0.5 w-7 rounded-full bg-[#35C76B]" />

      <h3 className="text-xs font-medium leading-tight text-[#d7dbdf] md:text-sm">
        {item.title}
      </h3>

    </div>

  ))}

</div>

    {/* DEALER CTA */}

    <div className="
      mt-5 rounded-2xl
      bg-gray-300
      px-6 py-10 md:px-12 md:py-12
      flex flex-col md:flex-row
      items-center justify-between gap-7
      text-center md:text-left
    ">

      <div>

        <p className="text-green-900 uppercase tracking-[2px] text-xs font-bold">
          Grow With Entoric Energy
        </p>

        <h3 className="text-black text-2xl md:text-3xl font-bold mt-3">
          Become a Part of Our Dealer Network
        </h3>

        <p className="text-black mt-3 max-w-2xl leading-7">
          Partner with us and explore business opportunities
          with our expanding range of solar and electrical products.
        </p>

      </div>

     <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(
       "Hello Entoric Energy, I am interested in becoming an authorised dealer. Please share the dealership details and requirements."
       )}`}
      target="_blank"
       rel="noopener noreferrer"
       className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#35C76B] px-7 py-4 font-bold text-[#061b36] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-green-400 hover:shadow-xl"
      >
   <FaWhatsapp size={21} />
     Become a Dealer
    <FaArrowRight
    size={16}
    className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </a>

    </div>

  </div>

    </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-9">
          <p className="text-sm font-semibold uppercase tracking-[3px] text-green-600">
            Our Location
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#061b36] md:text-4xl">
            Visit Our Corporate Office
          </h2>

          <p className="mt-3 max-w-2xl leading-7 text-gray-500">
            Connect with our team for product enquiries,
            business partnerships and solar energy solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.75fr_1.65fr]">

          {/* OFFICE DETAILS */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#061b36] p-8 text-white md:p-9">

            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/15 text-2xl text-green-400">
                <FaMapMarkerAlt />
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                Corporate Office
              </h3>

              <p className="mt-4 leading-7 text-gray-300">
                {address}
              </p>

              <div className="my-7 border-t border-gray-700" />

              <div className="flex items-start gap-4">
                <FaClock className="mt-1 shrink-0 text-green-400" />

                <div>
                  <h4 className="font-semibold">
                    Business Enquiries
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Contact us by phone, email or WhatsApp
                    for product and business enquiries.
                  </p>
                </div>
              </div>
            </div>

            {/* DIRECTIONS BUTTON */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-[#35C76B] px-5 py-3.5 font-semibold text-[#061b36] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-green-400 hover:shadow-lg"
            >
              Get Directions
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

          </div>

          {/* GOOGLE MAP */}
          <div className="min-h-[400px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 shadow-lg lg:min-h-[520px]">

            <iframe
              title="Entoric Energy Corporate Office Location"
              src={`https://maps.google.com/maps?q=${mapAddress}&output=embed`}
              width="100%"
              height="520"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
