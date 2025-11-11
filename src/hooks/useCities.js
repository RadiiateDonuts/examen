import { useEffect, useState } from "react";
import axios from "axios"; // Biblioteca para hacer solicitudes HTTP

// Normaliza cadenas para comparaciones insensibles a mayúsculas, acentos y espacios

const norm = (s = "") =>
  s.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); 

const latestPopulation = (populationCounts = []) => {
  if (!Array.isArray(populationCounts) || populationCounts.length === 0) return null; // Si no hay datos, retorna null
  const sorted = [...populationCounts].sort((a, b) => Number(b.year) - Number(a.year)); // Ordena por año descendente
  const first = sorted[0];  // Toma el registro mas reciente
  const val = typeof first.value === "string" ? Number(String(first.value).replace(/,/g, "")) : Number(first.value); 
  return Number.isFinite(val) ? val : null;
};

export default function useCities() {
  const [raw, setRaw] = useState([]);
  const [status, setStatus] = useState({ loading: true, error: null }); // Estado de carga y error

  // Efecto para cargar los datos al montar el componente

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setStatus({ loading: true, error: null }); // Inicia la carga
        const { data } = await axios.get( 
          "https://countriesnow.space/api/v0.1/countries/population/cities", 
          { timeout: 20000 }
        );// IMPORTANTE API pública con datos de ciudades, recordar siempre que se coloca .get 
        if (!alive) return; // Evita actualizar el estado si el componente se ha desmontado
        const rows = Array.isArray(data?.data) ? data.data : [];
        setRaw(
          rows.map((r) => ({
            city: r.city ?? "",// Nombre de la ciudad
            country: r.country ?? "",// Nombre del país
            population: latestPopulation(r.populationCounts),
            _city: norm(r.city),
            _country: norm(r.country),
          }))
        );
        setStatus({ loading: false, error: null }); 
      } catch {
        setStatus({ loading: false, error: "No se pudieron descargar los datos." }); 
      }
    })();
    return () => { alive = false; }; // Limpieza para evitar actualizaciones de estado después del desmontaje
  }, []);

  return { raw, status };
}
