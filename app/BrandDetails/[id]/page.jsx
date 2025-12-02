"use client";
import axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState, useContext } from "react";
import Link from "next/link";
import { CartContext } from "/Context/CartContext";
import toast from "react-hot-toast";
import { FaSpinner, FaShoppingCart, FaStar, FaHome, FaArrowLeft } from "react-icons/fa";

export default function BrandDetails() {
  const [brand, setBrand] = useState(null);
  const [brandProducts, setBrandProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);

  const { addProductToCart } = useContext(CartContext);
  const { id } = useParams();

  // Handle add to cart for products
  const handleAddToCart = async (productId, productName) => {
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

  async function getBrandDetails(brandId) {
    try {
      setLoading(true);
      setError(null);
      
      // Get brand details
      const brandResponse = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/brands/${brandId}`
      );
      setBrand(brandResponse.data.data);

      // Get all products and filter by brand
      const productsResponse = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/products"
      );
      
      const filteredProducts = productsResponse.data.data.filter(
        (product) => product.brand?._id === brandId
      );
      
      setBrandProducts(filteredProducts);
      
    } catch (error) {
      console.error("Error fetching brand details:", error);
      setError("Failed to load brand details. Please try again.");
      toast.error("Failed to load brand. Please try again.", {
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
      getBrandDetails(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Loading Brand</h2>
          <p className="text-gray-500 mt-2">Getting brand information...</p>
        </div>
      </div>
    );
  }

  if (error || !brand) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Brand Not Found</h2>
          <p className="text-gray-600 mb-6">
            {error || "The brand you're looking for doesn't exist."}
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/Brands" 
              className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-semibold"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Brands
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
      {/* Brand Header */}
      <section className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden bg-gray-100 shadow-md">
              <img
                src={brand.image}
                alt={brand.name}
                className="w-full h-full object-contain p-2"
                onError={(e) => {
                  e.target.src = `https://via.placeholder.com/200x200/FFFBEB/F59E0B?text=${encodeURIComponent(
                    brand.name
                  )}`;
                }}
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {brand.name}
              </h1>
              <p className="text-gray-600 text-lg">
                Explore our collection of {brandProducts.length} amazing products from {brand.name}
              </p>
            </div>
            <Link 
              href="/Brands" 
              className="flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold"
            >
              <FaArrowLeft className="w-4 h-4" />
              Back to Brands
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        {brandProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No Products Found</h3>
            <p className="text-gray-500 mb-6">
              There are no products available from {brand.name} at the moment.
            </p>
            <Link 
              href="/Brands" 
              className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-semibold"
            >
              Browse Other Brands
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">
                Products by {brand.name}
              </h2>
              <span className="text-gray-600 bg-gray-100 px-3 py-1 rounded-full font-semibold">
                {brandProducts.length} products
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {brandProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100"
                >
                  <Link href={`/ProductDetails/${product._id}`}>
                    <div className="cursor-pointer p-4">
                      {/* Product Image */}
                      <div className="relative overflow-hidden bg-gray-50 rounded-xl h-48">
                        <img
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          src={product.imageCover}
                          alt={product.title}
                        />
                        <div className="absolute top-2 right-2">
                          <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded-full">
                            ${product.price}
                          </span>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="mt-4">
                        <span className="text-amber-600 font-bold text-sm block mb-1">
                          {product.brand?.name}
                        </span>
                        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors h-12">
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
                  </Link>

                  {/* Add to Cart Button */}
                  <div className="p-4 pt-0">
                    <button 
                      onClick={() => handleAddToCart(product._id, product.title)}
                      disabled={addingToCart && currentProductId === product._id}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:bg-gray-400 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed"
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
          </>
        )}
      </section>
    </div>
  );
}