import { Check } from "lucide-react";

const PricingCard = ({ plan }) => {
  const { name, description, price, period, popular, features, buttonText } = plan;
  return (
    <>
      <div
        className={`p-6 shadow-lg rounded-lg flex flex-col space-y-6 ${popular ? "bg-linear-to-r from-purple-700 to-purple-500 text-white" : "bg-white text-slate-700"}`}
      >
        <div>
          <h2 className={`text-2xl font-medium`}>{name}</h2>
          <p className={`${popular ? "text-white" : "text-slate-500"}`}>{description}</p>
        </div>

        <div>
          <p className="text-3xl font-medium">
            ${price}
            <span className={`text-sm font-normal ${popular ? "text-white" : "text-slate-500"}`}>/{period}</span>{" "}
          </p>
        </div>

        <ul className="flex-1">
          {features.map((feature, index) => (
            <li key={index} className={`flex items-center gap-0.5 ${popular ? "text-white" : "text-slate-500"}`}>
              <span>
                <Check size={16} className={`${popular ? "text-white" : "text-green-500"}`} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <button
          className={`${popular ? "bg-white text-purple-700" : "bg-linear-to-r from-purple-700 to-purple-500 text-white"} w-full py-2.5 rounded-full text-xl font-medium cursor-pointer`}
        >
          {buttonText}
        </button>
      </div>
    </>
  );
};

export default PricingCard;
