import DataError from "../DataError";
import PagePlaceholder from "../PagePlaceholder";
import AdminEmpty from "./AdminEmpty";
import "./AdminTable.css";

/**
 * Tabla utilitaria del panel. En mobile se convierte en tarjetas
 * usando el atributo data-label de cada celda.
 */
export default function AdminTable({
  label,
  columns,
  rows,
  rowKey = (row) => row.id,
  loading = false,
  error = null,
  onRetry,
  emptyTitle = "Todavía no hay registros",
  emptyText = "Cuando agregues el primero, va a aparecer acá.",
  renderActions,
}) {
  if (loading) {
    return <PagePlaceholder label={`Cargando ${label}`} />;
  }

  if (error) {
    return (
      <DataError
        title={`No pudimos cargar ${label}`}
        message={error}
        onRetry={onRetry}
      />
    );
  }

  if (!rows.length) {
    return <AdminEmpty title={emptyTitle} text={emptyText} />;
  }

  const hasActions = Boolean(renderActions);

  return (
    <div className="admin-table-wrap">
      <table className="admin-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.label}
              </th>
            ))}
            {hasActions ? (
              <th scope="col">
                <span className="sr-only">Acciones</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} data-label={column.label}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
              {hasActions ? (
                <td className="admin-table__actions" data-label="Acciones">
                  {renderActions(row)}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
