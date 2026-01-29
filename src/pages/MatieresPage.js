import React, { useState, useEffect } from "react";
import CrudPage from "../components/CrudPage";
import {
  matiereService,
  semestreService,
  professeurService,
} from "../services/api";
import { HiOutlineBookOpen } from "react-icons/hi";

function MatieresPage() {
  const [semestres, setSemestres] = useState([]);
  const [professeurs, setProfesseurs] = useState([]);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [sems, profs] = await Promise.all([
          semestreService.getAll().catch(() => []),
          professeurService.getAll().catch(() => []),
        ]);
        setSemestres(sems);
        setProfesseurs(profs);
      } catch (error) {
        console.error("Erreur:", error);
      }
    };
    loadOptions();
  }, []);

  const columns = [
    { key: "id", label: "ID" },
    { key: "nom", label: "Nom de la matière" },
    { key: "credit", label: "Crédits" },
    {
      key: "semestreId",
      label: "Semestre",
      render: (val, row) => row.semestre?.nom || val,
    },
    {
      key: "professeurId",
      label: "Professeur",
      render: (val, row) =>
        row.professeur
          ? `${row.professeur.nom} ${row.professeur.prenom}`
          : "Non assigné",
    },
  ];

  const formFields = [
    { name: "nom", label: "Nom de la matière", type: "text", required: true },
    {
      name: "credit",
      label: "Nombre de crédits",
      type: "number",
      required: true,
    },
    {
      name: "semestreId",
      label: "Semestre",
      type: "select",
      required: true,
      options: semestres.map((s) => ({
        value: s.id,
        label: `${s.nom} - ${s.annee}`,
      })),
    },
    {
      name: "professeurId",
      label: "Professeur",
      type: "select",
      options: [
        { value: "", label: "Non assigné" },
        ...professeurs.map((p) => ({
          value: p.id,
          label: `${p.nom} ${p.prenom}`,
        })),
      ],
    },
  ];

  const initialFormData = {
    nom: "",
    credit: "",
    semestreId: "",
    professeurId: "",
  };

  return (
    <CrudPage
      title="Matières"
      icon={HiOutlineBookOpen}
      service={matiereService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default MatieresPage;
