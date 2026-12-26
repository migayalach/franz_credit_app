import { useState } from "react";
import { deleteState } from "../services/stateService";

interface IStateDeleteProps {
  id: number;
  onSuccess: () => void;
}

function StateDelete({ id, onSuccess }: IStateDeleteProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este estado?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError(null);

      await deleteState(id);
      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al eliminar el estado",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button type="button" onClick={handleDelete} disabled={loading}>
        {loading ? "Eliminando..." : "Eliminar"}
      </button>

      {error && <p>Error: {error}</p>}
    </div>
  );
}

export default StateDelete;