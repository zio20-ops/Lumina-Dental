export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <span className="section-subtitle">Advanced Dental Care</span>
            <h1>Smile with Confidence Today</h1>
            <p>
              Experience world-class dental care in a relaxing and modern environment.
              Our expert team specializes in cosmetic, family, and restorative dentistry.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get Started</a>
              <a href="#services" className="btn btn-outline">View Services</a>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2068&auto=format&fit=crop"
              alt="Female dentist examining a patient"
            />
            <div className="trust-badge">
              <i className="fa-solid fa-star"></i>
              <div className="trust-text">
                <strong>4.9/5 Rating</strong>
                <span>500+ Happy Patients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
