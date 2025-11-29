import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import menuData from "./MenuData";
import { IoIosArrowDown } from "react-icons/io";

function NavLinks({ navOpen }) {
  const [openMenu, setOpenMenu] = useState(null);

  // Toggle dropdown for mobile
  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // Hover for large screens
  const handleMouseEnter = (menuKey) => {
    if (window.innerWidth >= 1024) {
      setOpenMenu(menuKey);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      setOpenMenu(null);
    }
  };

  useEffect(() => {
    if (!navOpen) {
      setOpenMenu(null);
    }
  }, [navOpen]);

  return (
    <section
      className={`nav-menu absolute h-[calc(100vh-5rem)] w-full overflow-y-auto bg-white shadow-lg
        ${navOpen ? "opacity-100 pointer-events-auto top-[5rem]" : "opacity-0 pointer-events-none top-0"}
        lg:opacity-100 lg:pointer-events-auto lg:top-auto lg:static lg:h-auto lg:col-span-2 lg:overflow-visible lg:bg-transparent lg:shadow-none`}
    >
      <ul className="w-full flex flex-col h-full justify-between lg:flex-row lg:items-center">
        <div className="lg:w-full lg:flex lg:justify- lg:items-center lg:gap-6">
          {/* Home Link */}
          <li className="flex items-center justify-end px-4 py-6 hover:bg-primaryGray transition-colors duration-300 text-nowrap lg:p-0 lg:hover:bg-transparent lg:text-secondaryGray lg:hover:text-black">
            <a href="#" className="font-semibold">خانه</a>
          </li>

          {/* Menu Items */}
          {menuData.map((menu) => (
            <li
              key={menu.key}
              className="relative flex flex-col items-end justify-center w-full lg:w-fit "
              onMouseEnter={() => handleMouseEnter(menu.key)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="hidden lg:block absolute top-full left-0 w-full h-4"></div>
              {/* Menu Header */}
              <div
                className={`
                  w-full flex items-center justify-end px-4 py-6 gap-1 text-nowrap font-semibold cursor-pointer
                  hover:bg-primaryGray transition-colors duration-300 lg:p-0 lg:hover:bg-transparent lg:hover:text-black lg:py-7
                  ${openMenu === menu.key ? "lg:text-black" : "lg:text-secondaryGray"}
                `}
                onClick={() => window.innerWidth < 1024 && toggleMenu(menu.key)}
              >
                <IoIosArrowDown
                  size={"1.2rem"}
                  className={`font-normal transition-transform duration-300 ${openMenu === menu.key ? "rotate-180" : ""}`}
                />
                {menu.label}
              </div>

              {/* Dropdown */}
              <AnimatePresence initial={false}>
                {openMenu === menu.key && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: window.innerWidth >= 1024 ? 16 : 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="w-full flex flex-col items-end justify-center overflow-hidden gap-4 py-4 
                              bg-primaryGray lg:absolute lg:left-1/2 lg:top-full lg:-translate-x-1/2 lg:w-[50rem] lg:p-4 lg:rounded-2xl xl:w-max
                              lg:bg-white lg:shadow-[0_4px_12px_0_rgba(0,0,0,0.15)]"
                  >
                    {menu.groups.map((group, i) => (
                      <ul key={i} className="w-full flex flex-col items-end justify-center">
                        <h2 className="dir-r text-sm text-secondaryBlue font-semibold px-4">
                          {group?.title}
                        </h2>
                        <li className={`w-full grid grid-cols-1 my-2 sm:grid-cols-2 dir-r ${menu.key === "cities" ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
                          {group?.items.map((item, j) => (
                            <a
                              key={j}
                              href="#"
                              className="flex items-center gap-2 p-2 group"
                            >
                              <img
                                className="size-16 object-cover rounded-[18px] group-hover:scale-105 transition-transform duration-300"
                                src={item.img}
                                alt={item.label}
                              />
                              <div className="flex flex-col items-start gap-1">
                                <h3 className="font-semibold dir-r text-right group-hover:text-primaryBlue transition-colors duration-300">
                                  {item?.label}
                                </h3>
                                <p className="text-sm dir-r text-right text-secondaryGray">
                                  {item.description}
                                </p>
                              </div>
                            </a>
                          ))}
                        </li>
                      </ul>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}

          {/* About Us */}
          <li className="flex items-center justify-end gap-1 px-4 py-6 hover:bg-primaryGray transition-colors duration-300 text-nowrap lg:p-0 lg:hover:bg-transparent lg:text-secondaryGray lg:hover:text-black">
            <a href="#" className="font-semibold">درباره ما</a>
          </li>
        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse justify-center gap-4 px-14 pt-4 pb-6 text-nowrap sm:px-20 lg:flex-row-reverse lg:p-0 lg:w-full lg:justify-start">
          <button className="px-4 py-4 rounded-4xl border border-primaryBlue bg-primaryBlue text-white font-semibold cursor-pointer lg:py-2 lg:px-6">
            ایجاد حساب
          </button>
          <button className="px-4 py-4 rounded-4xl border border-primaryBlue bg-white font-semibold text-primaryBlue cursor-pointer lg:p-0 lg:border-none">
            ورود به حساب
          </button>
        </div>
      </ul>
    </section>
  );
}

export default NavLinks;
