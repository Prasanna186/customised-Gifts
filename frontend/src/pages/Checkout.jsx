
import React, { useState } from 'react'
import API from '../services/api'

export default function Checkout() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')

  const placeOrder = async () => {
    try {
      // For MVP, create order with dummy data
      const order = {
        user: null,
        items: [],
        shippingAddress: { name, email, address },
        totalPrice: 0
      }
      await API.post('/api/orders', order)
      alert('Order placed (pending payment)')
    } catch (err) {
      console.error(err)
      alert('Failed to place order')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="p-2 border rounded" />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="p-2 border rounded" />
        <textarea value={address} onChange={e => setAddress(e.target.value)} placeholder="Shipping address" className="p-2 border rounded col-span-2" />
      </div>
      <button onClick={placeOrder} className="mt-4 px-4 py-2 bg-pink-600 text-white rounded">Place Order</button>
    </div>
  )
}
