import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useApp();

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-56px)]">
      <div className="text-center px-4">
        <h1 className="text-5xl text-gray-700 font-light mb-8 leading-tight">
          Welcome to Food's Kitchen
        </h1>
        <button
          className="px-8 py-3 bg-primary text-white font-semibold text-sm tracking-widest
                     rounded hover:bg-primary-dark transition-colors duration-200 uppercase"
          onClick={() => navigate("/menu")}
        >
          Go to Menu
        </button>
      </div>
    </div>
  );
}
