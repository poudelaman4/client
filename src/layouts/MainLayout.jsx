import { Outlet } from "react-router-dom";
import Sidebar from "@/layouts/Sidebar";

const MainLayout = () => {
  return (
    <div className="flex h-screen w-full bg-slate-50/50">
      <Sidebar />
      <div className="flex flex-col flex-1">
       
        <main className="p-8 overflow-y-auto">
          <Outlet /> {/* This renders your pages! */}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;