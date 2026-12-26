import { useState } from "react";
import { deleteClient } from "../services/clientService";

interface IClientDeleteProps {
  id: number;
  onSuccess: () => void;
}

function ClientDelete({ id, onSuccess }: IClientDeleteProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de eliminar este cliente?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError(null);

      await deleteClient(id);
      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al eliminar el cliente",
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

export default ClientDelete;