import { useEffect, useState } from "react";
import NavLinks from "./NavLinks";

import Logo from "../assets/logo.png";
import menuIcon from "../assets/menu.svg";
import closeIcon from "../assets/close.svg";

function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

    // Close mobile menu if screen width >= 1024px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && navOpen) {
        setNavOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    // Cleanup listener
    return () => window.removeEventListener("resize", handleResize);
  }, [navOpen]);

  return (
    <nav className="max-w-[1350px] mx-auto w-full h-20 flex justify-center items-center px-4 lg:grid lg:grid-cols-3">
      <div className="w-full flex justify-between ">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5">
          <img src={Logo} alt="Logo" className="size-14 rounded-full" />
          <div>
            <p className="font-bold text-lg">ویـــــــگو</p>
            <p className="font-secondary text-lg italic font-bold text-primaryBlue">
              Way Go!
            </p>
          </div>
        </a>

        {/* Menu / Close Icons */}
        <div className="relative w-7 h-7 flex items-center justify-center lg:hidden">
          {/* Menu Icon */}
          <button
            type="button"
            className={`absolute top-1/2 transition-all duration-300 ease-in-out cursor-pointer ${
              navOpen
                ? "opacity-0 rotate-45 pointer-events-none"
                : "opacity-100 rotate-0 pointer-events-auto"
            }`}
            onClick={() => setNavOpen(true)}
          >
            <img src={menuIcon} alt="menu icon" className="size-7" />
          </button>

          {/* Close Icon */}
          <button
            type="button"
            className={`absolute top-1/2 transition-all duration-300 ease-in-out cursor-pointer ${
              navOpen
                ? "opacity-100 rotate-135 pointer-events-auto"
                : "opacity-0 rotate-0 pointer-events-none"
            }`}
            onClick={() => setNavOpen(false)}
          >
            <img src={closeIcon} alt="close icon" className="size-7" />
          </button>
        </div>
      </div>

      <NavLinks navOpen={navOpen} />
    </nav>
  );
}

export default Navbar;
