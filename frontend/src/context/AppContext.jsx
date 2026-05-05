import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authAPI, cartAPI, productsAPI, ordersAPI } from "../api";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsError, setProductsError] = useState(null);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Derived
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Restore session on mount
  // useEffect(() => {
  //   const stored = localStorage.getItem("user");
  //   const token = localStorage.getItem("auth_token");
  //   if (stored && token) {
  //     setUser(JSON.parse(stored));
  //     cartAPI.get()
  //       .then((data) => setCart(normalizeCart(data)))
  //       .catch((err) => {
  //       console.error("Cart load failed:", err.message);
  //     });
  //   }
  //   setAuthLoading(false);
  // }, []);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const token = localStorage.getItem("auth_token");

    if (stored && token) {
      setUser(JSON.parse(stored));

      cartAPI.get()
        .then((data) => {
          const safeData = data || { items: [] };

          const items =
            safeData.items ||
            safeData.cart?.items ||
            safeData.data?.items ||
            [];

          setCart(normalizeCart({ items }));
        })
        .catch((err) => {
          console.error("Cart load failed:", err.message);
          setCart([]);
        });
    }

    setAuthLoading(false);
  }, []);

  //cart show
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  

  // function normalizeCart(data) {
  //   // Support both { items: [...] } and array formats
  //   const items = Array.isArray(data) ? data : data?.items || data?.cart || [];
  //   return items.map((item) => ({
  //     productId: item.productId || item._id || item.id,
  //     name: item.name || item.product?.name,
  //     price: item.price || item.product?.price,
  //     image: item.image || item.product?.image,
  //     quantity: item.quantity,
  //   }));
  // }
  function normalizeCart(data) {
    const items = data?.items || [];

    return items.map((item) => ({
      productId: item.productId?._id || item.productId || item._id,
      name: item.product?.name || item.name,
      price: item.product?.price || item.price,
      image: item.product?.image || item.image,
      quantity: item.quantity,
    }));
  }


  // Auth actions
  // const login = useCallback(async (email, password) => {
  //   const data = await authAPI.login(email, password);
  //   const token = data.token || data.accessToken || "";
  //   const userData = data.user || data;
  //   localStorage.setItem("auth_token", token);
  //   // localStorage.setItem("user", JSON.stringify(userData));
  //   const crtData = await cartAPI.get().catch(() => ({ items: [] }));
  //   setCart(normalizeCart(crtData));


  //   setUser(userData);
  //   const cartData = await cartAPI.get().catch(() => ({ items: [] }));
  //   setCart(normalizeCart(cartData));

  //   return data;
  // }, []);

  const register = useCallback(async (name, email, password) => {
    return await authAPI.register(name, email, password);
  }, []);


  const login = useCallback(async (email, password) => {
  const data = await authAPI.login(email, password);

  const token = data.token || data.accessToken;
  const userData = data.user || data;

  localStorage.setItem("auth_token", token);
  localStorage.setItem("user", JSON.stringify(userData));

  setUser(userData);

  const cartData = await cartAPI.get().catch(() => ({ items: [] }));
  setCart(normalizeCart(cartData));

  return data;
}, []);

  const logout = useCallback(async () => {
    await authAPI.logout().catch(() => { });
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    setUser(null);
    setCart([]);
    setCartModalOpen(false);
  }, []);

  // Products actions
  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    setProductsError(null);
    try {
      const data = await productsAPI.getAll();
      const list = Array.isArray(data) ? data : data.products || []
      setProducts(list);
    } catch (err) {
      setProductsError(err.message || "Failed to load products");
    } finally {
      setProductsLoading(false);
    }
  }, []);

  // Cart actions
  const addToCart = useCallback(async (product) => {
    const id = product._id || product.id;
    await cartAPI.add(id, 1);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
        return updated;
      }
      return [
        ...prev,
        {
          productId: id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateCartItem = useCallback(async (productId, quantity) => {
    if (quantity < 1) {
      await cartAPI.remove(productId);
      setCart((prev) => prev.filter((i) => i.productId !== productId));
    } else {
      await cartAPI.update(productId, quantity);
      setCart((prev) =>
        prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
      );
    }
  }, []);

  // const checkout = useCallback(async () => {
  //   await ordersAPI.checkout(cart);
  //   await cartAPI.clear();
  //   setCart([]);
  //   setCartModalOpen(false);
  // }, [cart]);

  // In src/context/AppContext.jsx
  const checkout = useCallback(async () => {
    // Save snapshot BEFORE clearing cart
    sessionStorage.setItem("last_order", JSON.stringify(cart));
    sessionStorage.setItem("last_order_total", String(totalCost));

    await ordersAPI.checkout(cart);
    await cartAPI.clear();
    setCart([]);
    setCartModalOpen(false);
  }, [cart, totalCost]);

  return (
    <AppContext.Provider
      value={{
        user,
        authLoading,
        cart,
        products,
        productsLoading,
        productsError,
        cartModalOpen,
        totalItems,
        totalCost,
        setCartModalOpen,
        login,
        register,
        logout,
        fetchProducts,
        addToCart,
        updateCartItem,
        checkout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
