"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const PaymentCard = () => {
  const [selectedPayment, setSelectedPayment] = useState("");
  const router = useRouter();

  const handlePaymentChange = (e) => {
    setSelectedPayment(e.target.value);
  };

  return (
    <div className="bg-white min-h-screen flex items-center justify-center px-4">
      <motion.div
        className="max-w-5xl w-full flex  rounded-lg overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
      <div className="max-w-2xl w-full mx-auto  shadow-lg rounded-lg p-6 mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Step 3: Payment Details
        </h2>
        <hr className="border-gray-300 mb-6" />

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium">Name</label>
            <input
              type="text"
              className="w-full mt-1 p-2 text-[#1c085d] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-2 text-[#1c085d] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">
              Phone Number
            </label>
            <input
              type="tel"
              className="w-full mt-1 p-2 text-[#1c085d] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium">
              Delivery Address (if not gifting)
            </label>
            <input
              type="text"
              className="w-full mt-1 p-2 text-[#1c085d] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter delivery address"
            />
          </div>

          <div>
            <p className="text-gray-700 font-medium mb-2">Payment Method:</p>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="Telebirr"
                  checked={selectedPayment === "Telebirr"}
                  onChange={handlePaymentChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-gray-700">Telebirr</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="CBE Birr"
                  checked={selectedPayment === "CBE Birr"}
                  onChange={handlePaymentChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-gray-700">CBE Birr</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="payment"
                  value="Stripe"
                  checked={selectedPayment === "Stripe"}
                  onChange={handlePaymentChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="ml-2 text-gray-700">
                  Stripe (for international)
                </span>
              </label>
            </div>
          </div>
        </div>

        <button
          onClick={() => router.push("/personalization/success")}
          className="w-full mt-6 bg-[#1c085d] text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Pay and Subscribe
        </button>
      </div>
      </motion.div>
    </div>
  );
};

export default PaymentCard;
