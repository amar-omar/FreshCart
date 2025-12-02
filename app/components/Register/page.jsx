"use client";
import { userContext } from "@/Context/userContext";
import axios from "axios";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import React, { useContext, useState } from "react";
import * as Yup from "yup";
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaSpinner,
  FaUserPlus,
  FaShieldAlt
} from "react-icons/fa";

export default function Register() {
  // Add safety check for context
  const context = useContext(userContext);
  const setUserLogin = context?.setUserLogin;
  
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  async function HandleRegister(formValue) {
    setIsLoading(true);
    setApiError("");
    
    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup", 
        formValue
      );
      
      if (response.data.message === "success") {
        localStorage.setItem('userToken', response.data.token); 
        
        // Show success state before redirect
        setTimeout(() => {
          router.push("/Login");
          // Only call setUserLogin if it exists
          if (setUserLogin) {
            setUserLogin(response.data.token);
          }
        }, 1500);
      }
    } catch (error) {
      if (error.response?.data?.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    setPasswordStrength(strength);
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required("Full name is required")
      .min(3, "Name must be at least 3 characters")
      .max(30, "Name must be at most 30 characters"),
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email address is required"),
    phone: Yup.string()
      .required("Phone number is required")
      .matches(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    rePassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Please confirm your password"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      rePassword: "",
    },
    validationSchema,
    onSubmit: HandleRegister,
  });

  const handlePasswordChange = (e) => {
    formik.handleChange(e);
    checkPasswordStrength(e.target.value);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 50) return "bg-red-500";
    if (passwordStrength < 75) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 50) return "Weak";
    if (passwordStrength < 75) return "Medium";
    return "Strong";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center pt-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <FaUserPlus className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Create Account
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join FreshCart and start your shopping journey
          </p>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-6 border border-blue-100">
          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-green-600 bg-green-50 py-2 px-4 rounded-full border border-green-200">
            <FaShieldAlt className="w-4 h-4" />
            <span>Your data is securely encrypted</span>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                <FaUser className="w-4 h-4 text-blue-600" />
                Full Name
              </label>
              <div className="relative">
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  type="text"
                  name="name"
                  id="name"
                  className={`block w-full px-4 py-4 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.name && formik.errors.name
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : formik.touched.name && !formik.errors.name
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  }`}
                  placeholder="Enter your full name"
                />
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              {formik.touched.name && formik.errors.name && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.name}
                </div>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                <FaEnvelope className="w-4 h-4 text-blue-600" />
                Email Address
              </label>
              <div className="relative">
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  type="email"
                  name="email"
                  id="email"
                  className={`block w-full px-4 py-4 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.email && formik.errors.email
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : formik.touched.email && !formik.errors.email
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  }`}
                  placeholder="Enter your email address"
                />
                <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              {formik.touched.email && formik.errors.email && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.email}
                </div>
              )}
            </div>

            {/* Phone Field */}
            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                <FaPhone className="w-4 h-4 text-blue-600" />
                Phone Number
              </label>
              <div className="relative">
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.phone}
                  type="tel"
                  name="phone"
                  id="phone"
                  className={`block w-full px-4 py-4 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.phone && formik.errors.phone
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : formik.touched.phone && !formik.errors.phone
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  }`}
                  placeholder="01XXXXXXXXX"
                />
                <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              {formik.touched.phone && formik.errors.phone && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.phone}
                </div>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                <FaLock className="w-4 h-4 text-blue-600" />
                Password
              </label>
              <div className="relative">
                <input
                  onChange={handlePasswordChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  className={`block w-full px-4 py-4 pl-11 pr-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.password && formik.errors.password
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : formik.touched.password && !formik.errors.password
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  }`}
                  placeholder="Create a strong password"
                />
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  {showPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Password Strength Meter */}
              {formik.values.password && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Password strength:</span>
                    <span className={`font-medium ${
                      passwordStrength < 50 ? 'text-red-600' : 
                      passwordStrength < 75 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {getPasswordStrengthText()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                      style={{ width: `${passwordStrength}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              {formik.touched.password && formik.errors.password && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.password}
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label htmlFor="rePassword" className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                <FaLock className="w-4 h-4 text-blue-600" />
                Confirm Password
              </label>
              <div className="relative">
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.rePassword}
                  type={showConfirmPassword ? "text" : "password"}
                  name="rePassword"
                  id="rePassword"
                  className={`block w-full px-4 py-4 pl-11 pr-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.rePassword && formik.errors.rePassword
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : formik.touched.rePassword && !formik.errors.rePassword && formik.values.rePassword
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-200'
                      : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                  }`}
                  placeholder="Confirm your password"
                />
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  {showConfirmPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                </button>
              </div>
              {formik.touched.rePassword && formik.errors.rePassword && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.rePassword}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={formik.isSubmitting || isLoading || !formik.isValid}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:shadow-none disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="w-5 h-5 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <FaUserPlus className="w-5 h-5" />
                  Create Account
                </>
              )}
            </button>

            {/* API Error Message */}
            {apiError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">{apiError}</span>
                </div>
              </div>
            )}
          </form>

          {/* Login Link */}
          <div className="text-center pt-4 border-t border-gray-200">
            <p className="text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => router.push("/Login")}
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center text-sm text-gray-500 space-y-2">
          <p>By creating an account, you agree to our</p>
          <div className="flex justify-center gap-4">
            <button className="text-blue-600 hover:text-blue-700 transition-colors">
              Terms of Service
            </button>
            <span className="text-gray-300">•</span>
            <button className="text-blue-600 hover:text-blue-700 transition-colors">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}