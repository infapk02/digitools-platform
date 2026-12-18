import axios from "axios";
import ToolsContainer from "./ToolsContainer";
import { Suspense, useState } from "react";
import CartContainer from "./CartContainer";

const DigitalTools = ({ cartItems, setCartItems }) => {
  const [isActive, setIsActive] = useState(true);

  const [data] = useState(() => axios.get("/products.json"));

  const handleCartFunctionalities = (product) => {
    const products = [...cartItems, product];
    setCartItems(products);
  };

  return (
    <>
      <section className="w-full min-h-screen py-10">
        <div className="max-w-7xl mx-auto">
          {/* heading */}
          <div className="text-center">
            <h2 className="text-3xl lg:text-5xl font-medium text-slate-700">Premium Digital Tools</h2>
            <p className="leading-tight mt-4 text-slate-500 text-base lg:text-lg">
              Choose from our curated collection of premium digital products designed <br /> to boost your productivity
              and creativity.
            </p>

            {/* buttons */}
            <div className="p-1 bg-gray-50 w-fit mx-auto mt-4 rounded-full shadow">
              <button
                onClick={() => setIsActive(true)}
                className={`cursor-pointer text-base lg:text-lg px-6 py-1.5 rounded-full ${isActive === true ? "bg-linear-to-r from-purple-700 to-purple-500 text-white" : ""}`}
              >
                Products
              </button>

              <button
                onClick={() => setIsActive(false)}
                className={`${isActive === false ? "px-6 py-1.5 bg-linear-to-r from-purple-700 to-purple-500 rounded-full text-white" : "px-6 py-1.5"} text-base lg:text-lg cursor-pointer`}
              >
                Cart{cartItems.length ? <span>({cartItems.length})</span> : ""}
              </button>
            </div>
          </div>

          {/* products container */}
          {isActive === true ? (
            <Suspense fallback={<p className="text-2xl text-center mt-20">Loading...</p>}>
              <ToolsContainer handleCartFunctionalities={handleCartFunctionalities} data={data} />
            </Suspense>
          ) : cartItems.length ? (
            <CartContainer cartItems={cartItems} setCartItems={setCartItems} />
          ) : (
            <div className="w-full md:w-4xl mx-auto mt-10 rounded-lg h-60 p-6 border-2 border-gray-200 bg-gray-200 flex justify-center items-center">
              <h3 className=" text-lg lg:text-2xl capitalize text-gray-500">your cart is empty</h3>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default DigitalTools;
