import React from "react";
import "./DataTable.css";

function DataTable({ columns, data, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="table-loading">Chargement des données...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="table-empty">Aucune donnée disponible</div>;
  }

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
              <td className="actions-cell">
                <button
                  className="btn-edit"
                  onClick={() => onEdit(row)}
                  title="Modifier"
                >
                  ✏️
                </button>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(row)}
                  title="Supprimer"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
