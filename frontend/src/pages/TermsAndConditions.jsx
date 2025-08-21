import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-[#330701]">
      <h1 className="text-3xl font-extrabold mb-6">Terms & Conditions</h1>
      <p className="mb-4">
        Welcome to <span className="font-semibold">PictoGifts</span>. By using
        our website and placing an order, you agree to the following terms and
        conditions:
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Orders</h2>
      <p className="mb-4">
        All sales are considered final once confirmed. Please review your order
        carefully before checkout.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Customization</h2>
      <p className="mb-4">
        Customized products are made as per your request and are non-refundable.
        Minor variations in print and color may occur.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Shipping & Delivery</h2>
      <p className="mb-4">
        Delivery timelines may vary depending on your location. PictoGifts is
        not responsible for delays caused by courier services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Returns & Refunds</h2>
      <p className="mb-4">
        Since all products are personalized, returns/refunds are not accepted
        unless the item is defective or damaged.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Contact Us</h2>
      <p>
        For any questions, reach us at: <br />
        📧{" "}
        <a
          href="mailto:srikanthsms.official@gmail.com"
          className="underline text-[#660e02]"
        >
          srikanthsms.official@gmail.com
        </a>{" "}
        <br />
        📞{" "}
        <a href="tel:+918248098819" className="underline text-[#660e02]">
          +91 82480 98819
        </a>
      </p>
    </div>
  );
};

export default TermsAndConditions;
