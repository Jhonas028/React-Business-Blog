import React, { useEffect, useRef, useState, useTransition } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Navbar from "./NavBar";
import Footer from "./Footer";
import { PacmanLoader } from "react-spinners";

const Layout = () => {
  const location = useLocation();
  const [isPending, startTransition] = useTransition();
  const [showSpinner, setShowSpinner] = useState(false);
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      prevPathRef.current = location.pathname;
      startTransition(() => {
        setShowSpinner(true);
      });

      const timer = setTimeout(() => {
        startTransition(() => {
          setShowSpinner(false);
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, startTransition]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="relative flex-1">
        <div
          className={`transition-opacity duration-300 ${showSpinner ? "opacity-0" : "opacity-100"}`}
        >
          <Outlet />
        </div>

        {(isPending || showSpinner) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50/90 z-10">
            <PacmanLoader
              color="#2563eb"
              size={15}
              margin={6}
              speedMultiplier={0.8}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;