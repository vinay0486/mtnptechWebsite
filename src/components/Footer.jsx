import Link from "next/link";
import Image from "next/image";
export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="rounded-lg flex items-center justify-center">
                                <span className=""><Image src="/micro-technologies-logo.png" alt="Micro Technologies Logo" width={50} height={25} /></span>
                            </div>
                            <span className="font-bold text-xl">Micro <span className="text-blue-400">Technologies</span></span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your trusted partner for innovative IT solutions. Transforming businesses through technology.
                        </p>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold mb-4">Services</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Web Development</Link></li>
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Mobile Apps</Link></li>
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">Cloud Services</Link></li>
                            <li><Link href="/services" className="hover:text-blue-400 transition-colors">AI & ML</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                            <li><Link href="/careers" className="hover:text-blue-400 transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>contact@mtnptech.com</li>
                            {/* <li>+91 98765 43210</li> */}
                            <li>Office 1: 1A26 MPSRTC COMPLEX, CITY DEPOT SQUARE, BHOPAL M.P. 462003 IN</li>
                            <li>Office 2: SECOND FLOOR, PLOT NO. 194/1 INFRONT OF CANARA BANK, BHADBHADA ROAD, BHOPAL MP 462044 IN</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t borde-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
                    © {new Date().getFullYear()} Micro Technologies. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
