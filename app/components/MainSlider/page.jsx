"use client";
import Image from "next/image";
import React, { useState } from "react";
import slide1 from "/images/Categories-1.webp";
import slide2 from "/images/e-commerce.avif";
import MainSlider1 from "/images/Cocodline3.png";
import MainSlider2 from "/images/coko-1png.png";
import MainSlider3 from "/images/coko2.jpg";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight, FaPlay, FaPause } from "react-icons/fa";

export default function MainSlider() {
  const [isPlaying, setIsPlaying] = useState(true);

  const CustomNextArrow = (props) => {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-xl transition-all duration-300 group"
      >
        <FaChevronRight className="text-gray-800 group-hover:text-amber-600 transition-colors w-4 h-4 md:w-5 md:h-5" />
      </button>
    );
  };

  const CustomPrevArrow = (props) => {
    const { onClick } = props;
    return (
      <button
        onClick={onClick}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-xl transition-all duration-300 group"
      >
        <FaChevronLeft className="text-gray-800 group-hover:text-amber-600 transition-colors w-4 h-4 md:w-5 md:h-5" />
      </button>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: isPlaying,
    autoplaySpeed: 5000,
    arrows: true,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    pauseOnHover: true,
    fade: true,
    cssEase: "cubic-bezier(0.645, 0.045, 0.355, 1)",
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          dots: true,
          fade: false,
        },
      },
    ],
  };

  const mainSlides = [
    {
      id: 1,
      image: MainSlider1,
      alt: "Fashion Collection",
      title: "Summer Collection 2025",
      description: "Discover the latest trends in fashion",
    },
    {
      id: 2,
      image: slide1,
      alt: "Categories Overview",
      title: "Shop by Category",
      description: "Find exactly what you're looking for",
    },
    {
      id: 3,
      image: slide2,
      alt: "E-commerce Platform",
      title: "Premium Shopping Experience",
      description: "Quality products at unbeatable prices",
    },
  ];

  const sideImages = [
    {
      id: 1,
      image: MainSlider2,
      alt: "Special Offer",
      badge: "HOT DEAL",
      discount: "30% OFF",
    },
    {
      id: 2,
      image: MainSlider3,
      alt: "New Arrivals",
      badge: "NEW",
      discount: "Just In",
    },
  ];

  return (
    <section className="flex flex-col md:flex-row gap-6 md:gap-8 h-auto md:h-[600px] mx-4 md:mx-12 my-8 md:my-12 pt-14">
      {/* Main Slider */}
      <div className="w-full md:w-3/4 h-80 md:h-full relative group rounded-3xl overflow-hidden shadow-2xl">
        <Slider {...settings} className="main-slider h-full">
          {mainSlides.map((slide) => (
            <div key={slide.id} className="relative h-80 md:h-[600px]">
              <Image
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
                priority={slide.id === 1}
                placeholder="blur"
                quality={90}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 60vw"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent flex items-center">
                <div className="text-white ml-8 md:ml-16 max-w-md">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-200 mb-6">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Styles */}
        <style jsx global>{`
          .main-slider .slick-dots {
            bottom: 30px;
          }
          .main-slider .slick-dots li {
            margin: 0 4px;
          }
          .main-slider .slick-dots li button:before {
            color: white;
            opacity: 0.6;
            font-size: 12px;
            transition: all 0.3s ease;
          }
          .main-slider .slick-dots li.slick-active button:before {
            opacity: 1;
            color: #f59e0b;
            transform: scale(1.4);
          }
          .main-slider .slick-dots li button:hover:before {
            opacity: 1;
            color: #f59e0b;
          }
        `}</style>
      </div>

      {/* Side Images - Desktop */}
      <div className="w-full md:w-1/4 hidden md:flex flex-col gap-6">
        {sideImages.map((item) => (
          <div
            key={item.id}
            className="relative h-1/2 rounded-2xl overflow-hidden shadow-2xl group cursor-pointer transform transition-all duration-500 hover:scale-[1.02]"
          >
            <Image
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              quality={85}
              sizes="(max-width: 768px) 100vw, 25vw"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  {item.badge}
                </span>
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  {item.discount}
                </span>
              </div>
              <h3 className="text-white text-xl font-bold drop-shadow-lg">
                {item.alt}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Side Images */}
      <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
        {sideImages.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-64 h-40 relative rounded-2xl overflow-hidden shadow-lg group"
          >
            <Image
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              quality={80}
              sizes="250px"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-white text-sm font-bold drop-shadow-lg">
                {item.alt}
              </h3>
              <p className="text-white/90 text-xs mt-1">{item.discount}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
