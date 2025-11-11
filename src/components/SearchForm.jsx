export default function SearchForm({ country, city, onChange, onClear }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label>País<br/> 
          <input type="text" name="country" value={country} onChange={onChange} placeholder="Ingresa Pais" /> 
        </label> 
      </div>
      <div>
        <label>Ciudad<br/>
          <input type="text" name="city" value={city} onChange={onChange} placeholder="Ingresa Ciudad" />
        </label>
      </div>
      <button type="button" onClick={onClear}>Limpiar</button>
    </form>
  );
}
