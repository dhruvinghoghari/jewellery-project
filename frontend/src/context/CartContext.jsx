
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import { useAuth } from "./AuthContext";
import axios from "../axios/api";
import { toast } from "react-toastify";

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};

// Actual MongoDB product ID મેળવો
const getProductId = (item) => {
  const product = item?.product;

  if (typeof product === "string") {
    return product;
  }

  if (product && typeof product === "object") {
    return product._id || product.id || null;
  }

  // Fallback only for a valid MongoDB ID string
  const fallback = item?.productId;

  if (
    typeof fallback === "string" &&
    /^[a-f\d]{24}$/i.test(fallback)
  ) {
    return fallback;
  }

  return null;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();

  const isLoggedIn = Boolean(user?._id || user?.id || user?.email);

  const [cartItems, setCartItems] = useState([]);
  const [cartReady, setCartReady] = useState(false);

  // Backend response sync
  const syncCart = useCallback((data) => {
    setCartItems(Array.isArray(data?.items) ? data.items : []);
  }, []);

  // Load logged-in user's cart
  useEffect(() => {
    let cancelled = false;

    const loadCart = async () => {
      setCartReady(false);

      if (!isLoggedIn) {
        setCartItems([]);
        setCartReady(true);
        return;
      }

      try {
        const response = await axios.get("/cart", {
          withCredentials: true,
        });

        if (!cancelled) {
          syncCart(response.data);
        }
      } catch (error) {
        if (!cancelled) {
          setCartItems([]);

          console.error(
            "LOAD CART ERROR:",
            error.response?.data || error.message
          );
        }
      } finally {
        if (!cancelled) {
          setCartReady(true);
        }
      }
    };

    loadCart();

    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, syncCart]);

  // Add product
  const addToCart = async (product) => {
    if (!isLoggedIn) {
      toast.warning("Please login first to add products to your cart!");
      return false;
    }

    const productId =
      typeof product === "string"
        ? product
        : product?._id || product?.id;

    if (
      !productId ||
      !/^[a-f\d]{24}$/i.test(String(productId))
    ) {
      toast.error("Valid product ID not found!");
      console.error("Invalid product:", product);
      return false;
    }

    if (
      product &&
      typeof product === "object" &&
      Number(product.stock) <= 0
    ) {
      toast.warning("This product is out of stock!");
      return false;
    }

    try {
      const response = await axios.post(
        "/cart/add",
        { productId: String(productId) },
        { withCredentials: true }
      );

      syncCart(response.data);

      toast.success(response.data.message || "Added to cart!");
      return true;
    } catch (error) {
      console.error(
        "ADD TO CART ERROR:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to add product to cart!"
      );

      return false;
    }
  };

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    if (!isLoggedIn) {
      toast.warning("Please login first!");
      return false;
    }

    if (
      !productId ||
      !/^[a-f\d]{24}$/i.test(String(productId))
    ) {
      toast.error("Valid product ID not found!");
      return false;
    }

    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return removeFromCart(productId);
    }

    try {
      // Backend route: PUT /api/cart/update
      const response = await axios.put(
        "/cart/update",
        {
          productId: String(productId),
          quantity: newQuantity,
        },
        { withCredentials: true }
      );

      syncCart(response.data);
      return true;
    } catch (error) {
      console.error(
        "UPDATE QUANTITY ERROR:",
        error.response?.data || error.message
      );

      toast.warning(
        error.response?.data?.message ||
          "Unable to update quantity!"
      );

      return false;
    }
  };

  // Increase quantity — pass the whole cart item
  const increaseQuantity = async (itemOrId) => {
    const item =
      typeof itemOrId === "object"
        ? itemOrId
        : cartItems.find(
            (entry) =>
              getProductId(entry) === String(itemOrId)
          );

    if (!item) {
      toast.error("Cart item not found!");
      return false;
    }

    const productId = getProductId(item);

    if (!productId) {
      toast.error("Valid product ID not found!");
      console.error("Cart item:", item);
      return false;
    }

    if (Number(item.quantity) >= Number(item.stock)) {
      toast.warning("Maximum available stock reached!");
      return false;
    }

    return updateQuantity(productId, Number(item.quantity) + 1);
  };

  // Decrease quantity — pass the whole cart item
  const decreaseQuantity = async (itemOrId) => {
    const item =
      typeof itemOrId === "object"
        ? itemOrId
        : cartItems.find(
            (entry) =>
              getProductId(entry) === String(itemOrId)
          );

    if (!item) {
      toast.error("Cart item not found!");
      return false;
    }

    const productId = getProductId(item);

    if (!productId) {
      toast.error("Valid product ID not found!");
      console.error("Cart item:", item);
      return false;
    }

    if (Number(item.quantity) <= 1) {
      return removeFromCart(productId);
    }

    return updateQuantity(productId, Number(item.quantity) - 1);
  };

  // Remove product
  const removeFromCart = async (itemOrId) => {
    if (!isLoggedIn) return false;

    const productId =
      typeof itemOrId === "object"
        ? getProductId(itemOrId)
        : itemOrId;

    if (
      !productId ||
      !/^[a-f\d]{24}$/i.test(String(productId))
    ) {
      toast.error("Valid product ID not found!");
      return false;
    }

    try {
      // Backend route: DELETE /api/cart/remove/:productId
      const response = await axios.delete(
        `/cart/remove/${productId}`,
        { withCredentials: true }
      );

      syncCart(response.data);
      toast.success(response.data.message || "Product removed!");
      return true;
    } catch (error) {
      console.error(
        "REMOVE CART ERROR:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to remove product!"
      );

      return false;
    }
  };

  // Clear cart
  const clearCart = async () => {
    if (!isLoggedIn) {
      setCartItems([]);
      return false;
    }

    try {
      const response = await axios.delete("/cart/clear", {
        withCredentials: true,
      });

      syncCart(response.data);
      toast.success(response.data.message || "Cart cleared!");
      return true;
    } catch (error) {
      console.error(
        "CLEAR CART ERROR:",
        error.response?.data || error.message
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to clear cart!"
      );

      return false;
    }
  };

  // Total quantity
  const cartCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  // Cart total price
  const cartTotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          Number(item.price || 0) * Number(item.quantity || 0),
        0
      ),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        cartReady,
        addToCart,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
