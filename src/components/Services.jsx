const services = [
  {
    title: 'General Dentistry',
    description:
      'Routine check-ups, professional cleanings, and preventative care to keep your teeth and gums healthy.',
    image:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2070&auto=format&fit=crop',
    alt: 'Dental cleaning tools',
  },
  {
    title: 'Cosmetic Dentistry',
    description:
      'Teeth whitening, veneers, and bonding to transform your smile into one you love to show off.',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=2070&auto=format&fit=crop',
    alt: 'Person showing bright white smile',
  },
  {
    title: 'Orthodontics',
    description:
      'Traditional braces and clear aligners to correct misalignment and bite issues for all ages.',
    image:
      'https://www.yourdentistryguide.com/wp-content/uploads/2017/11/braces-procedure-min-925x425.jpg',
    alt: 'Dentist holding dental braces',
  },
  {
    title: 'Dental Implants',
    description:
      'Permanent, natural-looking solutions for missing teeth using the latest implant technology.',
    image:
      'https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?q=80&w=2070&auto=format&fit=crop',
    alt: 'Dental implant screw model',
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding services">
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">Our Departments</span>
          <h2 className="section-title">Comprehensive Dental Services</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--secondary)' }}>
            From routine cleanings to complex cosmetic procedures, we offer a full range of
            services to meet your needs.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-img">
                <img src={service.image} alt={service.alt} />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="service-link">
                  Learn More <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
