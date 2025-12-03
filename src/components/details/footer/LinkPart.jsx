import { useEffect, useRef, useState } from "react";

export default function LinkPart() {
  const [isAirbnbActive, setIsAirbnbActive] = useState(false);
  const [isJapanActive, setIsJapanActive] = useState(false);
  const [isTokyoActive, setIsTokyoActive] = useState(false);
  const [isTaitoActive, setIsTaitoActive] = useState(false);
  const airbnbRef = useRef(null);
  const japanRef = useRef(null);
  const tokyoRef = useRef(null);
  const taitoRef = useRef(null);

  const links = [
    {
      ref: airbnbRef,
      setState: setIsAirbnbActive,
      state: isAirbnbActive,
      text: "Airbnb",
    },
    {
      ref: japanRef,
      setState: setIsJapanActive,
      state: isJapanActive,
      text: "Japan",
    },
    {
      ref: tokyoRef,
      setState: setIsTokyoActive,
      state: isTokyoActive,
      text: "Tokyo",
    },
  ];

  useEffect(() => {
    function handleClickOutside(e) {
      if (airbnbRef.current && !airbnbRef.current.contains(e.target)) {
        setIsAirbnbActive(false);
      }
      if (japanRef.current && !japanRef.current.contains(e.target)) {
        setIsJapanActive(false);
      }
      if (tokyoRef.current && !tokyoRef.current.contains(e.target)) {
        setIsTokyoActive(false);
      }
      if (taitoRef.current && !taitoRef.current.contains(e.target)) {
        setIsTaitoActive(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="border-b border-t border-gray-300">
      <div className="px-10 xl:px-0 xl:max-w-6xl xl:mx-auto">
        <div className="flex gap-3 items-center py-[32px] text-[14px]">
          {links.map((value, index) => (
            <>
              <p
                key={index}
                ref={value.ref}
                onClick={() => value.setState(true)}
                className={`cursor-pointer ${
                  value.state
                    ? `underline underline-offset-1`
                    : `hover:underline hover:underline-offset-1`
                }`}
              >
                {value.text}
              </p>
              <p className="text-[12px]">{`>`}</p>
            </>
          ))}
          <p
            key={3}
            ref={taitoRef}
            onClick={() => setIsTaitoActive(true)}
            className={`cursor-pointer ${
              isTaitoActive
                ? `underline underline-offset-1`
                : `hover:underline hover:underline-offset-1`
            }`}
          >
            Taitō-ku
          </p>
        </div>
      </div>
    </div>
  );
}
