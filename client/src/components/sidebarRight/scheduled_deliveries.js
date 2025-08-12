export default function ScheduleList() {
  const schedules = [
    { date: "02", month: "FEB", title: "Basic HTML and CSS", progress: "2/3", active: true },
    { date: "04", month: "FEB", title: "Fundamental Shiba Coin", progress: "2/3", active: false },
  ];

  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2 text-[#1c085d]">Schedule Deliveries</h3>
      <div className="space-y-4">
        {schedules.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center justify-between rounded-lg p-2 ${
              item.active ? "bg-[#2d2d7c] text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`text-center ${item.active ? "text-white" : "text-black"}`}>
                <p className="font-bold text-lg">{item.date}</p>
                <p className="text-xs">{item.month}</p>
              </div>
              <div>
                <p className="font-medium">{item.title}</p>
                {item.progress && (
                  <p className="text-xs text-gray-400">{item.progress}</p>
                )}
              </div>
            </div>
            {item.active && <span className="text-xl">&rarr;</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
