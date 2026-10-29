const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '2k+', label: 'Happy Smiles' },
  { value: '10+', label: 'Specialist Doctors' },
  { value: '24/7', label: 'Emergency Support' },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <h2>{stat.value}</h2>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
