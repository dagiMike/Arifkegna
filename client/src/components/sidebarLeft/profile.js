import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="bg-[#1c085d] text-white rounded-xl p-6 flex flex-col items-center">
      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white">
        <Image
          src="/profile.jpg" // replace with actual avatar image
          alt="Profile Avatar"
          width={80}
          height={80}
        />
      </div>
      <h2 className="mt-4 text-lg font-semibold flex items-center">
        Andre Maspion
        <span className="ml-2 text-blue-400">✔</span>
      </h2>
      <p className="text-sm text-gray-300">Verified Student</p>

      <div className="grid grid-cols-3 gap-4 mt-6 w-full">
        <div className="text-center">
          <p className="text-lg font-bold">32</p>
          <p className="text-xs text-gray-300">Total Course</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">120</p>
          <p className="text-xs text-gray-300">Study Hours</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">5.0</p>
          <p className="text-xs text-gray-300">Rating</p>
        </div>
      </div>
    </div>
  );
}
