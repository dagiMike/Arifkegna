import Navigation from "./navigation";
import ProfileCard from "./profile";
import Logout from "./logout";

export default function Left_Sidebar() {
  return (
    <div className="bg-white min-h-screen py-6 px-3 flex flex-col">
      <div className="max-w-sm w-full mx-auto flex flex-col flex-1">
        <ProfileCard />
        <Navigation />
        <div className="mt-auto">
          <Logout />
        </div>
      </div>
    </div>
  );
}
