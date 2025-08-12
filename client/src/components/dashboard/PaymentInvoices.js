export default function PaymentsInvoices() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h2 className="font-semibold text-lg mb-2">Payments & Invoices</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-gray-500">
            <th className="text-left">Date</th>
            <th className="text-left">Amount</th>
            <th className="text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t">
            <td>04/25/2024</td>
            <td>899 ETB</td>
            <td>Paid</td>
          </tr>
          <tr className="border-t">
            <td>03/25/2024</td>
            <td>899 ETB</td>
            <td>Paid</td>
          </tr>
        </tbody>
      </table>
      <button className="mt-3 text-blue-500 text-sm">Download Invoice</button>
    </div>
  );
}
