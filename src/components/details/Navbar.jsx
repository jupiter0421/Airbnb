import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from "react";
import GradientButton from "./ReverseButton";
import { navBarList } from "../../constants/detail";

export default function ScrollNavbar() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [extraItem, setExtraItem] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const photos = document.getElementById("trigger");
      const amenities = document.getElementById("extraTrigger");

      if (photos) {
        setShowNavbar(photos.getBoundingClientRect().bottom <= 0);
      }

      if (amenities) {
        setExtraItem(amenities.getBoundingClientRect().bottom <= 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id) => {
    const el = document.getElementById(id);
    const navbarHeight = 70; // your nav height in px

    if (el) {
      const top =
        el.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <ul className="px-10 xl:px-0 xl:max-w-6xl xl:mx-auto flex justify-between">
          <div className="flex gap-4">
            {navBarList.map((value, index) => (
              <li
                key={index}
                className="cursor-pointer text-[14px] font-semibold py-5 border-b-4 border-t-4 border-white hover:border-b-black transition duration-200 ease-in-out"
                onClick={() => handleClick(value.id)}
              >
                {value.title}
              </li>
            ))}
          </div>
          {extraItem && (
            <li
              className="hidden lg:flex items-center justify-end gap-3 cursor-pointer w-[30%]"
              onClick={() => handleClick("extra")}
            >
              <div>
                <div className="flex gap-1 text-[14px]">
                  <p className="line-through text-gray-500">$118</p>
                  <p className="underline underline-offset-1 font-semibold">
                    $103
                  </p>
                  <p className="text-gray-500">for 2 nights</p>
                </div>
                <div className="flex items-center gap-1 text-[12px]">
                  <div className="flex items-center gap-1 pb-[1.5px]">
                    <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                    <p className="font-semibold">4.89</p>
                  </div>
                  <ol className="flex gap-1">
                    <li className="flex items-center gap-1 pb-[1px] text-gray-500 leading-none">
                      <span className="h-[2px] w-[2px] rounded-full bg-black"></span>
                      1,063 reviews
                    </li>
                  </ol>
                </div>
              </div>
              <div className="w-[40%]">
                <GradientButton />
              </div>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
}
