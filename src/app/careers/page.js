"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const benefits = [
    { title: "Competitive Salary", description: "Industry-leading compensation packages with performance bonuses", icon: "💰" },
    { title: "Latest Technology", description: "Access to cutting-edge tools and modern equipment", icon: "💻" },
    { title: "Flexible Hours", description: "Work-life balance with flexible working arrangements", icon: "⏰" },
    { title: "Remote Options", description: "Hybrid work model with remote working flexibility", icon: "🏠" },
    { title: "Learning Budget", description: "Annual budget for courses, certifications, and conferences", icon: "📚" },
    { title: "Team Events", description: "Regular team outings, celebrations, and fun activities", icon: "🎉" },
];

const culture = [
    { title: "Innovation First", description: "We encourage experimentation and embrace new technologies" },
    { title: "Collaborative Environment", description: "Work alongside talented professionals who support each other" },
    { title: "Growth Opportunities", description: "Clear career paths and mentorship programs for advancement" },
    { title: "Work-Life Balance", description: "We believe happy employees create the best solutions" },
];

export default function CareersPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        position: ''
    });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            if (selectedFile.type !== 'application/pdf') {
                setMessage({ type: 'error', text: 'Please upload a PDF file only.' });
                setFile(null);
                e.target.value = '';
                return;
            }
            if (selectedFile.size > 5 * 1024 * 1024) {
                setMessage({ type: 'error', text: 'File size must be less than 5MB.' });
                setFile(null);
                e.target.value = '';
                return;
            }
            setFile(selectedFile);
            setMessage({ type: '', text: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        if (!file) {
            setMessage({ type: 'error', text: 'Please upload your resume.' });
            setLoading(false);
            return;
        }

        try {
            const data = new FormData();
            data.append('resume', file);
            data.append('name', formData.name);
            data.append('email', formData.email);
            data.append('phone', formData.phone);
            data.append('position', formData.position);

            const response = await fetch('/api/upload-resume', {
                method: 'POST',
                body: data,
            });

            const result = await response.json();

            if (response.ok) {
                setMessage({ type: 'success', text: result.message });
                setFormData({ name: '', email: '', phone: '', position: '' });
                setFile(null);
                document.getElementById('resume-form').reset();
            } else {
                setMessage({ type: 'error', text: result.error || 'Failed to submit resume.' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-24 pb-16 mt-16 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-blue-600 font-semibold">CAREERS</span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-2 mb-6">Join Our Team of Innovators</h1>
                            <p className="text-xl text-gray-600 leading-relaxed mb-8">
                                We're always looking for talented individuals who are passionate about technology and want to make an impact. Be part of a team that's shaping the future of digital solutions.
                            </p>
                        </div>
                        <div>
                            <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop" alt="Team collaboration" width={700} height={500} className="rounded-2xl shadow-xl" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Join Us */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold">WHY JOIN US</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Benefits & Perks</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We take care of our team with comprehensive benefits and a supportive work environment.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                                <div className="text-4xl mb-4">{benefit.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Culture */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <Image src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=500&fit=crop" alt="Office culture" width={600} height={500} className="rounded-2xl shadow-xl" />
                        </div>
                        <div>
                            <span className="text-blue-600 font-semibold">OUR CULTURE</span>
                            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">What It's Like to Work Here</h2>
                            <div className="space-y-6">
                                {culture.map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{item.title}</h3>
                                            <p className="text-gray-600">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section id="openings" className="section-padding bg-gray-50">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-blue-600 font-semibold">OPPORTUNITIES</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Current Openings</h2>
                    </div>

                    {/* No Job Postings Message */}
                    <div className="bg-white p-12 md:p-16 rounded-3xl shadow-lg border-2 border-gray-100 text-center">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">No Active Job Postings</h3>
                        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                            We don't have any open positions at the moment, but we're always excited to connect with talented individuals who are passionate about technology and innovation.
                        </p>
                        <div className="bg-blue-50 p-8 rounded-2xl mb-8">
                            <h4 className="text-xl font-bold text-gray-900 mb-3">Interested in Future Opportunities?</h4>
                            <p className="text-gray-600 mb-6">
                                Send us your resume and we'll keep it on file. When a position opens up that matches your skills, we'll reach out to you.
                            </p>

                            {/* Resume Upload Form */}
                            <form id="resume-form" onSubmit={handleSubmit} className="bg-white p-6 rounded-xl space-y-4">
                                {message.text && (
                                    <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                                        {message.text}
                                    </div>
                                )}

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">Position of Interest</label>
                                        <input
                                            type="text"
                                            id="position"
                                            name="position"
                                            value={formData.position}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Full Stack Developer"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-1">Resume (PDF only, max 5MB) *</label>
                                    <input
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        accept=".pdf"
                                        required
                                        onChange={handleFileChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                    />
                                    {file && (
                                        <p className="mt-2 text-sm text-green-600">✓ {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Submit Resume
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
                    <p className="text-blue-100 text-xl mb-8">Join a team that values innovation, collaboration, and growth. Let's build something amazing together.</p>
                    <a href="mailto:contact@mtnptech.com" className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2 text-lg">
                        Get In Touch
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </a>
                </div>
            </section>
        </div>
    );
}
