
import { useState } from "react";
import { Link } from "react-router-dom";
import productCategories from "../data/ProductCategories.js";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  // Close mobile menu
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setExpandedCategory(null);
    setSearchOpen(false);
    setSearchQuery("");
    setAboutOpen(false);
  };

  // Toggle mobile category
  const toggleCategory = (categoryId) => {
    setExpandedCategory((prev) =>
      prev === categoryId ? null : categoryId
    );
  };

  // Search products
  const searchResults = productCategories.flatMap((category) =>
  (category.products || [])
    .filter((product) => {
      const query = searchQuery.toLowerCase().trim();

      const productName = String(product.name || "");
      const categoryName = String(category.name || "");

      return (
        productName.toLowerCase().includes(query) ||
        categoryName.toLowerCase().includes(query)
      );
    })
    .map((product) => ({
      ...product,
      categoryName: category.name,
      categorySlug: category.slug,
    }))
);

const displayedResults = searchResults.slice(0, 8);


  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSearchOpen(false);
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="fixed inset-x-0 top-3 z-50">

        <nav className="
          mx-auto flex w-[calc(100%-24px)] max-w-[1500px]
          items-center justify-between gap-5
          rounded-2xl border border-white/10
          bg-[#081B2D]/95
          px-5 py-5 text-white
          shadow-xl backdrop-blur-md
          lg:px-7
        ">

          {/* ================= LEFT LOGO ================= */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center"
          >
            <img
              src="/images/entoric-logo.svg"
              alt="Entoric Energy"
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* ================= RIGHT SIDE CONTENT ================= */}

          <div className="ml-auto flex items-center justify-end gap-5 xl:gap-8">

            {/* ================= DESKTOP NAVIGATION ================= */}

            <div className="hidden xl:flex shrink-0 items-center">

              <div className="flex items-center gap-7">

                {/* HOME */}

                <Link
                  to="/"
                  className="
                    whitespace-nowrap text-sm font-semibold
                    transition hover:text-[#35C76B]
                  "
                >
                  Home
                </Link>

                {/* ABOUT DROPDOWN */}

<div className="group relative">

  <button
    type="button"
    className="
      flex items-center gap-2
      whitespace-nowrap text-sm font-semibold
      transition hover:text-[#35C76B]
    "
  >
    About

    <svg
      className="
        h-4 w-4 transition-transform duration-200
        group-hover:rotate-180
      "
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m6 9 6 6 6-6"
      />
    </svg>
  </button>

  <div
    className="
      invisible absolute left-0 top-full z-[100]
      mt-3 w-56 translate-y-2
      rounded-xl border border-white/10
      bg-[#081B2D] p-2 text-white
      opacity-0 shadow-xl
      transition-all duration-200
      group-hover:visible group-hover:translate-y-0
      group-hover:opacity-100
      group-focus-within:visible
      group-focus-within:translate-y-0
      group-focus-within:opacity-100
    "
  >
    {[
      ["Our Vision", "/about/our-missions"],
      ["Our Team", "/about/our-team"],
      ["Our Regional Offices", "/about/our-rofcs"],
      ["Our Manufacturing Units", "/about/our-mfg-units/wires-and-cables-manufacturingUnit"],
    ].map(([name, path]) => (
      <Link
        key={path}
        to={path}
        className="
          block rounded-lg px-4 py-3
          text-sm text-gray-300
          transition hover:bg-white/5
          hover:text-[#35C76B]
        "
      >
        {name}
      </Link>
    ))}
  </div>

</div>

                {/* ================= PRODUCTS MEGA MENU ================= */}

                <div className="  group static">

                  <button
                    type="button"
                    aria-haspopup="true"
                    className="
                      flex items-center gap-2
                      whitespace-nowrap text-sm font-semibold
                      transition hover:text-[#35C76B]
                    "
                  >
                    Products

                    <svg
                      className="
                        h-4 w-4 transition-transform duration-200
                        group-hover:rotate-180
                        group-focus-within:rotate-180
                      "
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m6 9 6 6 6-6"
                      />
                    </svg>

                  </button>

                  {/* ================= FULL WIDTH MEGA MENU ================= */}

                  <div
                    className="
                   invisible absolute left-0 top-full z-[100]
                   w-full
                  translate-y-2
                  border-y border-white/10
                bg-[#081B2D]
    px-8 py-6
    text-white
    shadow-[0_12px_35px_rgba(0,0,0,0.3)]
    opacity-0
    transition-all duration-200
    group-hover:visible
    group-hover:translate-y-0
    group-hover:opacity-100
    group-focus-within:visible
    group-focus-within:translate-y-0
    group-focus-within:opacity-100
  "
                  >

                    <div className="
                      mx-auto grid max-w-[1450px]
                      grid-cols-7 gap-x-8
                    ">

                      {productCategories.map((category) => (

                        <div
                          key={category.id}
                          className="min-w-0"
                        >

                          {/* CATEGORY NAME */}

                          <Link
                            to={`/products/${category.slug}`}
                            className="
            mb-3 block border-b border-white/20 pb-2
            text-[14px] font-bold leading-5
            text-white transition-colors
            hover:text-[#35C76B]
          "
                          >
                            {category.name}
                          </Link>

                          {/* CATEGORY PRODUCTS */}

                          <div className="flex flex-col gap-[7px]">

                            {(category.products || []).map((product) => (

                              <Link
                                key={product.slug}
                                to={`/products/${category.slug}/${product.slug}`}
                                className="
                break-words text-[13px] leading-[1.6]
                text-gray-300 transition-colors duration-150
                hover:text-[#35C76B]
              "
                              >
                                {product.name}
                              </Link>

                            ))}

                          </div>

                        </div>

                      ))}

                    </div>

                  </div>

                </div>

                {/* CONTACT */}

                <Link
                  to="/contact"
                  className="
                    whitespace-nowrap text-sm font-semibold
                    transition hover:text-[#35C76B]
                  "
                >
                  Contact
                </Link>

              </div>

            </div>

            {/* ================= DESKTOP SEARCH ================= */}

            <div className="relative hidden w-[240px] shrink-0 xl:block">

              <div className="
                flex items-center rounded-full
                border border-gray-200 bg-white
                px-4 py-2.5 text-gray-800
              ">

                <svg
                  className="h-5 w-5 shrink-0 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m20 20-4-4"
                  />
                </svg>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Search Products"
                  aria-label="Search products"
                  className="
                    w-full bg-transparent pl-3
                    text-sm text-gray-800 outline-none
                    placeholder:text-gray-500
                  "
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="text-gray-500 hover:text-gray-900"
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}

              </div>

              {/* DESKTOP SEARCH RESULTS */}

              {searchOpen && searchQuery.trim() && (

                <div className="
                  absolute right-0 top-full z-[200]
                  mt-3 max-h-[380px] w-full
                  overflow-y-auto rounded-xl
                  border border-gray-200
                  bg-white p-2 text-gray-800 shadow-2xl
                ">

                  <p className="
                    px-3 py-2 text-xs font-bold
                    uppercase tracking-wider text-gray-400
                  ">
                    Search Results
                  </p>

                  {displayedResults.length > 0 ? (

                    displayedResults.map((product) => (

                      <Link
                        key={`${product.categorySlug}-${product.slug}`}
                        to={`/products/${product.categorySlug}/${product.slug}`}
                        onClick={clearSearch}
                        className="
                          block rounded-lg px-3 py-3
                          transition hover:bg-gray-100
                        "
                      >
                        <p className="text-sm font-semibold text-gray-900">
                          {product.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {product.categoryName}
                        </p>

                      </Link>

                    ))

                  ) : (

                    <p className="
                      px-3 py-6 text-center
                      text-sm text-gray-500
                    ">
                      No products found
                    </p>

                  )}

                </div>

              )}

            </div>

            

            {/* ================= MOBILE MENU BUTTON ================= */}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-lg border border-white/10
                text-white transition hover:bg-white/10
                xl:hidden
              "
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >

              {mobileMenuOpen ? (

                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>

              ) : (

                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>

              )}

            </button>

          </div>

        </nav>

      </header>

      {/* ================= MOBILE OVERLAY ================= */}

      <div
        onClick={closeMobileMenu}
        className={`
          fixed inset-0 z-[60] bg-black/60
          transition-opacity duration-300 xl:hidden
          ${
            mobileMenuOpen
              ? "visible opacity-100"
              : "invisible opacity-0"
          }
        `}
      />

      {/* ================= MOBILE DRAWER ================= */}

      <div
        className={`
          fixed right-0 top-0 z-[70]
          h-screen w-[85%] max-w-[400px]
          overflow-y-auto
          border-l border-white/10
          bg-[#081B2D] text-white shadow-2xl
          transition-transform duration-300 xl:hidden
          ${
            mobileMenuOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >

        {/* MOBILE HEADER */}

        <div className="
          flex items-center justify-between
          border-b border-white/10 px-5 py-5
        ">

          <Link to="/" onClick={closeMobileMenu}>
            <img
              src="/images/entoric-logo.svg"
              alt="Entoric Energy"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-lg text-gray-300
              transition hover:bg-white/10 hover:text-white
            "
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>

        </div>

        {/* MOBILE SEARCH */}

        <div className="relative px-5 pt-5">

          <div className="
            flex items-center rounded-full bg-white px-4 py-3
          ">

            <svg
              className="h-5 w-5 shrink-0 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m20 20-4-4"
              />
            </svg>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setSearchOpen(false);
                }
              }}
              placeholder="Search Products"
              aria-label="Search products"
              className="
                w-full bg-transparent pl-3
                text-sm text-gray-800 outline-none
                placeholder:text-gray-500
              "
            />

            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                className="text-gray-500"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}

          </div>

          {/* MOBILE SEARCH RESULTS */}

          {searchOpen && searchQuery.trim() && (

            <div className="
              absolute left-5 right-5 top-full z-[100]
              mt-2 max-h-[300px] overflow-y-auto
              rounded-xl border border-gray-200
              bg-white p-2 text-gray-800 shadow-2xl
            ">

              {displayedResults.length > 0 ? (

                displayedResults.map((product) => (

                  <Link
                    key={`${product.categorySlug}-${product.slug}`}
                    to={`/products/${product.categorySlug}/${product.slug}`}
                    onClick={closeMobileMenu}
                    className="
                      block rounded-lg px-3 py-3
                      transition hover:bg-gray-100
                    "
                  >
                    <p className="text-sm font-semibold">
                      {product.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {product.categoryName}
                    </p>

                  </Link>

                ))

              ) : (

                <p className="
                  px-3 py-5 text-center
                  text-sm text-gray-500
                ">
                  No products found
                </p>

              )}

            </div>

          )}

        </div>

        {/* MOBILE MAIN LINKS */}

        <div className="space-y-1 px-5 py-5">

          <Link
            to="/"
            onClick={closeMobileMenu}
            className="
              block rounded-lg px-4 py-3
              text-base font-semibold transition
              hover:bg-white/5 hover:text-[#35C76B]
            "
          >
            Home
          </Link>

          

<div className="overflow-hidden rounded-lg">

  <button
    type="button"
    onClick={() => setAboutOpen(!aboutOpen)}
    className="
      flex w-full items-center justify-between
      rounded-lg px-4 py-3
      text-base font-semibold transition
      hover:bg-white/5 hover:text-[#35C76B]
    "
  >
    About

    <svg
      className={`h-4 w-4 transition-transform ${
        aboutOpen ? "rotate-180 text-[#35C76B]" : ""
      }`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m6 9 6 6 6-6"
      />
    </svg>
  </button>

  {aboutOpen && (
    <div className="ml-4 space-y-1 border-l border-white/10 pl-3">

      {[
        ["Our Vision", "/about/our-missions"],
        ["Our Team", "/about/our-team"],
        ["Our Regional Offices", "/about/our-rofcs"],
        ["Our Manufacturing Units", "/about/our-mfg-units/wires-and-cables-manufacturingUnit"],
      ].map(([name, path]) => (
        <Link
          key={path}
          to={path}
          onClick={closeMobileMenu}
          className="
            block rounded-lg px-4 py-3
            text-sm text-gray-300
            transition hover:bg-white/5
            hover:text-[#35C76B]
          "
        >
          {name}
        </Link>
      ))}

    </div>
  )}

</div>

          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="
              block rounded-lg px-4 py-3
              text-base font-semibold transition
              hover:bg-white/5 hover:text-[#35C76B]
            "
          >
            Contact
          </Link>

        </div>

        {/* MOBILE PRODUCT CATEGORIES */}

        <div className="border-t border-white/10 px-5 py-5">

          <p className="
            mb-4 px-4 text-xs font-bold
            uppercase tracking-widest text-gray-500
          ">
            Our Products
          </p>

          <div className="space-y-2">

            {productCategories.map((category) => (

              <div
                key={category.id}
                className="
                  overflow-hidden rounded-lg
                  border border-white/10
                "
              >

                {/* CATEGORY TOGGLE */}

                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="
                    flex w-full items-center justify-between
                    px-4 py-3 text-left text-sm font-semibold
                    text-gray-200 transition
                    hover:bg-white/5 hover:text-[#35C76B]
                  "
                  aria-expanded={expandedCategory === category.id}
                >

                  <span>{category.name}</span>

                  <svg
                    className={`
                      h-4 w-4 shrink-0 transition-transform duration-200
                      ${
                        expandedCategory === category.id
                          ? "rotate-180 text-[#35C76B]"
                          : ""
                      }
                    `}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m6 9 6 6 6-6"
                    />
                  </svg>

                </button>

                {/* CATEGORY PRODUCTS */}

                <div
                  className={`
                    grid transition-all duration-300
                    ${
                      expandedCategory === category.id
                        ? "grid-rows-[1fr]"
                        : "grid-rows-[0fr]"
                    }
                  `}
                >

                  <div className="overflow-hidden">

                    <div className="
                      space-y-1 border-t border-white/10
                      bg-[#0D263B] p-2
                    ">

                      <Link
                        to={`/products/${category.slug}`}
                        onClick={closeMobileMenu}
                        className="
                          flex items-center justify-between
                          rounded-lg px-3 py-2.5
                          text-sm font-bold text-[#35C76B]
                          transition hover:bg-white/5
                        "
                      >
                        View All Products
                        <span>→</span>
                      </Link>

                      {(category.products || []).map((product) => (

                        <Link
                          key={product.slug}
                          to={`/products/${category.slug}/${product.slug}`}
                          onClick={closeMobileMenu}
                          className="
                            block rounded-lg px-3 py-2.5
                            text-sm text-gray-300
                            transition hover:bg-white/5
                            hover:text-[#35C76B]
                          "
                        >
                          {product.name}
                        </Link>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </>
  );
}

export default Navbar;
