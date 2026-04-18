import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <section className="section-container">
      <h2 className="portfolio-header">Contact Me</h2>
      
      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Side: Information */}
        <div className="portfolio-card">
          <p className="font-bold text-blue-600 mb-2">Reach out via:</p>
          <p>📧 Email: bandaojodelmae18@gmail.com</p>
          <p>📞 Phone: +63-936-245-2536</p>
          <div className="mt-4 space-y-1 text-sm text-slate-500">
            <p>Facebook: Jodel Mae Tinapay Bandao</p>
            <p>Instagram: mhae182023</p>
            <p>Tiktok: jodelmae</p>
          </div>
        </div>

        <div className="portfolio-card">
          {submitted ? (
            <div className="text-center py-10">
              <p className="text-green-600 font-bold">Thank you, {formData.name}!</p>
              <p>Your message has been "sent".</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-4 text-blue-600 underline text-sm"
              >
                Send another?
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full p-2 border rounded-lg"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <textarea 
                placeholder="Your Message"
                className="w-full p-2 border rounded-lg h-24"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              />
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;

    