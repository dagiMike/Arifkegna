"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((v) => !v);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push("/personalization/plan");
  };
  return (
    <>
      <main className="min-h-screen flex items-center justify-center bg-white px-4">
        <motion.div
          className="max-w-5xl w-full flex  rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Left: Logo Section */}
          <div className="w-1/2 flex items-center justify-center bg-white p-10">
            <div className="flex items-center space-x-4">
              <Image
                src="/logoTwo.png"
                alt="ARIFKEGNA Logo"
                width={1000}
                height={1000}
                className="rounded-full"
              />
            </div>
          </div>

          {/* Right: Login Form Section */}
          <div className="w-1/2 border-l-2 border-[#1c085d] p-10 flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-[#1c085d] mb-2">
              Welcome!
            </h2>
            <p className="text-sm text-[#2d2d7c] mb-6">
              Enter your credential to continue
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  placeholder="User name"
                  className="w-full border border-gray-300 text-[#5178bc] rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full border border-gray-300 text-[#5178bc]  rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer"
                  onClick={togglePassword}
                  tabIndex={0}
                  role="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <Icon
                    icon={showPassword ? "ph:eye-slash" : "ph:eye"}
                    width="25"
                    height="25"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center space-x-2 text-[#5178bc] cursor-pointer]">
                  <input type="checkbox" className="accent-blue-600" />
                  <span>Remember Me</span>
                </label>
                <a href="#" className="text-blue-600 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1c085d] text-white py-2 rounded hover:bg-blue-700 transition"
              >
                Log In
              </button>
            </form>
          </div>
        </motion.div>
      </main>
    </>
  );
}
