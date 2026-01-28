import React, { useState, useEffect } from "react";
import {
  etudiantService,
  professeurService,
  departementService,
  matiereService,
  detteService,
  paiementService,
} from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    etudiants: 0,
    professeurs: 0,
    departements: 0,
    matieres: 0,
    dettesNonPayees: 0,
    paiementsEnAttente: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [
        etudiants,
        professeurs,
        departements,
        matieres,
        dettes,
        paiements,
      ] = await Promise.all([
        etudiantService.getAll().catch(() => []),
        professeurService.getAll().catch(() => []),
        departementService.getAll().catch(() => []),
        matiereService.getAll().catch(() => []),
        detteService.getAll().catch(() => []),
        paiementService.getAll().catch(() => []),
      ]);

      setStats({
        etudiants: etudiants.length,
        professeurs: professeurs.length,
        departements: departements.length,
        matieres: matieres.length,
        dettesNonPayees: dettes.filter((d) => d.statut === "NON_PAYEE").length,
        paiementsEnAttente: paiements.filter((p) => p.statut === "EN_ATTENTE")
          .length,
      });
    } catch (error) {
      console.error("Erreur lors du chargement des statistiques:", error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: "Étudiants",
      value: stats.etudiants,
      icon: "🎓",
      color: "#4CAF50",
    },
    {
      label: "Professeurs",
      value: stats.professeurs,
      icon: "👨‍🏫",
      color: "#2196F3",
    },
    {
      label: "Départements",
      value: stats.departements,
      icon: "🏢",
      color: "#9C27B0",
    },
    { label: "Matières", value: stats.matieres, icon: "📚", color: "#FF9800" },
    {
      label: "Dettes non payées",
      value: stats.dettesNonPayees,
      icon: "💰",
      color: "#f44336",
    },
    {
      label: "Paiements en attente",
      value: stats.paiementsEnAttente,
      icon: "💳",
      color: "#607D8B",
    },
  ];

  if (loading) {
    return <div className="loading">Chargement...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📊 Tableau de bord</h1>
        <p>Bienvenue dans l'espace d'administration de SchoolSavior</p>
      </div>

      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            style={{ borderLeftColor: stat.color }}
          >
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-welcome">
        <h2>🎯 Actions rapides</h2>
        <div className="quick-actions">
          <div className="action-card">
            <span className="action-icon">➕</span>
            <span>Ajouter un étudiant</span>
          </div>
          <div className="action-card">
            <span className="action-icon">📝</span>
            <span>Gérer les notes</span>
          </div>
          <div className="action-card">
            <span className="action-icon">💵</span>
            <span>Enregistrer un paiement</span>
          </div>
          <div className="action-card">
            <span className="action-icon">📊</span>
            <span>Voir les rapports</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
