export default function SubscriptionOverview() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold text-lg mb-2">Subscription Overview</h2>
      <p className="text-2xl font-bold">3-Month Plan</p>
      <p className="text-sm text-gray-600 mt-2">
        Renewal Date: <span className="font-semibold">July 25, 2024</span>
      </p>
      <p className="text-sm text-gray-600">
        Next Delivery: <span className="font-semibold">May 18, 2024</span>
      </p>
      <span className="inline-block mt-2 px-3 py-1 bg-gray-800 text-white text-xs rounded">
        GIFT
      </span>
      <p className="mt-2 text-sm">
        Payment Status: <span className="font-semibold text-green-600">Paid</span>
      </p>
    </div>
  );
}
