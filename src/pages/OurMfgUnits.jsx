

import { MapPin, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import manufacturingUnits from "../data/MfgUnits";

const OurMfgUnits = () => {
  const { slug } = useParams();

  // Find the manufacturing unit matching the URL slug
  const selectedUnit = manufacturingUnits.find(
    (unit) => unit.slug === slug
  );

  // Display all remaining units below
  const otherUnits = manufacturingUnits.filter(
    (unit) => unit.slug !== slug
  );

  // Handle invalid URL slug
  if (!selectedUnit) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center bg-[#F5F7F8] px-5 text-center">
        <h1 className="text-3xl font-bold text-[#081B2D]">
          Manufacturing Unit Not Found
        </h1>
        <p className="mt-3 text-gray-600">
          The manufacturing facility you're looking for doesn't exist.
        </p>
        <Link
          to="/about/our-mfg-units/wire-and-cables"
          className="mt-6 rounded-lg bg-[#35C76B] px-6 py-3 font-semibold text-[#081B2D] transition hover:bg-green-500"
        >
          View Manufacturing Units
        </Link>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F7F8] py-14 md:py-20">

      {/* SECTION HEADING */}
      <div className="mx-auto mb-9 mt-24 w-full max-w-4xl px-4 text-center sm:mb-12 sm:mt-8 sm:px-5 md:mb-14 md:mt-12">
        
  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#35C76B] sm:mb-3 sm:text-xs sm:tracking-[0.22em] md:text-sm">
    Our Manufacturing Units
  </p>

  <h1 className="text-2xl font-bold leading-tight text-[#1b2125] sm:text-3xl md:text-5xl">
    Manufacturing{" "}
    <span className="text-green-600">Units</span>
  </h1>

  <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-[#5B646B] sm:mt-4 sm:text-sm sm:leading-7 md:text-base">
    Our manufacturing facilities support the development
    and supply of dependable electrical and solar
    infrastructure products.
  </p>

  <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#35C76B] sm:mt-5 sm:w-20" />

</div>

      {/* FEATURED MANUFACTURING UNIT */}
      <div
        id="manufacturing-featured"
        className="mx-auto max-w-[1450px] scroll-mt-28 px-4 md:px-8 lg:px-12"
      >
        <div className="grid overflow-hidden rounded-2xl bg-[#081B2D] shadow-xl md:grid-cols-2">

          {/* FEATURED IMAGE */}
          <div className="group relative min-h-[300px] overflow-hidden md:min-h-[520px]">

            <img
              src={selectedUnit.image}
              alt={selectedUnit.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#081B2D]/80 via-[#081B2D]/10 to-transparent" />

            <span className="absolute bottom-5 left-5 rounded-md bg-[#35C76B] px-4 py-2 text-xs font-bold tracking-wider text-[#081B2D]">
              FACILITY {String(selectedUnit.id).padStart(2, "0")}
            </span>
          </div>

          {/* FEATURED CONTENT */}
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">

            <div className="mb-5 flex items-center gap-2">
              <MapPin size={16} className="text-[#35C76B]" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#35C76B]">
                {selectedUnit.location}
              </p>
            </div>

            <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
              {selectedUnit.name}
            </h2>

            <div className="my-5 h-1 w-14 rounded-full bg-[#35C76B]" />

            <p className="text-sm leading-7 text-white/75 md:text-base">
              {selectedUnit.description}
            </p>

            {/* PRODUCT RANGE */}
            {selectedUnit.products?.length > 0 && (
              <div className="mt-7">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#35C76B]">
                  Product Range
                </h3>

                <div className="flex flex-wrap gap-2">
                  {selectedUnit.products.map((product) => (
                    <span
                      key={product}
                      className="rounded-md border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white/90"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* FACILITY ADDRESS */}
            <div className="mt-7 border-t border-white/15 pt-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-[#35C76B]"
                />

                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#35C76B]">
                    Facility Address
                  </p>

                  <p className="text-sm leading-6 text-white/80">
                    {selectedUnit.address}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* EXPLORE MORE MANUFACTURING UNITS */}
      {otherUnits.length > 0 && (
        <div className="mx-auto mt-16 max-w-[1450px] px-4 md:mt-20 md:px-8 lg:px-12">

          {/* SUB HEADING */}
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#35C76B]">
                Discover Our Facilities
              </p>

              <h2 className="text-2xl font-bold text-[#081B2D] sm:text-3xl">
                Explore More Manufacturing Units
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Explore our other specialised manufacturing facilities.
              </p>
            </div>

            <span className="text-sm font-semibold text-gray-500">
              {otherUnits.length} Other Facilities
            </span>
          </div>

          {/* UNIT CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {otherUnits.map((unit) => (
              <Link
                key={unit.id}
                to={`/about/our-mfg-units/${unit.slug}`}
                onClick={() =>
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#35C76B] hover:shadow-xl"
              >

                {/* CARD IMAGE */}
                <div className="relative h-48 overflow-hidden bg-[#081B2D]">
                  <img
                    src={unit.image}
                    alt={unit.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081B2D]/60 to-transparent" />

                  <span className="absolute bottom-3 left-3 rounded bg-[#35C76B] px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#081B2D]">
                    FACILITY {String(unit.id).padStart(2, "0")}
                  </span>
                </div>

                {/* CARD CONTENT */}
                <div className="p-5">

                  <div className="mb-2 flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#35C76B]" />
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      {unit.location}
                    </p>
                  </div>

                  <h3 className="min-h-[52px] text-lg font-bold leading-snug text-[#081B2D] transition-colors group-hover:text-green-600">
                    {unit.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">

                    <span className="text-xs font-semibold text-gray-500 transition-colors group-hover:text-[#081B2D]">
                      View Facility
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#081B2D] text-white transition-all duration-300 group-hover:bg-[#35C76B] group-hover:text-[#081B2D]">
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>

                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
      )}

    </section>
  );
};

export default OurMfgUnits;
