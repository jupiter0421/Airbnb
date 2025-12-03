import { useState } from "react";

const Footer = () => {
  const [display, setDisplay] = useState({
    support: false,
    hosting: false,
    airbnb: false,
  });
  return (
    <footer className="">
      <div className="grid grid-cols-1 md:grid-cols-3 m-6 cursor-pointer">
        <div className="flex flex-col gap-2 text-gray-500 pt-8 md:pt-0">
          <p
            className="text-black font-thin"
            onClick={() =>
              setDisplay({ ...display, support: !display.support })
            }
          >
            Support
          </p>
          <div
            style={{ display: display.support ? "flex" : "none" }}
            className="flex-col gap-2 md:!flex"
          >
            <p>Help Center</p>
            <p>Get help with a safety issue</p>
            <p>AirCover</p>
            <p>Anti-discrimination</p>
            <p>Disability support</p>
            <p>Cancellation options</p>
            <p>Report neighborhood concern</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-gray-500 pt-8 md:pt-0">
          <p
            className="text-black"
            onClick={() =>
              setDisplay({ ...display, hosting: !display.hosting })
            }
          >
            Hosting
          </p>
          <div
            style={{ display: display.hosting ? "flex" : "none" }}
            className="flex-col gap-2 md:!flex"
          >
            <p>Airbnb your home</p>
            <p>Airbnb your experience</p>
            <p>Airbnb your service</p>
            <p>AirCover for Hosts</p>
            <p>Hosting resources</p>
            <p>Community forum</p>
            <p>Hosting responsibly</p>
            <p>Airbnb-friendly apartments</p>
            <p>Join a free Hosting class</p>
            <p>Find a co-host</p>
            <p>Refer a host</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-gray-500 pt-8 md:pt-0">
          <p
            className="text-black"
            onClick={() => setDisplay({ ...display, airbnb: !display.airbnb })}
          >
            Airbnb
          </p>
          <div
            style={{ display: display.airbnb ? "flex" : "none" }}
            className="flex-col gap-2 md:!flex"
          >
            <p>2025 Summer Release</p>
            <p>Newsroom</p>
            <p>Careers</p>
            <p>Investors</p>
            <p>Gift cards</p>
            <p>Airbnb.org emergency stays</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between p-6 border-t-2 border-gray-200">
        <p className="cursor-pointer">
          © 2025 Airbnb, Inc.{" "}
          <span className="hover:underline">TermsPrivacy</span>{" "}
          <span className="hover:underline">Your Privacy</span> Choices
        </p>
        <div className="flex items-center gap-4 cursor-pointer pb-10">
          <i className="fas fa-light fa-globe text-sm"></i>
          <p>English (US)</p>
          <i className="fas fa-utility fa-semibold fa-dollar-sign"></i>
          <p>USD</p>
          <i className="fas fa-brands fa-facebook"></i>
          <i className="fas fa-brands fa-linkedin"></i>
          <i className="fas fa-brands fa-instagram"></i>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
