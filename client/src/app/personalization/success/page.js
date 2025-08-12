"use client";
import { useRouter } from "next/navigation";


export default function Success() {
  const router = useRouter();
  const handleContinue = () => {
    router.push("/dashboard");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white">
      <div className="bg-white rounded-xl shadow-lg p-12 flex flex-col items-center w-[550px]">
        {/* Success Icon */}
        <div className="mb-6">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle
              cx="32"
              cy="32"
              r="30"
              stroke="#1c085d"
              strokeWidth="4"
              fill="white"
            />
            <path
              d="M20 34L29 43L44 28"
              stroke="#1c085d"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Congratulations
        </h2>
        {/* Message */}
        <p className="text-center text-gray-600 mb-6">
          Your ARIFKEGNA account has been successfully created. Click
          continue to Login.
        </p>
        {/* Button */}
        <button
          className="bg-[#3f529c] text-white px-8 py-2 rounded-lg font-semibold shadow hover:bg-gray-800 transition"
          onClick={handleContinue}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
