 
import {
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";


const Contact = () => {
  const phone = "917827927033";
  const email = "business.entoricenergy@gmail.com";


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


  return (
    <main id="contact" className="bg-white">

      {/* HERO */}
      <section className="bg-[#061b36] text-white px-10 py-16 md:py-20">
        <div className="max-w-6xl mx-auto text-center">

          <p className="text-green-400 uppercase tracking-[3px] text-sm font-semibold mt-12">
            Get In Touch
          </p>

          <h1 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
           Let's Connect With{" "}
           <span className="text-[#35C76B]">
              Entoric Energy
             </span>
            </h1>

          <p className="text-gray-300 mt-5 max-w-2xl mx-auto leading-7">
            Have questions about our solar and electrical products?
            Our team is here to help with product information,
            specifications and business enquiries.
          </p>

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

      

      

    </main>
  );
  };

  export default Contact;
