// src/pages/Home.jsx
import React from "react";

const Home = () => {
  return (
    <div className="bg-[#FFF5F2]"> {/* soft peach background */}
      {/* HERO Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
        {/* Left: Text */}
        <div className="md:w-1/2 text-left">
          <h1 className="text-5xl md:text-5xl lg:text-5xl font-extrabold leading-tight text-[#660e02]">
            Create Your Own Gift in 60 Seconds!
            <br className="hidden md:block" />
            
          </h1>
          <a
            href="/products"
            className="mt-8 inline-flex items-center gap-1 rounded-lg bg-[#660e02] text-white px-6 py-3 text-lg hover:opacity-90 transition"
          >
            Start Customizing
          </a>
        </div>

        {/* Right: Gift Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
    src="images/gift-illustration.png.png"
    alt="Gift"
    className="w-[300px] max-w-full object-contain"
  />
        </div>
      </section>

      {/* TOP CATEGORIES */}
      <section className="py-12 px-6 md:px-12">
        <h2 className="text-2xl font-bold text-[#660e02] mb-6">Top Deals</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { img: "images/mug.jpg", label: "Mugs" },
            { img: "images/tshirt.jpg", label: "T-Shirts" },
            { img: "images/frame.jpg", label: "Photo Frames" },
            { img: "images/cushion.jpg", label: "Cushions" },
          ].map((cat, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-4">
              <img src={cat.img} alt={cat.label} className="mx-auto rounded-lg" />
              <p className="mt-2 font-medium">{cat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FESTIVE SPECIAL */}
      <section className="bg-[#FBD5CE] py-8 px-6 text-center">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-[#660e02] flex items-center gap-2">
            🎁 Make the special day of your dearest ones more delight with "PictoGifts"
          </h3>
          <a
            href="/products"
            className="mt-4 md:mt-0 inline-block bg-[#660e02] text-white px-6 py-2 rounded-lg hover:opacity-90"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* CUSTOMER STORIES */}
      <section className="py-12 px-6 md:px-12">
        <h2 className="text-2xl font-bold text-[#660e02] mb-6">Customer Stories</h2>
        <div className="bg-[#FFF5F2] rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <img
            src="images/story-mug.jpg"
            alt="Customer Story"
            className="w-full md:w-1/3 h-[100px] object-cover rounded-lg"
          />
          <p className="text-gray-700 text-lg leading-relaxed">
            “I ordered a custom mug and it came out amazing! The quality is top-notch and
            delivery was super fast. Absolutely loved the experience!”
            <br />
            <span className="font-semibold text-[#660e02]">– Happy Customer</span>
          </p>
        </div>
      </section>

      {/* QUICK ORDER GUIDE */}
      <section className="py-12 px-6 md:px-12 text-center">
        <h2 className="text-2xl font-bold text-[#660e02] mb-8">Quick Order Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Choose Product", "Customize", "Checkout"].map((step, i) => (
            <div key={i}>
              <div className="w-12 h-12 mx-auto rounded-full border-2 border-[#660e02] flex items-center justify-center text-lg font-bold text-[#A63A2B]">
                {i + 1}
              </div>
              <p className="mt-2 font-medium">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
