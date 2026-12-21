import { countNights } from '../../utils/routeData';

// The stop-by-stop table for a route, with a total row at the bottom.
// The wrapper scrolls sideways on phones, so it can take keyboard focus.
export default function RouteTable({ region }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Route table, scrolls sideways on small screens">
      <table>
        <caption>{region.routeOrder}</caption>
        <thead>
          <tr>
            <th scope="col">Stop</th>
            <th scope="col">Nights</th>
            <th scope="col">Highlights</th>
          </tr>
        </thead>
        <tbody>
          {region.stops.map((stop) => <StopRow key={stop.place} stop={stop} />)}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td className="nights">{countNights(region.stops)}</td>
            <td>{region.stops.length} stops</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

// One row of the table: place, nights and highlights.
function StopRow({ stop }) {
  return (
    <tr>
      <th scope="row">{stop.place}</th>
      <td className="nights">{stop.nights}</td>
      <td>{stop.highlights}</td>
    </tr>
  );
}
