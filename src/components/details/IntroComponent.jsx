import { useState } from "react";
import Modal from "./ModalComponent";

export default function IntroComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="pt-[32px] pb-[48px] border-b border-gray-300">
      <div className="flex flex-col gap-5 text-[16px]">
        <p>
          toco. () is a renovated 100-year-old guest house. At the bar at the
          entrance, guests and visitors talk, and a warm and magnificent wooden
          house appears at the door. We are looking forward to your visit so
          that people who have traveled in the scenery that moves every day and
          the unchanging scenery can come back again in a pleasant way.
        </p>
        <div>
          <p className="font-semibold">The space</p>
          <p>
            * Check-in time is from 4: 00 to 22: 00; check-out time is before
            11: 00.
          </p>
          <p>* You can also store luggage before and after check-in/out....</p>
        </div>
      </div>
      <button
        className="mt-[16px] py-[14px] px-[24px] text-[16px] font-semibold bg-gray-100 rounded-xl brightness-100 hover:brightness-90 active:scale-95 transform transition-all duration-200 ease-in-out"
        onClick={() => setIsOpen(true)}
      >
        <span className="inline">Show more</span>
      </button>
      <Modal show={isOpen} onClose={() => setIsOpen(false)}>
        <h1 className="text-[26px] font-semibold mb-[32px] mt-[40px]">
          About this space
        </h1>
        <div className="flex flex-col gap-5 text-[16px]">
          <p>
            toco. () is a renovated 100-year-old guest house. At the bar at the
            entrance, guests and visitors talk, and a warm and magnificent
            wooden house appears at the door. We are looking forward to your
            visit so that people who have traveled in the scenery that moves
            every day and the unchanging scenery can come back again in a
            pleasant way.
          </p>
          <div>
            <p className="font-semibold">The space</p>
            <p>
              * Check-in time is from 4: 00 to 22: 00; check-out time is before
              11: 00.
            </p>
            <p>* You can also store luggage before and after check-in/out.</p>
            <p>* This room is a shared room in a mixed dormitory.</p>
            <p>* Each bed has a locker that can be locked.</p>
            <p>* Shower and toilet facilities are shared.</p>
            <p>
              * Common spaces (living room, kitchen, shower, etc.) are available
              from 7:00 to 24:00.
            </p>
            <p>* Accommodation must be at least 7 years old.</p>
          </div>
          <div>
            <p>[Services]</p>
            <p>Washing machine 300 yen (detergent included)</p>
            <p>Dryer 200 yen</p>
            <p>Free bath towels</p>
            <p>The toothbrushes are 50 yen</p>
            <p>Padlock 0 yen</p>
            <p>Rental bicycle 300 yen per hour, up to 2,000 yen per day</p>
            <p>Luggage keeping outside the day of your stay 200 yen a day</p>
            <p>Conversion plug 300 yen</p>
          </div>
          <div>
            <p className="font-semibold">Registration Details</p>
            <p>
              Hotels and Inns Business Act | 東京都台東区保健所 |
              ２２台台健生環き第５０号
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
