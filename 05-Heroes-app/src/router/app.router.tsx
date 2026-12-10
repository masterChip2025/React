import { AdminPages } from "@/admin/pages/adminPages";
import { AdminLayouts } from "@/heroes/layouts/AdminLayouts";
import { HeroesLayouts } from "@/heroes/layouts/HeroesLayouts";
import { HeroPages } from "@/heroes/pages/heroes/heroPages";
import { HomePage } from "@/heroes/pages/home/HomePage";
import SearchPage from "@/heroes/pages/search/SearchPage";

// import { lazy } from "react";
import { createBrowserRouter } from "react-router";

// const SearchPage = lazy(() => import("@/heroes/pages/search/SearchPage"));

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <HeroesLayouts />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "heroes/1",
        element: <HeroPages />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayouts />,
    children: [
      {
        index: true,
        element: <AdminPages />,
      },
    ],
  },
]);
