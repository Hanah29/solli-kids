
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

// Get MongoDB ID or regular product ID
const getProductId = (product) => {
  const id = product?._id || product?.id;

  return id ? String(id) : null;
};

export function CartProvider({ children }) {
  // LOAD SAVED CART
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("solli_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Unable to load saved cart:", error);
      return [];
    }
  });

  // SAVE CART
  useEffect(() => {
    localStorage.setItem(
      "solli_cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // ADD PRODUCT
  const addToCart = (product, size, quantity = 1) => {
    const productId = getProductId(product);

    if (!productId) {
      console.error("Product ID is missing:", product);
      return;
    }

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) =>
          getProductId(item) === productId &&
          item.size === size
      );

      if (existingItem) {
        return currentItems.map((item) =>
          getProductId(item) === productId &&
          item.size === size
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          size,
          quantity,
        },
      ];
    });
  };

  // REMOVE PRODUCT
  const removeFromCart = (productId, size) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) =>
          !(
            getProductId(item) === String(productId) &&
            item.size === size
          )
      )
    );
  };

  // INCREASE QUANTITY
  const increaseQuantity = (productId, size) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        getProductId(item) === String(productId) &&
        item.size === size
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (productId, size) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          getProductId(item) === String(productId) &&
          item.size === size
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // TOTAL NUMBER OF PRODUCTS
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // TOTAL PRICE
  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // CLEAR CART
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        cartCount,
        cartTotal,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
