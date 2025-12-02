"use client";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useContext } from "react";
import Link from "next/link";
import { CartContext } from "/Context/CartContext";
import toast from "react-hot-toast";
import { FaSpinner, FaShoppingCart, FaStar, FaHome, FaArrowLeft, FaExternalLinkAlt, FaEye } from "react-icons/fa";

export default function CategoryDetails() {
  const [category, setCategory] = useState(null);
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [clickedProduct, setClickedProduct] = useState(null);

  const { addProductToCart } = useContext(CartContext);
  const { id } = useParams();
  const router = useRouter();

  // Handle clicking on product to go to details
  const handleProductClick = (productId, productName, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    setClickedProduct(productId);
    
    // Show toast notification
    toast.loading(`Opening ${productName}...`, {
      duration: 800,
      position: "top-center",
      style: {
        background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
        color: "white",
        fontSize: "14px",
        fontWeight: "600",
        borderRadius: "10px",
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        border: "none",
      },
      icon: <FaEye className="w-4 h-4" />,
    });

    // Navigate after a short delay to show the toast
    setTimeout(() => {
      router.push(`/ProductDetails/${productId}`);
    }, 800);
  };

  // Handle add to cart for products
  const handleAddToCart = async (productId, productName, e) => {
    // Prevent event from bubbling up to parent
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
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
      });
      return;
    }

    setCurrentProductId(productId);
    setAddingToCart(true);
    
    try {
      let response = await addProductToCart(productId);

      if (response?.data?.status === "success") {
        toast.success(`${productName} added to cart successfully!`, {
          duration: 3000,
          position: "top-center",
          style: {
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "white",
            fontSize: "14px",
            fontWeight: "600",
            borderRadius: "10px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            border: "none",
          },
          icon: "🛒",
        });
      } else {
        throw new Error(response?.data?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error(error.message || "Failed to add product to cart. Please try again.", {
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
      });
    } finally {
      setAddingToCart(false);
      setCurrentProductId(null);
    }
  };

  // Quick view function (optional - shows product preview)
  const handleQuickView = (productName) => {
    toast.success(`Viewing ${productName}`, {
      duration: 1500,
      position: "top-right",
      style: {
        background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
        color: "white",
        fontSize: "14px",
        fontWeight: "600",
        borderRadius: "10px",
      },
      icon: <FaEye className="w-4 h-4" />,
    });
  };

  async function getCategoryDetails(categoryId) {
    try {
      setLoading(true);
      setError(null);
      
      // Get category details
      const categoryResponse = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`
      );
      setCategory(categoryResponse.data.data);

      // Get all products and filter by category
      const productsResponse = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      
      const filteredProducts = productsResponse.data.data.filter(
        (product) => product.category?._id === categoryId
      );
      
      setCategoryProducts(filteredProducts);
      
    } catch (error) {
      console.error("Error fetching category details:", error);
      setError("Failed to load category details. Please try again.");
      toast.error("Failed to load category. Please try again.", {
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
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      getCategoryDetails(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Loading Category</h2>
          <p className="text-gray-500 mt-2">Getting category information...</p>
        </div>
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Category Not Found</h2>
          <p className="text-gray-600 mb-6">
            {error || "The category you're looking for doesn't exist."}
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/Categories" 
              className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Categories
            </Link>
            <Link 
              href="/" 
              className="flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              <FaHome className="w-4 h-4" />
              Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Category Header */}
      <section className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-gray-100 shadow-md">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/200x200/F0FDF4/16A34A?text=${encodeURIComponent(
                    category.name
                  )}`;
                }}
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {category.name}
              </h1>
              <p className="text-gray-600 text-lg">
                Explore our collection of {categoryProducts.length} amazing products
              </p>
              {/* Category click toast info */}
              <button
                onClick={() => {
                  toast.success(`Browsing ${category.name} category`, {
                    duration: 2000,
                    position: "top-center",
                    style: {
                      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                      color: "white",
                    },
                  });
                }}
                className="mt-4 text-sm text-gray-500 hover:text-green-600 flex items-center gap-1"
              >
                <FaEye className="w-3 h-3" />
                Click on any product to view details
              </button>
            </div>
            <Link 
              href="/Categories" 
              className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        {categoryProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No Products Found</h3>
            <p className="text-gray-500 mb-6">
              There are no products available in this category at the moment.
            </p>
            <Link 
              href="/Categories" 
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Browse Other Categories
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Products in {category.name}
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-gray-600 bg-gray-100 px-3 py-1 rounded-full font-semibold">
                  {categoryProducts.length} products
                </span>
                <button
                  onClick={() => {
                    toast.success(`Loaded ${categoryProducts.length} products from ${category.name}`, {
                      duration: 2000,
                      position: "top-right",
                      style: {
                        background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                        color: "white",
                      },
                    });
                  }}
                  className="text-sm text-green-600 hover:text-green-700"
                >
                  <FaEye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {categoryProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-green-200"
                >
                  {/* Product Image and Info - Clickable for product details */}
                  <div 
                    onClick={(e) => handleProductClick(product._id, product.title, e)}
                    className="cursor-pointer p-4 hover:bg-gray-50 transition-colors duration-200"
                  >
                    {/* Product Image */}
                    <div className="relative overflow-hidden bg-gray-50 rounded-xl h-48">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        src={product.imageCover}
                        alt={product.title}
                      />
                      <div className="absolute top-2 right-2">
                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                          ${product.price}
                        </span>
                      </div>
                      
                      {/* Quick View Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleQuickView(product.title);
                        }}
                        className="absolute top-2 left-2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full text-gray-700 hover:text-purple-600 transition-colors"
                        title="Quick View"
                      >
                        <FaEye className="w-3 h-3" />
                      </button>
                      
                      {/* Loading overlay for product click */}
                      {clickedProduct === product._id && (
                        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                          <FaSpinner className="w-6 h-6 text-white animate-spin" />
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-green-600 font-bold text-sm">
                          {product.category?.name}
                        </span>
                        {clickedProduct === product._id && (
                          <span className="text-xs text-blue-600 font-semibold">
                            Opening...
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors h-12">
                        {product.title}
                      </h3>

                      <div className="flex justify-between items-center">
                        <span className="font-bold text-lg text-gray-900">
                          ${product.price}
                        </span>
                        <span className="flex items-center text-yellow-500">
                          <FaStar className="w-4 h-4 fill-current" />
                          <span className="ml-1 text-gray-700 text-sm">{product.ratingsAverage}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <div className="p-4 pt-0 border-t border-gray-100">
                    <button 
                      onClick={(e) => handleAddToCart(product._id, product.title, e)}
                      disabled={addingToCart && currentProductId === product._id}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed"
                    >
                      {addingToCart && currentProductId === product._id ? (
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

            {/* Products Summary Toast Button */}
            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  const categories = [...new Set(categoryProducts.map(p => p.category?.name).filter(Boolean))];
                  toast.success(
                    <div className="text-left">
                      <div className="font-bold mb-1">Category Summary</div>
                      <div>📦 {categoryProducts.length} products loaded</div>
                      <div>💰 Price range: ${Math.min(...categoryProducts.map(p => p.price))} - ${Math.max(...categoryProducts.map(p => p.price))}</div>
                      <div>⭐ Average rating: {(categoryProducts.reduce((acc, p) => acc + p.ratingsAverage, 0) / categoryProducts.length).toFixed(1)}</div>
                    </div>,
                    {
                      duration: 4000,
                      position: "bottom-center",
                      style: {
                        background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                        color: "white",
                        fontSize: "14px",
                      },
                    }
                  );
                }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <FaEye className="w-4 h-4" />
                View Category Summary
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}