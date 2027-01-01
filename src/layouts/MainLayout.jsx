import Header from "@/components/Header";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      <Header />

      <main className="flex-1 min-h-0 mx-auto w-full p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
