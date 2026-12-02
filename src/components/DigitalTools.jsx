import axios from "axios";
import ToolsContainer from "./ToolsContainer";
import { Suspense } from "react";

const DigitalTools = () => {
  const fetchData = () => {
    const response = axios.get("/products.json");
    return response;
  };

  const data = fetchData();

  return (
    <>
      <section className="w-full h-fit py-10">
        <div className="max-w-7xl mx-auto py-6">
          {/* heading */}
          <div className="text-center">
            <h2 className="text-5xl font-medium text-slate-700">Premium Digital Tools</h2>
            <p className="leading-tight mt-4 text-slate-500 text-lg">
              Choose from our curated collection of premium digital products designed <br /> to boost your productivity
              and creativity.
            </p>

            {/* buttons */}
            <div className="p-1 bg-gray-50 w-fit mx-auto mt-4 rounded-full shadow">
              <button className="text-lg px-6 py-1.5 bg-linear-to-r from-purple-700 to-purple-500 rounded-full text-white cursor-pointer">
                Products
              </button>

              <button className="text-lg px-6 py-1.5 bg-linear-to-r cursor-pointer">Cart</button>
            </div>
          </div>

          {/* products container */}
          <Suspense fallback={<p className="text-2xl text-center">Loading...</p>}>
            <ToolsContainer data={data} />
          </Suspense>
        </div>
      </section>
    </>
  );
};

export default DigitalTools;
