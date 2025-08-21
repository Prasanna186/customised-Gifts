import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotals,
  applyCoupon,
  changeQty,
  removeFromCart,
  clearCart,
} from "../features/cartSlice";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const dispatch = useDispatch();
  const [input, setInput] = useState("");

  const handleApply = () => dispatch(applyCoupon(input));

  const orderNow = () => {
    alert("Order placed successfully! (Demo)");
    dispatch(clearCart());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-[var(--pg-maroon)]">Your Cart</h1>

      {items.length === 0 ? (
        <p className="mt-4 text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 mt-6">
          {/* Items */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow p-4">
            {items.map((i) => (
              <div key={i.id} className="flex items-center justify-between gap-4 border-b py-4">
                <div className="flex items-center gap-3">
                  <img
                    src={i.image ? `http://localhost:5000/${i.image}` : "/images/fallback.png"}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div>
                    <div className="font-semibold">{i.name}</div>
                    <div className="text-sm text-gray-600">₹{i.price}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    value={i.qty}
                    onChange={(e) => dispatch(changeQty({ id: i.id, qty: +e.target.value }))}
                    className="w-16 border rounded px-2 py-1"
                  />
                  <button className="text-red-600" onClick={() => dispatch(removeFromCart(i.id))}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl shadow p-4 h-fit">
            <h2 className="font-semibold mb-3">Billing Summary</h2>

            <div className="flex gap-2 mb-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Coupon code (Pepsi50)'
                className="border rounded px-2 py-1 flex-1"
              />
              <button onClick={handleApply} className="pg-btn">Apply</button>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Coupon applies only if subtotal ≥ ₹300. (₹50 off)
            </p>

            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between">
                <span>Discount {totals.couponApplied ? "(Pepsi50)" : ""}</span>
                <span className={totals.discount ? "text-green-700" : ""}>-₹{totals.discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between"><span>GST (18%)</span><span>₹{totals.gst.toFixed(2)}</span></div>
              <div className="flex justify-between text-green-700"><span>Delivery</span><span>Free</span></div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span><span>₹{totals.total.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={orderNow} className="pg-btn w-full mt-4">Order Now</button>
            <p className="text-xs text-gray-600 mt-2">
              * GST calculated after discount when eligible. Free delivery on every order.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
