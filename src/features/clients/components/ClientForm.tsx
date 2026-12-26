import { useState } from "react";
import type { FormEvent } from "react";
import type { IClient, ICreateClient } from "../types/clients";
import {
  createClient,
  updateClient,
} from "../services/clientService";

interface IClientFormProps {
  client?: IClient;
  onSuccess: () => void;
}

function ClientForm({ client, onSuccess }: IClientFormProps) {
  const [formData, setFormData] = useState<ICreateClient>({
    name: client?.name ?? "",
    last_name: client?.last_name ?? "",
    ci: client?.ci ?? "",
    phone: client?.phone ?? "",
    reference_phone: client?.reference_phone ?? "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      if (client) {
        await updateClient(client.id, formData);
      } else {
        await createClient(formData);
      }

      onSuccess();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al guardar el cliente",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Nombre</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Apellido</label>
        <input
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>CI</label>
        <input
          name="ci"
          value={formData.ci}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Teléfono</label>
        <input
          name="phone"
          value={formData.phone ?? ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Teléfono de referencia</label>
        <input
          name="reference_phone"
          value={formData.reference_phone ?? ""}
          onChange={handleChange}
        />
      </div>

      {error && <p>{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : client ? "Actualizar" : "Registrar"}
      </button>
    </form>
  );
}

export default ClientForm;