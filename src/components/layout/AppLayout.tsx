import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export function AppLayout() {
  return (
    <div className="min-h-screen bg-base">
      <Header />
      <main className="p-6 max-w-[1600px] mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
