export default function ManageSubscription() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold text-lg mb-4">Manage Subscription</h2>
      <div className="flex flex-col gap-2">
        <button className="bg-blue-500 text-white py-2 rounded">Upgrade / Downgrade Plan</button>
        <button className="bg-yellow-500 text-white py-2 rounded">Pause Subscription</button>
        <button className="bg-red-500 text-white py-2 rounded">Cancel Subscription</button>
        <button className="text-blue-500 text-sm">Change Address</button>
      </div>
    </div>
  );
}
