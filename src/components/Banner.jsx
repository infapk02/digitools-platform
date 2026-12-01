import { Play } from "lucide-react";
import BannerImage from "../assets/banner.png";

const Banner = () => {
  return (
    <section className="w-full h-[calc(100vh-80px)] mt-20">
      <div className="max-w-7xl h-full mx-auto py-6 flex justify-between items-center gap-2">
        {/* text */}
        <div className="flex-1 h-full flex flex-col justify-center space-y-4">
          <p className="px-2 bg-purple-100 w-fit text-purple-500 rounded-full flex gap-1 items-center text-lg">
            <span className="block w-3 h-3 bg-purple-500 rounded-full"></span> New: AI-Powered Tools Available
          </p>
          <h1 className="text-6xl font-bold text-slate-700">Supercharge Your Digital Workflow</h1>
          <p className="text-xl text-slate-500">
            Access premium AI tools, design assets, templates, and productivity software—all in one place. Start
            creating faster today. <br /> Explore Products
          </p>

          {/* buttons */}
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-medium rounded-full cursor-pointer">
              Explore Products
            </button>

            <button className="text-purple-500 font-medium px-4 py-2 rounded-full border-2 border-purple-500 flex gap-0.5 items-center cursor-pointer">
              <Play size={18} />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
        {/* image */}
        <div className="flex-1 h-full flex justify-center items-center">
          <img src={BannerImage} alt="Banner-image" className="h-full w-full object-cover rounded-lg" />
        </div>
      </div>
    </section>
  );
};

export default Banner;
