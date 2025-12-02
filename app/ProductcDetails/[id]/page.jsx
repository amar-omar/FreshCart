"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState, useContext } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CartContext } from "/Context/CartContext";
import toast from "react-hot-toast";
import { FaSpinner, FaShoppingCart, FaStar, FaCheck, FaTimes, FaExclamationTriangle } from "react-icons/fa";

export default function ProductDetails() {
  const [productDetails, setProductDetails] = useState(null);
  const [relatedProduct, setRelatedProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [addingRelatedProduct, setAddingRelatedProduct] = useState(null);
  const [showTopMessage, setShowTopMessage] = useState(false);
  const [topMessage, setTopMessage] = useState("");
  const [topMessageType, setTopMessageType] = useState("success"); // 'success' or 'error'

  const { addProductToCart } = useContext(CartContext);

  let { id } = useParams();

  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  // Show top message function
  const showTopMessageFunc = (message, type = "success") => {
    setTopMessage(message);
    setTopMessageType(type);
    setShowTopMessage(true);
    
    // Hide message after 3 seconds
    setTimeout(() => {
      setShowTopMessage(false);
      setTopMessage("");
      setTopMessageType("success");
    }, 5000);
  };

  // Handle add to cart for main product
  const handleAddToCart = async (productId) => {
    // Check if user is logged in
    const token = localStorage.getItem("userToken");
    if (!token) {
      showTopMessageFunc("Please login first to add items to cart", "error");
      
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
      return;
    }

    setAddingToCart(true);

    try {
      let response = await addProductToCart(productId);

      if (response?.data?.status === "success") {
        setAddedToCart(true);
        
        // Show top message with product title
        showTopMessageFunc(`🎉 "${productDetails.title}" has been added to your cart!`, "success");
        
        // Also show toast notification
        toast.success(
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <FaCheck className="w-5 h-5 text-green-500" />
            </div>
            <div className="ml-3">
              <p className="font-semibold text-white">Added to Cart!</p>
              <p className="text-sm text-green-100">{productDetails.title}</p>
            </div>
          </div>,
          {
            duration: 3000,
            position: "top-center",
            style: {
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
              borderRadius: "12px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "none",
            },
            icon: null,
          }
        );

        // Reset success state after 2 seconds
        setTimeout(() => {
          setAddedToCart(false);
        }, 2000);
      } else {
        throw new Error(response?.data?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      
      // Show error top message
      showTopMessageFunc(`❌ Failed to add "${productDetails.title}" to cart. ${error.message || "Please try again"}`, "error");
      
      toast.error(
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <FaExclamationTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="ml-3">
            <p className="font-semibold text-white">Add to Cart Failed</p>
            <p className="text-sm text-red-100">{error.message || "Please try again"}</p>
          </div>
        </div>,
        {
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
          icon: null,
        }
      );
    } finally {
      setAddingToCart(false);
    }
  };

  // Handle add to cart for related products
  const handleRelatedAddToCart = async (productId, productTitle, e) => {
    e.preventDefault();
    e.stopPropagation();

    // Set loading state for this specific product
    setAddingRelatedProduct(productId);

    // Check if user is logged in
    const token = localStorage.getItem("userToken");
    if (!token) {
      showTopMessageFunc("Please login first to add items to cart", "error");
      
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
      setAddingRelatedProduct(null);
      return;
    }

    try {
      let response = await addProductToCart(productId);

      if (response?.data?.status === "success") {
        // Show top message for related product
        showTopMessageFunc(`🛒 "${productTitle}" added to cart!`, "success");
        
        toast.success(
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <FaCheck className="w-5 h-5 text-green-500" />
            </div>
            <div className="ml-3">
              <p className="font-semibold text-white">Added to Cart!</p>
              <p className="text-sm text-green-100">{productTitle}</p>
            </div>
          </div>,
          {
            duration: 3000,
            position: "top-center",
            style: {
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
              borderRadius: "12px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              border: "none",
            },
            icon: null,
          }
        );
      } else {
        throw new Error(response?.data?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      
      // Show error top message
      showTopMessageFunc(`❌ Failed to add "${productTitle}" to cart. ${error.message || "Please try again"}`, "error");
      
      toast.error(
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <FaExclamationTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="ml-3">
            <p className="font-semibold text-white">Add to Cart Failed</p>
            <p className="text-sm text-red-100">{error.message || "Please try again"}</p>
          </div>
        </div>,
        {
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
          icon: null,
        }
      );
    } finally {
      setAddingRelatedProduct(null);
    }
  };

  async function getProductDetails(productId) {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products/${productId}`
      );
      setProductDetails(data.data);

      // After getting product details, fetch related products based on category
      if (data.data.category?.name) {
        getRelatedProducts(data.data.category.name);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
      showTopMessageFunc("Failed to load product details. Please try again.", "error");
      
      toast.error("Failed to load product details. Please try again.", {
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
    } finally {
      setLoading(false);
    }
  }

  async function getRelatedProducts(categoryName) {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      const filteredProducts = data.data.filter(
        (product) =>
          product.category?.name === categoryName && product._id !== id
      );
      setRelatedProduct(filteredProducts);
      
      // Show info toast if related products found
      if (filteredProducts.length > 0) {
        showTopMessageFunc(`Found ${filteredProducts.length} related products`, "success");
        
        toast.success(`Found ${filteredProducts.length} related products`, {
          duration: 2000,
          position: "top-right",
          style: {
            background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
            color: "white",
            fontSize: "14px",
            fontWeight: "600",
            borderRadius: "10px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            border: "none",
          },
        });
      }
    } catch (error) {
      console.error("Error fetching related products:", error);
    }
  }

  useEffect(() => {
    if (id) {
      getProductDetails(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Loading Product Details</h2>
          <p className="text-gray-500 mt-2">Getting product information...</p>
        </div>
      </div>
    );
  }

  if (!productDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-4">Product not found</h2>
          <Link href="/Product" className="text-green-600 hover:text-green-700 font-semibold">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-36">
      {/* Top Success Message Banner */}
      {showTopMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
          <div className={`animate-slideDown p-4 rounded-xl shadow-lg ${
            topMessageType === "error"
              ? "bg-gradient-to-r from-red-50 to-red-100 border border-red-200" 
              : "bg-gradient-to-r from-green-50 to-emerald-100 border border-green-200"
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {topMessageType === "error" ? (
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                    <FaTimes className="w-4 h-4 text-red-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <FaCheck className="w-4 h-4 text-green-600" />
                  </div>
                )}
                <div>
                  <p className={`font-semibold ${topMessageType === "error" ? "text-red-800" : "text-green-800"}`}>
                    {topMessageType === "error" ? "Error" : "Success!"}
                  </p>
                  <p className={`text-sm ${topMessageType === "error" ? "text-red-600" : "text-green-600"}`}>
                    {topMessage.replace("❌", "").replace("🎉", "").replace("🛒", "").trim()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowTopMessage(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimes className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Product Section */}
      <div className="flex flex-col md:flex-row gap-8 p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 mb-12">
        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <Slider {...settings}>
            {/* Main cover image */}
            <div key="cover">
              <img
                src={productDetails.imageCover}
                alt={productDetails.title}
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            {/* Additional images */}
            {productDetails.images?.map((src, index) => (
              <div key={index}>
                <img
                  src={src}
                  alt={`${productDetails.title} - Image ${index + 1}`}
                  className="w-full h-96 object-cover rounded-xl"
                />
              </div>
            ))}
          </Slider>
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 space-y-6">
          {/* Title with price */}
          <div className="flex justify-between items-start">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {productDetails.title}
            </h1>
            <span className="text-2xl font-bold text-green-600">
              ${productDetails.price?.toFixed(2)}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center">
            <div className="flex text-yellow-400 mr-2">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  className={`w-5 h-5 ${
                    index < Math.floor(productDetails.ratingsAverage)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">
              ({productDetails.ratingsAverage} out of 5)
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed text-lg">
            {productDetails.description}
          </p>

          {/* Additional Info */}
          <div className="space-y-2 text-gray-600">
            <p>
              <span className="font-medium">Category:</span>{" "}
              {productDetails.category?.name}
            </p>
            <p>
              <span className="font-medium">Brand:</span>{" "}
              {productDetails.brand?.name || "Not specified"}
            </p>
            <p>
              <span className="font-medium">Sold:</span>{" "}
              {productDetails.sold || 0} units
            </p>
            <p>
              <span className="font-medium">Quantity:</span>{" "}
              {productDetails.quantity || "In Stock"}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button 
              onClick={() => handleAddToCart(productDetails._id)}
              disabled={addingToCart}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                addedToCart
                  ? "bg-green-600 text-white"
                  : addingToCart
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              {addingToCart ? (
                <>
                  <FaSpinner className="w-5 h-5 animate-spin" />
                  Adding to Cart...
                </>
              ) : addedToCart ? (
                <>
                  <FaCheck className="w-5 h-5" />
                  Added to Cart!
                </>
              ) : (
                <>
                  <FaShoppingCart className="w-5 h-5" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProduct.length > 0 && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {relatedProduct.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group"
              >
                {/* Product Image and Details */}
                <Link href={`/ProductDetails/${product._id}`}>
                  <div className="cursor-pointer p-4">
                    <img
                      className="w-full rounded-xl h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      src={product.imageCover}
                      alt={product.title}
                    />
                    <span className="text-green-600 font-bold mt-3 text-sm block">
                      {product.category?.name}
                    </span>
                    <h3 className="font-semibold my-2 line-clamp-2 h-12">
                      {product.title}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-lg text-gray-900">
                        ${product.price}
                      </span>
                      <span className="flex items-center text-yellow-500">
                        <FaStar className="w-4 h-4 fill-current" />
                        <span className="ml-1 text-gray-700">{product.ratingsAverage}</span>
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Add to Cart Button */}
                <div className="p-4 pt-0">
                  <button
                    onClick={(e) => handleRelatedAddToCart(product._id, product.title, e)}
                    disabled={addingRelatedProduct === product._id}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed"
                  >
                    {addingRelatedProduct === product._id ? (
                      <>
                        <FaSpinner className="w-4 h-4 animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <FaShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add CSS animation for the top message */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}