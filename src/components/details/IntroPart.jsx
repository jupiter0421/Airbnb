import GuestFavoriteComponent from "./GuestFavoriteComponent";
import ComfortComponent from "./ComfortComponent";
import IntroComponent from "./IntroComponent";
import BedroomComponent from "./BedroomComponent";
import AmenitiesComponent from "./AmenitiesComponent";
import OrderComponent from "./Order";
import CalendarRange from "./CalendarComponent";

export default function IntroPart() {
  return (
    <>
      <div
        id="extraTrigger"
        className="flex justify-between w-full border-b border-gray-300"
      >
        <div className="w-full lg:w-[60%]">
          <div className="py-[32px]">
            <p className="text-[22px] font-semibold">
              Entire rental unit in Yodogawa Ward, Japan
            </p>
            <div className="flex gap-2 text-[16px] text-gray-800">
              <span>2 guests</span>
              <ol className="flex gap-2">
                <li className="flex items-center gap-1">
                  <span className="h-[2px] w-[2px] rounded-full bg-black"></span>
                  1 bedroom
                </li>
                <li className="flex items-center gap-1">
                  <span className="h-[2px] w-[2px] rounded-full bg-black"></span>
                  1 bed
                </li>
                <li className="flex items-center gap-1">
                  <span className="h-[2px] w-[2px] rounded-full bg-black"></span>
                  1 bath
                </li>
              </ol>
            </div>
          </div>
          <GuestFavoriteComponent />
          <ComfortComponent />
          <div className="pt-[32px]">
            <p className=" text-[16px] p-[16px] bg-gray-100 rounded-xl">
              Some info has been automatically translated.{" "}
              <span className="cursor-pointer underline underline-offset-1 font-semibold">
                Show original
              </span>
            </p>
          </div>
          <IntroComponent />
          <BedroomComponent />
          <AmenitiesComponent />
          <div className="py-[48px]">
            <h1 className="text-[22px] font-semibold">Select check-in date</h1>
            <p className="text-[14px] text-gray-600">
              Add your travel dates for exact pricing
            </p>
            <CalendarRange />
          </div>
        </div>
        <div className="hidden lg:block mt-[48px] pb-[48px]">
          <OrderComponent />
        </div>
      </div>
    </>
  );
}
