import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function OrderSummaryPage() {
  const { cart, totalCost } = useApp();
  const navigate = useNavigate();

  // cart will be empty after checkout — store snapshot in sessionStorage
  // so we read it before it clears, OR read saved order from context/session
  const order = JSON.parse(sessionStorage.getItem("last_order") || "[]");
  const orderTotal = sessionStorage.getItem("last_order_total") || totalCost;

  const fallback = (name) =>
    `https://via.placeholder.com/80x80/f0f0f0/999?text=${encodeURIComponent(name)}`;

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-56px)] px-4 py-10 bg-gray-100">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Order Summary</h1>
            <p className="text-sm text-gray-500">Your order has been placed successfully!</p>
          </div>
        </div>

        {/* Items */}
        {order.length === 0 ? (
          <p className="text-gray-500 text-sm mb-6">No order details available.</p>
        ) : (
          <div className="divide-y divide-gray-100 mb-6">
            {order.map((item) => (
              <div key={item.productId} className="flex items-center gap-4 py-4">
                <img
                  src={item.image || fallback(item.name)}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-gray-100"
                  onError={(e) => { e.target.src = fallback(item.name); }}
                />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">₹{item.price} × {item.quantity}</p>
                </div>
                <p className="font-bold text-gray-800">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between items-center border-t border-gray-200 pt-4 mb-8">
          <span className="text-base font-semibold text-gray-700">Grand Total</span>
          <span className="text-xl font-bold text-primary">₹{orderTotal}</span>
        </div>

        {/* Thank you note */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6 text-center">
          <p className="text-primary font-semibold text-base">Thank you for your order!</p>
          <p className="text-sm text-gray-500 mt-1">We're preparing your food. It'll be ready soon.</p>
        </div>

        <button
          className="w-full py-3 bg-primary text-white font-semibold rounded
                     hover:bg-primary-dark transition-colors"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}