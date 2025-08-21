// frontend/src/components/CustomerStories.jsx
import React from "react";

const CustomerStories = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Customer Stories
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Hear from our happy customers who made their moments special with PictoGifts!
        </p>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Story 1 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
            <img src="/images/story-mug.jpg" alt="Story Mug" className="w-full h-48 object-cover rounded-md mb-4" />
            <p className="text-gray-700">
              “Absolutely loved the custom mug! The quality and print were perfect. Made my gift extra special.”
            </p>
            <span className="mt-3 font-semibold text-pink-600">– Priya, Bangalore</span>
          </div>

          {/* Story 2 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
            <img src="/images/story-cushion.jpg" alt="Story Cushion" className="w-full h-48 object-cover rounded-md mb-4" />
            <p className="text-gray-700">
              “Ordered a custom cushion for my friend’s birthday. She loved it! Fast delivery and great finish.”
            </p>
            <span className="mt-3 font-semibold text-pink-600">– Rahul, Hyderabad</span>
          </div>

          {/* Story 3 */}
          <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
            <img src="/images/story-frame.jpg" alt="Story Frame" className="w-full h-48 object-cover rounded-md mb-4" />
            <p className="text-gray-700">
              “The photo frame was just amazing. The customization was exactly how I wanted. Highly recommend PictoGifts.”
            </p>
            <span className="mt-3 font-semibold text-pink-600">– Ananya, Chennai</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerStories;
