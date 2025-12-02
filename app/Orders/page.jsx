"use client";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "/Context/CartContext";
import axios from "axios";
import toast from "react-hot-toast";
import { FaSpinner, FaCreditCard, FaLock, FaBox, FaShoppingBag, FaHome } from "react-icons/fa";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Orders() {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cartData, setCartData] = useState({
    items: [],
    total: 0
  });
  
  const { cartDetails, getCartTotal, clearCart, GetLoggedUserCart } = useContext(CartContext);
  const router = useRouter();

  // Initialize cart data safely
  useEffect(() => {
    const initializeCart = () => {
      try {
        const items = cartDetails?.products || [];
        const total = getCartTotal ? getCartTotal() : 0;
        
        setCartData({
          items: items,
          total: total
        });
      } catch (error) {
        console.error("Error initializing cart:", error);
        setCartData({
          items: [],
          total: 0
        });
      }
    };

    initializeCart();
  }, [cartDetails, getCartTotal]);

  // Handle online payment (Card)
  const handleOnlinePayment = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("userToken");
      
      if (!token) {
        toast.error("Please login to complete payment");
        return;
      }

      if (!cartData.items || cartData.items.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      // Use the checkout function from CartContext
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/orders/checkout-session",
        {
          shippingAddress: {
            details: "Cairo, Egypt",
            phone: "01234567890", 
            city: "Cairo"
          }
        },
        {
          headers: {
            token: token
          },
          params: {
            url: `${window.location.origin}` // Use current origin
          }
        }
      );

      console.log("Checkout session response:", response.data);

      if (response.data.status === "success") {
        // Redirect to the payment URL
        window.location.href = response.data.session.url;
      } else {
        throw new Error("Failed to create checkout session");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error(error.response?.data?.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle cash on delivery
  const handleCashOnDelivery = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("userToken");
      
      if (!token) {
        toast.error("Please login to complete payment");
        return;
      }

      if (!cartData.items || cartData.items.length === 0) {
        toast.error("Your cart is empty");
        return;
      }

      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/orders",
        {
          shippingAddress: {
            details: "Cairo, Egypt",
            phone: "01234567890",
            city: "Cairo"
          }
        },
        {
          headers: {
            token: token
          }
        }
      );

      console.log("Cash on delivery response:", response.data);

      if (response.data.status === "success") {
        toast.success("Order placed successfully! You will pay when you receive your order.");
        if (clearCart) {
          clearCart();
        }
        // Redirect to orders page
        router.push("/orders");
      } else {
        throw new Error("Failed to place order");
      }
    } catch (error) {
      console.error("Cash on delivery error:", error);
      toast.error(error.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle payment based on selected method
  const handlePayment = () => {
    if (paymentMethod === "card") {
      handleOnlinePayment();
    } else {
      handleCashOnDelivery();
    }
  };

  // Refresh cart on component mount
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    if (token && GetLoggedUserCart) {
      GetLoggedUserCart();
    }
  }, [GetLoggedUserCart]);

  // Safe check for empty cart
  const isCartEmpty = !cartData.items || cartData.items.length === 0;

  if (isCartEmpty) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShoppingBag className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some products to your cart before payment</p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/" 
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              <FaHome className="w-4 h-4 inline mr-2" />
              Go Home
            </Link>
            <Link 
              href="/Product" 
              className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-semibold"
            >
              <FaShoppingBag className="w-4 h-4 inline mr-2" />
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Payment</h1>
            <p className="text-gray-600">Secure payment processed with encryption</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Order Summary */}
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-3">
                {cartData.items.map((item) => (
                  <div key={item.product?._id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.product?.imageCover}
                        alt={item.product?.title}
                        className="w-12 h-12 object-cover rounded-lg"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/100x100/F0FDF4/16A34A?text=Product";
                        }}
                      />
                      <div>
                        <p className="font-medium text-gray-900 text-sm">
                          {item.product?.title}
                        </p>
                        <p className="text-gray-500 text-sm">
                          Qty: {item.count} × ${item.price}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold">
                      ${(item.price * item.count).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="border-t pt-3 mt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>${cartData.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
              
              <div className="space-y-3">
                {/* Card Payment */}
                <div 
                  className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                    paymentMethod === "card" 
                      ? "border-green-500 bg-green-50" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setPaymentMethod("card")}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "card"}
                    onChange={() => setPaymentMethod("card")}
                    className="w-4 h-4 text-green-600"
                  />
                  <FaCreditCard className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Credit/Debit Card</p>
                    <p className="text-sm text-gray-500">Pay securely with your card</p>
                  </div>
                </div>

                {/* Cash on Delivery */}
                <div 
                  className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                    paymentMethod === "cash" 
                      ? "border-green-500 bg-green-50" 
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setPaymentMethod("cash")}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                    className="w-4 h-4 text-green-600"
                  />
                  <FaBox className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Cash on Delivery</p>
                    <p className="text-sm text-gray-500">Pay when you receive your order</p>
                  </div>
                </div>
              </div>

              {/* Security Note */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg flex items-center space-x-3">
                <FaLock className="w-5 h-5 text-green-600" />
                <p className="text-sm text-green-700">
                  Your payment information is secure and encrypted
                </p>
              </div>
            </div>

            {/* Payment Button */}
            <div className="p-6 bg-gray-50">
              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold text-lg flex items-center justify-center space-x-2 transition-colors"
              >
                {loading ? (
                  <>
                    <FaSpinner className="w-5 h-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <FaLock className="w-5 h-5" />
                    <span>
                      {paymentMethod === "card" ? `Pay $${cartData.total.toFixed(2)}` : "Place Order (Cash on Delivery)"}
                    </span>
                  </>
                )}
              </button>
              
              {/* Test Mode Notice */}
              {paymentMethod === "card" && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-500 mb-2">
                    <strong>Test Mode:</strong> Use this card for testing
                  </p>
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-xs font-mono text-gray-700">
                      Card: <strong>4242 4242 4242 4242</strong>
                    </p>
                    <p className="text-xs font-mono text-gray-700">
                      Exp: <strong>12/34</strong> | CVC: <strong>123</strong>
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Links */}
              <div className="mt-4 flex justify-between">
                <Link 
                  href="/cart" 
                  className="text-green-600 hover:text-green-700 font-semibold text-sm flex items-center"
                >
                  ← Back to Cart
                </Link>
                <Link 
                  href="/" 
                  className="text-gray-600 hover:text-gray-700 font-semibold text-sm flex items-center"
                >
                  <FaHome className="w-3 h-3 mr-1" />
                  Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}