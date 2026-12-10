import { Outlet } from "react-router";

export const AdminLayouts = () => {
  return (
    <div className="bg-blue-500 p-5 text-4xl flex flex-col gap-2 text-white">
      <Outlet />
    </div>
  );
};
