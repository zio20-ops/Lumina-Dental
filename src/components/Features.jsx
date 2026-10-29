const features = [
  {
    icon: 'fa-user-doctor',
    title: 'Expert Doctors',
    description:
      'Our team consists of board-certified specialists with years of experience in advanced dental procedures.',
  },
  {
    icon: 'fa-microscope',
    title: 'Modern Technology',
    description:
      'We utilize state-of-the-art equipment like 3D imaging and laser dentistry for precise treatments.',
  },
  {
    icon: 'fa-hand-holding-heart',
    title: 'Pain-Free Care',
    description:
      'Your comfort is our priority. We offer sedation options and gentle techniques to ensure anxiety-free visits.',
  },
];

export default function Features() {
  return (
    <section className="features">
      <div className="container">
        <br />
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">
                <i className={`fa-solid ${f.icon}`}></i>
              </div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
