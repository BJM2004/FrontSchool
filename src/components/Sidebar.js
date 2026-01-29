import React from "react";
import {
  HiOutlineViewGrid,
  HiOutlineUserGroup,
  HiOutlineAcademicCap,
  HiOutlineUsers,
  HiOutlineOfficeBuilding,
  HiOutlineChartBar,
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineBookOpen,
  HiOutlineCurrencyDollar,
  HiOutlineCreditCard,
  HiOutlineLogout,
  HiOutlineMenuAlt2,
  HiOutlineChevronLeft,
} from "react-icons/hi";
import { FaGraduationCap } from "react-icons/fa";

const menuItems = [
  { id: "dashboard", label: "Tableau de bord", icon: HiOutlineViewGrid },
  { id: "etudiants", label: "Étudiants", icon: HiOutlineAcademicCap },
  { id: "professeurs", label: "Professeurs", icon: HiOutlineUserGroup },
  { id: "parents", label: "Parents", icon: HiOutlineUsers },
  { id: "departements", label: "Départements", icon: HiOutlineOfficeBuilding },
  { id: "axes", label: "Axes", icon: HiOutlineChartBar },
  { id: "promotions", label: "Promotions", icon: HiOutlineCalendar },
  { id: "semestres", label: "Semestres", icon: HiOutlineClock },
  { id: "matieres", label: "Matières", icon: HiOutlineBookOpen },
  { id: "dettes", label: "Dettes", icon: HiOutlineCurrencyDollar },
  { id: "paiements", label: "Paiements", icon: HiOutlineCreditCard },
];

function Sidebar({ activeMenu, onMenuClick, isOpen, onToggle }) {
  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-[#1e3a5f] to-[#152b47] text-white shadow-2xl transition-all duration-300 z-50 ${isOpen ? "w-72" : "w-20"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-white/10">
        <div
          className={`flex items-center gap-3 ${!isOpen && "justify-center w-full"}`}
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <FaGraduationCap className="text-[#1e3a5f] text-xl" />
          </div>
          {isOpen && (
            <div>
              <h1 className="text-lg font-bold tracking-wide">School Savior</h1>
              <p className="text-xs text-blue-200/70">Administration</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggle}
          className={`p-2 hover:bg-white/10 rounded-lg transition-colors ${!isOpen && "hidden"}`}
        >
          <HiOutlineChevronLeft className="text-xl" />
        </button>
      </div>

      {/* Toggle button when collapsed */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="w-full p-4 hover:bg-white/10 transition-colors flex justify-center"
        >
          <HiOutlineMenuAlt2 className="text-xl" />
        </button>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto max-h-[calc(100vh-180px)]">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onMenuClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${
                  isActive
                    ? "bg-white text-[#1e3a5f] shadow-lg shadow-white/20"
                    : "text-blue-100 hover:bg-white/10 hover:text-white"
                }
                ${!isOpen && "justify-center px-2"}
              `}
              title={!isOpen ? item.label : undefined}
            >
              <Icon
                className={`text-xl flex-shrink-0 ${isActive ? "text-[#1e3a5f]" : "text-blue-200 group-hover:text-white"}`}
              />
              {isOpen && (
                <span
                  className={`font-medium text-sm ${isActive ? "text-[#1e3a5f]" : ""}`}
                >
                  {item.label}
                </span>
              )}
              {isOpen && isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-[#1e3a5f]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
        <button
          className={`w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/20 hover:text-red-200 rounded-xl transition-all duration-200 ${!isOpen && "justify-center px-2"}`}
          title={!isOpen ? "Déconnexion" : undefined}
        >
          <HiOutlineLogout className="text-xl" />
          {isOpen && <span className="font-medium text-sm">Déconnexion</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
