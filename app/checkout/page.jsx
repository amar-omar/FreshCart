"use client";
import { useFormik } from "formik";
import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "/Context/CartContext";
import * as Yup from "yup";
import { 
  FaCreditCard, 
  FaUser, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaLock, 
  FaShippingFast,
  FaSpinner,
  FaCheckCircle
} from "react-icons/fa";

export default function Checkout() {
  const { checkout, cartDetails } = useContext(CartContext);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);

  // Validation schema
  const validationSchema = Yup.object({
    details: Yup.string()
      .min(10, 'Address must be at least 10 characters')
      .required('Shipping address is required'),
    phone: Yup.string()
      .matches(/^01[0-2,5]{1}[0-9]{8}$/, 'Please enter a valid Egyptian phone number')
      .required('Phone number is required'),
    city: Yup.string()
      .min(2, 'City must be at least 2 characters')
      .required('City is required'),
  });

  async function HandleCheckout(values) {
    setIsProcessing(true);
    try {
      const cartId = cartDetails?._id;
      if (!cartId) {
        alert("No cart found. Please add items to your cart first.");
        return;
      }

      const { data } = await checkout(cartId, "http://localhost:3000", values);

      if (data.status === "success") {
        window.location.href = data.session.url;
      } else {
        alert("Checkout failed. Please try again.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("An error occurred during checkout. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema: validationSchema,
    onSubmit: HandleCheckout,
  });

  // Calculate order summary
  useEffect(() => {
    if (cartDetails) {
      setOrderSummary({
        items: cartDetails.products?.length || 0,
        total: cartDetails.totalCartPrice || 0,
        shipping: 0, // Free shipping
        finalTotal: cartDetails.totalCartPrice || 0
      });
    }
  }, [cartDetails]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4">
            Secure Checkout
          </h1>
          <p className="text-lg text-amber-600 max-w-2xl mx-auto">
            Complete your purchase with confidence. Your information is secure and encrypted.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Form Header */}
              <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6 text-white">
                <div className="flex items-center gap-3">
                  <FaUser className="w-6 h-6" />
                  <h2 className="text-2xl font-bold">Shipping Information</h2>
                </div>
                <p className="text-amber-100 mt-2">
                  Please provide your shipping details
                </p>
              </div>

              <form onSubmit={formik.handleSubmit} className="p-8">
                <div className="space-y-6">
                  {/* Address Field */}
                  <div className="relative">
                    <label htmlFor="details" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <FaMapMarkerAlt className="w-4 h-4 text-amber-600" />
                      Shipping Address
                    </label>
                    <div className="relative">
                      <input
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.details}
                        type="text"
                        name="details"
                        id="details"
                        className={`w-full px-4 py-3 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                          formik.touched.details && formik.errors.details
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-200 focus:border-amber-500 focus:ring-amber-200'
                        }`}
                        placeholder="Enter your complete shipping address"
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                    {formik.touched.details && formik.errors.details && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-1">
                        {formik.errors.details}
                      </div>
                    )}
                  </div>

                  {/* Phone Field */}
                  <div className="relative">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <FaPhone className="w-4 h-4 text-amber-600" />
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
                        className={`w-full px-4 py-3 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                          formik.touched.phone && formik.errors.phone
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-200 focus:border-amber-500 focus:ring-amber-200'
                        }`}
                        placeholder="Enter your phone number"
                      />
                      <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                    {formik.touched.phone && formik.errors.phone && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-1">
                        {formik.errors.phone}
                      </div>
                    )}
                  </div>

                  {/* City Field */}
                  <div className="relative">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <FaMapMarkerAlt className="w-4 h-4 text-amber-600" />
                      City
                    </label>
                    <div className="relative">
                      <input
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.city}
                        type="text"
                        name="city"
                        id="city"
                        className={`w-full px-4 py-3 pl-11 border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-200 ${
                          formik.touched.city && formik.errors.city
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-200 focus:border-amber-500 focus:ring-amber-200'
                        }`}
                        placeholder="Enter your city"
                      />
                      <FaMapMarkerAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                    {formik.touched.city && formik.errors.city && (
                      <div className="text-red-500 text-sm mt-2 flex items-center gap-1">
                        {formik.errors.city}
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={formik.isSubmitting || isProcessing || !formik.isValid}
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl disabled:shadow-none disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <FaSpinner className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <FaCreditCard className="w-5 h-5" />
                        Proceed to Payment
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Security Features */}
            <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <FaLock className="w-4 h-4 text-green-600" />
                  <span>SSL Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaShippingFast className="w-4 h-4 text-blue-600" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheckCircle className="w-4 h-4 text-green-600" />
                  <span>Money Back Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FaCreditCard className="w-5 h-5 text-amber-600" />
                Order Summary
              </h3>

              {orderSummary ? (
                <>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Items ({orderSummary.items})</span>
                      <span className="font-semibold">{orderSummary.total} EGP</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>Tax</span>
                      <span>Included</span>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-800">Total</span>
                        <span className="text-2xl font-bold text-amber-600">
                          {orderSummary.finalTotal} EGP
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cart Items Preview */}
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Items in Cart</h4>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {cartDetails.products?.map((item) => (
                        <div key={item.product.id} className="flex items-center gap-3">
                          <img 
                            src={item.product.imageCover} 
                            alt={item.product.title}
                            className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 truncate">
                              {item.product.title}
                            </p>
                            <p className="text-xs text-gray-500">
                              Qty: {item.count} × {item.price} EGP
                            </p>
                          </div>
                          <span className="font-semibold text-amber-600 text-sm">
                            {item.price * item.count} EGP
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <FaSpinner className="w-8 h-8 text-amber-600 animate-spin mx-auto mb-3" />
                  <p className="text-gray-500">Loading order details...</p>
                </div>
              )}

              {/* Trust Badges */}
              <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <div className="text-center">
                  <FaLock className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-amber-800 font-medium">
                    Your payment information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}