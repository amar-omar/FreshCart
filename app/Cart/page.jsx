"use client";
import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "/Context/CartContext";
import Link from "next/link";
import { 
  FaSpinner, 
  FaShoppingBag, 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowLeft,
  FaShoppingCart,
  FaCreditCard,
  FaTruck
} from "react-icons/fa";

export default function Cart() {
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [removing, setRemoving] = useState(null);
  
  let { GetLoggedUserCart, cartDetails, updateCartCount, removeCartItems } = useContext(CartContext);

  async function GetCartItems() {
    setLoading(true);
    try {
      await GetLoggedUserCart();
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateCount(productId, count) {
    if (count < 1) return;
    setUpdating(productId);
    try {
      await updateCartCount(count, productId);
    } catch (error) {
      console.error("Error updating cart count:", error);
    } finally {
      setUpdating(null);
    }
  }

  async function handleRemoveItem(productId) {
    setRemoving(productId);
    try {
      await removeCartItems(productId);
    } catch (error) {
      console.error("Error removing cart item:", error);
    } finally {
      setRemoving(null);
    }
  }

  useEffect(() => {
    GetCartItems();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Loading Your Cart</h2>
          <p className="text-gray-500 mt-2">Getting your items ready...</p>
        </div>
      </div>
    );
  }

  if (!cartDetails || !cartDetails.products || cartDetails.products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaShoppingCart className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any items to your cart yet. Start shopping to discover amazing products!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/Product" 
              className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
            >
              <FaShoppingBag className="w-4 h-4" />
              Start Shopping
            </Link>
            <Link 
              href="/" 
              className="border border-green-600 text-green-600 px-8 py-3 rounded-xl hover:bg-green-50 transition-all duration-300 font-semibold flex items-center justify-center gap-2"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Header Section */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 text-white py-12 pt-26">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Shopping Cart</h1>
              {/* <p className="text-green-100 flex items-center gap-2">
                <FaShoppingCart className="w-4 h-4" />
                {cartDetails.products.length} item{cartDetails.products.length !== 1 ? 's' : ''} in your cart
              </p> */}
            </div>
            <Link 
              href="/Product" 
              className="hidden md:flex items-center gap-2 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              <FaShoppingBag className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {/* Cart Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Desktop Table */}
              <div className="hidden md:block">
                <div className="grid grid-cols-12 gap-4 p-6 bg-gray-50 border-b border-gray-200 font-semibold text-gray-700">
                  <div className="col-span-5">Product</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-2 text-center">Price</div>
                  <div className="col-span-2 text-center">Action</div>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {cartDetails.products.map((product) => (
                    <div key={product.product.id} className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-gray-50 transition-colors duration-200">
                      {/* Product Info */}
                      <div className="col-span-5">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <img 
                              src={product.product.imageCover} 
                              className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl border border-gray-200" 
                              alt={product.product.title} 
                            />
                            {updating === product.product.id && (
                              <div className="absolute inset-0 bg-white/80 rounded-xl flex items-center justify-center">
                                <FaSpinner className="w-4 h-4 text-green-600 animate-spin" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-800 text-sm md:text-base line-clamp-2">
                              {product.product.title}
                            </h3>
                            <p className="text-green-600 text-sm font-medium mt-1">
                              {product.product.category?.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="col-span-3">
                        <div className="flex items-center justify-center gap-3">
                          <button 
                            onClick={() => handleUpdateCount(product.product.id, product.count - 1)}
                            disabled={product.count <= 1 || updating === product.product.id}
                            className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-300 hover:border-green-500 hover:bg-green-50 text-gray-600 hover:text-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                          >
                            <FaMinus className="w-3 h-3" />
                          </button>
                          
                          <span className="min-w-8 text-center font-semibold text-gray-700">
                            {updating === product.product.id ? (
                              <FaSpinner className="w-4 h-4 text-green-600 animate-spin mx-auto" />
                            ) : (
                              product.count
                            )}
                          </span>
                          
                          <button 
                            onClick={() => handleUpdateCount(product.product.id, product.count + 1)}
                            disabled={updating === product.product.id}
                            className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-300 hover:border-green-500 hover:bg-green-50 text-gray-600 hover:text-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                          >
                            <FaPlus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center">
                        <span className="font-bold text-gray-900 text-lg">
                          {product.price} EGP
                        </span>
                      </div>

                      {/* Remove Button */}
                      <div className="col-span-2 text-center">
                        <button 
                          onClick={() => handleRemoveItem(product.product.id)} 
                          disabled={removing === product.product.id}
                          className="flex items-center justify-center gap-2 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-xl border border-red-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                        >
                          {removing === product.product.id ? (
                            <FaSpinner className="w-4 h-4 animate-spin" />
                          ) : (
                            <FaTrash className="w-4 h-4" />
                          )}
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden divide-y divide-gray-100">
                {cartDetails.products.map((product) => (
                  <div key={product.product.id} className="p-4">
                    <div className="flex gap-4">
                      <div className="relative">
                        <img 
                          src={product.product.imageCover} 
                          className="w-20 h-20 object-cover rounded-xl border border-gray-200" 
                          alt={product.product.title} 
                        />
                        {updating === product.product.id && (
                          <div className="absolute inset-0 bg-white/80 rounded-xl flex items-center justify-center">
                            <FaSpinner className="w-4 h-4 text-green-600 animate-spin" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mb-1">
                          {product.product.title}
                        </h3>
                        <p className="text-green-600 text-xs font-medium mb-2">
                          {product.product.category?.name}
                        </p>
                        
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-gray-900">
                            {product.price} EGP
                          </span>
                          
                          <button 
                            onClick={() => handleRemoveItem(product.product.id)} 
                            disabled={removing === product.product.id}
                            className="text-red-500 hover:text-red-700 p-1 rounded-lg transition-colors"
                          >
                            {removing === product.product.id ? (
                              <FaSpinner className="w-4 h-4 animate-spin" />
                            ) : (
                              <FaTrash className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => handleUpdateCount(product.product.id, product.count - 1)}
                              disabled={product.count <= 1 || updating === product.product.id}
                              className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-300 hover:border-green-500 text-gray-600 hover:text-green-600 disabled:opacity-50 transition-all duration-200"
                            >
                              <FaMinus className="w-2 h-2" />
                            </button>
                            
                            <span className="min-w-6 text-center font-semibold text-gray-700 text-sm">
                              {updating === product.product.id ? (
                                <FaSpinner className="w-3 h-3 text-green-600 animate-spin" />
                              ) : (
                                product.count
                              )}
                            </span>
                            
                            <button 
                              onClick={() => handleUpdateCount(product.product.id, product.count + 1)}
                              disabled={updating === product.product.id}
                              className="flex items-center justify-center w-6 h-6 rounded-full border border-gray-300 hover:border-green-500 text-gray-600 hover:text-green-600 disabled:opacity-50 transition-all duration-200"
                            >
                              <FaPlus className="w-2 h-2" />
                            </button>
                          </div>
                          
                          <div className="text-xs text-gray-500">
                            Total: {product.price * product.count} EGP
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FaCreditCard className="w-5 h-5 text-green-600" />
                Order Summary
              </h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">{cartDetails.totalCartPrice} EGP</span>
                </div>
 
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Items</span>
                  <span className="font-semibold">{cartDetails.products.length}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-green-600">
                      {cartDetails.totalCartPrice} EGP
                    </span>
                  </div>
                </div>
              </div>

         

              {/* Checkout Button */}
              <Link href="/checkout" className="block w-full">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl">
                  <FaCreditCard className="w-5 h-5" />
                  Proceed to Checkout
                </button>
              </Link>
              
              {/* Continue Shopping */}
              <Link href="/Product" className="block w-full mt-4">
                <button className="w-full border border-green-600 text-green-600 hover:bg-green-50 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                  <FaArrowLeft className="w-4 h-4" />
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}