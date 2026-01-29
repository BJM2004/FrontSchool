import React from "react";
import CrudPage from "../components/CrudPage";
import { parentService } from "../services/api";
import { HiOutlineUsers } from "react-icons/hi";

function ParentsPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Prénom" },
    { key: "tel", label: "Téléphone" },
    { key: "adresse", label: "Adresse" },
    { key: "profession", label: "Profession" },
  ];

  const formFields = [
    { name: "nom", label: "Nom", type: "text", required: true },
    { name: "prenom", label: "Prénom", type: "text", required: true },
    { name: "tel", label: "Téléphone", type: "tel" },
    { name: "adresse", label: "Adresse", type: "text" },
    { name: "profession", label: "Profession", type: "text" },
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
    tel: "",
    adresse: "",
    profession: "",
    password: "",
  };

  return (
    <CrudPage
      title="Parents"
      icon={HiOutlineUsers}
      service={parentService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default ParentsPage;
