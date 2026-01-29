import React, { useState, useEffect } from "react";
import {
  etudiantService,
  professeurService,
  departementService,
  matiereService,
  detteService,
  paiementService,
} from "../services/api";
import {
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineOfficeBuilding,
  HiOutlineBookOpen,
  HiOutlineCurrencyDollar,
  HiOutlineCreditCard,
  HiOutlineUserAdd,
  HiOutlineDocumentText,
  HiOutlineCash,
  HiOutlineChartPie,
  HiOutlineRefresh,
} from "react-icons/hi";
import { FaGraduationCap } from "react-icons/fa";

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
      icon: HiOutlineAcademicCap,
      gradient: "from-blue-500 to-blue-600",
      bgLight: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      label: "Professeurs",
      value: stats.professeurs,
      icon: HiOutlineUserGroup,
      gradient: "from-indigo-500 to-indigo-600",
      bgLight: "bg-indigo-50",
      textColor: "text-indigo-600",
    },
    {
      label: "Départements",
      value: stats.departements,
      icon: HiOutlineOfficeBuilding,
      gradient: "from-purple-500 to-purple-600",
      bgLight: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      label: "Matières",
      value: stats.matieres,
      icon: HiOutlineBookOpen,
      gradient: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-50",
      textColor: "text-amber-600",
    },
    {
      label: "Dettes non payées",
      value: stats.dettesNonPayees,
      icon: HiOutlineCurrencyDollar,
      gradient: "from-red-500 to-rose-500",
      bgLight: "bg-red-50",
      textColor: "text-red-600",
    },
    {
      label: "Paiements en attente",
      value: stats.paiementsEnAttente,
      icon: HiOutlineCreditCard,
      gradient: "from-slate-500 to-slate-600",
      bgLight: "bg-slate-100",
      textColor: "text-slate-600",
    },
  ];

  const quickActions = [
    {
      label: "Ajouter un étudiant",
      icon: HiOutlineUserAdd,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Gérer les notes",
      icon: HiOutlineDocumentText,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Enregistrer un paiement",
      icon: HiOutlineCash,
      color: "from-amber-500 to-orange-500",
    },
    {
      label: "Voir les rapports",
      icon: HiOutlineChartPie,
      color: "from-purple-500 to-violet-500",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-[#1e3a5f] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#1e3a5f] font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#152b47] rounded-xl flex items-center justify-center shadow-lg">
            <FaGraduationCap className="text-white text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#1e3a5f]">
              Tableau de bord
            </h1>
            <p className="text-slate-500">
              Bienvenue dans l'espace d'administration de School Savior
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-slate-100"
            >
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-medium mb-1">
                      {stat.label}
                    </p>
                    <h3 className="text-4xl font-bold text-[#1e3a5f]">
                      {stat.value}
                    </h3>
                  </div>
                  <div
                    className={`w-14 h-14 ${stat.bgLight} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`text-2xl ${stat.textColor}`} />
                  </div>
                </div>
                <div
                  className={`mt-4 h-1 bg-gradient-to-r ${stat.gradient} rounded-full`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#152b47] rounded-xl flex items-center justify-center">
            <HiOutlineRefresh className="text-white text-lg" />
          </div>
          <h2 className="text-xl font-bold text-[#1e3a5f]">Actions rapides</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-slate-50 hover:bg-gradient-to-br hover:from-[#1e3a5f] hover:to-[#152b47] transition-all duration-300 border border-slate-200 hover:border-transparent hover:shadow-lg"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="text-white text-xl" />
                </div>
                <span className="text-sm font-medium text-slate-600 group-hover:text-white text-center transition-colors">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
