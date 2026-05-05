import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

function CartIcon() {
  return (
    <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
      <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.9 18 9 18h12v-2H9.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.43 5H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
    </svg>
  );
}

function ForkKnifeIcon() {
  return (
    <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
      <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
    </svg>
  );
}

export default function Header() {
  const { user, logout, totalItems, setCartModalOpen } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const showCart = user && (location.pathname === "/menu" || location.pathname === "/");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="bg-primary text-white px-6 py-3 flex items-center justify-between shadow-md">
      {/* Logo */}
      <div
        className="flex items-center gap-2 font-semibold text-lg cursor-pointer select-none"
        onClick={() => user && navigate("/")}
      >
        <ForkKnifeIcon />
        <span>Food's Restaurant</span>
      </div>

      {/* Nav */}
      <nav className="flex items-center gap-4">
        {!user ? (
          <>
            <Link to="/register" className="text-white text-sm hover:underline">
              sign
            </Link>
            <Link to="/login" className="text-white text-sm hover:underline">
              Login
            </Link>
          </>
        ) : (
          <>
            <button
              onClick={handleLogout}
              className="text-white text-sm hover:underline cursor-pointer bg-transparent border-none"
            >
              Logout
            </button>
            <button
              onClick={()=>navigate("/order-summary")}
              className="text-white text-sm hover:underline cursor-pointer bg-transparent border-none"
            >
              order summay
            </button>
            {showCart && (
              <button
                onClick={() => setCartModalOpen(true)}
                className="relative bg-transparent border-none cursor-pointer p-0"
                aria-label="Open cart"
              >
                <CartIcon />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            )}
          </>
        )}
      </nav>
    </header>
  );
}
