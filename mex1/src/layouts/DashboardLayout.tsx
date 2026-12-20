import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="app-layout">
      <Header />

      <div className="container dashboard-layout">
        <Sidebar />

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;