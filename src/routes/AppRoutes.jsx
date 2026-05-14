import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import MainLayout from "@/layouts/MainLayout";

// Pages
import Dashboard from "@/pages/Dashboard";
import Clients from "@/pages/Clients";
import Projects from "@/pages/Projects";
import Invoices from "@/pages/Invoices";
import TimeTracking from "@/pages/TimeTracking";
import Analytics from "@/pages/Analytics";
import Settings from "@/pages/Settings";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* All routes inside this Route will use the MainLayout */}
        <Route element={<MainLayout />}>
          
          {/* Redirect root "/" to "/dashboard" */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/time-tracking" element={<TimeTracking />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          
        </Route>

        {/* Example of a route WITHOUT sidebar (like a 404 page) */}
        <Route path="*" element={<div className="p-10">404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;