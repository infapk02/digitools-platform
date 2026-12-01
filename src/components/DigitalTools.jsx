import { Check } from "lucide-react";
import CardLogo from "../assets/products/design-tool.png";
const DigitalTools = () => {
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
          <div className="w-full h-fit grid grid-cols-4 mt-10 gap-6">
            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>

            {/* product card */}
            <div className="shadow p-4 rounded-md relative">
              {/* card logo */}
              <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
                <img src={CardLogo} alt="Card-Logo" />
              </div>
              {/* card text */}
              <div className="space-y-4 mt-4">
                <h3 className="text-2xl font-medium text-slate-600">AI Writing Pro</h3>
                <p className="text-base text-slate-500 leading-tight">
                  Generate high-quality content, blogs, and marketing copy in seconds with advanced AI.
                </p>
                <p className="text-xl font-medium">
                  $29<span className="text-sm font-normal text-slate-500">/Mo</span>
                </p>

                <ul>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                  <li className="text-sm text-slate-500 flex gap-1 items-center">
                    {" "}
                    <Check color="green" size={14} /> Unlimited AI generations
                  </li>
                </ul>

                <button className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer">
                  buy now
                </button>
              </div>
            </div>  
          </div>
        </div>
      </section>
    </>
  );
};

export default DigitalTools;
