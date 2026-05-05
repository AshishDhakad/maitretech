import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-56px)] px-4 py-10">
      <div className="bg-white rounded-lg shadow p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-4">Checkout</h1>
        <p className="text-gray-600 text-base">Thank you for your order.</p>
        <button
          className="mt-8 px-6 py-2 bg-primary text-white text-sm font-semibold rounded
                     hover:bg-primary-dark transition-colors"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
