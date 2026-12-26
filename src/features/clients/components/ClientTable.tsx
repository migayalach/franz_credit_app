import { useEffect, useState } from "react";
import type { IClient } from "../types/clients";
import { getClients } from "../services/clientService";
import ClientForm from "./ClientForm";
import ClientDelete from "./ClientDelete";
import ClientModal from "./ClientModal";
import ClientFilters from "./ClientFilters";

function ClientTable() {
  const [clients, setClients] = useState<IClient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<IClient | undefined>();

  const loadClients = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getClients();
      setClients(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Error al obtener los clientes",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleCreate = () => {
    setSelectedClient(undefined);
    setShowModal(true);
  };

  const handleEdit = (client: IClient) => {
    setSelectedClient(client);
    setShowModal(true);
  };

  const handleSuccess = async () => {
    setShowModal(false);
    setSelectedClient(undefined);
    await loadClients();
  };

  const filteredClients = clients.filter((client) => {
    const value = search.toLowerCase();

    return (
      client.ci.toLowerCase().includes(value) ||
      client.name.toLowerCase().includes(value) ||
      client.last_name.toLowerCase().includes(value)
    );
  });

  if (loading) return <p>Cargando clientes...</p>;

  return (
    <div>
      <h2>Lista de clientes</h2>

      <button type="button" onClick={handleCreate}>
        Registrar cliente
      </button>

      <ClientFilters onSearch={setSearch} />

      {error && <p>Error: {error}</p>}

      {filteredClients.length === 0 ? (
        <p>No se encontraron clientes.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>CI</th>
              <th>Teléfono</th>
              <th>Referencia</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {filteredClients.map((client) => (
              <tr key={client.id}>
                <td>{client.id}</td>
                <td>{client.name}</td>
                <td>{client.last_name}</td>
                <td>{client.ci}</td>
                <td>{client.phone ?? "—"}</td>
                <td>{client.reference_phone ?? "—"}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(client)}
                  >
                    Editar
                  </button>

                  <ClientDelete
                    id={client.id}
                    onSuccess={loadClients}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <ClientModal
          title={selectedClient ? "Editar cliente" : "Registrar cliente"}
          onClose={() => setShowModal(false)}
        >
          <ClientForm
            client={selectedClient}
            onSuccess={handleSuccess}
          />
        </ClientModal>
      )}
    </div>
  );
}

export default ClientTable;