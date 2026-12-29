

import { useEffect, useRef , useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "ECOPRO ACDB & DCDB Set",
    category: "Distribution boxes",
    categorySlug: "distribution-boxes",
    description: "Reliable solar DC cables for photovoltaic installations.",
    image: "/images/products/ecopro-series-acdb-dcdb.webp",
    slug: "ecopro-series-acdb-dcdb",
  },
  {
    id: 2,
    name: "Chemical bag 15 kg",
    category: "Earthing kits",
    categorySlug: "earthing-kits",
    description: "Reliable distribution boxes for solar power protection.",
    image: "/images/products/bfc-earthing-chemical-bag.webp",
    slug: "bfc-earthing-chemical-bag",
  },
  {
    id: 3,
    name: "Pure CCA earthing cables",
    category: "Cables & wires",
    categorySlug: "wires-cables",
    description: "Secure connectors for solar installations.",
    image: "/images/products/pure-cca-earthing-cables.webp",
    slug: "pure-cca-earthing-cables",
  },
  {
    id: 4,
    name: "Premium CCA earthing cables",
    category: "Cables & wires",
    categorySlug: "wires-cables",
    description: "Strong mounting solutions for solar panels.",
    image: "/images/products/premium-cca-earthing-cables.webp",
    slug: "premium-cca-earthing-cables",
  },
  {
    id: 5,
    name: "Copper AC cables",
    category: "Cables & wires",
    categorySlug: "wires-cables",
    description: "Efficient inverter solutions for solar power systems.",
    image: "/images/products/copper-ac-cables.webp",
    slug: "copper-ac-cables",
  },
  {
    id: 6,
    name: " Solar DC cables",
    category: "Cables & wires",
    categorySlug: "wires-cables",
    description: "Dependable earthing components for electrical safety.",
    image: "/images/products/solar-dc-cables.webp",
    slug: "solar-dc-cables",
  },
  {
    id: 7,
    name: "3.6 KW 24V Hybrid Inverter",
    category: "Hybrid inverters",
    categorySlug: "hybrid-inverters",
    description: "Quality AC cables for solar connections.",
    image: "/images/products/3-6kw-24v-hybrid-inverter.webp",
    slug: "3-6kw-24v-hybrid-inverter",
  },
  {
    id: 8,
    name: "25.6V 100AH LFP battery",
    category: "LFP batteries",
    categorySlug: "lpf-batteries" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/25-6v-100ah-lfp-battery.webp",
    slug: "25-6v-100ah-lfp-battery",
  },
  {
    id: 9,
    name: "PVC conduit pipes",
    category: "Mounting connectors",
    categorySlug: "mounting-connectors" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/polyamide-conduit-pipes.webp",
    slug: "polyamide-conduit-pipes",
  },
   {
    id: 10,
    name: "14 x 1meter CB earthing Rod",
    category: "Earthing kits",
    categorySlug: "earthing-kits" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/cb-4g-earthing-rod-14mm-1m.webp",
    slug: "cb-4g-earthing-rod-14mm-1m",
  },
  {
    id: 11,
    name: "GI mid Clamp",
    category: "Mounting connectors",
    categorySlug: "mounting-connectors" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/gi-mid-end-clamps.webp",
    slug: "gi-mid-end-clamps",
  },
   {
    id: 12,
    name: "GI end Clamp",
    category: "Mounting connectors",
    categorySlug: "mounting-connectors" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/gi-mid-end-clamps.webp",
    slug: "gi-mid-end-clamps",
  },
  {
    id: 13,
    name: "17 x 1meter CB earthing Rod",
    category: "Earthing kits",
    categorySlug: "earthing-kits" ,
    description: "Durable junction boxes for solar applications.",
    image: "/images/products/cb-4g-earthing-rod-17mm-1m.webp",
    slug: "cb-4g-earthing-rod-17mm-1m",
  }

];

const BestSellingProducts = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [step, setStep] = useState(0);

  const trackRef = useRef(null);
  const cardRef = useRef(null);

  // Measure one card's width plus the gap.
  useEffect(() => {
    const measure = () => {
      if (!cardRef.current) return;

      const cardWidth = cardRef.current.getBoundingClientRect().width;
      setStep(cardWidth + 24);
    };

    measure();

    const observer = new ResizeObserver(measure);

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const visibleProducts = Array.from(
    { length: 5 },
    (_, i) => products[(activeIndex + i) % products.length]
  );

  const nextSlide = () => {
    if (!isSliding && step > 0) {
      setIsSliding(true);
    }
  };

  const handleTransitionEnd = (event) => {
    if (
      event.target !== trackRef.current ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    setActiveIndex((prev) => (prev + 1) % products.length);
    setIsSliding(false);
  };

  // Automatic sliding
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSliding((current) => {
        if (current || step === 0) return current;
        return true;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [step]);

  return (
    <section className="overflow-hidden bg-[#001D2B] py-20 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">

        {/* Heading */}
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#079A50]">
              Our Popular Products
            </p>

            <h2 className="text-3xl font-bold text-[#f2f3f5] md:text-4xl">
              Best Selling Products
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-gray-400">
              Explore our popular solar and electrical solutions.
            </p>
          </div>

          <button
            onClick={nextSlide}
            disabled={isSliding}
            aria-label="Next products"
            className="h-11 w-11 rounded-full bg-[#079A50] text-white transition hover:bg-[#087C45] disabled:opacity-50"
          >
            →
          </button>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex gap-6"
            style={{
              transform: isSliding
                ? `translateX(-${step}px)`
                : "translateX(0)",
              transition: isSliding
                ? "transform 650ms ease-in-out"
                : "none",
            }}
          >
            {visibleProducts.map((product, index) => (
              <div
                key={`${product.id}-${activeIndex}-${index}`}
                ref={index === 0 ? cardRef : null}
                className="w-full flex-none sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)]"
              >
                <div className="h-full overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">

                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F4F5]">
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-[#079A50] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                      Best Seller
                    </span>

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-5 transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Details */}
                  <div className="bg-[#001D2B] p-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#079A50]">
                      {product.category}
                    </p>

                    <h3 className="text-lg font-bold text-[#f2f5f7]">
                      {product.name}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#f2f5f7]">
                      {product.description}
                    </p>

                    <Link
                      to={`/products/${product.categorySlug}/${product.slug}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#079A50] py-3 text-sm font-semibold text-[#079A50] transition-all duration-300 hover:bg-[#079A50] hover:text-white"
                    >
                      View Product →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-9 flex justify-center gap-2">
          {products.map((product, index) => (
            <button
              key={product.id}
              onClick={() => {
                if (!isSliding) setActiveIndex(index);
              }}
              aria-label={`Show ${product.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-[#079A50]"
                  : "w-2 bg-gray-300 hover:bg-[#079A50]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellingProducts;