import React from "react";
import CrudPage from "../components/CrudPage";
import { professeurService } from "../services/api";
import { HiOutlineUserGroup } from "react-icons/hi";

function ProfesseursPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Prénom" },
    { key: "grade", label: "Grade" },
    { key: "tel", label: "Téléphone" },
  ];

  const formFields = [
    { name: "nom", label: "Nom", type: "text", required: true },
    { name: "prenom", label: "Prénom", type: "text", required: true },
    { name: "grade", label: "Grade", type: "text", required: true },
    { name: "tel", label: "Téléphone", type: "tel" },
    {
      name: "password",
      label: "Mot de passe",
      type: "password",
      required: true,
    },
  ];

  const initialFormData = {
    nom: "",
    prenom: "",
    grade: "",
    tel: "",
    password: "",
  };

  return (
    <CrudPage
      title="Professeurs"
      icon={HiOutlineUserGroup}
      service={professeurService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default ProfesseursPage;
