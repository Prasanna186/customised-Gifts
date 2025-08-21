import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setMainImage(data.coverImage);
      })
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) {
    return <p className="text-center mt-10">Loading product...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <img
            src={mainImage}
            alt={product.name}
            className="rounded-lg shadow-md w-full h-96 object-cover"
          />
          <div className="flex gap-2 mt-4">
            {product.images &&
              product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx}`}
                  className={`w-20 h-20 object-cover border rounded cursor-pointer ${
                    mainImage === img ? "border-2 border-[#660e02]" : ""
                  }`}
                  onClick={() => setMainImage(img)}
                />
              ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-[#660e02]">{product.name}</h1>
          <p className="text-2xl text-gray-800 mt-2">₹{product.price}</p>
          <p className="text-gray-600 mt-4">{product.description}</p>

          {/* Actions */}
          <div className="mt-6 space-x-4">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-#660e02">
              Buy Now
            </button>
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-#660e02">
              Add to Cart
            </button>
          </div>

          {/* Upload Photo */}
          <div className="mt-6">
            <label className="block text-gray-700 mb-2">
              Upload your photo for customization:
            </label>
            <input type="file" className="border p-2 rounded w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
