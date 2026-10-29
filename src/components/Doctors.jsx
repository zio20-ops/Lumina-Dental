const doctors = [
  {
    name: 'Dr. Sarah Mitchell',
    specialty: 'Cosmetic Dentistry Specialist',
    credentials: 'DDS, University of Pennsylvania | 12+ Years Experience',
    bio: 'Specializes in smile design, teeth whitening, and cosmetic restorations. Dr. Mitchell has transformed over 500 smiles with her artistic approach and precision techniques.',
    image:
      'https://images.unsplash.com/photo-1659353888906-adb3e0041693?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Dr. James Chen',
    specialty: 'Orthodontics Specialist',
    credentials: 'DMD, Harvard School of Dental Medicine | 15+ Years Experience',
    bio: 'Expert in traditional braces and clear aligner technology. Dr. Chen is committed to creating beautiful, functional smiles for patients of all ages with innovative treatment approaches.',
    image:
      'https://plus.unsplash.com/premium_photo-1723514536306-26fe5c4adeb7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Dr. Michael Rodriguez',
    specialty: 'Implant & Restorative Dentistry',
    credentials: 'DDS, University of California | 18+ Years Experience',
    bio: 'Leading expert in dental implants and complex restorations. Dr. Rodriguez has successfully placed over 1000 implants using cutting-edge 3D imaging and surgical techniques.',
    image:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Dr. Emily Thompson',
    specialty: 'Pediatric Dentistry Specialist',
    credentials: 'DDS, Boston University | 10+ Years Experience',
    bio: 'Gentle and compassionate care for children and families. Dr. Thompson creates a comfortable, fun environment to help kids develop positive lifelong dental habits.',
    image:
      'https://plus.unsplash.com/premium_photo-1664475543697-229156438e1e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZG9jdG9ycyUyMHBob3Rvc3xlbnwwfHwwfHx8MA%3D%3D',
  },
];

const socials = [
  { icon: 'fa-facebook-f', label: 'Facebook' },
  { icon: 'fa-twitter', label: 'Twitter' },
  { icon: 'fa-linkedin-in', label: 'LinkedIn' },
];

export default function Doctors() {
  return (
    <section id="doctors" className="section-padding doctors">
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">Meet Our Team</span>
          <h2 className="section-title">Our Expert Dentists</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--secondary)' }}>
            Our talented team of board-certified dentists brings decades of combined experience
            and a passion for creating beautiful, healthy smiles.
          </p>
        </div>

        <div className="doctors-grid">
          {doctors.map((doc) => (
            <div className="doctor-card" key={doc.name}>
              <div className="doctor-img">
                <img src={doc.image} alt={doc.name} />
                <div className="doctor-overlay">
                  <div className="doctor-socials">
                    {socials.map((s) => (
                      <a href="#" title={s.label} key={s.label}>
                        <i className={`fa-brands ${s.icon}`}></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="doctor-content">
                <h3>{doc.name}</h3>
                <p className="doctor-specialty">{doc.specialty}</p>
                <p className="doctor-credentials">{doc.credentials}</p>
                <p className="doctor-bio">{doc.bio}</p>
                <a
                  href="#contact"
                  className="btn btn-outline"
                  style={{ width: '100%', textAlign: 'center' }}
                >
                  Book Appointment
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
