import Layout from "../layouts/layout";
import Content from "./content";
import HomeFooter from "./footer/homeFooter";

const Home = () => {
  return (
    <Layout>
      <Content />
      <HomeFooter />
    </Layout>
  );
};

export default Home;
