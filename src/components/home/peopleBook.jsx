import { useState } from "react";
import { peopleData } from "../../constants/home";

const PeopleBook = ({ display, item, setPeopleData }) => {
  const [numList, setNumList] = useState({
    Adults: 0,
    Children: 0,
    Infants: 0,
    Pets: 0,
  });

  return (
    <div
      className={`
                  absolute right-0 bg-white mt-2 text-[18px] w-[350px]
                  rounded-[44px] z-10 shadow-xl overflow-hidden
                  transition-all duration-500
                  ${
                    display === "Who" && item === "Who"
                      ? "max-h-[500px] py-6"
                      : "max-h-0 py-0"
                  }
                `}
    >
      <div className="max-h-[440px] overflow-y-auto px-2">
        {peopleData.map((people, i) => (
          <div
            key={i}
            className="flex items-center gap-6 p-2 rounded-xl cursor-pointer"
          >
            <div className="flex w-full items-center justify-between text-[16px] border-b-[1px]">
              <div>
                <p className="text-black/80">{people.type}</p>
                <p className="text-black/40">{people.age}</p>
              </div>
              <div className="flex gap-2">
                <button
                  disabled={numList[people.type] === 0 ? true : false}
                  className="border-[1px] border-red-100 rounded-full px-1"
                  onClick={() => {
                    setNumList((prev) => ({
                      ...prev,
                      [people.type]: prev[people.type] - 1,
                    }));
                    setPeopleData((prev) => ({
                      ...prev,
                      [people.type]: prev[people.type] - 1,
                    }));
                  }}
                >
                  <i className="fas fa-solid text-sm fa-minus"></i>
                </button>
                <p>{numList[people.type]}</p>
                <button
                  disabled={false}
                  className="border-[1px] border-red-100 rounded-full px-1"
                  name={`${people.type}`}
                  onClick={() => {
                    setNumList((prev) => ({
                      ...prev,
                      [people.type]: prev[people.type] + 1,
                    }));
                    setPeopleData((prev) => ({
                      ...prev,
                      [people.type]: prev[people.type] + 1,
                    }));
                  }}
                >
                  <i className="fas fa-solid fa-plus"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PeopleBook;
