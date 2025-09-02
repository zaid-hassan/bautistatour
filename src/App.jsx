import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div
        className="relative flex-1 overflow-hidden
  before:absolute before:inset-0 before:-z-10 before:bg-[url('/backgroundpuntacana.jpg')]
  before:bg-cover before:bg-center before:brightness-[.2] before:contrast-100 before:saturate-150
  after:absolute after:inset-0 after:-z-10 after:bg-gradient-to-b after:from-[#00000055] after:via-[#00000022] after:to-[#ffffff00]"
      >
        <div className="relative z-10 flex flex-col w-full h-full">
          <Outlet />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
