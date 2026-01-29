import React from "react";
import CrudPage from "../components/CrudPage";
import { paiementService } from "../services/api";
import { HiOutlineCreditCard } from "react-icons/hi";

function PaiementsPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "libelle", label: "Libellé" },
    {
      key: "montant",
      label: "Montant",
      render: (val) => (
        <span className="font-semibold text-[#1e3a5f]">
          {val?.toLocaleString("fr-FR")} FCFA
        </span>
      ),
    },
    {
      key: "statut",
      label: "Statut",
      render: (val) => {
        const styles = {
          VALIDE: "bg-green-100 text-green-700 border-green-200",
          EN_ATTENTE: "bg-amber-100 text-amber-700 border-amber-200",
          REFUSE: "bg-red-100 text-red-700 border-red-200",
        };
        const labels = {
          VALIDE: "Validé",
          EN_ATTENTE: "En attente",
          REFUSE: "Refusé",
        };
        return (
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[val] || "bg-gray-100 text-gray-700 border-gray-200"}`}
          >
            {labels[val] || val}
          </span>
        );
      },
    },
    {
      key: "date",
      label: "Date",
      render: (val) => (val ? new Date(val).toLocaleDateString("fr-FR") : "-"),
    },
  ];

  const formFields = [
    { name: "libelle", label: "Libellé", type: "text", required: true },
    {
      name: "montant",
      label: "Montant (FCFA)",
      type: "number",
      required: true,
    },
    {
      name: "statut",
      label: "Statut",
      type: "select",
      required: true,
      options: [
        { value: "EN_ATTENTE", label: "En attente" },
        { value: "VALIDE", label: "Validé" },
        { value: "REFUSE", label: "Refusé" },
      ],
    },
  ];

  const initialFormData = {
    libelle: "",
    montant: "",
    statut: "EN_ATTENTE",
  };

  return (
    <CrudPage
      title="Paiements"
      icon={HiOutlineCreditCard}
      service={paiementService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default PaiementsPage;
