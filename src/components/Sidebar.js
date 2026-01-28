import React from "react";
import "./Sidebar.css";

const menuItems = [
  { id: "dashboard", label: "Tableau de bord", icon: "📊" },
  { id: "etudiants", label: "Étudiants", icon: "🎓" },
  { id: "professeurs", label: "Professeurs", icon: "👨‍🏫" },
  { id: "parents", label: "Parents", icon: "👨‍👩‍👧" },
  { id: "departements", label: "Départements", icon: "🏢" },
  { id: "axes", label: "Axes", icon: "📐" },
  { id: "promotions", label: "Promotions", icon: "📅" },
  { id: "semestres", label: "Semestres", icon: "📆" },
  { id: "matieres", label: "Matières", icon: "📚" },
  { id: "dettes", label: "Dettes", icon: "💰" },
  { id: "paiements", label: "Paiements", icon: "💳" },
];

function Sidebar({ activeMenu, onMenuClick }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>🏫 SchoolSavior</h2>
        <p>Administration</p>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-item ${activeMenu === item.id ? "active" : ""}`}
            onClick={() => onMenuClick(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="logout-btn">🚪 Déconnexion</button>
      </div>
    </div>
  );
}

export default Sidebar;
