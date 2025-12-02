"use client";
import { userContext } from "@/Context/userContext";
import axios from "axios";
import { useFormik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useContext, useState } from "react";
import * as Yup from "yup";
import {
  FaEnvelope,
  FaLock,
  FaUserPlus,
  FaEye,
  FaEyeSlash,
  FaSpinner,
  FaSignInAlt,
  FaShieldAlt,
} from "react-icons/fa";

export default function Login() {
  let { setUserLogin } = useContext(userContext);
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function HandleLogin(formValue) {
    setIsLoading(true);
    setApiError("");

    try {
      const { data } = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        formValue
      );

      if (data.message === "success") {
        localStorage.setItem("userToken", data.token);
        // console.log(data.token);

        // Show success message before redirect
        setTimeout(() => {
          router.push("/");
          setUserLogin(data.token);
        }, 1000);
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

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Please enter a valid email address")
      .required("Email address is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: HandleLogin,
  });

  return (
    <div className="min-h-screen   bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center pt-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <FaSignInAlt className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Sign in to your account to continue shopping
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-6 border border-amber-100">
          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 text-sm text-green-600 bg-green-50 py-2 px-4 rounded-full border border-green-200">
            <FaShieldAlt className="w-4 h-4" />
            <span>Secure login with encryption</span>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <FaEnvelope className="w-4 h-4 text-amber-600" />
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
                      ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                      : formik.touched.email && !formik.errors.email
                      ? "border-green-500 focus:border-green-500 focus:ring-green-200"
                      : "border-gray-200 focus:border-amber-500 focus:ring-amber-200"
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

            {/* Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <FaLock className="w-4 h-4 text-amber-600" />
                Password
              </label>
              <div className="relative">
                <input
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  className={`block w-full px-4 py-4 pl-11 pr-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                      : formik.touched.password && !formik.errors.password
                      ? "border-green-500 focus:border-green-500 focus:ring-green-200"
                      : "border-gray-200 focus:border-amber-500 focus:ring-amber-200"
                  }`}
                  placeholder="Enter your password"
                />
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-amber-600 transition-colors"
                >
                  {showPassword ? (
                    <FaEyeSlash className="w-5 h-5" />
                  ) : (
                    <FaEye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <div className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  {formik.errors.password}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={formik.isSubmitting || isLoading || !formik.isValid}
              className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:shadow-none disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <FaSpinner className="w-5 h-5 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <FaSignInAlt className="w-5 h-5" />
                  Sign In
                </>
              )}
            </button>

            {/* API Error Message */}
            {apiError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-700">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-medium">{apiError}</span>
                </div>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                New to FreshCart?
              </span>
            </div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <Link
              href="../components/Register/"
              className="w-full flex items-center justify-center gap-2 border-2 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <FaUserPlus className="w-5 h-5" />
              Create New Account
            </Link>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center text-sm text-gray-500 space-y-2">
          <p>By signing in, you agree to our</p>
          <div className="flex justify-center gap-4">
            <Link
              href="/terms"
              className="text-amber-600 hover:text-amber-700 transition-colors"
            >
              Terms of Service
            </Link>
            <span className="text-gray-300">•</span>
            <Link
              href="/privacy"
              className="text-amber-600 hover:text-amber-700 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
