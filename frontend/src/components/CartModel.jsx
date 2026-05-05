import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function CartModal() {
  const { cart, totalCost, setCartModalOpen, updateCartItem, checkout } = useApp();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    setLoading(true);
    setError("");
    try {
      await checkout();
      navigate("/order-summary");   // ← goes to Order Summary page first
    } catch (err) {
      setError(err.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) setCartModalOpen(false);
  };

  const fallback = (name) =>
    `https://via.placeholder.com/64x64/f0f0f0/999?text=${encodeURIComponent(name)}`;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-lg p-7 w-[92%] max-w-lg shadow-2xl">
        <h2 className="text-xl font-semibold mb-5 text-gray-800">Order Summary</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm mb-4">Your cart is empty.</p>
        ) : (
          <div className="mb-4 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="flex items-center gap-3 py-3 border-b border-gray-100"
              >
                {/* Food image */}
                <img
                  src={item.image || fallback(item.name)}
                  alt={item.name}
                  className="w-14 h-14 rounded object-cover flex-shrink-0"
                  onError={(e) => { e.target.src = fallback(item.name); }}
                />

                {/* Name + price */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">₹{item.price} × {item.quantity}</p>
                  <p className="text-xs font-semibold text-primary">
                    = ₹{item.price * item.quantity}
                  </p>
                </div>

                {/* +/- controls */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    className="w-8 h-8 bg-primary text-white font-bold rounded text-base
                               flex items-center justify-center hover:bg-primary-dark"
                    onClick={() => updateCartItem(item.productId, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="w-8 h-8 bg-danger text-white font-bold rounded text-base
                               flex items-center justify-center hover:opacity-90"
                    onClick={() => updateCartItem(item.productId, item.quantity - 1)}
                  >
                    −
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grand total */}
        {cart.length > 0 && (
          <div className="flex justify-between items-center py-2 mb-2 border-t border-gray-200">
            <span className="text-sm font-semibold text-gray-700">Total (INR)</span>
            <span className="text-sm font-bold text-gray-900">₹{totalCost}</span>
          </div>
        )}

        {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

        <div className="flex gap-3 justify-end mt-4">
          <button
            className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded
                       hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={handleCheckout}
            disabled={loading || cart.length === 0}
          >
            {loading ? "Processing..." : "SAVE AND CHECKOUT"}
          </button>
          <button
            className="px-5 py-2 border-2 border-primary text-primary text-sm font-semibold
                       rounded hover:bg-blue-50 transition-colors"
            onClick={() => setCartModalOpen(false)}
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
}


