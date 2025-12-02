"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function CategorySlider() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    function getCategories() {
      axios
        .get("https://ecommerce.routemisr.com/api/v1/categories")
        .then(({ data }) => {
          console.log(data.data);
          setCategories(data.data);
        })
        .catch((error) => {
          console.error("Error fetching categories:", error);
        });
    }

    getCategories();
  }, []);

  // Custom arrows
  const CustomNextArrow = (props) => {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute -right-2 md:-right-4 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
      >
        <FaChevronRight className="text-gray-700 w-3 h-3 md:w-4 md:h-4" />
      </button>
    );
  };

  const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute -left-2 md:-left-4 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
      >
        <FaChevronLeft className="text-gray-700 w-3 h-3 md:w-4 md:h-4" />
      </button>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 800, // Slightly faster for better UX
    slidesToShow: 7,
    slidesToScroll: 2, // Scroll 2 at a time for better navigation
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1536, // 2xl screens
        settings: {
          slidesToShow: 6,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 1280, // xl screens
        settings: {
          slidesToShow: 5,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 1024, // lg screens
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 768, // md screens
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          arrows: false, // Hide arrows on tablets
        }
      },
      {
        breakpoint: 640, // sm screens
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          arrows: false, // Hide arrows on mobile
          centerMode: true, // Center the active slide
          centerPadding: "20px", // Add padding for centered slides
        }
      },
      {
        breakpoint: 480, // xs screens
        settings: {
          slidesToShow: 1.5, // Show 1.5 slides to indicate more content
          slidesToScroll: 1,
          arrows: false,
          centerMode: true,
          centerPadding: "40px", // More padding for better visual
        }
      },
      {
        breakpoint: 375, // Small mobile screens
        settings: {
          slidesToShow: 1.3,
          slidesToScroll: 1,
          arrows: false,
          centerMode: true,
          centerPadding: "30px",
        }
      }
    ],
  };

  return (
    <section className="py-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-6">
        {/* Header Section */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Shop Popular Categories
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
            Discover our wide range of product categories tailored for your shopping needs
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative px-4 sm:px-6 md:px-8">
          <Slider {...settings}>
            {categories.map((category) => (
              <div key={category._id} className="px-1 sm:px-2"> {/* Reduced padding for mobile */}
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-amber-200 mx-1">
                  {/* Image Container */}
                  <div className="relative w-full h-28 sm:h-36 md:h-44 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy" // Lazy load for better performance
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                  </div>
                  
                  {/* Category Name */}
                  <div className="p-2 sm:p-3 md:p-4 text-center">
                    <h3 className="font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-200 text-xs sm:text-sm md:text-base line-clamp-2">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Mobile Indicators */}
        <div className="flex justify-center mt-6 md:hidden">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-4 h-2 bg-amber-500 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Custom Styles for Better Mobile Experience */}
      <style jsx global>{`
        /* Improve slider container spacing */
        .slick-slider {
          margin: 0 -4px;
        }
        
        @media (min-width: 640px) {
          .slick-slider {
            margin: 0 -8px;
          }
        }

        /* Custom dot styling for better mobile visibility */
        .slick-dots li button:before {
          font-size: 10px;
          color: #d1d5db;
          opacity: 0.6;
        }
        
        .slick-dots li.slick-active button:before {
          color: #f59e0b;
          opacity: 1;
        }

        /* Improve touch scrolling on mobile */
        .slick-list {
          -webkit-overflow-scrolling: touch;
        }

        /* Better focus states for accessibility */
        .slick-slide:focus {
          outline: none;
        }

        /* Custom arrow positioning for mobile */
        @media (max-width: 767px) {
          .slick-prev {
            left: -10px !important;
          }
          .slick-next {
            right: -10px !important;
          }
        }
      `}</style>
    </section>
  );
}