import React from "react";

const services = [
  {
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    title: "Web Development",
    desc: "We build fast, scalable and responsive websites using modern technologies like React, Next.js and Tailwind.",
  },
  {
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    title: "UI/UX Design",
    desc: "Our UI/UX design focuses on creating intuitive and visually appealing digital experiences.",
  },
  {
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    title: "Digital Marketing",
    desc: "Grow your business with our SEO, social media marketing and performance campaigns.",
  },
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Frontend Development",
    desc: "We develop interactive and modern user interfaces using React, Tailwind CSS and modern frameworks.",
  },
  {
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    title: "Website Optimization",
    desc: "Improve speed, SEO performance and user experience with our website optimization services.",
  },
  {
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    title: "Brand & Growth Strategy",
    desc: "We help brands grow online through digital strategy, analytics and marketing automation.",
  },
];

const ServicesSection = () => {
  return (
    <section className="bg-black py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-amber-50/50">
          Our Services
        </h2>

        <p className="text-gray-500 mt-3 mb-12">
          We provide modern digital solutions to help businesses grow online.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-amber-50/90 rounded-xl shadow-sm hover:shadow-lg transition p-4"
            >
              <img
                src={service.img}
                alt=""
                className="rounded-lg h-40 w-full object-cover"
              />

              <h3 className="font-semibold text-lg mt-4">
                {service.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {service.desc}
              </p>

              <button className="text-lime-400 text-sm font-medium mt-4 bg-black px-3 py-1.5 rounded-full border border-black">
                View Service
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;