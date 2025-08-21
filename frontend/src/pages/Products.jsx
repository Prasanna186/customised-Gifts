import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {products.length === 0 ? (
        <p className="text-gray-600">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link
              key={product._id}
              to={`/products/${product._id}`}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
            >
              <img
                src={product.coverImage}
                alt={product.name}
                className="w-full h-48 object-cover rounded-lg"
              />

              <div className="mt-4 flex-1">
                <h2 className="text-lg font-semibold text-[#660e02]">
                  {product.name}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-2 mt-1">
                  {product.description}
                </p>
              </div>

              <p className="mt-2 font-bold text-gray-800">₹{product.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
