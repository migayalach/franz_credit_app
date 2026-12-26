import { useEffect, useState } from "react";
import type { IPercent } from "../types";
import { getPercents } from "../services/percentageService";
import PercentageForm from "./PercentageForm";
import PercentageDelete from "./PercentageDelete";
import PercentageModal from "./PercentageModal";

function PercentageTable() {
  const [percents, setPercents] = useState<IPercent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [selectedPercent, setSelectedPercent] = useState<IPercent | undefined>();

  const loadPercents = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getPercents();
      setPercents(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al obtener los porcentajes",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPercents();
  }, []);

  const handleCreate = () => {
    setSelectedPercent(undefined);
    setShowModal(true);
  };

  const handleEdit = (percent: IPercent) => {
    setSelectedPercent(percent);
    setShowModal(true);
  };

  const handleSuccess = async () => {
    setShowModal(false);
    setSelectedPercent(undefined);
    await loadPercents();
  };

  if (loading) return <p>Cargando porcentajes...</p>;

  return (
    <div>
      <h2>Lista de porcentajes</h2>

      <button type="button" onClick={handleCreate}>
        Registrar porcentaje
      </button>

      {error && <p>Error: {error}</p>}

      {percents.length === 0 ? (
        <p>No hay porcentajes registrados.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Porcentaje</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {percents.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.percent}%</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                  >
                    Editar
                  </button>

                  <PercentageDelete
                    id={item.id}
                    onSuccess={loadPercents}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <PercentageModal
          title={selectedPercent ? "Editar porcentaje" : "Registrar porcentaje"}
          onClose={() => setShowModal(false)}
        >
          <PercentageForm
            percent={selectedPercent}
            onSuccess={handleSuccess}
          />
        </PercentageModal>
      )}
    </div>
  );
}

export default PercentageTable;