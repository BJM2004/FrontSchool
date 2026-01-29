import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import { semestreService, departementService } from "../services/api";
import { HiOutlineClock } from "react-icons/hi";

function SemestresPage() {
  const [departements, setDepartements] = useState([]);

  useEffect(() => {
    const loadDepartements = async () => {
      try {
        const deps = await departementService.getAll();
        setDepartements(deps);
      } catch (error) {
        console.error("Erreur:", error);
      }
    };
    loadDepartements();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom du semestre" },
    { key: "annee", label: "Année" },
    {
      key: "departementId",
      label: "Département",
      render: (val, row) => row.departement?.nom || val,
    },
  ];

  const formFields = [
    {
      name: "nom",
      label: "Nom du semestre (ex: Semestre 1)",
      type: "text",
      required: true,
    },
    { name: "annee", label: "Année", type: "text", required: true },
    {
      name: "departementId",
      label: "Département",
      type: "select",
      required: true,
      options: departements.map((d) => ({ value: d.id, label: d.nom })),
    },
  ];

  const initialFormData = {
    nom: "",
    annee: "",
    departementId: "",
  };

  return (
    <CrudPage
      title="Semestres"
      icon={HiOutlineClock}
      service={semestreService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default SemestresPage;
