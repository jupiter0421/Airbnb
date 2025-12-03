import { useState } from "react";
import {
  homeFooterNavbar,
  homeNavbarPopular,
  homeNavbarArts,
  homeNavbarBeach,
  homeNavbarMountain,
} from "../../../constants/home";
import HomeModal from "./homeModal";

const HomeFooter = () => {
  const homeFooterNavbarDetail = {
    popular: homeNavbarPopular,
    "Arts & culture": homeNavbarArts,
    Beach: homeNavbarBeach,
    Mountains: homeNavbarMountain,
    Outdoors: homeNavbarPopular,
    "Things to do": homeNavbarArts,
    "Travel tips & inspiration": homeNavbarBeach,
    "Airbnb-friendly apartments": homeNavbarMountain,
  };

  const [active, setActive] = useState("popular");
  const [mouse, setMouse] = useState(false);
  return (
    <div className="p-6 shadow-[0_-4px_8px_-2px_rgba(0,0,0,0.2)]">
      <p className="text-2xl">Inspiration for future getaways</p>
      <div className="flex gap-4 text-[16px] text-gray-400 border-b-[1px] border-gray-400 overflow-auto">
        {homeFooterNavbar.map((data, index) => (
          <p
            key={index}
            className="flex items-center text-[18px] py-2 text-center cursor-pointer transition-all duration-200"
            style={{
              borderBottom: data === active ? "2px solid black" : "",
              color: data === active ? "black" : "",
              fontSize: mouse === index ? "16px" : "18px",
            }}
            onClick={() => {
              setActive(data);
            }}
            onMouseDown={() => {
              setMouse(index);
            }}
            onMouseUp={() => {
              setMouse(null);
            }}
            onMouseLeave={() => setMouse(null)}
          >
            {data}
          </p>
        ))}
      </div>
      <HomeModal data={homeFooterNavbarDetail[active]} />
    </div>
  );
};

export default HomeFooter;
