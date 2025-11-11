import { useMemo, useState } from "react";
import useCities from "./hooks/useCities"; // Hook personalizado para obtener datos de ciudades
import SearchForm from "./components/SearchForm";
import ResultsTable from "./components/ResultsTable";

const norm = (s = "") =>
  s.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function App() {
  const { raw, status } = useCities();
  const [filters, setFilters] = useState({ country: "", city: "" });

  const onChange = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onClear = () => setFilters({ country: "", city: "" });

  // Reglas del enunciado
  const results = useMemo(() => {
    const ctry = norm(filters.country);
    const cty = norm(filters.city);
    if (!raw.length) return [];
    if (!ctry) return cty ? raw.filter((r) => r._city.includes(cty)) : raw;
    return raw.filter((r) => r._country.includes(ctry) && (cty ? r._city.includes(cty) : true));
  }, [raw, filters]);

  return (
    <div>
      <h1>Ciudades del mundo </h1>

      <SearchForm
        country={filters.country}
        city={filters.city}
        onChange={onChange}
        onClear={onClear}
      />

      {status.loading && <p>Cargando datos…</p>}
      {status.error && <p>{status.error}</p>}

      {!status.loading && !status.error && (
        <>
          <p><strong>{results.length}</strong> ciudades coinciden con los criterios de búsqueda.</p>
          {results.length > 0 ? (
            <ResultsTable rows={results} />
          ) : (
            <p><em>No hay ciudades que cumplan con los criterios actuales de búsqueda.</em></p>
          )}
        </>
      )}
    </div>
  );
}
