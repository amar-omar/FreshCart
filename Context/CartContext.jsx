"use client";
import { createContext, useState } from "react";
import axios from "axios";

export const CartContext = createContext({
  cartItems: [],
  getCartTotal: () => 0,
  clearCart: () => {},
  getUserCart: () => {}
});

export default function CartContextProvider(props) {
  const [cartCount, setCartCount] = useState(0);
  const [cartDetails, setCartDetails] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  let headers = {
    token: typeof window !== "undefined" ? localStorage.getItem("userToken") : null,
  };

  // Function to get cart data
  function GetLoggedUserCart() {
    return axios
      .get(`https://ecommerce.routemisr.com/api/v1/cart`, { headers })
      .then((response) => {
        const cartData = response.data.data;
        setCartDetails(cartData);
        setCartItems(cartData?.products || []);
        setCartCount(cartData?.numOfCartItems || 0);
        return response;
      })
      .catch((error) => {
        setCartDetails(null);
        setCartItems([]);
        setCartCount(0);
        return error;
      });
  }

  // Function to add product to cart
  function addProductToCart(productId) {
    return axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/cart`,
        { productId },
        { headers }
      )
      .then((response) => {
        GetLoggedUserCart();
        return response;
      })
      .catch((error) => error);
  }

  function updateCartCount(count, productId) {
    return axios
      .put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count: count },
        { headers }
      )
      .then((response) => {
        GetLoggedUserCart();
        return response;
      })
      .catch((error) => error);
  }

  function removeCartItems(productId) {
    return axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
        headers,
      })
      .then((response) => {
        GetLoggedUserCart();
        return response;
      })
      .catch((error) => error);
  }

  function checkout(cartId, url, formValue) {
    return axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
        {
          shippingAddress: formValue,
        },
        {
          headers,
        }
      )
      .then((response) => {
        GetLoggedUserCart();
        return response;
      })
      .catch((error) => error);
  }

  // New functions for Payment page
  function getCartTotal() {
    return cartDetails?.totalCartPrice || 0;
  }

  function clearCart() {
    setCartDetails(null);
    setCartItems([]);
    setCartCount(0);
  }

  return (
    <CartContext.Provider
      value={{
        GetLoggedUserCart,
        addProductToCart,
        cartDetails,
        cartCount,
        cartItems, // Add this
        updateCartCount,
        removeCartItems,
        checkout,
        getCartTotal, // Add this
        clearCart, // Add this
        getUserCart: GetLoggedUserCart // Alias for consistency
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
}