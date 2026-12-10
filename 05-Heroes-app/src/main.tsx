import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import { Button } from "./components/ui/button";
import { HeroesApp } from "./HeroesApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <h1>Inicio de la appa heroes</h1>
    <Button
      variant="destructive"
      size="lgx"
      className="bg-amber-300 px-7 text-4xl"
    >
      Hey!!!
    </Button> */}
    <HeroesApp />
  </StrictMode>,
);
