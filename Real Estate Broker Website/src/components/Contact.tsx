import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="mb-8 md:mb-12">
        <h1 className="text-gray-900 mb-4">Contact Us</h1>
        <p className="text-gray-600">
          Get in touch with our team. We're here to help you find your perfect property.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
            <h2 className="text-gray-900 mb-6">Send us a Message</h2>
            
            {submitted && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent"
                  placeholder="+1 (234) 567-890"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A57E8] focus:border-transparent resize-none"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#3A57E8] text-white px-6 py-3 rounded-lg hover:bg-[#2d45c7] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-gray-900 mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="bg-[#3A57E8] bg-opacity-10 p-2 rounded-lg">
                  <Phone className="w-5 h-5 text-[#3A57E8]" />
                </div>
                <div>
                  <p className="text-gray-700 mb-1">Phone</p>
                  <p className="text-gray-600 text-sm">+1 (234) 567-890</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#3A57E8] bg-opacity-10 p-2 rounded-lg">
                  <Mail className="w-5 h-5 text-[#3A57E8]" />
                </div>
                <div>
                  <p className="text-gray-700 mb-1">Email</p>
                  <p className="text-gray-600 text-sm">info@realestatebroker.com</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#3A57E8] bg-opacity-10 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#3A57E8]" />
                </div>
                <div>
                  <p className="text-gray-700 mb-1">Office Address</p>
                  <p className="text-gray-600 text-sm">
                    123 Business Plaza,<br />
                    Suite 400,<br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Placeholder */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-200 h-[250px] flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Google Maps Embed</p>
                <p className="text-xs mt-1">123 Business Plaza, NY 10001</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}