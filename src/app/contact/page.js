"use client";

import { useState } from "react";
import Image from "next/image";

const contactInfo = [
    { title: "Email", value: "contact@mtnptech.com", icon: "✉️" }
];

const offices = [
    { name: "Office 1", address: "A26 MPSRTC COMPLEX, CITY DEPOT SQUARE, BHOPAL M.P. 462003 IN" },
    { name: "Office 2", address: "SECOND FLOOR, PLOT NO. 194/1 INFRONT OF CANARA BANK, BHADBHADA ROAD, BHOPAL MP 462044 IN" },
];

export default function ContactPage() {
    const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (response.ok) {
                setSubmitted(true);
                setFormData({ name: "", email: "", phone: "", service: "", message: "" });
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                setError(result.error || 'Failed to send message. Please try again.');
            }
        } catch (err) {
            setError('An error occurred. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-24 pb-16 mt-16 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-blue-600 font-medium">Contact Us</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">Get In Touch</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">Have a project in mind? We'd love to hear from you. Let's discuss how we can help.</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
                            <p className="text-gray-600 mb-8">Fill out the form and we'll get back to you within 24 hours.</p>

                            {submitted ? (
                                <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center">
                                    <div className="text-4xl mb-3">✅</div>
                                    <h3 className="font-bold text-lg mb-2">Message Sent!</h3>
                                    <p>Thank you for reaching out. We'll contact you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {error && (
                                        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                                            {error}
                                        </div>
                                    )}

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                required
                                                disabled={loading}
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                                            <input
                                                type="email"
                                                required
                                                disabled={loading}
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                                            <input
                                                type="tel"
                                                disabled={loading}
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                                                placeholder="+91 99999 99999"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Service <span className="text-red-500">*</span></label>
                                            <select
                                                required
                                                disabled={loading}
                                                value={formData.service}
                                                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                                            >
                                                <option value="">Select a service</option>
                                                <option value="Web Development">Web Development</option>
                                                <option value="Mobile App">Mobile App</option>
                                                <option value="Cloud Services">Cloud Services</option>
                                                <option value="AI & ML">AI & ML</option>
                                                <option value="DevOps">DevOps</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message <span className="text-red-500">*</span></label>
                                        <textarea
                                            required
                                            rows={5}
                                            disabled={loading}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                                            placeholder="Tell us about your project..."
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full font-semibold px-6 rounded-lg transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700 py-4 text-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Sending...
                                            </>
                                        ) : (
                                            'Send Message'
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Info */}
                        <div>
                            <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
                                <div className="space-y-4">
                                    {contactInfo.map((info, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">{info.icon}</div>
                                            <div>
                                                <p className="text-sm text-gray-500">{info.title}</p>
                                                <p className="font-medium text-gray-900">{info.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Our Offices</h3>
                                <div className="space-y-6">
                                    {offices.map((office, index) => (
                                        <div key={index} className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">📍</div>
                                            <div>
                                                <p className="font-medium text-gray-900">{office.name}</p>
                                                <p className="text-gray-600 text-sm">{office.address}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
