import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpFromBracket,
  faGridVertical,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";

export default function Photos() {
  return (
    <>
      <div
        id="photos"
        className="pt-[26px] flex flex-col md:flex-row justify-between"
      >
        <p className="text-[26px] font-semibold">
          In Safe Residential 'Coffee & Bed'
        </p>
        <div className="flex justify-between items-end gap-3">
          <div className="cursor-pointer flex items-center gap-1 p-1">
            <FontAwesomeIcon
              icon={faArrowUpFromBracket}
              className="text-[15px]"
            />
            <p className="text-[16px] underline underline-offset-1 font-semibold">
              Share
            </p>
          </div>
          <div className="cursor-pointer flex items-center gap-1 p-1">
            <FontAwesomeIcon icon={faHeartRegular} className="text-[15px]" />
            <p className="text-[16px] underline underline-offset-1 font-semibold">
              Save
            </p>
          </div>
        </div>
      </div>
      <div id="trigger" className="relative">
        <div className="mt-[26px] flex gap-2">
          <div className="flex-6 w-1/2 cursor-pointer">
            <img
              src="./assets/images/In_Safe_Residential_Coffee_&_Bed/7f637c0c-8e94-4ad0-b2ba-08b6cd9efaeb.jpg"
              width={100}
              height={100}
              className="w-full h-full border rounded-l-xl brightness-100 hover:brightness-90"
            />
          </div>
          <div className="flex-6 w-1/2">
            <div className="flex flex-wrap">
              <div className="flex gap-2">
                <div className="flex-6 w-1/2 cursor-pointer">
                  <img
                    src="./assets/images/In_Safe_Residential_Coffee_&_Bed/719696e3-ffe6-4589-8cda-32e21aaff07f.jpg"
                    width={100}
                    height={100}
                    className="w-full  brightness-100 hover:brightness-90"
                  />
                </div>
                <div className="flex-6 w-1/2 cursor-pointer">
                  <img
                    src="./assets/images/In_Safe_Residential_Coffee_&_Bed/cec11202-d657-4224-8ba9-8684299bf69d.jpg"
                    width={100}
                    height={100}
                    className="w-full border rounded-tr-xl brightness-100 hover:brightness-90"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <div className="flex-6 w-1/2 cursor-pointer">
                  <img
                    src="./assets/images/In_Safe_Residential_Coffee_&_Bed/10238f80-a70d-4afe-8b5e-e20f57e1a56b.jpg"
                    width={100}
                    height={100}
                    className="w-full brightness-100 hover:brightness-90"
                  />
                </div>
                <div className="flex-6 w-1/2 cursor-pointer">
                  <img
                    src="./assets/images/In_Safe_Residential_Coffee_&_Bed/5540ae03-251e-4b5c-979a-58c3a56415b8.jpg"
                    width={100}
                    height={100}
                    className="w-full  border rounded-br-xl brightness-100 hover:brightness-90"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <button className="absolute right-0 md:bottom-5 md:right-5 flex items-baseline gap-1 px-3 py-2 bg-white brightness-100 hover:brightness-90 border border-black rounded-xl">
          <FontAwesomeIcon icon={faGridVertical} className="text-[16px]" />
          <p className="text-[16px] leading-none">Show all photos</p>
        </button>
      </div>
    </>
  );
}
