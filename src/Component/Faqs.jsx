import React, { useState } from "react";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope, but most branding or website projects take between 2–4 weeks. Complex apps may take longer."
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes, we offer ongoing support and maintenance packages."
  },
  {
    q: "What if I only need design or development?",
    a: "No problem — we can work with you for only design or development."
  },
  {
    q: "Can you work with my internal team?",
    a: "Absolutely. We frequently collaborate with in-house teams."
  },
  {
    q: "Do you work with startups or established companies?",
    a: "We work with startups, growing brands, and established companies alike."
  }
];

const Faqs = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="relative w-full bg-black mx-auto lg:px-10 py-15 text-white">
      <h1 className="text-center text-[55px] mb-12  bg-linear-to-r from-white  to-white/30 
               bg-clip-text text-transparent tracking-wide">
        FAQs
      </h1>

      {faqs.map((item, index) => {
        const isOpen = active === index;

        return (
          <div
            key={index}
            className="border-b border-white/15 py-4 px-2 sm:px-4 "
          >
            <button
              onClick={() => setActive(isOpen ? null : index)}
              className="w-full  flex items-center justify-between text-left group"
            >
              <span className="text-xl sm:text-2xl">
                {item.q}
              </span>

              <span
                className={`w-9 h-9 rounded-full bg-white/10 
                flex items-center justify-center text-2xl sm:text-2xl
                transition-transform duration-300
                ${isOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>

            {/* animated answer */}
            <div
              className={`grid transition-all duration-300 ease-in-out
              ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"}`}
            >
              <p className="overflow-hidden max-w-180 text-xl leading-relaxed text-white/70">
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default Faqs;
