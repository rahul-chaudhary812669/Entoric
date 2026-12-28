

import { useState } from "react";
import { Link } from "react-router-dom";
import  productCategories  from "../data/ProductCategories";

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setExpandedCategory(null);
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategory((prev) =>
      prev === categoryId ? null : categoryId
    );
  };

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-3 left-1/2 z-50 w-[calc(100%-24px)] max-w-[1760px] -translate-x-1/2">
        <nav className="relative flex items-center justify-between rounded-2xl border border-white/10 bg-[#081B2D]/95 px-4 py-3 text-white shadow-xl backdrop-blur-md sm:px-6">

          {/* Logo */}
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

          {/* Desktop Navigation */}
          <div className="hidden min-w-0 flex-1 items-center justify-between 2xl:flex">

            {/* Home, About, Contact */}
            <div className="ml-10 flex shrink-0 items-center gap-6">
              <Link
                to="/"
                className="text-base font-semibold transition hover:text-[#35C76B]"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="text-base font-semibold transition hover:text-[#35C76B]"
              >
                About
              </Link>

              <Link
                to="/contact"
                className="text-base font-semibold transition hover:text-[#35C76B]"
              >
                Contact
              </Link>
            </div>
            <div className="mr-19 flex items-center gap-x-5">
              {productCategories.map((category) => (
                <div
                  key={category.id}
                  className="group relative"
                > {/* Category Link */}
                  <div
                    className="flex items-center gap-1 whitespace-nowrap py-4 text-xs font-semibold text-gray-200 transition hover:text-[#35C76B] xl:text-xs"
                  >
                    {category.name}

                    <svg
                      className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180"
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
                  </div>

                  {/* Dropdown */}
                  <div className="invisible absolute left-1/2 top-full z-[100] w-[280px] -translate-x-1/2 translate-y-2 rounded-xl border border-white/10 bg-[#0D263B] p-4 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                    {/* Dropdown Heading */}
                    <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                      <h3 className="text-sm font-bold text-white">
                        {category.name}
                      </h3>

                    
                    </div>

                    {/* All Products */}
                    <div className="flex flex-col gap-1">
                      {Array.isArray(category.products) &&
                        category.products.map((product) => (
                          <Link
                            key={product.slug}
                            to={`/products/${category.slug}/${product.slug}`}
                            className="rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#35C76B]"
                          >
                            {product.name}
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:bg-white/10 2xl:hidden"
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
        </nav>
      </header>

      {/* Mobile Overlay */}
      <div
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 2xl:hidden ${
          mobileMenuOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed right-0 top-0 z-[70] h-screen w-[85%] max-w-[400px] overflow-y-auto border-l border-white/10 bg-[#081B2D] text-white shadow-2xl transition-transform duration-300 2xl:hidden ${
          mobileMenuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Link to="/" onClick={closeMobileMenu}>
            <img
              src="/images/entoric-logo.png"
              alt="Entoric Energy"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-300 transition hover:bg-white/10 hover:text-white"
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

        {/* Mobile Main Links */}
        <div className="space-y-1 px-5 py-5">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="block rounded-lg px-4 py-3 text-base font-semibold transition hover:bg-white/5 hover:text-[#35C76B]"
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={closeMobileMenu}
            className="block rounded-lg px-4 py-3 text-base font-semibold transition hover:bg-white/5 hover:text-[#35C76B]"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="block rounded-lg px-4 py-3 text-base font-semibold transition hover:bg-white/5 hover:text-[#35C76B]"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Product Categories */}
        <div className="border-t border-white/10 px-5 py-5">
          <p className="mb-4 px-4 text-xs font-bold uppercase tracking-widest text-gray-500">
            Our Products
          </p>

          <div className="space-y-2">
            {productCategories.map((category) => (
              <div
                key={category.id}
                className="overflow-hidden rounded-lg border border-white/10"
              >
                {/* Category Toggle */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-gray-200 transition hover:bg-white/5 hover:text-[#35C76B]"
                  aria-expanded={expandedCategory === category.id}
                >
                  <span>{category.name}</span>

                  <svg
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      expandedCategory === category.id
                        ? "rotate-180 text-[#35C76B]"
                        : ""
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

                {/* Products */}
                <div
                  className={`grid transition-all duration-300 ${
                    expandedCategory === category.id
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-1 border-t border-white/10 bg-[#0D263B] p-2">

                      {/* View All Products */}
                      <Link
                        to={`/products/${category.slug}`}
                        onClick={closeMobileMenu}
                        className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold text-[#35C76B] transition hover:bg-white/5"
                      >
                        View All Products
                        <span>→</span>
                      </Link>

                      {/* Individual Products */}
                      {Array.isArray(category.products) &&
                        category.products.map((product) => (
                          <Link
                            key={product.slug}
                            to={`/products/${category.slug}/${product.slug}`}
                            onClick={closeMobileMenu}
                            className="block rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#35C76B]"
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
