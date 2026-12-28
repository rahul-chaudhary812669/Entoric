
import { useState } from "react";
import productCategories from "../data/ProductCategories";

const Products = () => {
  const [expanded, setExpanded] = useState(null);

  const whatsappNumber = "917827927033";

  const sendEnquiry = (product) => {
    const message = `Hello Entoric Energy, I am interested in ${product}. Please share more details.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main id="products" className="bg-slate-50 min-h-screen">

      {/* INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 text-center">

        <p className="text-green-600 font-semibold uppercase tracking-[3px] text-sm">
          Our Product Range
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-[#061b36] mt-3">
          Complete Solar Solutions Under One Roof
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto mt-5 leading-7">
          From high-quality solar cables and earthing systems to
          advanced inverters and energy storage solutions, explore
          products designed to support reliable solar installations.
        </p>

      </section>

      {/* PRODUCT CATEGORIES */}
      <section
        id="product-categories"
        className="max-w-7xl mx-auto px-6 lg:px-10 pb-24"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {productCategories.map((category) => (

            <article
              key={category.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >

              {/* PRODUCT IMAGE */}
              <div className="relative h-56 bg-slate-100 overflow-hidden">

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                  ENTORIC ENERGY
                </div>

              </div>

              {/* PRODUCT INFORMATION */}
              <div className="p-6 flex flex-col flex-1">

                <h3 className="text-xl font-bold text-[#061b36]">
                  {category.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {category.description}
                </p>

                <div className="w-12 h-1 bg-green-500 rounded-full my-5" />

                {/* PRODUCT LIST */}
                <ul className="space-y-3 flex-1">

                  {(expanded === category.id
                    ? category.products
                    : category.products.slice(0, 4)
                  ).map((item, index) => (

                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700 text-sm"
                    >

                      <span className="text-green-500 font-bold mt-0.5">
                        ✓
                      </span>

                      <a href= {`/products/${category.slug}/${item.slug}`} >
                        {item.name}
                      </a>

                    </li>

                  ))}

                </ul>

                {/* VIEW ALL / SHOW LESS */}
                {category.products.length > 4 && (

                  <button
                    onClick={() =>
                      setExpanded(
                        expanded === category.id ? null : category.id
                      )
                    }
                    className="text-green-600 font-semibold text-sm mt-5 text-left hover:text-green-800"
                  >

                    {expanded === category.id
                      ? "Show Less ↑"
                      : `View All ${category.products.length} Products →`}

                  </button>

                )}

                {/* WHATSAPP ENQUIRY */}
                <button
                  onClick={() => sendEnquiry(category.name)}
                  className="mt-6 w-full bg-[#061b36] hover:bg-green-600 text-white font-semibold py-3 rounded-full transition duration-300"
                >
                  Enquire on WhatsApp →
                </button>

              </div>

            </article>

          ))}

        </div>

      </section>

    </main>
  );
};

export default Products;
