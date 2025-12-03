import { useEffect, useState } from "react";
import { placeData, bookData } from "../../constants/home";
import CalendarRange from "../home/calendar";
import SearchBar from "../home/searchBar";
import PeopleBook from "../home/peopleBook";
import NavBar from "../home/navBar";

const Header = () => {
  const [path, setPath] = useState("Homes");
  const [bookItem, setBookItem] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [period, setPeriod] = useState("");
  const [bookDetail, setBookDetail] = useState(bookData);
  const [peopleData, setPeopleData] = useState({
    Adults: 0,
    Children: 0,
    Infants: 0,
    Pets: 0,
  });

  let peoplePromptText =
    peopleData.Adults +
    peopleData.Children +
    peopleData.Infants +
    peopleData.Pets;

  // Prevent scroll from collapsing header while a book dropdown is open
  const allowScrollCollapse = bookItem === "";

  useEffect(() => {
    const handleScroll = () => {
      if (!allowScrollCollapse) return; // stop collapsing while dropdown is open

      if (window.scrollY > 150) setScrolled(true);
      else setScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [allowScrollCollapse]);

  useEffect(() => {
    updatePrompt(1, period);
    updatePrompt(2, peoplePromptText);
  }, [period, peopleData]);
  // Expand header whenever user clicks a booking item
  const openBookItem = (name) => {
    setScrolled(false); // expand the header
    setBookItem((prev) => (prev === name ? "" : name));
  };

  // immutably update book detail prompts
  const updatePrompt = (index, newText) => {
    setBookDetail((prev) => {
      const newArr = [...prev];
      newArr[index] = { ...newArr[index], prompt: newText };
      return newArr;
    });
  };

  return (
    <header className="hidden md:block sticky top-0 left-0 w-full z-50 bg-gray-100">
      {/* NavBar */}
      <NavBar scrolled={scrolled} path={path} setPath={setPath} />

      {/*Search BAR */}
      <div
        className={`flex justify-center pb-2 transition-all duration-500
          ${scrolled ? "py-0 -mt-12" : "py-2"}
        `}
      >
        <div className="inline-flex justify-center items-center shadow bg-white rounded-full gap-1 border-2 border-black/20">
          {bookDetail.map((data, key) => (
            <div key={key} className="relative overflow-visible">
              {/* CLICK AREA */}
              <div
                className={`
                  flex items-center hover:bg-gray-200 rounded-full 
                  ${scrolled ? "px-2" : "px-6"} py-2 ${data.style}
                `}
                onClick={() => openBookItem(data.name)}
              >
                <div
                  className={`transition-all duration-700 ${
                    scrolled ? "w-[160px]" : "w-[200px]"
                  }`}
                >
                  <p className="cursor-pointer">
                    {scrolled ? data.stickyName : data.name}
                  </p>
                  {!scrolled && (
                    <input
                      className="border-none focus:outline-none bg-transparent"
                      type="text"
                      value={data.prompt}
                      placeholder={data.placeholder}
                      readOnly
                    />
                  )}
                </div>
                {data.name === "Who" && <SearchBar bookItem={bookItem} />}
              </div>

              {/* DROPDOWN PANEL */}
              <div
                className={`
                  absolute left-0 bg-white mt-2 text-[18px] w-[400px]
                  rounded-[44px] z-10 shadow-xl overflow-hidden
                  transition-all duration-500
                  ${
                    data.name === "Where" && bookItem === "Where"
                      ? "max-h-[500px] py-6"
                      : "max-h-0 py-0"
                  }
                `}
              >
                <div className="max-h-[440px] overflow-y-auto px-2">
                  <p className="pb-4">Suggested destinations</p>

                  {placeData.map((place, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-6 px-4 py-2 rounded-xl hover:bg-gray-200 cursor-pointer"
                      onClick={() => {
                        updatePrompt(key, place.title);
                      }}
                    >
                      <i className="fas fa-light fa-globe text-xl text-gray-600"></i>

                      <div>
                        <p className="text-black/80">{place.title}</p>
                        <p className="text-black/40">{place.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {data.name === "When" && bookItem === "When" && (
                <CalendarRange setPeriod={setPeriod} />
              )}
              {
                <PeopleBook
                  display={data.name}
                  item={bookItem}
                  setPeopleData={setPeopleData}
                />
              }
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
