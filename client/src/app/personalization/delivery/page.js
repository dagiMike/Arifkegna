"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function DeliveryOptions() {
  const [selectedOption, setSelectedOption] = useState("");
  const [day, setDay] = useState("");
  const router = useRouter();

  const handleOptionChange = (value) => {
    setSelectedOption(value);
    if (value !== "choose") setDay("");
  };

  const handleNext = () => {
    router.push("/personalization/payment");
  };

  return (
    <section className="py-12 px-4 md:px-10 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <motion.div
        className="max-w-5xl w-full flex  rounded-lg overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-4xl w-full mx-auto p-6 bg-white rounded-xl space-y-6 shadow-lg flex flex-col">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Step 2: Delivery Options
          </h2>

          {/* Option 1 */}
          <div
            className={`border rounded-lg p-4 cursor-pointer ${
              selectedOption === "choose"
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300"
            }`}
            onClick={() => handleOptionChange("choose")}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="radio"
                name="delivery"
                checked={selectedOption === "choose"}
                onChange={() => handleOptionChange("choose")}
                className="mt-1"
              />
              <div>
                <p className="font-medium text-gray-800">
                  I want to choose a delivery day
                </p>
                {selectedOption === "choose" && (
                  <input
                    type="number"
                    min={1}
                    max={28}
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    placeholder="Pick day (1-28)"
                    className="mt-2 block w-full border rounded-md px-3 py-2 text-sm text-[#1c085d] border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            </label>
          </div>

          {/* Option 2 */}
          <div
            className={`border rounded-lg p-4 cursor-pointer ${
              selectedOption === "random"
                ? "border-blue-600 bg-blue-50"
                : "border-gray-300"
            }`}
            onClick={() => handleOptionChange("random")}
          >
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="radio"
                name="delivery"
                checked={selectedOption === "random"}
                onChange={() => handleOptionChange("random")}
                className="mt-1"
              />
              <span className="font-medium text-gray-800">
                Surprise me! Deliver randomly
              </span>
            </label>
          </div>

          <div className="flex-1 flex items-end justify-end mt-2">
            <button
              className="bg-[#1c085d] hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold shadow transition"
              onClick={handleNext}
            >
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
