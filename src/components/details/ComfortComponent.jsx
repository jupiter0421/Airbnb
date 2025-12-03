import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDoorOpen } from "@fortawesome/free-solid-svg-icons";
import { faCalendar as faCalendarRegular } from "@fortawesome/free-regular-svg-icons";

export default function ComfortComponent() {
  return (
    <>
      <div className="flex gap-5 items-center pt-[34px] pb-[24px] border-b border-gray-300">
        <img
          src="./assets/images/In_Safe_Residential_Coffee_&_Bed/7f637c0c-8e94-4ad0-b2ba-08b6cd9efaeb.jpg"
          width={40}
          height={40}
          className="w-[40px] h-[40px] border rounded-[50%]"
        />
        <div>
          <p className="text-[16px] font-semibold">Hosted by Kazuma</p>
          <div className="flex items-center gap-1 text-[14px] text-gray-500 ">
            <span>Superhost</span>
            <ol className="flex gap-2">
              <li className="flex items-center gap-1">
                <span className="h-[2px] w-[2px] rounded-full bg-black"></span>7
                years hosting
              </li>
            </ol>
          </div>
        </div>
      </div>
      <div className="py-[32px] flex flex-col gap-7 border-b border-gray-300">
        <div className="flex gap-7">
          <img
            src="./assets/images/In_Safe_Residential_Coffee_&_Bed/golden_cup.png"
            width={24}
            height={24}
            className="w-[24px] h-[24px] ml-2"
          />
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-semibold leading-none">
              Top 5% of homes
            </p>
            <p className="text-[14px] text-gray-600 leading-none">
              This home is highly ranked based on ratings, reviews, and
              reliability.
            </p>
          </div>
        </div>
        <div className="flex gap-7">
          <FontAwesomeIcon icon={faDoorOpen} className="text-[20px] ml-2" />
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-semibold leading-none">
              24-hour self check-in
            </p>
            <p className="text-[14px] text-gray-600 leading-none">
              Check yourself in with the lockbox whenever you arrive.
            </p>
          </div>
        </div>
        <div className="flex gap-7">
          <FontAwesomeIcon
            icon={faCalendarRegular}
            className="text-[20px] ml-2"
          />
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-semibold leading-none">
              Free cancellation before February 15
            </p>
            <p className="text-[14px] text-gray-600 leading-none">
              Get a full refund if you change your mind.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
