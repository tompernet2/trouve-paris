export default function FilterBis({
  arrondissements,
  arrondissementChoisi,
  onChangeArrondissement,
  types,
  typeChoisi,
  onChangeType,
  payants,
  payantChoisi,
  onChangePayant
}) {
  return (
    <div className="my-4 flex gap-4">
      <div>
        <label className="mr-2 font-medium font-secondary">Type :</label>
        <select className="rounded-xl border border-gray-300 px-4 p-2" value={typeChoisi} onChange={e => onChangeType(e.target.value)}>
          <option value="tous">Tous</option>
          {types.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="mr-2 font-medium font-secondary">Arrondissement :</label>
        
        <select className="rounded-xl border border-gray-300 px-4 p-2" value={arrondissementChoisi} onChange={e => onChangeArrondissement(e.target.value)} >
          <option value="tous">Tous</option>
          {arrondissements.map(arr => (
            <option key={arr} value={arr}>{arr}</option>
          ))}
        </select>
      </div>


      <div>
        <label className="mr-2 font-medium font-secondary">Payant :</label>
        <select className="rounded-xl border border-gray-300 px-4 p-2" value={payantChoisi} onChange={e => onChangePayant(e.target.value)} >
          <option value="tous">Tous</option>
          {payants.map(pay => (
            <option key={pay} value={pay}>{pay}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
