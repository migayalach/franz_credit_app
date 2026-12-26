
import { useState } from "react";
import type { FormEvent } from "react";
import type { IPercent } from "../types";
import { createPercent, updatePercent } from "../services/percentageService";

interface IPercentageFormProps {
  percent?: IPercent;
  onSuccess: () => void;
}

function PercentageForm({ percent, onSuccess }: IPercentageFormProps) {
  const [formData, setFormData] = useState({
    percent: percent ? String(percent.percent) : "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const data = {
        percent: Number(formData.percent),
      };

      if (percent) {
        await updatePercent(percent.id, data);
      } else {
        await createPercent(data);
      }

      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al guardar el porcentaje",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="percent">Porcentaje (%)</label>
        <input
          id="percent"
          type="number"
          min="1"
          max="100"
          step="1"
          placeholder="Ej. 40"
          value={formData.percent}
          onChange={(e) =>
            setFormData({ ...formData, percent: e.target.value })
          }
          required
        />
      </div>

      {error && <p>Error: {error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : percent ? "Actualizar" : "Registrar"}
      </button>
    </form>
  );
}

export default PercentageForm;
