import { useState } from "react";

interface IClientFiltersProps {
  onSearch: (search: string) => void;
}

function ClientFilters({ onSearch }: IClientFiltersProps) {
  const [search, setSearch] = useState("");

  const handleChange = (value: string) => {
    setSearch(value);
    onSearch(value.trim());
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar por CI, nombre o apellido..."
        value={search}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}

export default ClientFilters;