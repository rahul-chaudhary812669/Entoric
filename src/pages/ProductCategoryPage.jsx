
import { Link, useParams } from "react-router-dom";
import productCategories from "../data/ProductCategories";

const CategoryPage = () => {
  const { categorySlug } = useParams();

  // Find the selected category
  const category = productCategories.find(
    (item) => item.slug === categorySlug
  );

  if (!category) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-5 text-center">
        <h1 className="text-3xl font-bold text-[#081B2D]">
          Category Not Found
        </h1>

        <Link
          to="/"
          className="mt-5 rounded-lg bg-[#079A50] px-6 py-3 font-semibold text-white"
        >
          Back to Home
        </Link>
      </section>
    );
  }

  // Get products directly from the selected category
  const categoryProducts = category.products || [];

  return (
    <main className="min-h-screen bg-[#F5F7F8]">

      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-5 py-5 lg:px-10">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Link to="/" className="text-gray-500 hover:text-[#079A50]">
            Home
          </Link>

          <span className="text-gray-400">/</span>

          <Link
            to="/products"
            className="text-gray-500 hover:text-[#079A50]"
          >
            Products
          </Link>

          <span className="text-gray-400">/</span>

          <span className="font-semibold text-[#081B2D]">
            {category.name}
          </span>
        </div>
      </div>

      {/* Category Hero */}
      <section className="mx-5 overflow-hidden rounded-2xl bg-[#001D2B] lg:mx-auto lg:max-w-[1400px]">
        <div className="grid min-h-[320px] items-center md:grid-cols-2">

          <div className="px-7 py-12 md:px-12 lg:px-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#16C784]">
              Explore Our Collection
            </p>

            <h1 className="text-3xl font-bold leading-tight text-white md:text-5xl">
              {category.name}
            </h1>

            <p className="mt-5 max-w-lg leading-7 text-gray-300">
              {category.description}
            </p>

            <div className="mt-7 inline-flex rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium text-white">
              {categoryProducts.length} Products Available
            </div>
          </div>

          <div className="relative h-[240px] md:h-full">
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#001D2B] via-transparent to-transparent" />
          </div>

        </div>
      </section>

      {/* Product Collection */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">

        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#079A50]">
              Our Collection
            </p>

            <h2 className="text-3xl font-bold text-[#081B2D] md:text-4xl">
              Explore {category.name}
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {categoryProducts.length} Products
          </p>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="rounded-2xl bg-white px-5 py-16 text-center">
            <h3 className="text-xl font-bold text-[#081B2D]">
              No products available
            </h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {categoryProducts.map((product) => (
              <article
                key={product.slug}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F4F5] p-5">

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

                {/* Product Details */}
                <div className="p-5">

                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#079A50]">
                    {category.name}
                  </p>

                  <h3 className="min-h-[56px] text-lg font-bold text-[#081B2D]">
                    {product.name}
                  </h3>

                  <p className="mt-2 min-h-[60px] text-sm leading-6 text-gray-500">
                    {product.shortDescription}
                  </p>

                  <Link
                    to={`/products/${category.slug}/${product.slug}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-[#079A50] py-3 text-sm font-semibold text-[#079A50] transition-all duration-300 hover:bg-[#079A50] hover:text-white"
                  >
                    View Product →
                  </Link>

                </div>
              </article>
            ))}

          </div>
        )}

      </section>
    </main>
  );
};

export default CategoryPage;
