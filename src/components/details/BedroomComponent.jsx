import { faBed } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function BedroomComponent() {
  return (
    <div className="py-[48px] border-b border-gray-300">
      <p className="text-[22px] font-semibold pb-[24px]">
        Sleeping arrangements
      </p>
      <img
        src="./assets/images/In_Safe_Residential_Coffee_&_Bed/5540ae03-251e-4b5c-979a-58c3a56415b8.jpg"
        width={336}
        height={224}
        className="rounded-xl mb-[32px]"
      />
      <div className="flex gap-4">
        <div className="p-[24px] border border-gray-300 rounded-xl w-[207px]">
          <div className="flex gap-2 mb-[16px]">
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
          </div>
          <p className="text-[16px] font-semibold">Bedroom 1</p>
          <p className="text-[14px]">4 bunk beds</p>
        </div>
        <div className="p-[24px] border border-gray-300 rounded-xl w-[207px]">
          <div className="flex gap-2 mb-[16px]">
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
            <FontAwesomeIcon icon={faBed} className="text-[16px]" />
          </div>
          <p className="text-[16px] font-semibold">Bedroom 2</p>
          <p className="text-[14px]">4 bunk beds</p>
        </div>
      </div>
    </div>
  );
}
