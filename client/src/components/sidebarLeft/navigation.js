import { FaThLarge, FaBookOpen } from "react-icons/fa";

export default function Navigation() {
  const menuItems = [
    { name: "Dashboard", icon: <FaThLarge />, active: false },
    { name: "People", icon: <FaBookOpen />, active: true },
  ];

  return (
    <div className="flex flex-col mt-6 justify-between h-auto w-20 md:w-56 p-4">
      {/* Top Menu */}
      <div className="space-y-6 flex-1">
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center space-x-3 cursor-pointer p-2 rounded-lg transition ${
              item.active
                ? "text-blue-500 font-medium"
                : "text-gray-600 hover:text-blue-500"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="hidden md:inline">{item.name}</span>
          </div>
        ))}
      </div>

      
    </div>
  );
}
