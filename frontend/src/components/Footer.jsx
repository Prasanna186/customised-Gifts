import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#660e02] text-white py-10 mt-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3">PictoGifts</h2>
          <p>
            Create personalized gifts in just 60 seconds. Make every occasion special
            with PictoGifts.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Terms And Conditions</h3>
          <ul className="space-y-2 opacity-90">
            <li>All sales are final once confirmed.</li>
            <li>Customized products are non-refundable.</li>
            <li>Delivery timelines may vary based on location.</li>
            <li>We ensure quality but minor variations may occur.</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact</h3>
          <p>Email: <a href="mailto:srikanthsms.official@gmail.com" className="underline">srikanthsms.official@gmail.com</a></p>
          <p>Phone: <a href="tel:8248098819" className="underline">8248098819</a></p>
        </div>
      </div>

      <p className="text-center mt-6 text-sm text-gray-300">
        © {new Date().getFullYear()} PictoGifts. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
