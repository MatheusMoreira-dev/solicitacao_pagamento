import Header from "@/components/Header";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <div className="relative bg-background">
      <Header />

      <main className="mx-auto w-full max-w-7xl p-8">
        <Outlet />
      </main>
    </div>
  );
}
