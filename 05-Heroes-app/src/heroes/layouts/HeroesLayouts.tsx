import { Outlet } from "react-router";

export const HeroesLayouts = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-sky-300 via-blue-500 to-purple-500">
      <div className="max-w-7xl mx-auto p-6">
        <section className="">
          <Outlet />
        </section>
      </div>
    </div>
  );
};
