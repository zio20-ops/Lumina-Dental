import { useState } from 'react';

const serviceOptions = [
  { value: 'checkup', label: 'General Checkup' },
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'cosmetic', label: 'Cosmetic / Whitening' },
  { value: 'ortho', label: 'Orthodontics' },
  { value: 'implant', label: 'Implants' },
  { value: 'emergency', label: 'Emergency' },
];

const contactInfo = [
  {
    icon: 'fa-location-dot',
    label: 'Location:',
    content: (
      <>
        123 Medical Plaza, Suite 400<br />New York, NY 10001
      </>
    ),
  },
  {
    icon: 'fa-phone',
    label: 'Phone:',
    content: '+1 (555) 123-4567',
  },
  {
    icon: 'fa-envelope',
    label: 'Email:',
    content: 'contact@luminadental.com',
  },
];

const hours = [
  { day: 'Mon - Fri:', time: '8:00 AM - 7:00 PM' },
  { day: 'Saturday:', time: '9:00 AM - 4:00 PM' },
  { day: 'Sunday:', time: 'Closed' },
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: 'checkup',
  date: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="section-padding contact">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '50px' }}>
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title">Book an Appointment</h2>
        </div>

        <div className="contact-wrapper">
          {/* Info Side */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p style={{ marginBottom: '30px', opacity: 0.9 }}>
              Have a question or ready to schedule? Reach out to us today.
            </p>

            {contactInfo.map((info) => (
              <div className="info-item" key={info.label}>
                <i className={`fa-solid ${info.icon}`}></i>
                <div>
                  <strong>{info.label}</strong>
                  <br />
                  {info.content}
                </div>
              </div>
            ))}

            <table className="hours-table">
              <tbody>
                {hours.map((h) => (
                  <tr key={h.day}>
                    <td>{h.day}</td>
                    <td>{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Form Side */}
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-control"
                    placeholder="(555) 123-4567"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Interested Service</label>
                  <select
                    id="service"
                    name="service"
                    className="form-control"
                    value={form.service}
                    onChange={handleChange}
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="date">Preferred Date</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    className="form-control"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="form-control"
                    placeholder="Any specific concerns?"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group full-width">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                    disabled={loading}
                  >
                    {loading ? 'Sending...' : 'Request Appointment'}
                  </button>
                </div>
              </div>

              {submitted && (
                <div id="form-feedback" style={{ color: 'green', textAlign: 'center', marginTop: '10px' }}>
                  <i className="fa-solid fa-circle-check"></i> Request received! We will call you shortly to confirm.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
