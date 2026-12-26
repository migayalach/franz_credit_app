import { useState } from "react";
import { deletePercent } from "../services/percentageService";

interface IPercentageDeleteProps {
  id: number;
  onSuccess: () => void;
}

function PercentageDelete({ id, onSuccess }: IPercentageDeleteProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este porcentaje?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError(null);

      await deletePercent(id);
      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al eliminar el porcentaje",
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

      {error && <p>{error}</p>}
    </div>
  );
}

export default PercentageDelete;