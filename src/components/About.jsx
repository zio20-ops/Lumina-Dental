const checkItems = [
  'Personalized Treatment Plans',
  'Accepting Most Major Insurance',
  'Emergency Appointments Available',
  'Sterilization & Safety Protocols',
];

export default function About() {
  return (
    <section id="about" className="section-padding about">
      <div className="container">
        <div className="about-container">
          <div className="about-img-group">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
              alt="Dentist consulting with patient"
            />
            <img
              src="https://images.unsplash.com/photo-1593022356769-11f762e25ed9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Modern dental clinic interior with chair"
            />
          </div>
          <div className="about-text">
            <span className="section-subtitle">About Lumina Dental</span>
            <h2 className="section-title">Compassionate Care for Your Family</h2>
            <p style={{ marginBottom: '20px' }}>
              Founded in 2010, Lumina Dental has been at the forefront of providing exceptional
              oral healthcare. We believe that a healthy smile is the foundation of a happy life.
            </p>
            <ul className="check-list">
              {checkItems.map((item) => (
                <li key={item}>
                  <i className="fa-solid fa-circle-check"></i> {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary" style={{ marginTop: '10px' }}>
              Meet Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
