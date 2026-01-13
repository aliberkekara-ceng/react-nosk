import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import SidePanel from "./SidePanel";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { useFirestoreInit } from "../hooks/useFirestoreInit";

const Layout = () => {
  const location = useLocation();

  // 🔥 Firestore'dan verileri çek (uygulama açıldığında)
  useFirestoreInit();

  return (
    <div className="app-layout">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "var(--bg-toast)",
            color: "var(--text-main)",
            borderRadius: "12px",
            border: "1px solid var(--border-light)",
            boxShadow: "var(--shadow-lg)",
            fontSize: "0.9rem",
            fontWeight: "600",
            zIndex: 9999,
          },
        }}
      />
      <Sidebar />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <SidePanel />
    </div>
  );
};

export default Layout;
