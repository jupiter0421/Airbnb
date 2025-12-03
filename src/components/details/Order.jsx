import { faAngleDown, faTag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import GradientButton from "./ReverseButton";

export default function OrderComponent() {
  return (
    <div className="sticky top-[120px] flex flex-col gap-6">
      <div className="flex gap-2 bg-white py-3 pl-7 pr-5 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        <FontAwesomeIcon icon={faTag} className="text-[20px] text-green-600" />
        <p className="text-[14px] font-semibold">
          Your price is below the 60-day average
        </p>
      </div>
      <div className="p-[24px] rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
        <div className="flex items-end gap-1 text-[22px] mb-[24px]">
          <p className="line-through text-gray-500">$118</p>
          <p className="underline underline-offset-1 font-semibold">$103</p>
          <p className="text-gray-500 text-[16px]">for 2 nights</p>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 mb-[16px]">
          <div className="px-[12px] pt-[10px] pb-[15px] border border-r-0 rounded-tl-xl">
            <p className="text-[10px] font-semibold">CHECK-IN</p>
            <p className="text-[14px] leading-none">12/9/2025</p>
          </div>
          <div className="px-[12px] py-[10px] border rounded-tr-xl">
            <p className="text-[10px] font-semibold">CHECK-OUT</p>
            <p className="text-[14px] leading-none">12/11/2025</p>
          </div>
          <div className="col-span-2 flex justify-between items-center px-[12px] py-[10px] border border-t-0 rounded-b-xl">
            <div>
              <p className="text-[10px] font-semibold">GUESTS</p>
              <p className="text-[14px] leading-none">1 guest</p>
            </div>
            <FontAwesomeIcon icon={faAngleDown} />
          </div>
        </div>
        <p className="text-[12px] text-center py-1 bg-gray-100 mb-[16px] rounded-lg">
          Free cancellation before{" "}
          <span className="font-semibold">December 8</span>
        </p>
        <div className="mb-4">
          <GradientButton />
        </div>
        <p className="text-center text-[14px]">You won't be charged yet</p>
      </div>
    </div>
  );
}
