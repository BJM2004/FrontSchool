import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import { axeService, departementService } from "../services/api";
import { HiOutlineChartBar } from "react-icons/hi";

function AxesPage() {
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
    { key: "nom", label: "Nom de l'axe" },
    {
      key: "departementId",
      label: "Département",
      render: (val, row) => row.departement?.nom || val,
    },
  ];

  const formFields = [
    { name: "nom", label: "Nom de l'axe", type: "text", required: true },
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
    departementId: "",
  };

  return (
    <CrudPage
      title="Axes"
      icon={HiOutlineChartBar}
      service={axeService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default AxesPage;
