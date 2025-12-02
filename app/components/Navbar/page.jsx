"use client";
import { userContext } from "@/Context/userContext";
import { CartContext } from "@/Context/CartContext";
import logo from "../../../images/logo.jpg";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import {
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaHome,
  FaBox,
  FaTags,
  FaStar,
  FaShoppingBag,
  FaUserCircle
} from "react-icons/fa";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [token, setToken] = useState(null);
  const [userData, setUserData] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Safe context access with error handling
  const userContextValue = useContext(userContext);
  const cartContextValue = useContext(CartContext);

  const router = useRouter();
  const pathname = usePathname();

  // Check for token and user data
  const checkAuth = () => {
    if (typeof window !== 'undefined') {
      const userToken = localStorage.getItem("userToken");
      const storedUserData = localStorage.getItem("userData");
      
      setToken(userToken);
      if (storedUserData) {
        try {
          setUserData(JSON.parse(storedUserData));
        } catch (error) {
          console.error("Error parsing user data:", error);
        }
      }
    }
  };

  // Listen for login/logout events
  useEffect(() => {
    checkAuth();
    
    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      checkAuth();
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for login/logout within same tab
    const handleAuthChange = () => {
      checkAuth();
    };

    window.addEventListener('authChange', handleAuthChange);

    // Get cart count
    const updateCartCount = () => {
      if (cartContextValue?.cartCount !== undefined) {
        setCartCount(cartContextValue.cartCount);
      } else {
        const storedCartCount = typeof window !== 'undefined' ? localStorage.getItem("cartCount") : 0;
        setCartCount(parseInt(storedCartCount) || 0);
      }
    };

    updateCartCount();

    // Handle scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, [cartContextValue?.cartCount, pathname]); // Add pathname to dependency to update on route change

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    localStorage.removeItem("cartCount");
    
    setToken(null);
    setUserData(null);
    setCartCount(0);
    
    // Only call setUserLogin if it exists
    if (userContextValue?.setUserLogin) {
      userContextValue.setUserLogin(null);
    }
    
    // Dispatch custom event for auth change
    window.dispatchEvent(new Event('authChange'));
    
    setIsMobileMenuOpen(false);
    
    // Show logout success toast if on a page that uses toast
    if (typeof window !== 'undefined') {
      localStorage.setItem('logoutSuccess', 'true');
    }
    
    router.push("/");
    router.refresh(); // Refresh the router to update the page
  };

  // Trigger auth check on route change
  useEffect(() => {
    checkAuth();
  }, [pathname]);

  const isActiveLink = (path) => {
    if (path === "/") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  const getLinkClasses = (path) => {
    const isActive = isActiveLink(path);
    return `flex items-center gap-2 px-3 py-2 rounded-xl font-medium transition-all duration-200 ${
      isActive 
        ? "text-amber-700 bg-amber-100 border border-amber-200" 
        : "text-gray-700 hover:text-amber-800 hover:bg-amber-50"
    }`;
  };

  const getMobileLinkClasses = (path) => {
    const isActive = isActiveLink(path);
    return `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
      isActive 
        ? "text-amber-700 bg-amber-100 border border-amber-200" 
        : "text-gray-700 hover:text-amber-800 hover:bg-amber-50"
    }`;
  };

  const navLinks = [
    { href: "/", label: "Home", icon: <FaHome className="w-4 h-4" /> },
    { href: "/Cart", label: "Cart", icon: <FaShoppingCart className="w-4 h-4" /> },
    { href: "/Product", label: "Products", icon: <FaBox className="w-4 h-4" /> },
    { href: "/Categories", label: "Categories", icon: <FaTags className="w-4 h-4" /> },
    { href: "/Brands", label: "Brands", icon: <FaStar className="w-4 h-4" /> },
    { href: "/Orders", label: "Orders", icon: <FaShoppingBag className="w-4 h-4" /> },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200"
          : "bg-white shadow-sm"
      }`}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Navbar Content */}
        <div className="flex items-center justify-between py-3">
          {/* Logo - Left */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 md:gap-3 hover:opacity-90 transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Image
                src={logo}
                alt="FreshCart Logo"
                className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-lg shadow-sm"
                priority
              />
              <h3
                className={`text-xl md:text-2xl lg:text-3xl font-bold transition-colors ${
                  isScrolled ? "text-amber-700" : "text-amber-600"
                }`}
              >
                FreshCart
              </h3>
            </Link>
          </div>

          {/* User Welcome Message - Only show when logged in */}
          {token && userData && (
            <div className="hidden lg:flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full border border-amber-200">
                <FaUserCircle className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-amber-700">
                  Welcome, <span className="font-semibold">{userData.name || userData.email?.split('@')[0]}</span>
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links - Center (Desktop only) */}
          {token && (
            <nav className="hidden lg:flex items-center justify-center">
              <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm rounded-2xl p-1 border border-gray-200 shadow-sm">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={getLinkClasses(link.href)}
                    title={link.label}
                  >
                    {link.icon}
                    <span>{link.label}</span>
                    {link.label === "Cart" && cartCount > 0 && (
                      <span className="bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                        {cartCount > 9 ? "9+" : cartCount}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </nav>
          )}

          {/* Action Buttons - Right */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Cart Icon - Show when user is logged in */}
            {token && (
              <Link
                href="/Cart"
                className="relative p-2 rounded-xl hover:bg-amber-50 transition-colors group"
                title="Shopping Cart"
              >
                <FaShoppingCart
                  className={`w-5 h-5 md:w-6 md:h-6 transition-colors ${
                    isScrolled ? "text-amber-700" : "text-amber-600"
                  } group-hover:text-amber-800`}
                />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center animate-pulse text-[10px] md:text-xs">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Profile/Dropdown - Show when logged in */}
            {token && userData && (
              <div className="hidden lg:flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center border border-amber-200">
                    <span className="text-sm font-semibold text-amber-700">
                      {userData.name?.charAt(0) || userData.email?.charAt(0).toUpperCase() || "U"}
                    </span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-xs text-gray-500">Welcome back</p>
                    <p className="text-sm font-medium text-gray-800 truncate max-w-[120px]">
                      {userData.name || userData.email?.split('@')[0]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Desktop Auth Buttons */}
            {token ? (
              // Desktop Logout Button
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-red-600 rounded-xl transition-all duration-200 font-medium border border-red-200 hover:border-red-500 hover:bg-red-50 cursor-pointer"
                  title="Logout"
                >
                  <FaSignOutAlt className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              // Desktop Login/Register Buttons
              <div className="hidden lg:flex items-center gap-2">
                <Link
                  href="/Login"
                  className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200 font-medium border border-gray-200 hover:border-green-200"
                >
                  <FaUser className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link
                  href="/components/Register/"
                  className="px-3 py-2 bg-green-600 text-white hover:bg-green-700 rounded-xl transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile/Tablet Auth Buttons */}
            {token ? (
              <div className="lg:hidden flex items-center gap-2">
                {/* User avatar on mobile */}
                {userData && (
                  <div className="flex items-center gap-1">
                    <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center border border-amber-200">
                      <span className="text-xs font-semibold text-amber-700">
                        {userData.name?.charAt(0) || userData.email?.charAt(0).toUpperCase() || "U"}
                      </span>
                    </div>
                  </div>
                )}
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl hover:bg-red-50 transition-colors group"
                  title="Logout"
                >
                  <FaSignOutAlt className="w-5 h-5 md:w-6 md:h-6 text-red-600 group-hover:text-red-700" />
                </button>
              </div>
            ) : (
              <div className="lg:hidden flex items-center gap-2">
                <Link
                  href="/Login"
                  className="p-2 rounded-xl hover:bg-green-50 transition-colors group"
                  title="Login"
                >
                  <FaUser className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-green-600" />
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-xl hover:bg-amber-50 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
              ) : (
                <FaBars className="w-5 h-5 md:w-6 md:h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden border-t border-gray-200 ${
            isMobileMenuOpen 
              ? "max-h-96 opacity-100 py-4 bg-white/95 backdrop-blur-md" 
              : "max-h-0 opacity-0"
          }`}
        >
          {/* User Info in Mobile Menu - Show when logged in */}
          {token && userData && (
            <div className="mb-4 px-4 py-3 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center border border-amber-300">
                  <span className="text-lg font-semibold text-amber-700">
                    {userData.name?.charAt(0) || userData.email?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">{userData.name || userData.email?.split('@')[0]}</p>
                  <p className="text-xs text-gray-500">{userData.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Navigation Links */}
          {token && (
            <nav className="mb-4">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={getMobileLinkClasses(link.href)}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.icon}
                      <span className="flex-1">{link.label}</span>
                      {link.label === "Cart" && cartCount > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-6 flex items-center justify-center">
                          {cartCount}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Mobile Auth Buttons - Only show for non-logged in users */}
          {!token && (
            <div className="pt-2 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/Login"
                  className="flex items-center justify-center gap-2 px-4 py-3 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all duration-200 font-medium border border-gray-200 text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FaUser className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link
                  href="/components/Register/"
                  className="flex items-center justify-center px-4 py-3 bg-green-600 text-white hover:bg-green-700 rounded-xl transition-all duration-200 font-medium text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register
                </Link>
              </div>
            </div>
          )}

          {/* Logout button in mobile menu - Show when logged in */}
          {token && (
            <div className="pt-2 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-200 font-medium border border-red-200 text-center"
              >
                <FaSignOutAlt className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}