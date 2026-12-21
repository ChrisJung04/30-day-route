import { SWAP_IN_STOPS } from '../../data/travelInfo';

export default function SwapInStops() {
  return (
    <section>
      <h2>Swap-in stops</h2>
      <p>If you want to change things up, these stops fit into the same regions without messing up the rest of the route:</p>
      <ul>
        {SWAP_IN_STOPS.map((item) => (
          <li key={item.region}><strong>{item.region}:</strong> {item.stop}</li>
        ))}
      </ul>
    </section>
  );
}
