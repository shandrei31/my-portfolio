import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-indigo-50 text-slate-800">
      <Navbar />

      <main className="w-full px-6 md:px-16 py-10">
        <Outlet />
      </main>
    </div>
  );
}
