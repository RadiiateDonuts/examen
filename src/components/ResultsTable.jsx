export default function ResultsTable({ rows }) {
  if (rows.length === 0) return null;
  return ( 
    <table> 
      <thead> 
        <tr>
          <th>Ciudad</th>  
          <th>País</th> 
          <th>Población</th> 
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={`${r.country}-${r.city}-${i}`}>
            <td>{r.city}</td>
            <td>{r.country}</td>
            <td style={{ textAlign: "right" }}> 
              {r.population?.toLocaleString?.() ?? "s/d"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
