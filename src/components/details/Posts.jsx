import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { posts } from "../../constants/detail";
import ReviewTooltip from "./TooltipComponent";
import { useState } from "react";

export default function Posts() {
  const [isTooltipClicked, setIsTooltipClicked] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 grid-rows-6 lg:grid-cols-2 lg:grid-rows-3">
        {posts.map((value, index) => (
          <div
            key={index}
            className="flex flex-col gap-1 px-[8px] lg:mr-[94.6px] mb-[40px]"
          >
            <div className="flex flex-col gap-1">
              <div className="flex gap-3 items-center">
                <img
                  src={value.imageSrc}
                  width={48}
                  height={48}
                  className="w-[48px] h-[48px] border rounded-[50%]"
                />
                <div className="flex flex-col gap-1">
                  <p className="text-[16px] font-semibold leading-none">
                    {value.name}
                  </p>
                  <p className="text-[14px] leading-none">{value.profile}</p>
                </div>
              </div>
              <div className="flex items-end gap-1 text-[14px]">
                <div className="flex pb-[1.5px]">
                  <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                  <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                  <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                  <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                  <FontAwesomeIcon icon={faStar} className="text-[7px]" />
                </div>
                <ol className="flex gap-1 text-[14px]">
                  <li className="flex items-center gap-1  font-semibold leading-none">
                    <span className="h-[2px] w-[2px] rounded-full text-[14px] bg-black"></span>
                    {value.date}
                  </li>
                  <li className="flex items-center text-gray-500 gap-1 leading-none">
                    <span className="h-[2px] w-[2px] rounded-full text-[14px] bg-black"></span>
                    Stayed a few nights
                  </li>
                </ol>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="line-clamp-3">
                <p className="text-[16px]">{value.text}</p>
              </div>
              <p className="inline w-[85px] cursor-pointer text-[16px] font-semibold underline underline-offset-1">
                Show more
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-5 items-center pb-[48px] border-b border-gray-300">
        <button className="py-[14px] px-[24px] font-semibold bg-gray-100 rounded-xl brightness-100 hover:brightness-90 active:scale-95 transform transition-all duration-200 ease-in-out">
          Show all 1,063 reviews
        </button>
        <ReviewTooltip open={isTooltipClicked} setOpen={setIsTooltipClicked} />
      </div>
    </>
  );
}
