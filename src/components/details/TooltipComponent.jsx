import { useRef, useEffect } from "react";

export default function ReviewTooltip({ open, setOpen }) {
  const tooltipRef = useRef(null);

  // Close tooltip when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div className="relative inline-block">
      {/* Trigger */}
      <p
        onClick={() => setOpen(true)}
        className="cursor-pointer text-[12px] underline underline-offset-1 text-gray-500 active:text-black font-semibold"
      >
        How reviews work
      </p>

      {/* Tooltip */}
      {open && (
        <>
          <div
            ref={tooltipRef}
            className="absolute bottom-[200%] left-[-100%] mt-2 w-[300px] bg-black/95 shadow-lg rounded-xl p-4 border border-gray-200 z-100"
          >
            {/* X button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-white hover:text-gray-100"
            >
              ✕
            </button>

            {/* Tooltip text */}
            <div className="flex flex-col gap-3 text-[14px] text-white pr-7">
              <p>
                Reviews from past guests help our community learn more about
                each home. By default, reviews are sorted by relevancy.
                Relevancy is based on recency, length, and information that you
                provide to us, such as your booking search, your country, and
                your language preferences.{" "}
              </p>
              <p>
                Only the guest who booked the reservation can leave a review,
                and Airbnb only moderates reviews flagged for not following our
                policies.
              </p>{" "}
              <p>
                To be eligible for a percentile ranking or guest favorite label,
                listings need at least 5 reviews in the last 4 years. Criteria
                is subject to change.
              </p>
              <p className="cursor-pointer text-white font-semibold text-[14px] underline underline-offset-1">
                Learn more in our Help Center
              </p>
            </div>
            <div
              class="absolute top-full left-1/2 w-0 h-0 border-l-8 border-l-transparent
             border-r-8 border-r-transparent
             border-t-8 border-t-black"
            ></div>
          </div>
        </>
      )}
    </div>
  );
}
