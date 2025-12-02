"use client";
import axios from "axios";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { CartContext } from "@/Context/CartContext";
import toast from "react-hot-toast";
import { FaSpinner, FaShoppingCart, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function RecentProduct() {
  const [loading, setLoading] = useState(false);
  const [currentProductId, setCurrentProductId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  let { addProductToCart } = useContext(CartContext);

  async function addProduct(productId) {
    const token = localStorage.getItem("userToken");
    if (!token) {
      toast.error("Please login first to add items to cart", {
        duration: 3000,
        position: "top-center",
      });
      return;
    }

    setCurrentProductId(productId);
    setLoading(true);
    
    try {
      let response = await addProductToCart(productId);
      if (response?.data?.status === "success") {
        toast.success("Product added to cart successfully!", {
          duration: 3000,
          position: "top-center",
          style: {
            background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            borderRadius: "12px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            border: "none",
          },
        });
      } else {
        throw new Error(response?.data?.message || "Failed to add product to cart");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error(error.message || "Failed to add product to cart. Please try again.", {
        duration: 3000,
        position: "top-center",
      });
    } finally {
      setLoading(false);
      setCurrentProductId(null);
    }
  }

  function getRecent() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`, {
      params: {
        page: currentPage,
        limit: 10 // You can adjust this limit as needed
      }
    });
  }

  let { data, isError, isFetching, isLoading, error, refetch } = useQuery({
    queryKey: ["recentProducts", currentPage],
    queryFn: getRecent,
    select: (data) => data.data,
  });

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleNextPage = () => {
    if (data?.metadata?.nextPage) {
      setCurrentPage(data.metadata.nextPage);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-center">
          <FaSpinner className="w-8 h-8 text-green-600 animate-spin mx-auto mb-2" />
          <h2 className="text-xl text-gray-700">Loading products...</h2>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-center text-red-600">
          <h2 className="text-xl font-bold">Error loading products</h2>
          <p>{error.message}</p>
        </div>
      </div>
    );
  }

  const products = data?.data || [];
  const metadata = data?.metadata || {};
  const totalPages = metadata.numberOfPages || 1;

  return (
    <>
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Recent Products
        </h2>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
          {products?.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Product Image and Details */}
              <Link href={`/ProductcDetails/${product._id}`}>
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
                  onClick={() => addProduct(product._id)}
                  disabled={loading && currentProductId === product._id}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-medium transition-all duration-200 disabled:cursor-not-allowed"
                >
                  {loading && currentProductId === product._id ? (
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

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex flex-col items-center justify-center gap-4 mt-8">
            <div className="flex items-center gap-2">
              {/* Previous Button */}
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1 || isFetching}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <FaChevronLeft className="w-4 h-4 text-gray-700" />
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  // Show pages around current page
                  let pageNumber;
                  if (totalPages <= 5) {
                    pageNumber = i + 1;
                  } else if (currentPage <= 3) {
                    pageNumber = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNumber = totalPages - 4 + i;
                  } else {
                    pageNumber = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNumber}
                      onClick={() => handlePageChange(pageNumber)}
                      disabled={currentPage === pageNumber || isFetching}
                      className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${
                        currentPage === pageNumber
                          ? "bg-green-500 text-white"
                          : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                      } disabled:cursor-not-allowed`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages || isFetching || !metadata.nextPage}
                className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <FaChevronRight className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Page Info and Loading Indicator */}
            <div className="flex items-center gap-4 text-sm text-gray-600">
              {isFetching && (
                <FaSpinner className="w-4 h-4 text-green-600 animate-spin" />
              )}
              <span>
                Page {currentPage} of {totalPages}
              </span>
           
            </div>
          </div>
        )}
      </section>
    </>
  );
}