import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("gameGarageCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // =========================
  // SAVE CART
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "gameGarageCart",
      JSON.stringify(cart)
    );
  }, [cart]);


  // =========================
  // ADD TO CART
  // =========================

  const addToCart = (game) => {
    setCart((prev) => {
      const gameId = game.id ?? game.gameId;

      const exists = prev.some(
        (item) =>
          String(item.id ?? item.gameId) ===
          String(gameId)
      );

      // Prevent duplicate games
      if (exists) {
        return prev;
      }

      return [
        ...prev,
        {
          ...game,
          id: gameId,
        },
      ];
    });
  };


  // =========================
  // REMOVE
  // =========================

  const removeFromCart = (gameId) => {
    setCart((prev) =>
      prev.filter(
        (game) =>
          String(game.id ?? game.gameId) !==
          String(gameId)
      )
    );
  };


  // =========================
  // CHECK CART
  // =========================

  const isInCart = (gameId) => {
    return cart.some(
      (game) =>
        String(game.id ?? game.gameId) ===
        String(gameId)
    );
  };


  // =========================
  // CLEAR CART
  // =========================

  const clearCart = () => {
    setCart([]);
  };


  // =========================
  // BUY NOW
  // =========================

  const buyNow = (game) => {
    localStorage.setItem(
      "buyNowGame",
      JSON.stringify({
        ...game,
        id: game.id ?? game.gameId,
      })
    );
  };


  // =========================
  // TOTAL
  // =========================

  const total = cart.reduce(
    (sum, game) =>
      sum + Number(game.price || 0),
    0
  );


  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        isInCart,
        clearCart,
        buyNow,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}


export function useCart() {
  return useContext(CartContext);
}