import { useState } from "react";
import type { FormEvent } from "react";
import type { IState, ICreateState } from "../types";
import { createState, updateState } from "../services/stateService";

interface IStateFormProps {
  state?: IState;
  onSuccess: () => void;
}

function StateForm({ state, onSuccess }: IStateFormProps) {
  const [formData, setFormData] = useState<ICreateState>({
    status: state?.status ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      if (state) {
        await updateState(state.id, formData);
      } else {
        await createState(formData);
      }

      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al guardar el estado",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="status">Estado</label>
        <input
          id="status"
          type="text"
          value={formData.status}
          onChange={(e) =>
            setFormData({ ...formData, status: e.target.value })
          }
          required
        />
      </div>

      {error && <p>Error: {error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : state ? "Actualizar" : "Registrar"}
      </button>
    </form>
  );
}

export default StateForm;