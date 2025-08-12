"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const plans = [
  {
    title: "Simple",
    price: "899 ETB",
    period: "month",
    billed: "Billed 899 ETB every month",
    save: "save 0%",
    button: "Get 1-month plan",
    color: "from-[#1c085d] to-[#5178bc]",
    buttonColor: "bg-gray-800 text-white",
    saveColor: "text-gray-500",
  },
  {
    title: "Maximal",
    price: "2499 ETB",
    period: "3 month",
    billed: "Billed 2499 ETB every 3 months",
    save: "save 30%",
    button: "Get 12-month plan",
    color: "from-[#1c085d] to-[#5178bc]",
    buttonColor: "bg-[#5178bc] text-white",
    saveColor: "text-[#5178bc]",
  },
  {
    title: "Optimal",
    price: "4699 ETB",
    period: "6 month",
    billed: "Billed 4699 ETB every 6 months",
    save: "save 22%",
    button: "Get 6-month plan",
    color: "from-[#1c085d] to-[#5178bc]",
    buttonColor: "bg-gray-800 text-white",
    saveColor: "text-[#5178bc]",
  },
];

export default function PricingPlans() {
  const router = useRouter();
  const handleChoosePlan = () => {
    router.push("/personalization/delivery");
  };
  return (
    <section className="py-12 px-4 md:px-10 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <motion.div
              className="max-w-5xl w-full flex  rounded-lg overflow-hidden"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
      <div className=" p-6 space-y-4 max-w-5xl w-full mx-auto">
        <div className="mb-10">
          <h1 className="text-2xl md:text-4xl font-bold text-black mb-2">
            Step 1: Choose Your Right Plan
          </h1>
          <p className="text-base md:text-lg text-black max-w-2xl ">
            Select from best plans, ensuring a perfect match. Need more or less?
            Customize your subscription for a seamless fit!
          </p>
        </div>
        <div className="flex items-center justify-center py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center"
              >
                {/* Icon Circle */}
                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center text-white text-lg font-bold shadow-md`}
                >
                  {plan.title[0]}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-semibold text-gray-800">
                  {plan.title}
                </h3>

                {/* Price */}
                <div className="mt-4 text-4xl font-bold text-gray-900">
                  ${plan.price}
                </div>

                {/* Billed Info */}
                <p className="mt-2 text-sm text-gray-500">{plan.billed}</p>
                <p className="text-sm text-gray-500">
                  30-day money-back guarantee
                </p>

                {/* Button */}
                <button
                  onClick={handleChoosePlan}
                  className={`${plan.buttonColor} px-6 py-2 rounded-full font-semibold mt-6`}
                >
                  {plan.button}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      </motion.div>
    </section>
  );
}
