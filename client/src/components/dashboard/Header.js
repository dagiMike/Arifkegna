import { FaUserCircle } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <div className="text-lg text-[#1c085d] font-bold">Dashboard</div>
      <FaUserCircle size={32} className="text-gray-600 cursor-pointer" />
    </header>
  );
}
