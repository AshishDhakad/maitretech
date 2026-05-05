import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import FoodCard from "../components/FoodCard";
import CartModal from "../components/CartModal";

export default function MenuPage() {
  const { products, productsLoading, productsError, fetchProducts, cartModalOpen } = useApp();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-[calc(100vh-56px)] py-6 px-4 md:px-8">
      {cartModalOpen && <CartModal />}

      {productsLoading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin mb-4" />
          <p className="text-gray-500 text-sm">Loading menu items...</p>
        </div>
      )}

      {productsError && !productsLoading && (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-red-500 text-base mb-4">{productsError}</p>
          <button
            className="px-5 py-2 bg-primary text-white text-sm rounded hover:bg-primary-dark"
            onClick={fetchProducts}
          >
            Retry
          </button>
        </div>
      )}

      {!productsLoading && !productsError && products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-gray-500 text-base">No menu items found.</p>
        </div>
      )}

      {!productsLoading && !productsError && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {products.map((product) => (
            <FoodCard key={product._id || product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
