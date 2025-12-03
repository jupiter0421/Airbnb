import { place, stayType } from "../../../constants/detail";

export default function ExplorePart() {
  return (
    <div className="px-10 xl:px-0 xl:max-w-6xl xl:mx-auto">
      <div className="py-[32px]">
        <p className="text-[22px] font-semibold pb-[32px]">
          Explore other options in and around Taitō-ku
        </p>
        <div className="grid grid-cols-3 grid-row-3 gap-4">
          {place.map((value, index) => (
            <div key={index} className="cursor-pointer">
              <p className="text-[14px] font-semibold">{value}</p>
              <p className="text-[14px] text-gray-500 hover:text-black">
                Vacation rentals
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="pb-[48px]">
        <p className="text-[18px] font-semibold mb-[32px]">
          Other types of stays on Airbnb
        </p>
        <div className="grid grid-cols-3 grid-rows-3 gap-3">
          {stayType.map((value, index) => (
            <p key={index} className="cursor-pointer font-semibold text-[14px]">
              {value}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
