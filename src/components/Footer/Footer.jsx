const Footer = () => {
  return (
    <footer className="bg-white text-gray-600 py-14 px-6 md:px-32 flex flex-col items-center text-center border-t border-gray-200">
      <div className="max-w-2xl mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Gadget Heaven</h2>
        <p className="text-gray-500">
          Leading the way in cutting-edge technology and innovation.
        </p>
        <div className="w-24 h-[2px] bg-gray-300 mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 w-full max-w-4xl mb-10">
        <nav>
          <h6 className="text-lg font-semibold text-gray-800 mb-3">Services</h6>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Product Support
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Order Tracking
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Shipping & Delivery
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Returns
          </a>
        </nav>

        <nav>
          <h6 className="text-lg font-semibold text-gray-800 mb-3">Company</h6>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            About Us
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Careers
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Contact
          </a>
        </nav>

        <nav>
          <h6 className="text-lg font-semibold text-gray-800 mb-3">Legal</h6>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Terms of Service
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Privacy Policy
          </a>
          <a className="block hover:text-purple-600 transition-colors duration-200">
            Cookie Policy
          </a>
        </nav>
      </div>
      <p className="text-sm text-gray-500 border-t border-gray-200 pt-6 w-full text-center">
        © {new Date().getFullYear()} <span className="font-semibold text-gray-700">Gadget Heaven</span>. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
