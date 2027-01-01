
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Wires & Cables",
    slug: "wires-cables",
    image: "/images/product-categories/cable.webp",
  },
  {
    name: "Distribution boxes",
    slug: "distribution-boxes",
    image: "/images/product-categories/distributor.webp",
  },
  {
    name: "Hybrid inverters",
    slug: "hybrid-inverters",
    image: "/images/product-categories/inverters.webp",
  },
  {
    name: "LFP battery",
    slug: "lpf-batteries",
    
    image: "/images/product-categories/batteries.webp",
  },
  {
    name: "Switch gears",
    slug: "switch-gears",
    image: "/images/product-categories/switchgear.webp",
  },
  {
    name: "Earthing kits",
    slug: "earthing-kits",
    image: "/images/product-categories/earthing.webp",
  },
  {
    name: "Mounting Connectors",
    slug: "mounting-connectors",
    image: "/images/product-categories/mounting-accessories.webp",
  },
];

const ProductCategories = () => {
  return (
    <section id="products" className="bg-[#001D2B] py-16 md:py-20">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">

        {/* Section Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#35C76B]">
            Explore Our Products
          </p>

          <h2 className="text-3xl font-bold text-[#ebecee] md:text-4xl">
            Our Product Categories
          </h2>
        </div>

        {/* Magazine Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[240px]">

          {categories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/products/${category.slug}`}
              aria-label={`View ${category.name}`}
              className={`
                group relative min-h-[240px] overflow-hidden
                rounded-2xl shadow-sm transition-all duration-300
                hover:shadow-lg
                ${
                  index === 0
                    ? "lg:col-span-2"
                    : index === 1
                    ? "lg:row-span-2"
                    : index === 5
                    ? "lg:col-span-2"
                    : index === 6
                    ? "lg:col-span-3"
                    : ""
                }
              `}
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
