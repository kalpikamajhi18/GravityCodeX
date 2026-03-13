import React from "react";
import { TiTick } from "react-icons/ti";
const PricingPlan = () => {
  const plans = [
    {
      name: "Starter",
      price: "5999",
      desc: "Perfect for beginners",
      features: [
        "10 Projects",
        "Basic Support",
        "Email Assistance",
        "Community Access",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "9999",
      desc: "Most Popular Plan",
      features: [
        "30 Projects",
        "Priority Support",
        "Custom Branding",
        "Analytics Dashboard",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "29999",
      desc: "Best for Agencies",
      features: [
        "Unlimited Projects",
        "24/7 Support",
        "Dedicated Manager",
        "Advanced Security",
      ],
      popular: false,
    },
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Our Pricing Plans</h2>
        <p className="text-gray-400 mb-12">
          Choose the perfect plan that fits your needs
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border duration-300 
              ${
                plan.popular
                  ? "bg-white text-black scale-105 border-lime-400 shadow-2xl"
                  : "bg-black border-white/50 hover:scale-105 hover:border-lime-400"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-lime-400 text-white text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
              <p className="text-sm mb-6 opacity-70">{plan.desc}</p>

              <div className="text-4xl font-bold mb-6">
                ₹{plan.price}
                <span className="text-sm font-normal"> /month</span>
              </div>

              <ul className="space-y-3 mb-8 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-lime-400 text-xl"><TiTick /></span> {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all duration-300
                ${
                  plan.popular
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-lime-400 hover:bg-lime-700"
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlan;