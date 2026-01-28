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
import "./App.css";

function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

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
    <div className="app">
      <Sidebar activeMenu={activeMenu} onMenuClick={setActiveMenu} />
      <main className="main-content">{renderContent()}</main>
    </div>
  );
}

export default App;
