"use client";

import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import useProducts from "../Hooks/useProducts";
import { CartContext } from "/Context/CartContext";
import toast from "react-hot-toast";
import {
  FaSpinner,
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaFilter,
  FaSearch,
  FaTimes,
  FaCheck,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function Product() {
  const { addProductToCart, cartCount } = useContext(CartContext);
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());
  const [addingToCart, setAddingToCart] = useState({});
  const [addedToCart, setAddedToCart] = useState({});

  const { data, isError, isLoading, error } = useProducts();

  // Check for logout messages in localStorage
  useEffect(() => {
    // Check if there was a logout failure
    const logoutError = localStorage.getItem("logoutError");
    if (logoutError) {
      showLogoutError(logoutError);
      // Clear the error from localStorage
      localStorage.removeItem("logoutError");
    }
  }, []);

  // Function to show logout error toast
  const showLogoutError = (errorMessage) => {
    toast.error(
      <div className="flex items-start">
        <div className="flex-shrink-0 mt-0.5">
          <FaExclamationTriangle className="w-5 h-5 text-red-500" />
        </div>
        <div className="ml-3">
          <h4 className="font-semibold text-white">Logout Failed</h4>
          <p className="text-sm text-red-100">{errorMessage}</p>
        </div>
      </div>,
      {
        duration: 5000,
        position: "top-center",
        style: {
          background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
          color: "white",
          borderRadius: "12px",
          border: "none",
          boxShadow: "0 20px 25px -5px rgba(239, 68, 68, 0.3), 0 10px 10px -5px rgba(239, 68, 68, 0.2)",
        },
        icon: null,
      }
    );
  };

  // Handle add to cart with toast notifications
  const handleAddToCart = async (productId, productTitle, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setAddingToCart(prev => ({ ...prev, [productId]: true }));
    
    // Check if user is logged in
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please login first to add items to cart", {
        duration: 3000,
        position: "top-center",
        style: {
          background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
          color: "white",
          fontSize: "14px",
          fontWeight: "600",
          borderRadius: "10px",
          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          border: "none",
        },
        icon: <FaExclamationTriangle className="w-4 h-4" />,
      });
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
      return;
    }

    try {
      const response = await addProductToCart(productId);
      
      if (response?.data?.status === "success") {
        // Show success toast
        toast.success(
          <div className="flex items-start">
            <div className="flex-shrink-0 mt-0.5">
              <FaCheck className="w-5 h-5 text-green-500" />
            </div>
            <div className="ml-3">
              <h4 className="font-semibold text-white">Added to Cart!</h4>
              <p className="text-sm text-green-100">{productTitle}</p>
            </div>
          </div>,
          {
            duration: 3000,
            position: "top-center",
            style: {
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "white",
              borderRadius: "12px",
              border: "none",
              boxShadow: "0 20px 25px -5px rgba(16, 185, 129, 0.3), 0 10px 10px -5px rgba(16, 185, 129, 0.2)",
            },
            icon: null,
          }
        );

        // Show visual feedback on button
        setAddedToCart(prev => ({ ...prev, [productId]: true }));
        
        // Reset success state after 2 seconds
        setTimeout(() => {
          setAddedToCart(prev => ({ ...prev, [productId]: false }));
        }, 2000);
      } else {
        throw new Error(response?.data?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      
      // Show error toast
      toast.error(
        <div className="flex items-start">
          <div className="flex-shrink-0 mt-0.5">
            <FaExclamationTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="ml-3">
            <h4 className="font-semibold text-white">Failed to Add to Cart</h4>
            <p className="text-sm text-red-100">{error.message || "Please try again"}</p>
          </div>
        </div>,
        {
          duration: 3000,
          position: "top-center",
          style: {
            background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            color: "white",
            borderRadius: "12px",
            border: "none",
            boxShadow: "0 20px 25px -5px rgba(239, 68, 68, 0.3), 0 10px 10px -5px rgba(239, 68, 68, 0.2)",
          },
          icon: null,
        }
      );
    } finally {
      setAddingToCart(prev => ({ ...prev, [productId]: false }));
    }
  };

  // Handle wishlist toggle with toast
  const toggleWishlist = (productId, productTitle, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setWishlist((prev) => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        // Show remove from wishlist toast
        toast.success(
          <div className="flex items-center">
            <FaHeart className="w-4 h-4 text-red-500 mr-2" />
            <span>Removed from wishlist</span>
          </div>,
          {
            duration: 2000,
            position: "top-right",
            style: {
              background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
              color: "white",
              borderRadius: "10px",
            },
          }
        );
        newWishlist.delete(productId);
      } else {
        // Show added to wishlist toast
        toast.success(
          <div className="flex items-center">
            <FaHeart className="w-4 h-4 text-red-500 mr-2 fill-current" />
            <span>Added to wishlist</span>
          </div>,
          {
            duration: 2000,
            position: "top-right",
            style: {
              background: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
              color: "white",
              borderRadius: "10px",
            },
          }
        );
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  // Filter and sort products
  const filteredProducts = data?.data.data.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category?.name === selectedCategory;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sortedProducts = filteredProducts?.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.ratingsAverage - a.ratingsAverage;
      default:
        return 0;
    }
  });

  // Get unique categories
  const categories = [
    ...new Set(
      data?.data.data.map((product) => product.category?.name).filter(Boolean)
    ),
  ];

  // Show filter applied toast
  useEffect(() => {
    if (searchTerm || selectedCategory !== "all" || priceRange[1] < 1000) {
      const timer = setTimeout(() => {
        if (filteredProducts?.length === 0) {
          toast.error(
            <div className="flex items-center">
              <FaExclamationTriangle className="w-4 h-4 mr-2" />
              <span>No products match your filters</span>
            </div>,
            {
              duration: 3000,
              position: "top-center",
              style: {
                background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                color: "white",
                borderRadius: "10px",
              },
            }
          );
        } else if (filteredProducts?.length < data?.data.data.length) {
          toast.success(
            <div className="flex items-center">
              <FaFilter className="w-4 h-4 mr-2" />
              <span>Found {filteredProducts?.length} products</span>
            </div>,
            {
              duration: 2000,
              position: "top-right",
              style: {
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                color: "white",
                borderRadius: "10px",
              },
            }
          );
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [searchTerm, selectedCategory, priceRange, filteredProducts, data]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Loading Products</h2>
          <p className="text-gray-500 mt-2">
            Preparing amazing deals for you...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 mb-6">
            {error?.message || "Failed to load products"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-700 text-white pt-26 pb-10">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto leading-relaxed">
            Explore our curated collection of premium products with unbeatable
            prices and exceptional quality guaranteed.
          </p>
        </div>
      </section>

      {/* Filters and Search Section */}
      <section className="container mx-auto px-4 py-8 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-200 transition-all duration-300"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <FaTimes className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-4 focus:ring-green-200 transition-all duration-300"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all duration-300"
              >
                <FaFilter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 p-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([0, parseInt(e.target.value)])
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-green"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {sortedProducts?.length || 0} of {data?.data.data.length}{" "}
            products
          </p>
          {cartCount > 0 && (
            <p className="text-green-600 font-semibold">
              {cartCount} item{cartCount !== 1 ? 's' : ''} in cart
            </p>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        {sortedProducts?.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaSearch className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">
              No Products Found
            </h3>
            <p className="text-gray-500 mb-6">
              No products match your search criteria. Try adjusting your
              filters.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setPriceRange([0, 1000]);
                toast.success("Filters cleared", {
                  duration: 2000,
                  position: "top-center",
                  style: {
                    background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                    color: "white",
                    borderRadius: "10px",
                  },
                });
              }}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {sortedProducts?.map((product) => (
              <div
                key={product._id}
                className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200"
              >
                <Link href={`/ProductDetails/${product._id}`}>
                  <div className="cursor-pointer">
                    {/* Product Image with Overlay */}
                    <div className="relative overflow-hidden bg-gray-50">
                      <img
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        src={product.imageCover}
                        alt={product.title}
                      />
                      <div className="absolute top-3 right-3 flex flex-col gap-2">
                        <button
                          onClick={(e) => toggleWishlist(product._id, product.title, e)}
                          className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                            wishlist.has(product._id)
                              ? "bg-red-500 text-white"
                              : "bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white"
                          }`}
                        >
                          <FaHeart className="w-4 h-4" />
                        </button>
                      </div>
                      {product.price < 50 && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                          HOT DEAL
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <span className="text-green-600 font-bold text-xs uppercase tracking-wide block mb-1">
                        {product.category?.name}
                      </span>
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors h-12">
                        {product.title}
                      </h3>

                      {/* Rating and Price */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center text-yellow-400">
                          <FaStar className="w-4 h-4 fill-current" />
                          <span className="ml-1 text-sm font-medium text-gray-700">
                            {product.ratingsAverage}
                          </span>
                        </div>
                        <span className="font-bold text-xl text-gray-900">
                          ${product.price}
                        </span>
                      </div>

                      {/* Add to Cart Button */}
                      <button
                        onClick={(e) => handleAddToCart(product._id, product.title, e)}
                        disabled={addingToCart[product._id]}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all duration-300 font-semibold group/btn ${
                          addedToCart[product._id]
                            ? "bg-green-600 text-white"
                            : addingToCart[product._id]
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : "bg-green-500 hover:bg-green-600 text-white"
                        }`}
                      >
                        {addingToCart[product._id] ? (
                          <>
                            <FaSpinner className="w-4 h-4 animate-spin" />
                            Adding...
                          </>
                        ) : addedToCart[product._id] ? (
                          <>
                            <FaCheck className="w-4 h-4" />
                            Added!
                          </>
                        ) : (
                          <>
                            <FaShoppingCart className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                            Add to Cart
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      <style jsx>{`
        .slider-green::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        .slider-green::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #10b981;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </>
  );
}