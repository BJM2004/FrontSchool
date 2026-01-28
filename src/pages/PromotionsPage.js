import React from "react";
import CrudPage from "../components/CrudPage";
import { promotionService } from "../services/api";

function PromotionsPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "annee", label: "Année" },
  ];

  const formFields = [
    {
      name: "annee",
      label: "Année (ex: 2024-2025)",
      type: "text",
      required: true,
    },
  ];

  const initialFormData = {
    annee: "",
  };

  return (
    <CrudPage
      title="Promotions"
      icon="📅"
      service={promotionService}
      columns={columns}
      formFields={formFields}
      initialFormData={initialFormData}
    />
  );
}

export default PromotionsPage;
