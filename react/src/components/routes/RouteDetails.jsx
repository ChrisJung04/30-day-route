// The "Where to stay" list and the "At a glance" box under the route table.
// region: a region object from Firestore.
export default function RouteDetails({ region }) {
  return (
    <div className="details">
      <section>
        <h3>Where to stay</h3>
        <ul>
          {region.stays.map((stay) => <li key={stay}>{stay}</li>)}
        </ul>
      </section>
      <aside>
        <h3>At a glance</h3>
        <div className="glance">
          {region.glance.map((item) => (
            <p key={item.label}><strong>{item.label}:</strong> {item.text}</p>
          ))}
        </div>
      </aside>
    </div>
  );
}
