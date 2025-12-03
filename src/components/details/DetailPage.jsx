import ScrollNavbar from "./Navbar";
import Photos from "./Photos";
import IntroPart from "./IntroPart";
import Reviews from "./Reviews";
import Posts from "./Posts";
import LocationPart from "./LocationPart";
import ContactPart from "./ContactPart";
import DetailFooter from "./footer/DetailFooter";
import Layout from "../layouts/layout";

function DetailComponent() {
  return (
    <>
      <Layout>
        <div className="bg-white">
          <ScrollNavbar />
          <div className="w-full px-10 xl:px-0 xl:max-w-6xl xl:mx-auto">
            <Photos />
            <IntroPart />
            <Reviews />
            <Posts />
            <LocationPart />
            <ContactPart />
          </div>
          <DetailFooter />
        </div>
      </Layout>
    </>
  );
}

export default DetailComponent;
