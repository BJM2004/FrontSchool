import React from "react";
import CrudPage from "../components/CrudPage";
import { departementService } from "../services/api";
import { HiOutlineOfficeBuilding } from "react-icons/hi";

function DepartementsPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom du département" },
  ];

  const formFields = [
    { name: "nom", label: "Nom du département", type: "text", required: true },
  ];

  const initialFormData = {
    nom: "",
  };

  return (
    <CrudPage
      title="Départements"
      icon={HiOutlineOfficeBuilding}
      service={departementService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default DepartementsPage;
