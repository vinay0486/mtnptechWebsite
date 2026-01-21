import Link from "next/link";
import Image from "next/image";

export const metadata = {
    title: "About Us",
    description: "Learn about Micro Technologies - Your trusted IT solutions partner in Bhopal since 2002.",
    openGraph: {
        title: "About Us | Micro Technologies",
        description: "Learn about Micro Technologies - Your trusted IT solutions partner in Bhopal since 2002.",
        url: "https://mtnptech.com/about",
    },
};

const values = [
    { title: "Innovation", description: "We stay at the forefront of technology, constantly exploring new solutions to solve complex challenges.", icon: "💡" },
    { title: "Quality", description: "We deliver excellence in every project with rigorous testing and attention to detail.", icon: "⭐" },
    { title: "Collaboration", description: "We work closely with clients as partners, ensuring transparent communication throughout.", icon: "🤝" },
    { title: "Integrity", description: "We maintain the highest ethical standards in all our business relationships.", icon: "🛡️" },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="pt-24 pb-16 mt-16 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="text-blue-600 font-semibold">ABOUT US</span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mt-2 mb-6">We Build Technology That Matters</h1>
                        <p className="text-xl text-gray-600 leading-relaxed">A team of passionate technologists dedicated to transforming businesses through innovative software solutions since 2002.</p>
                    </div>
                </div>
            </section>
            {/* Story Section */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-blue-600 font-semibold">OUR STORY</span>
                            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">From Bhopal to the World</h2>
                            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                                Founded in 2002, Micro Technologies started as a small IT consulting firm with a big vision – to transform businesses through technology. Based in the heart of Bhopal, we set out to bridge the gap between complex technology and practical business solutions.
                            </p>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Over the years, we’ve grown from a small founding team into a diverse group of professionals, serving clients across India and beyond. Our journey has been marked by continuous learning, adaptation to emerging technologies, and an unwavering commitment to client success.
                            </p>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Today, we specialize in web development, mobile applications, cloud services, DevOps, AI/ML, and IoT solutions. We’ve delivered a wide range of projects and built lasting relationships with clients who trust us with their technology needs.
                            </p>
                        </div>
                        <div className="relative">
                            <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&h=500&fit=crop" alt="Team working together" width={700} height={500} className="rounded-2xl shadow-xl" />
                            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-2xl -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-10 rounded-2xl">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-blue-100 leading-relaxed">To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage. We believe in making complex technology accessible and practical for organizations of all sizes.</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white p-10 rounded-2xl">
                            <div className="text-4xl mb-4">👁️</div>
                            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-gray-300 leading-relaxed">To be the leading technology partner that transforms how businesses operate, innovate, and succeed in the digital age through personalized solutions and exceptional service.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-blue-600 font-semibold">OUR VALUES</span>
                        <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">What Drives Us</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">{value.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-blue-600">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Work With Us?</h2>
                    <p className="text-blue-100 text-xl mb-8">Let's discuss how we can help transform your business.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact" className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
                            Contact Us <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                        <Link href="/careers" className="border-2 border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                            Join Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
