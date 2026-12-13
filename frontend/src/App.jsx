import { Toaster } from "react-hot-toast";

import { useLocation } from "react-router-dom";

import Navbar from "./components/common/Navbar";

import AppRoutes from "./routes/AppRoutes";

export default function App() {

  const location = useLocation();

  const hideNavbar =
    ["/login", "/register"].includes(location.pathname) ||
    location.pathname.startsWith("/admin/");

  return (

    <>

      {!hideNavbar && <Navbar />}

      <AppRoutes />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "14px",
            padding: "15px",
            fontWeight: 500,
          },
        }}
      />

    </>

  );

}