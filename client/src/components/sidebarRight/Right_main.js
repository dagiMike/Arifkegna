import CalendarCard from "./calendar";
import ScheduleList from "./scheduled_deliveries";
import SpecialOffer from "./special_offer";

export default function Right_sidebar() {
  return (
    <div className="bg-white py-6 px-3 min-h-screen">
      <div className="max-w-sm mx-auto">
        <CalendarCard />
        <ScheduleList />
        <SpecialOffer />
      </div>
    </div>
  );
}
