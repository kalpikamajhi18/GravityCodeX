import React from "react";

const latestPosts = [
  {
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    title: "Building Scalable Web Applications with React and Modern Tools",
  },
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Best UI/UX Practices Every Web Developer Should Know",
  },
  {
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    title: "Clean Code Techniques for Better Web Development",
  },
  {
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    title: "Understanding APIs and How They Power Modern Websites",
  },
];
const foundersPosts = [
  {
    img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    category: "Web Development",
    title: "Building High-Performance Websites",
    desc: "At GravityCodex, we develop scalable and modern web applications using the latest technologies to help businesses grow online.",
  },
  {
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    category: "UI/UX Design",
    title: "Designing User Friendly Interfaces",
    desc: "We create intuitive and visually appealing UI/UX designs that improve user experience and increase engagement.",
  },
  {
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    category: "Digital Marketing",
    title: "Growing Brands with Digital Marketing",
    desc: "Our digital marketing strategies help businesses reach the right audience through SEO, social media and targeted campaigns.",
  },
];

const BlogSection = () => {
  return (
    <div className="bg-black min-h-screen py-15 px-9">
      <div className="w-full mx-auto bg-black/50 rounded-3xl p-8 border border-white/50 text-[#ffffff90]">

        {/* Top Section */}
        <div className="grid lg:grid-cols-3 gap-8 ">

          {/* Featured Blog */}
          <div className="lg:col-span-2 relative">
            <img
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c"
              className="rounded-2xl h-full w-fit object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent rounded-2xl text-white">
              <span className="text-xs bg-lime-400 px-3 py-1 rounded-full">
                Web Development
              </span>

              <h2 className="text-xl font-semibold mt-3">
                How Modern Web Technologies Are Transforming Digital Products
              </h2>

              <p className="text-sm mt-2 opacity-80">
                Aug 10 • 10 min read
              </p>
            </div>
          </div>

          {/* Latest Posts */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Latest post</h3>

            <div className="space-y-4">
              {latestPosts.map((post, i) => (
                <div key={i} className="flex gap-3 items-center">
                  <img
                    src={post.img}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <p className="text-sm font-medium">{post.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Founders Corner */}
        <div className="mt-12">

          <h2 className="text-lg font-semibold mb-6">
            Founders corner
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {foundersPosts.map((post, i) => (
  <div
    key={i}
    className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition"
  >
    <img
      src={post.img}
      className="h-40 w-full object-cover rounded-xl"
    />

    <span className="text-xs bg-lime-400 text-white px-3 py-1 rounded-full mt-4 inline-block">
      {post.category}
    </span>

    <h3 className="font-semibold mt-3 text-black">
      {post.title}
    </h3>

    <p className="text-sm text-gray-500 mt-2">
      {post.desc}
    </p>

    <p className="text-xs text-gray-400 mt-3">
      Aug 10 • 10 min read
    </p>
  </div>
))}

          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-10">

          <button className="px-3 py-1 border rounded-lg">←</button>

          {[1,2,3,4,5].map((num)=>(
            <button
              key={num}
              className={`w-8 h-8 rounded-full ${
                num===1 ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              {num}
            </button>
          ))}

          <button className="px-3 py-1 border rounded-lg">→</button>

        </div>

      </div>
    </div>
  );
};

export default BlogSection;