import { ETIQUETTE } from '../../data/travelInfo';

export default function EtiquetteGrid() {
  return (
    <section>
      <h2>Cultural dos and don&rsquo;ts</h2>
      <div className="dos-donts">
        {ETIQUETTE.map((group) => <EtiquetteCard key={group.region} group={group} />)}
      </div>
    </section>
  );
}

// One region's list of tips.
function EtiquetteCard({ group }) {
  return (
    <div>
      <h3>{group.region}</h3>
      <ul>
        {group.tips.map((tip) => <li key={tip}>{tip}</li>)}
      </ul>
    </div>
  );
}
