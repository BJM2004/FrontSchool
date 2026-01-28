import React from "react";
import CrudPage from "../components/CrudPage";
import { paiementService } from "../services/api";

function PaiementsPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "libelle", label: "Libellé" },
    {
      key: "montant",
      label: "Montant",
      render: (val) => `${val?.toLocaleString("fr-FR")} FCFA`,
    },
    {
      key: "statut",
      label: "Statut",
      render: (val) => {
        const colors = {
          VALIDE: "#4CAF50",
          EN_ATTENTE: "#FF9800",
          REFUSE: "#f44336",
        };
        const labels = {
          VALIDE: "Validé",
          EN_ATTENTE: "En attente",
          REFUSE: "Refusé",
        };
        return (
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "20px",
              backgroundColor: colors[val] || "#999",
              color: "white",
              fontSize: "0.85rem",
              fontWeight: "600",
            }}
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
      icon="💳"
      service={paiementService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default PaiementsPage;
