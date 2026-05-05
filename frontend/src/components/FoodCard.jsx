import { useApp } from "../context/AppContext";

export default function FoodCard({ product }) {
  const { cart, addToCart, updateCartItem } = useApp();

  const id = product._id || product.id;
  const cartItem = cart.find((i) => i.productId === id);

  const handleAdd = () => addToCart(product);
  const handleRemove = () => {
    if (cartItem) updateCartItem(id, cartItem.quantity - 1);
  };

  const fallbackImg = `https://via.placeholder.com/300x180/f0f0f0/999?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="food-card">
      <img
        src={`http://localhost:5000${product.image}` || fallbackImg}
        alt={product.name}
        className="w-full h-44 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = fallbackImg;
        }}
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600">Price: {product.price}</p>

        {cartItem && (
          <>
            <p className="text-sm text-gray-600">Total: {cartItem.quantity}</p>
            <p className="text-sm text-gray-600">
              Cost (INR): {cartItem.quantity * product.price}
            </p>
          </>
        )}

        <div className="flex gap-2 mt-3">
          <button className="qty-btn-plus" onClick={handleAdd} aria-label={`Add ${product.name}`}>
            +
          </button>
          {cartItem ? (
            <button
              className="qty-btn-minus"
              onClick={handleRemove}
              aria-label={`Remove ${product.name}`}
            >
              −
            </button>
          ) : (
            <button className="qty-btn-disabled" disabled aria-label="Remove disabled">
              −
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
