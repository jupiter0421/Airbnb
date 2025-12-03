import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function GuestFavoriteComponent() {
  return (
    <div className="flex flex-col md:flex-row gap-3 md:gap-0 justify-between py-[22px] px-[26px] border border-gray rounded-xl">
      <div className="flex flex-col items-center md:flex-row gap-8">
        <div className="flex gap-2 items-center font-semibold">
          <img src="./assets/images/crop_left.png" width={20} height={36} />
          <p className="w-[68px] text-[18px] text-wrap text-center leading-none">
            Guest favorite
          </p>
          <img src="./assets/images/crop_right.png" width={20} height={36} />
        </div>
        <p className="w-full md:w-[278px] text-[18px] font-semibold text-center  text-wrap leading-[20px]">
          One of the moset loved homes on Airbnb, according to guests
        </p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-[22px] font-semibold leading-none">4.94</p>
        <div className="flex">
          <FontAwesomeIcon icon={faStar} className="text-[9px]" />
          <FontAwesomeIcon icon={faStar} className="text-[9px]" />
          <FontAwesomeIcon icon={faStar} className="text-[9px]" />
          <FontAwesomeIcon icon={faStar} className="text-[9px]" />
          <FontAwesomeIcon icon={faStar} className="text-[9px]" />
        </div>
      </div>
      <div className="w-[1px] h-[40px] bg-gray-300"></div>
      <div className="flex flex-col items-center gap-1">
        <p className="text-[22px] font-semibold leading-none">622</p>
        <p className="text-[12px] leading-none">Reviews</p>
      </div>
    </div>
  );
}
