import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import {
  etudiantService,
  departementService,
  axeService,
  promotionService,
} from "../services/api";
import { HiOutlineAcademicCap } from "react-icons/hi";

function EtudiantsPage() {
  const [departements, setDepartements] = useState([]);
  const [axes, setAxes] = useState([]);
  const [promotions, setPromotions] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [deps, axs, proms] = await Promise.all([
          departementService.getAll().catch(() => []),
          axeService.getAll().catch(() => []),
          promotionService.getAll().catch(() => []),
        ]);
        setDepartements(deps);
        setAxes(axs);
        setPromotions(proms);
      } catch (error) {
        console.error("Erreur:", error);
      }
    };
    loadOptions();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "matricule", label: "Matricule" },
    { key: "nom", label: "Nom" },
    { key: "prenom", label: "Prénom" },
    { key: "tel", label: "Téléphone" },
    {
      key: "dateNaissance",
      label: "Date de naissance",
      render: (val) => (val ? new Date(val).toLocaleDateString("fr-FR") : "-"),
    },
  ];

  const formFields = [
    { name: "matricule", label: "Matricule", type: "text", required: true },
    { name: "nom", label: "Nom", type: "text", required: true },
    { name: "prenom", label: "Prénom", type: "text", required: true },
    { name: "tel", label: "Téléphone", type: "tel" },
    {
      name: "password",
      label: "Mot de passe",
      type: "password",
      required: true,
    },
    {
      name: "dateNaissance",
      label: "Date de naissance",
      type: "date",
      required: true,
    },
    {
      name: "departementId",
      label: "Département",
      type: "select",
      required: true,
      options: departements.map((d) => ({ value: d.id, label: d.nom })),
    },
    {
      name: "axeId",
      label: "Axe",
      type: "select",
      required: true,
      options: axes.map((a) => ({ value: a.id, label: a.nom })),
    },
    {
      name: "promotionId",
      label: "Promotion",
      type: "select",
      required: true,
      options: promotions.map((p) => ({ value: p.id, label: p.annee })),
    },
  ];

  const initialFormData = {
    matricule: "",
    nom: "",
    prenom: "",
    tel: "",
    password: "",
    dateNaissance: "",
    departementId: "",
    axeId: "",
    promotionId: "",
  };

  return (
    <CrudPage
      title="Étudiants"
      icon={HiOutlineAcademicCap}
      service={etudiantService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default EtudiantsPage;
