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
      navigate("/checkout");
    } catch (err) {
      setError(err.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) setCartModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-lg p-7 w-[90%] max-w-lg shadow-2xl">
        <h2 className="text-xl font-semibold mb-5 text-gray-800">Order Summary</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm mb-4">Your cart is empty.</p>
        ) : (
          <div className="mb-4">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between py-2 border-b border-gray-100"
              >
                <span className="text-sm text-gray-700 flex-1">
                  {item.name} :
                </span>
                <span className="text-sm font-semibold text-primary mx-4 min-w-[24px] text-center">
                  {item.quantity}
                </span>
                <div className="flex gap-2">
                  <button
                    className="qty-btn-plus w-9 h-9 text-base"
                    onClick={() => updateCartItem(item.productId, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="qty-btn-minus w-9 h-9 text-base"
                    onClick={() => updateCartItem(item.productId, item.quantity - 1)}
                  >
                    −
                  </button>
                </div>
              </div>
            ))}
            <div className="mt-3 text-sm font-semibold text-gray-700">
              Total (INR) : {totalCost}
            </div>
          </div>
        )}

        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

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



