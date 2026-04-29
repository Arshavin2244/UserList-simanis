import Sidebar from "@/components/Sidebar";
import UserList from "@/components/UserList";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex justify-center items-center">
        <UserList />
      </div>
    </div>
  );
}