const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-[5%] sm:px-[5%] lg:px-[10%]">
      <div className="mx-auto text-center">
        <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6" />
        <span className="block text-sm pb-6 text-gray-400 text-center">
          © {currentYear}{" "}
          <a
            href="/#Home"
            className="hover:text-indigo-400 transition-colors duration-200"
          >
            Fattah Fitriansyah
          </a>
          . Hak Cipta Dilindungi.
        </span>
      </div>
    </footer>
  );
};

export default Footer;