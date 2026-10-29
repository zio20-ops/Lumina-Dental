const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#doctors' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Teeth Whitening',
  'Dental Implants',
  'Orthodontics',
  'Root Canals',
  'Cosmetic Fillings',
];

const legalLinks = ['Privacy Policy', 'Terms of Service', 'Patient Portal', 'Insurance Info'];

const socials = [
  { icon: 'fa-facebook-f', label: 'Facebook' },
  { icon: 'fa-twitter', label: 'Twitter' },
  { icon: 'fa-instagram', label: 'Instagram' },
  { icon: 'fa-linkedin-in', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <a href="#" className="footer-logo">Lumina Dental</a>
            <p>
              Providing exceptional dental care with a focus on patient comfort and advanced
              technology. Your smile is our passion.
            </p>
            <div className="social-links">
              {socials.map((s) => (
                <a href="#" aria-label={s.label} key={s.label}>
                  <i className={`fa-brands ${s.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {serviceLinks.map((s) => (
                <li key={s}><a href="#">{s}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              {legalLinks.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="copyright">
          <p>&copy; 2023 Lumina Dental Care. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
