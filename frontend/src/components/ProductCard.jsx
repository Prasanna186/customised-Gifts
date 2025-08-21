import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { toggleWishlist, selectWishlist } from "../features/wishlistSlice";
import { useNavigate } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/solid";

const WHATSAPP_NUMBER = "918248098819"; // <-- replace with your number

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector(selectWishlist);
  const wished = wishlist.some((w) => w.id === product._id);
  const cover = product.coverImage
    ? `http://localhost:5000${product.coverImage}`
    : "/images/fallback.png";

  const waText = encodeURIComponent(
    `Hi, I'm interested in "${product.name}". I'd like to upload my photo to customize it.`
  );
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  return (
    <div className="pg-card overflow-hidden">
      {/* ✅ Cover Image */}
      <img src={cover} alt={product.name} className="w-full h-48 object-cover" />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold">{product.name}</h3>
          {/* ✅ Wishlist Button */}
          <button
            onClick={() =>
              dispatch(
                toggleWishlist({
                  id: product._id,
                  name: product.name,
                  price: product.price,
                  image: product.coverImage || "",
                })
              )
            }
            className={`p-1 rounded ${
              wished ? "text-[var(--pg-maroon)]" : "text-gray-400"
            } hover:text-[var(--pg-maroon)]`}
            title="Wishlist"
          >
            <HeartIcon className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-1 text-sm text-gray-600 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-3 font-bold">₹{product.price}</div>

        {/* ✅ Buttons */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <button
            className="pg-btn text-sm"
            onClick={() =>
              dispatch(
                addToCart({
                  id: product._id,
                  name: product.name,
                  price: product.price,
                  image: product.coverImage || "",
                })
              )
            }
          >
            Add to Cart
          </button>

          {/* ✅ Buy Now navigates to ProductDetail */}
          <button
            className="pg-outline text-sm"
            onClick={() => navigate(`/product/${product._id}`)}
          >
            Buy Now
          </button>

          {/* ✅ Upload Photo → WhatsApp */}
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="pg-outline text-sm text-center"
          >
            Upload Photo
          </a>
        </div>
      </div>
    </div>
  );
}
