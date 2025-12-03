import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faShieldAlt } from "@fortawesome/free-solid-svg-icons";
import { faFaceLaugh } from "@fortawesome/free-regular-svg-icons/faFaceLaugh";

export default function ContactPart() {
  return (
    <div className="flex flex-col gap-6 py-[40px]">
      <div className="flex gap-5 items-center">
        <img
          src="./assets/images/In_Safe_Residential_Coffee_&_Bed/7f637c0c-8e94-4ad0-b2ba-08b6cd9efaeb.jpg"
          width={64}
          height={64}
          className="w-[64px] h-[64px] border rounded-[50%] cursor-pointer"
        />
        <div>
          <p className="text-[22px] font-semibold">
            Hosted by Guesthouse Toco.
          </p>
          <p className="text-[14px] text-gray-500 font-semibold">
            Joined in March 2019
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-5">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faStar} className="text-[14px]" />
          <p className="text-[16px]">1,266 Reviews</p>
        </div>
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faShieldAlt} className="text-[14px]" />
          <p className="text-[16px]">Identity verified</p>
        </div>
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faFaceLaugh} className="text-[14px]" />
          <p className="text-[16px]">Superhost</p>
        </div>
      </div>
      <div className="flex flex-col gap-1 sm:w-[457px]">
        <p className="text-[16px] font-semibold">
          Guesthouse Toco. is a Superhost
        </p>
        <p className="text-[16px]">
          Superhosts are experienced, highly rated hosts who are committed to
          providing great stays for guests.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:w-[457px]">
        <p className="text-[16px]">
          Registration number: Hotels and Inns Business Act | 東京都台東区保健所
          | ２２台台健生環き第５０号
        </p>
        <p className="text-[16px]">Response rate: 100%</p>
        <p className="text-[16px]">Response time: within an hour</p>
      </div>
      <button className="w-[140px] py-[10px] px-[20px] text-[16px] bg-white font-semibold border border-black rounded-xl brightness-100 hover:brightness-90 active:scale-95 transform transition-all duration-200 ease-in-out">
        Contact Host
      </button>
    </div>
  );
}
