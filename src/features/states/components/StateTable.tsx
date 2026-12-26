import { useEffect, useState } from "react";
import type { IState } from "../types";
import { getStates } from "../services/stateService";
import StateForm from "./StateForm";
import StateDelete from "./StateDelete";
import StateModal from "./StateModal";

function StateTable() {
  const [states, setStates] = useState<IState[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedState, setSelectedState] = useState<IState | undefined>();

  const loadStates = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getStates();
      setStates(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al obtener los estados",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStates();
  }, []);

  const handleCreate = () => {
    setSelectedState(undefined);
    setShowModal(true);
  };

  const handleEdit = (state: IState) => {
    setSelectedState(state);
    setShowModal(true);
  };

  const handleSuccess = () => {
    setShowModal(false);
    setSelectedState(undefined);
    loadStates();
  };

  if (loading) return <p>Cargando estados...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Lista de estados</h2>

      <button type="button" onClick={handleCreate}>
        Registrar estado
      </button>

      {states.length === 0 ? (
        <p>No hay estados registrados.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {states.map((state) => (
              <tr key={state.id}>
                <td>{state.id}</td>
                <td>{state.status}</td>
                <td>
                  <button type="button" onClick={() => handleEdit(state)}>
                    Editar
                  </button>

                  <StateDelete id={state.id} onSuccess={loadStates} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <StateModal
          title={selectedState ? "Editar estado" : "Registrar estado"}
          onClose={() => setShowModal(false)}
        >
          <StateForm state={selectedState} onSuccess={handleSuccess} />
        </StateModal>
      )}
    </div>
  );
}

export default StateTable;