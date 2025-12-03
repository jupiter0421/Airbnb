import { useRef } from "react";
import { Link } from "react-router-dom";

const imageDataFirst = [
  {
    image: "1.jpg",
    place: "Place to stay in Garden Grove",
    money: "$197 for 2 nights.",
  },
  {
    image: "1(2).jpg",
    place: "Tiny home in Fullerton",
    money: "$210 for 2 nights.",
  },
  {
    image: "1(3).jpg",
    place: "Hotel room in Anaheim",
    money: "$294 for 2 nights.",
  },
  {
    image: "1(5).png",
    place: "Guesthouse in Anaheim",
    money: "$273 for 2 nights.",
  },
  {
    image: "1(5).jpg",
    place: "Home in Santa Ana",
    money: "$434 for 2 nights.",
  },
  {
    image: "1(4).png",
    place: "Guest house in Santa Ana",
    money: "$208 for 2 nights.",
  },
  {
    image: "1(2).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
  {
    image: "1.jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
];
const imageDataSecond = [
  {
    image: "2 (1).jpg",
    place: "Place to stay in Garden Grove",
    money: "$197 for 2 nights.",
  },
  {
    image: "2 (2).jpg",
    place: "Tiny home in Fullerton",
    money: "$210 for 2 nights.",
  },
  {
    image: "2 (3).jpg",
    place: "Hotel room in Anaheim",
    money: "$294 for 2 nights.",
  },
  {
    image: "2 (4).jpg",
    place: "Guesthouse in Anaheim",
    money: "$273 for 2 nights.",
  },
  {
    image: "2 (5).jpg",
    place: "Home in Santa Ana",
    money: "$434 for 2 nights.",
  },
  {
    image: "2 (6).jpg",
    place: "Guest house in Santa Ana",
    money: "$208 for 2 nights.",
  },
  {
    image: "2 (7).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
  {
    image: "2 (8).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
];
const imageDataThird = [
  {
    image: "2 (9).jpg",
    place: "Place to stay in Garden Grove",
    money: "$197 for 2 nights.",
  },
  {
    image: "2 (10).jpg",
    place: "Tiny home in Fullerton",
    money: "$210 for 2 nights.",
  },
  {
    image: "2 (11).jpg",
    place: "Hotel room in Anaheim",
    money: "$294 for 2 nights.",
  },
  {
    image: "2 (12).jpg",
    place: "Guesthouse in Anaheim",
    money: "$273 for 2 nights.",
  },
  {
    image: "2 (13).jpg",
    place: "Home in Santa Ana",
    money: "$434 for 2 nights.",
  },
  {
    image: "2 (14).jpg",
    place: "Guest house in Santa Ana",
    money: "$208 for 2 nights.",
  },
  {
    image: "2 (15).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
  {
    image: "2 (16).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
];
const imageDataFourth = [
  {
    image: "2 (17).jpg",
    place: "Place to stay in Garden Grove",
    money: "$197 for 2 nights.",
  },
  {
    image: "2 (18).jpg",
    place: "Tiny home in Fullerton",
    money: "$210 for 2 nights.",
  },
  {
    image: "2 (19).jpg",
    place: "Hotel room in Anaheim",
    money: "$294 for 2 nights.",
  },
  {
    image: "2 (20).jpg",
    place: "Guesthouse in Anaheim",
    money: "$273 for 2 nights.",
  },
  {
    image: "2 (21).jpg",
    place: "Home in Santa Ana",
    money: "$434 for 2 nights.",
  },
  {
    image: "2 (22).jpg",
    place: "Guest house in Santa Ana",
    money: "$208 for 2 nights.",
  },
  {
    image: "2 (23).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
  {
    image: "2 (24).jpg",
    place: "Treehouse in Brea",
    money: "$422 for 2 nights.",
  },
];
const Content = () => {
  const ImageRow = ({ imageData }) => {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
      scrollRef.current?.scrollBy({ left: -1000, behavior: "smooth" });
    };

    const scrollRight = () => {
      scrollRef.current?.scrollBy({ left: 1000, behavior: "smooth" });
    };

    return (
      <div className="max-w-2xl lg:max-w-5xl xl:max-w-[1700px] mt-4 mx-auto overflow-hidden">
        <div className="flex justify-between items-center">
          <p className="airbnb py-2">Stay in Anaheim {">"}</p>

          <div className="flex gap-2">
            <button
              onClick={scrollLeft}
              className="flex items-center border border-gray-400 rounded-full h-[24px] w-[24px] justify-center"
            >
              <i className="fas fa-angle-left text-[10px]"></i>
            </button>

            <button
              onClick={scrollRight}
              className="flex items-center border border-gray-400 rounded-full h-[24px] w-[24px] justify-center"
            >
              <i className="fas fa-angle-right text-[10px]"></i>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex flex-nowrap justify-between gap-4 overflow-hidden"
        >
          {imageData.map((data, index) => (
            <div
              key={index}
              className="sans-serif relative flex-none w-72 md:w-56 lg:w-48 xl:w-50 aspect-square cursor-pointer transition-none duration-500"
            >
              <Link to="/details">
                <img
                  src={`assets/images/${data.image}`}
                  alt="this is alt"
                  className="w-full h-full object-cover rounded-xl"
                />
              </Link>
              <div>
                <p className="airbnb absolute top-2 text-[14px] ml-2 px-1 rounded-xl bg-white wave-letter">
                  {"Guest favorite".split("").map((char, i) => (
                    <span key={i} style={{ animationDelay: `${i * 0.06}s` }}>
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </p>
                <i className="absolute top-2 right-2 fas fa-light fa-heart transition-transform duration-300 ease-out hover:scale-[1.2]"></i>
              </div>
              <p className="text-[14px]">{data.place}</p>
              <p className="text-[12px] text-gray-400">
                {data.money} <span> . ★ 4.94</span>
              </p>
              {/* <div className={`wave-container `}>
                {data.place.split("").map((char, i) => (
                  <span
                    key={i}
                    className="wave-letter"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    {char}
                  </span>
                ))}
              </div> */}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 shadow-[0_-4px_8px_-2px_rgba(0,0,0,0.2)]">
      <ImageRow imageData={imageDataFirst} />
      <ImageRow imageData={imageDataSecond} />
      <ImageRow imageData={imageDataThird} />
      <ImageRow imageData={imageDataFourth} />
      <ImageRow imageData={imageDataFirst} />
      <ImageRow imageData={imageDataSecond} />
    </div>
  );
};

export default Content;
