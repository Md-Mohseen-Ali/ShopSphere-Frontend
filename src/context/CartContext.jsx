
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  addToCart as addToCartApi,
  clearCart as clearCartApi,
  getCart,
  removeCartItem as removeCartItemApi,
  updateCartItem as updateCartItemApi,
} from "../api/cartApi";

import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const EMPTY_CART = {
  cartId: null,
  items: [],
  totalItems: 0,
  totalAmount: 0,
};

export function CartProvider({ children }) {
  const {
    isAuthenticated,
    user,
  } = useAuth();

  const [cart, setCart] =
    useState(EMPTY_CART);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const isCustomer =
    isAuthenticated &&
    user?.role === "CUSTOMER";

  // Never carry a previous customer's cart into a new session.
  useEffect(() => {
    setCart(EMPTY_CART);
    setError("");
  }, [user?.userId, isCustomer]);

  const refreshCart = useCallback(
    async () => {
      if (!isCustomer) {
        setCart(EMPTY_CART);
        return EMPTY_CART;
      }

      try {
        setLoading(true);
        setError("");

        const response =
          await getCart();

        const nextCart =
          response.data ?? EMPTY_CART;

        setCart(nextCart);

        return nextCart;
      } catch (error) {
        setError(
          error.response?.data?.message ??
            "Unable to load cart"
        );

        throw error;
      } finally {
        setLoading(false);
      }
    },
    [isCustomer]
  );

  const addItem = async (
    productId,
    quantity
  ) => {
    const response =
      await addToCartApi(
        productId,
        quantity
      );

    setCart(response.data);

    return response.data;
  };

  const updateItem = async (
    cartItemId,
    quantity
  ) => {
    const response =
      await updateCartItemApi(
        cartItemId,
        quantity
      );

    setCart(response.data);

    return response.data;
  };

  const removeItem = async (
    cartItemId
  ) => {
    const response =
      await removeCartItemApi(
        cartItemId
      );

    setCart(response.data);

    return response.data;
  };

  const clear = async () => {
    const response =
      await clearCartApi();

    setCart(
      response.data ?? EMPTY_CART
    );

    return response.data;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,

        refreshCart,
        addItem,
        updateItem,
        removeItem,
        clearCart: clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context =
    useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}