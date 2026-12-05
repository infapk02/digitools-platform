import { Check } from "lucide-react";

const ToolsCard = ({ tool, handleCartFunctionalities }) => {
  const { tag, features, period, price, description, name, icon } = tool;
  return (
    <>
      <div className="shadow p-6 rounded-md relative">
        {/* card logo */}
        <div className="w-10 h-10 p-2 rounded-full border border-gray-200">
          <img src={icon} alt="Card-Logo" />
        </div>
        {/* card text */}
        <div className="space-y-4 mt-4">
          <h3 className="text-2xl font-medium text-slate-600">{name}</h3>
          <p className="text-base text-slate-500 leading-tight">{description}</p>
          <p className="text-xl font-medium">
            ${price}
            <span className="text-sm font-normal text-slate-500">/{period}</span>
          </p>

          <ul>
            {features.map((feature, index) => (
              <li key={index} className="text-sm text-slate-500 flex gap-1 items-center">
                {" "}
                <Check className="text-green-500" size={14} /> {feature}
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleCartFunctionalities(tool)}
            className="text-lg font-medium capitalize text-center bg-linear-to-r from-purple-700 to bg-purple-500 w-full text-white rounded-full py-2 cursor-pointer"
          >
            buy now
          </button>
        </div>

        {/* card tag */}
        <div
          className={`absolute top-4 right-5 px-4 py-1 text-xs rounded-full ${tag === "Best Seller" ? "bg-yellow-100 text-yellow-600" : tag === "Popular" ? "bg-purple-100 text-purple-600" : "bg-green-100 text-green-600"}`}
        >
          {tag}
        </div>
      </div>
    </>
  );
};

export default ToolsCard;
