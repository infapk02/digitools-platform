import PricingCard from "./PricingCard";

const Pricing = () => {
  const pricingPlans = [
    {
      id: 1,
      name: "Starter",
      description: "Perfect for getting started",
      price: 0,
      period: "Month",
      popular: false,
      features: ["Access to 10 free tools", "Basic templates", "Community support", "1 project per month"],
      buttonText: "Get Started Free",
    },
    {
      id: 2,
      name: "Pro",
      description: "Best for professionals",
      price: 29,
      period: "Month",
      popular: true,
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics",
      ],
      buttonText: "Start Pro Trial",
    },
    {
      id: 3,
      name: "Enterprise",
      description: "For teams and businesses",
      price: 99,
      period: "Month",
      popular: false,
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding",
      ],
      buttonText: "Contact Sales",
    },
  ];

  return (
    <>
      <section className="w-full h-fit py-10 bg-white">
        <div className="max-w-7xl mx-auto py-6">
          {/* headings */}
          <div className="text-center">
            <h2 className="text-3xl lg:text-5xl font-medium text-slate-700">Simple, Transparent Pricing</h2>
            <p className="text-base lg:text-lg text-slate-500 mt-3">
              Choose the plan that fits your needs. Upgrade or downgrade anytime.
            </p>
          </div>

          {/* cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-14 gap-6 px-2 lg:px-0">
            {pricingPlans.map((plan) => (
              <PricingCard plan={plan} key={plan.id} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
