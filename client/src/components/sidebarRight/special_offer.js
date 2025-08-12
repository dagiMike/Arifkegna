import { FiEdit2 } from "react-icons/fi";

export default function SpecialOffer() {
  const offers = [
    {
      subject: "Pre-Algebra",
      title: "Multiplying",
      time: "09:00 AM – 10:00 AM",
      moreCount: 5,
      borderColor: "#1c085d", // custom hex color
    },
    {
      subject: "Geometry",
      title: "Polygon",
      time: "1:00 PM – 2:00 PM",
      moreCount: 8,
      borderColor: "#5178bc",
    },
  ];

  return (
    <div className="mt-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <h2 className="font-bold text-lg text-[#1c085d]">Special Offers</h2>
          <a href="#" className="text-sm text-blue-500 hover:underline">
            View all
          </a>
        </div>

        {/* Offer Cards */}
        <div className="space-y-2">
          {offers.map((offer, idx) => (
            <div
              key={idx}
              className="bg-white shadow-sm rounded-xl px-4 py-2 flex justify-between items-center"
            >
              {/* Left Content */}
              <div className="flex items-start space-x-3">
                {/* Colored Border */}
                <div
                  className="w-1 h-13 rounded-full"
                  style={{ backgroundColor: offer.borderColor }}
                />
                {/* Text Content */}
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{offer.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
