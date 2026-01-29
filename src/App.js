import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import {
  EtudiantsPage,
  ProfesseursPage,
  ParentsPage,
  DepartementsPage,
  AxesPage,
  PromotionsPage,
  SemestresPage,
  MatieresPage,
  DettesPage,
  PaiementsPage,
} from "./pages";

function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return <Dashboard />;
      case "etudiants":
        return <EtudiantsPage />;
      case "professeurs":
        return <ProfesseursPage />;
      case "parents":
        return <ParentsPage />;
      case "departements":
        return <DepartementsPage />;
      case "axes":
        return <AxesPage />;
      case "promotions":
        return <PromotionsPage />;
      case "semestres":
        return <SemestresPage />;
      case "matieres":
        return <MatieresPage />;
      case "dettes":
        return <DettesPage />;
      case "paiements":
        return <PaiementsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Sidebar
        activeMenu={activeMenu}
        onMenuClick={setActiveMenu}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <main
        className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-72" : "ml-20"}`}
      >
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
