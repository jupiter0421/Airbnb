import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWifi,
  faSnowflake,
  faMicrophone,
  faTemperature1,
  faTv,
  faFileText,
  faAlarmClock,
} from "@fortawesome/free-solid-svg-icons";
import Modal from "./ModalComponent";
import { amenities } from "../../constants/detail";
import { useState } from "react";

export default function AmenitiesComponent() {
  const [isOpenSecond, setIsOpenSecond] = useState(false);

  return (
    <div id="amenities" className="py-[48px] border-b border-gray-300">
      <h2 className="text-[22px] font-semibold  pb-[24px]">Amenities</h2>
      <div className="grid grid-rows-4 grid-cols-2 gap-4">
        {amenities.map((value, index) => (
          <div key={index} className="flex items-center gap-3">
            <FontAwesomeIcon icon={value.icon} className="text-[16px]" />
            <p>{value.name}</p>
          </div>
        ))}
      </div>
      <button
        className="mt-[24px] py-[14px] px-[24px] font-semibold bg-gray-100 rounded-xl brightness-100 
             hover:brightness-90 active:scale-95 transform 
             transition-all duration-200 ease-in-out"
        onClick={() => setIsOpenSecond(true)}
      >
        Show all 14 amenities
      </button>

      <Modal show={isOpenSecond} onClose={() => setIsOpenSecond(false)}>
        <h1 className="text-[26px] font-semibold mb-[32px] mt-[40px] mb-[32px]">
          Amenities
        </h1>
        <div className="flex flex-col gap-7">
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">Bathroom</h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Hair dryer</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faMicrophone} className="text-[16px]" />
              <p>Shampoo</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">
              Bedroom and Laundry
            </h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Washer</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faMicrophone} className="text-[16px]" />
              <p>Hangers</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">
              Heating and cooling
            </h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faSnowflake} className="text-[16px]" />
              <p>Air conditioning</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faTemperature1} className="text-[16px]" />
              <p>Heating</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">Home safety</h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Smoke alarm</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faMicrophone} className="text-[16px]" />
              <p>Fire extinguisher</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">
              Internet and office
            </h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Wifi</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">
              Kitchen and dining
            </h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Wifi</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faMicrophone} className="text-[16px]" />
              <p>Fire extinguisher</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faSnowflake} className="text-[16px]" />
              <p>Stove</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">Outdoor</h2>
            <div className="flex gap-3 items-start py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <div className="flex flex-col gap-1">
                <p className="leading-none">Backyard</p>
                <p className="text-[14px] text-gray-500 leading-none">
                  An open space on the property usually covered in grass
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">Services</h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p>Host greets you</p>
            </div>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold py-[16px]">
              Not included
            </h2>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faWifi} className="text-[16px]" />
              <p className="line-through">
                Exterior or entryway security camera present
              </p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faMicrophone} className="text-[16px]" />
              <p className="line-through">Kitchen</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faTv} className="text-[16px]" />
              <p className="line-through">TV</p>
            </div>
            <div className="flex gap-3 items-center py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faFileText} className="text-[16px]" />
              <p className="line-through">Essentials</p>
            </div>
            <div className="flex gap-3 items-start py-[24px] border-b border-gray-300">
              <FontAwesomeIcon icon={faAlarmClock} className="text-[16px]" />
              <div className="flex flex-col gap-1">
                <p className="leading-none">Carbon monoxide alarm</p>
                <p className="text-[14px] text-gray-500 leading-none">
                  This place may not have a carbon monoxide detector. Reach out
                  to the host with any questions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
