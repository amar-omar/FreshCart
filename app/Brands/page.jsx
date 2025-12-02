"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { FaSpinner, FaArrowRight, FaSearch } from "react-icons/fa";

export default function Brands() {
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    async function getAllBrands() {
      try {
        setIsLoading(true);
        const { data } = await axios.get(
          "https://ecommerce.routemisr.com/api/v1/brands"
        );
        setBrands(data.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching brands:", error);
        setError("Failed to load brands. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    getAllBrands();
  }, []);

  // Filter brands based on search
  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <FaSpinner className="w-12 h-12 text-amber-600 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Discovering Brands</h2>
          <p className="text-gray-500 mt-2">Loading amazing brands for you...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Connection Issue</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-600 to-orange-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Brands</h1>
          <p className="text-lg md:text-xl text-amber-100 max-w-2xl mx-auto leading-relaxed">
            Discover premium brands that bring you exceptional quality and innovative products.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300 shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Brands Grid Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">All Brands</h2>
            <p className="text-gray-600 mt-2">
              {filteredBrands.length} brands available
            </p>
          </div>
        </div>

        {filteredBrands.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaSearch className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No Brands Found</h3>
            <p className="text-gray-500">
              No brands match "{searchTerm}". Try a different search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredBrands.map((brand) => (
              <div
                key={brand._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100"
              >
                <Link href={`/BrandDetails/${brand._id}`}>
                  <div className="cursor-pointer">
                    {/* Brand Image */}
                    <div className="relative overflow-hidden bg-gray-50 h-48">
                      <img
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                        src={brand.image}
                        alt={brand.name}
                        onError={(e) => {
                          e.target.src = `https://via.placeholder.com/300x200/FFFBEB/F59E0B?text=${encodeURIComponent(
                            brand.name
                          )}`;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Brand Info */}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-amber-600 transition-colors h-12">
                        {brand.name}
                      </h3>

                      {/* Explore Button */}
                      <div className="flex items-center justify-between">
                        <span className="text-amber-600 text-sm font-semibold group-hover:text-amber-700 transition-colors">
                          Explore
                        </span>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            View products
                          </span>
                          <FaArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}