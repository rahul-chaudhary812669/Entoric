

const Footer = () => {
  return (
    <footer className="bg-[#061b36] text-gray-300 px-6 py-8">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">

          {/* COMPANY INFORMATION */}
          <div>
            <p className="text-xs leading-6">
              Email:
              <br />
              <a
                href="mailto:business.entoricenergy@gmail.com"
                className="hover:text-green-400 break-all"
              >
                business.entoricenergy@gmail.com
              </a>
            </p>

            <p className="text-xs mt-2 leading-6">
              Mobile:
              <br />
              <a
                href="tel:+917827927033"
                className="hover:text-green-400"
              >
                +91-7827927033
              </a>
            </p>
          </div>

          {/* CORPORATE OFFICE */}
          <div>
            <h3 className="text-base font-semibold text-white mb-2">
              Corporate Office
            </h3>

            <p className="text-xs leading-6">
              119 C , 1st Floor,
              Vipul Business Park,
              Sector-48,
              Gurugram,
              Haryana - 122018
            </p>
          </div>

          {/* REGIONAL OFFICES */}
          <div>
            <h3 className="text-base font-semibold text-white mb-2">
              Regional Offices
            </h3>

            <div className="space-y-3 text-xs leading-5">

              <div>
                <h4 className="text-green-400 font-medium">
                  Ghaziabad, Uttar Pradesh
                </h4>
                <p>
                  C-56, Subh Apartment,
                  Shalimar Garden, EXT-II,
                  Sahibabad, Ghaziabad,
                  Uttar Pradesh - 201005
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  Kanpur, Uttar Pradesh
                </h4>
                <p>
                  Plot No. B 385,
                  Rajeev Nagar, Gangapur Colony,
                  Yashoda Nagar, Kanpur Nagar,
                  Uttar Pradesh - 208011
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  Patna, Bihar
                </h4>
                <p>
                  Plot No. 149,
                  Near Subham Transport,
                  Zero Mile, Transport Nagar,
                  Patna, Bihar - 800007
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  Jodhpur, Rajasthan
                </h4>
                <p>
                  Plot No. 68/69,
                  Puri Pal Road Extension,
                  Basni 2nd Phase,
                  Jodhpur, Rajasthan - 342005
                </p>
              </div>

            </div>
          </div>

          {/* MANUFACTURING UNITS */}
          <div>
            <h3 className="text-base font-semibold text-white mb-2">
              Our Manufacturing Units
            </h3>

            <div className="space-y-3 text-xs leading-5">

              <div>
                <h4 className="text-green-400 font-medium">
                  Wires & Cables Mfg. Unit
                </h4>
                <p>
                  J R Complex,
                  Main Mandoli Road,
                  Mandoli, Delhi - 110093
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  Aluminium Clamp & Structure Mfg. Unit
                </h4>
                <p>
                  J R Complex,
                  Main Mandoli Road,
                  Mandoli, Delhi - 110093
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  ACDB & DCDB Mfg. Unit
                </h4>
                <p>
                  Yashoda Nagar,
                  Kanpur Nagar,
                  Uttar Pradesh - 208011
                </p>
              </div>

              <div>
                <h4 className="text-green-400 font-medium">
                  Earthing & LA Mfg. Unit
                </h4>
                <p>
                  Dada Nagar,
                  Kanpur Nagar,
                  Uttar Pradesh - 208011
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-700 mt-7 pt-4 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Entoric Energy.
            All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

