import Banner from "./components/Banner";
import Counter from "./components/Counter";
import DigitalTools from "./components/DigitalTools";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Steps from "./components/Steps";
import Workflow from "./components/Workflow";

const App = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Counter />
      <DigitalTools />
      <Steps />
      <Pricing />
      <Workflow />
      <Footer />
    </>
  );
};

export default App;
