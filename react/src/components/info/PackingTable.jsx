import { PACKING_ROWS } from '../../data/travelInfo';

export default function PackingTable() {
  return (
    <section>
      <h2>Packing list for a month</h2>
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Packing table, scrolls sideways on small screens">
        <table>
          <caption>Pack for one week and do laundry. A 40-liter backpack fits everything and counts as carry-on on most airlines.</caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Every trip</th>
              <th scope="col">Extra for your trip type</th>
            </tr>
          </thead>
          <tbody>
            {PACKING_ROWS.map((row) => (
              <tr key={row.category}>
                <th scope="row">{row.category}</th>
                <td>{row.everyTrip}</td>
                <td>{row.extra}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
