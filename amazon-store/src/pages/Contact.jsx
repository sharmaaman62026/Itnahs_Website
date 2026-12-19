
import { useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900">
          Contact Us
        </h1>

        <p className="text-gray-600 mt-3">
          We're here to help. Get in touch with Itnahs.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Contact Information */}
        <div className="bg-slate-900 text-white rounded-xl p-8">

          <h2 className="text-2xl font-bold mb-4">
            Get In Touch
          </h2>

          <p className="text-gray-300 mb-8">
            Have questions about your orders, products or
            account? Send us a message.
          </p>

          <div className="space-y-7">

            <div className="flex gap-4 items-center">
              <FaEnvelope className="text-yellow-400 text-xl" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-300 text-sm">
                  support@Itnahs.com
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <FaPhone className="text-yellow-400 text-xl" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-300 text-sm">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <FaMapMarkerAlt className="text-yellow-400 text-xl" />
              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-gray-300 text-sm">
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <FaClock className="text-yellow-400 text-xl" />
              <div>
                <h3 className="font-semibold">Support Hours</h3>
                <p className="text-gray-300 text-sm">
                  Monday - Saturday, 9 AM - 6 PM
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-md p-8">

          <h2 className="text-2xl font-bold mb-6">
            Send Us a Message
          </h2>

          {submitted && (
            <div className="bg-green-100 text-green-700 p-3 rounded-md mb-5">
              Your message has been submitted in this demo!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block font-medium mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-orange-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Subject
              </label>

              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 outline-none"
                required
              >
                <option value="">Select a subject</option>
                <option value="Order Related">Order Related</option>
                <option value="Product Information">Product Information</option>
                <option value="Payment Issue">Payment Issue</option>
                <option value="Return and Refund">Return and Refund</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 font-semibold py-3 rounded-lg transition"
            >
              Submit Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;
