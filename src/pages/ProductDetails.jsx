
import { Link, useParams } from "react-router-dom";
import productCategories from "../data/ProductCategories";

function ProductDetails() {
  const { categorySlug, productSlug } = useParams();

  const category = productCategories.find(
    (item) => item.slug === categorySlug
  );

  const product = category?.products?.find(
    (item) => item.slug === productSlug
  );

  if (!category || !product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F8FA] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#081B2D]">
            Product Not Found
          </h1>
          <p className="mt-3 text-gray-500">
            The product you are looking for does not exist.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-block rounded-full bg-[#081B2D] px-7 py-3 font-semibold text-white transition hover:bg-[#35C76B] hover:text-[#081B2D]"
          >
            View All Products
          </Link>
        </div>
      </main>
    );
  }



return (
  <main className="min-h-screen bg-white pt-28 pb-24">

    <div className="mx-auto max-w-[1400px] px-6 lg:px-12">

      {/* Product Heading */}
      <div className="mb-5 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
          {category.name}
        </p>

        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#081B2D] md:text-5xl">
          {product.name}
        </h1>

        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#35C76B]" />
      </div>

      {/* First Section - Grey Background */}
      <section className="bg-[#F5F7F8] px-6 py-12 md:px-12 md:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* First Product Image */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="h-[320px] w-full object-contain md:h-[420px]"
            />
          </div>

          {/* Product Properties */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-green-600">
              Product Overview
            </p>

            {product.shortDescription && (
              <p className="text-xl font-semibold leading-9 text-[#081B2D]">
                {product.shortDescription}
              </p>
            )}

            {product.description && (
              <p className=" whitespace-pre-line mt-5 text-base leading-6 text-gray-600">
                {product.description}
              </p>
            )}

            {/* Technical Specifications */}
            {product.specifications?.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-bold text-[#081B2D]">
                  Technical Specifications
                </h2>

                <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {product.specifications.map((specification, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 border-b border-gray-200 pb-3"
                    >
                      <span className="text-lg text-[#35C76B]">✓</span>

                      <span className="text-sm leading-7 text-gray-600">
                        {typeof specification === "string"
                          ? specification
                          : (
                            <>
                              <span className="font-semibold text-[#081B2D]">
                                {specification.name}:
                              </span>{" "}
                              {specification.value}
                            </>
                          )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* Second Section - White Background */}
      <section className="py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Additional Product Information */}
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-sm font-bold uppercase tracking-widest text-green-600">
              Quality & Performance
            </p>

            <h2 className="text-2xl font-bold leading-tight text-[#081B2D] md:text-3xl">
              Designed for Reliable Performance
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              {product.longDescription }
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Contact our team to learn more about product details,
              technical information, specifications and business enquiries.
            </p>

            {/* Enquiry Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#081B2D] px-8 py-4 text-sm font-bold text-white transition duration-300 hover:bg-[#35C76B] hover:text-[#081B2D]"
              >
                Enquire About This Product →
              </Link>

            </div>
          </div>

          {/* Second Product Image */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <img
              src={`/images/products/${product.slug}-1.webp`}
              alt={`${product.name} additional view`}
              className="h-[300px] w-full object-contain md:h-[420px]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

        </div>
      </section>

      {/* Related Products */}
      {category.products.filter(
        (item) => item.slug !== product.slug
      ).length > 0 && (
        <section className="border-t border-gray-100 pt-16">

          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              Explore More
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#081B2D] md:text-4xl">
              Related Products
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-gray-500">
              Explore more products from our {category.name} range,
              designed to meet diverse electrical and industrial requirements.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {category.products
              .filter((item) => item.slug !== product.slug)
              .slice(0, 4)
              .map((item) => (
                <Link
                  key={item.slug}
                  to={`/products/${category.slug}/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
                >
                  <div className="flex h-56 items-center justify-center bg-[#F5F8FA] p-6">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-bold text-[#081B2D] transition group-hover:text-green-600">
                      {item.name}
                    </h3>

                    <p className="mt-4 text-sm font-bold text-[#35C76B]">
                      View Product →
                    </p>
                  </div>
                </Link>
              ))}
          </div>

        </section>
      )}

    </div>
  </main>
);
}

export default ProductDetails;
