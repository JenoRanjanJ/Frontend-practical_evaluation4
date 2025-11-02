const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Thank you! Your message has been sent successfully.');
  };

  return (
    <div className="page-container contact-page">
      <div className="center-content">
        <h1 className="page-title">Get In Touch</h1>
        <div className="page-content">
          <h2>Ready to Start Your Project?</h2>
          <p>We're here to help bring your ideas to life. Whether you have questions about our services or want to discuss a potential collaboration, we'd love to hear from you.</p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="What's this about?"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Tell us about your project or inquiry..."
                rows="6"
                required
              ></textarea>
            </div>
            <div className="form-group">
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </div>
          </form>

          <h2>Other Ways to Reach Us</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>📧 Email Us</h3>
              <p>hello@reactworld.com</p>
            </div>
            <div className="contact-item">
              <h3>📱 Call Us</h3>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="contact-item">
              <h3>📍 Visit Us</h3>
              <p>123 Innovation Street<br />Tech City, TC 12345</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
