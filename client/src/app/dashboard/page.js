import Header from "@/components/dashboard/Header";
import SubscriptionOverview from "@/components/dashboard/subscriptionOverview";
import DeliveryTracker from "@/components/dashboard/DeliveryTracker";
import ManageSubscription from "@/components/dashboard/ManageSubscription";
import GiftManagement from "@/components/dashboard/GiftManagement";
import PaymentsInvoices from "@/components/dashboard/PaymentInvoices";
import Recommendations from "@/components/dashboard/Recommendation";
import SupportHelp from "@/components/dashboard/Support";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
      </main>
    </div>
  );
}
