import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import { detteService, etudiantService } from "../services/api";

function DettesPage() {
  const [etudiants, setEtudiants] = useState([]);

  useEffect(() => {
    const loadEtudiants = async () => {
      try {
        const etds = await etudiantService.getAll();
        setEtudiants(etds);
      } catch (error) {
        console.error("Erreur:", error);
      }
    };
    loadEtudiants();
  }, []);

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
          PAYEE: "#4CAF50",
          NON_PAYEE: "#f44336",
          PARTIELLE: "#FF9800",
        };
        const labels = {
          PAYEE: "Payée",
          NON_PAYEE: "Non payée",
          PARTIELLE: "Partielle",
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
      key: "etudiantId",
      label: "Étudiant",
      render: (val, row) =>
        row.etudiant ? `${row.etudiant.nom} ${row.etudiant.prenom}` : val,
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
        { value: "NON_PAYEE", label: "Non payée" },
        { value: "PARTIELLE", label: "Partielle" },
        { value: "PAYEE", label: "Payée" },
      ],
    },
    {
      name: "etudiantId",
      label: "Étudiant",
      type: "select",
      required: true,
      options: etudiants.map((e) => ({
        value: e.id,
        label: `${e.matricule} - ${e.nom} ${e.prenom}`,
      })),
    },
  ];

  const initialFormData = {
    libelle: "",
    montant: "",
    statut: "NON_PAYEE",
    etudiantId: "",
  };

  return (
    <CrudPage
      title="Dettes"
      icon="💰"
      service={detteService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default DettesPage;
