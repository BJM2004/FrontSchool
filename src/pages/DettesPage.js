import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import { detteService, etudiantService } from "../services/api";
import { HiOutlineCurrencyDollar } from "react-icons/hi";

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
          PAYEE: "bg-green-100 text-green-700 border-green-200",
          NON_PAYEE: "bg-red-100 text-red-700 border-red-200",
          PARTIELLE: "bg-amber-100 text-amber-700 border-amber-200",
        };
        const labels = {
          PAYEE: "Payée",
          NON_PAYEE: "Non payée",
          PARTIELLE: "Partielle",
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
      icon={HiOutlineCurrencyDollar}
      service={detteService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default DettesPage;
