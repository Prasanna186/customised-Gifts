import React from "react";
import { useSelector } from "react-redux";
import { selectWishlist } from "../features/wishlistSlice";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const list = useSelector(selectWishlist);
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-[var(--pg-maroon)]">Wishlist</h1>
      {list.length === 0 ? (
        <p className="mt-4 text-gray-600">No items yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {list.map((w) => (
            <ProductCard
              key={w.id}
              product={{
                _id: w.id,
                name: w.name,
                price: w.price,
                images: w.image ? [w.image] : [],
                description: "",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
