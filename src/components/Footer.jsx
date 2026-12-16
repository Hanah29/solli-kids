function Footer() {
  return (
    <footer className="bg-purple-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">


          {/* BRAND */}
          <div>

            <h2 className="text-2xl font-bold tracking-wide text-purple-300">
              SOLLI KIDS
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-6 text-purple-200">
              Cute, comfortable and stylish clothing
              for little ones.
            </p>

          </div>


          {/* SHOP */}
          <div>

            <h3 className="font-semibold text-white">
              Shop
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-purple-200">

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Girls
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Boys
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Baby
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Shoes
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Accessories
                </a>
              </li>

            </ul>

          </div>


          {/* INFORMATION */}
          <div>

            <h3 className="font-semibold text-white">
              Information
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-purple-200">

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Terms & Conditions
                </a>
              </li>

            </ul>

          </div>


          {/* CONTACT */}
          <div>

            <h3 className="font-semibold text-white">
              Contact Us
            </h3>

            <div className="mt-4 space-y-3 text-sm text-purple-200">

              <p>📧 hello@sollikids.com</p>

              <p>📞 +251 900 000 000</p>

              <p>📍 Addis Ababa, Ethiopia</p>

            </div>

          </div>

        </div>


        {/* BOTTOM */}
        <div className="mt-10 border-t border-purple-800 pt-6 text-center">

          <p className="text-sm text-purple-300">
            © 2026 SOLLI KIDS. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;