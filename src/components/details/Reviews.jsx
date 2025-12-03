import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { guestFavoList } from "../../constants/detail";

export default function Reviews() {
  return (
    <div id="reviews" className="py-[48px] mb-[40px] border-b border-gray-300">
      <section className="flex flex-col items-center gap-3 pt-[16px] pb-[64px]">
        <div className="flex justify-center gap-2">
          <img src="./assets/images/crop_left.png" width={87} height={132} />
          <span className="text-[100px] font-semibold">4.89</span>
          <img src="./assets/images/crop_right.png" width={87} height={132} />
        </div>
        <div className="text-center">
          <p className="text-[22px] font-semibold">Guest favorite</p>
          <p className="text-[18px] text-gray-500 text-wrap w-[317px] leading-[20px]">
            This home is a guest favorite based on ratings, reviews, and
            reliability
          </p>
        </div>
      </section>
      <section className="flex flex-col md:flex-row justify-between">
        <div className="md:mr-[32px] md:w-[13%]">
          <p className="text-[14px] font-semibold mb-[8px]">Overall rating</p>
          <ol>
            <li>
              <div className="flex gap-2 items-center">
                <span className="text-[12px]">5</span>
                <div className="flex w-[90%]">
                  <div className="h-[4px] w-[80%] bg-black/75"></div>
                  <div className="h-[4px] w-[20%] bg-gray-300"></div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex gap-2 items-center">
                <span className="text-[12px]">4</span>
                <div className="flex w-[90%]">
                  <div className="h-[4px] w-[20%] bg-black/75"></div>
                  <div className="h-[4px] w-[80%] bg-gray-300"></div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex gap-2 items-center">
                <span className="text-[12px]">3</span>
                <div className="flex w-[90%]">
                  <div className="h-[4px] w-[3%] bg-black/75"></div>
                  <div className="h-[4px] w-[97%] bg-gray-300"></div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex gap-2 items-center">
                <span className="text-[12px]">2</span>
                <div className="flex w-[90%]">
                  <div className="h-[4px] w-[3%] bg-black/75"></div>
                  <div className="h-[4px] w-[97%] bg-gray-300"></div>
                </div>
              </div>
            </li>
            <li>
              <div className="flex gap-2 items-center">
                <span className="text-[12px]">1</span>
                <div className="flex w-[90%]">
                  <div className="h-[4px] w-[3%] bg-black/75"></div>
                  <div className="h-[4px] w-[97%] bg-gray-300"></div>
                </div>
              </div>
            </li>
          </ol>
        </div>
        <div className="grid grid-cols-3 grid-row-2 gap-2 md:grid-cols-6 md:grid-rows-1 md:gap-3">
          {guestFavoList.map((value, index) => (
            <div
              key={index}
              className="flex flex-col justify-between md:w-[13%] px-[24px] pb-[4px] md:border-l md:border-gray-300"
            >
              <div>
                <p className="text-[14px] font-semibold">{value.title}</p>
                <span className="text-[18px] font-semibold leading-none">
                  {value.number}
                </span>
              </div>
              <FontAwesomeIcon
                icon={value.icon}
                className="w-[32px] h-[32px]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
