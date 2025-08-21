
import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../services/productService'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const [products, setProducts] = useState([])
  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error)
  }, [])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Shop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}
