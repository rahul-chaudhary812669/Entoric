
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  const phone = "917827927033";
  const email = "business.entoricenergy@gmail.com";

  const address =
    "911, 1st Floor, Vipul Business Park, Sector-48, Gurugram, Haryana - 122018";

  const whatsappMessage =
    "Hello Entoric Energy, I would like to know more about your solar products.";

  const contactDetails = [
    {
      icon: <FaPhoneAlt />,
      title: "Call Us",
      detail: "+91-7827927033",
      action: "Call Now",
      link: `tel:+${phone}`,
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      detail: email,
      action: "Send Email",
      link: `mailto:${email}`,
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      detail: "Chat with our team",
      action: "Message Us",
      link: `https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`,
    },
  ];

  const mapAddress = encodeURIComponent(address);

  return (
    <main id="contact" className="bg-white">

      {/* HERO */}
      <section className="bg-[#061b36] text-white px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto text-center">

          <p className="text-green-400 uppercase tracking-[3px] text-sm font-semibold mt-12">
            Get In Touch
          </p>

          <h1 className="text-3xl md:text-5xl font-bold mt-4">
            Let's Connect With Entoric Energy
          </h1>

          <p className="text-gray-300 mt-5 max-w-2xl mx-auto leading-7">
            Have questions about our solar and electrical products?
            Our team is here to help with product information,
            specifications and business enquiries.
          </p>

          <a
            href={`https://wa.me/${phone}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-3.5 rounded-full font-semibold transition"
          >
            <FaWhatsapp size={20} />
            Chat With Us
            <FaArrowRight />
          </a>

        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {contactDetails.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target={index === 2 ? "_blank" : undefined}
              rel={index === 2 ? "noreferrer" : undefined}
              className="group flex items-center gap-5 bg-slate-50 border border-gray-200 rounded-2xl p-6 hover:border-green-400 hover:shadow-lg transition duration-300"
            >

              <div className="w-14 h-14 shrink-0 rounded-xl bg-[#061b36] text-green-400 flex items-center justify-center text-xl group-hover:bg-green-500 group-hover:text-white transition">
                {item.icon}
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-[#061b36] text-lg">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1 break-words">
                  {item.detail}
                </p>

                <span className="inline-flex items-center gap-2 text-green-600 text-sm font-semibold mt-2">
                  {item.action}
                  <FaArrowRight size={12} />
                </span>
              </div>

            </a>
          ))}

        </div>
      </section>

      {/* LOCATION AND LARGE MAP */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="mb-9">
            <p className="text-green-600 uppercase tracking-[3px] font-semibold text-sm">
              Our Location
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#061b36] mt-3">
              Visit Our Corporate Office
            </h2>

            <p className="text-gray-500 mt-3 max-w-2xl leading-7">
              Connect with our team for product enquiries,
              business partnerships and solar energy solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.65fr] gap-8 items-stretch">

            {/* OFFICE DETAILS */}
            <div className="bg-[#061b36] rounded-2xl p-8 md:p-9 text-white flex flex-col justify-between">

              <div>
                <div className="w-14 h-14 rounded-xl bg-green-500/15 text-green-400 flex items-center justify-center text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <h3 className="text-2xl font-bold mt-6">
                  Corporate Office
                </h3>

                <p className="text-gray-300 leading-7 mt-4">
                  119 C, 1st Floor,
                  Vipul Business Park,
                  Sector-48,
                  Gurugram,
                  Haryana - 122018
                </p>

                <div className="border-t border-gray-700 my-7" />

                <div className="flex items-start gap-4">
                  <FaClock className="text-green-400 mt-1 shrink-0" />

                  <div>
                    <h4 className="font-semibold">
                      Business Enquiries
                    </h4>
                    <p className="text-gray-400 text-sm mt-2 leading-6">
                      Contact us by phone, email or WhatsApp
                      for product and business enquiries.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapAddress}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white rounded-xl px-5 py-3.5 mt-8 font-semibold transition"
              >
                Get Directions
                <FaArrowRight />
              </a>

            </div>

            {/* LARGE MAP */}
            <div className="rounded-2xl overflow-hidden min-h-[400px] lg:min-h-[520px] border border-gray-200 shadow-lg bg-gray-200">

              <iframe
                title="Entoric Energy Corporate Office Location"
                src={`https://maps.google.com/maps?q=${mapAddress}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "520px" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
