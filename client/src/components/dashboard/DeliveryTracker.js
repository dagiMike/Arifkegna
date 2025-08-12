export default function DeliveryTracker() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold text-lg mb-2">Delivery Tracker</h2>
      <p className="text-sm text-gray-600">Upcoming Delivery: May 1, 2024</p>
      <div className="w-full bg-gray-200 rounded-full h-2 my-3">
        <div className="bg-green-500 h-2 rounded-full w-1/3"></div>
      </div>
      <div className="flex justify-between text-xs text-gray-500">
        <span>Month 1</span>
        <span>Month 2</span>
        <span>Month 3</span>
      </div>
      <div className="mt-3">
        <p className="text-sm font-semibold">Delivery History</p>
        <ul className="text-sm text-gray-600">
          <li>May 18, 2024</li>
          <li>Mar 18, 2024</li>
        </ul>
      </div>
      <button className="mt-3 text-blue-500 text-sm">Change Delivery Day</button>
    </div>
  );
}
