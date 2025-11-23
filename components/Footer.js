import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-neutral text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Column 1: About */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Kabbalamma Boys PG</h3>
                        <p className="text-gray-300 mb-4">
                            Your home away from home in Bangalore. Affordable, clean, and safe accommodation for students and professionals.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-300 hover:text-secondary transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/facilities" className="text-gray-300 hover:text-secondary transition-colors">
                                    Facilities
                                </Link>
                            </li>
                            <li>
                                <Link href="/food-menu" className="text-gray-300 hover:text-secondary transition-colors">
                                    Food Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-300 hover:text-secondary transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-secondary mr-2 mt-1 flex-shrink-0" />
                                <span className="text-gray-300">
                                    #18, 3rd Cross, Maruthinagar,<br />
                                    Chandralayout, Bangalore 560072
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                                <div className="flex flex-col">
                                    <a href="tel:9880972626" className="text-gray-300 hover:text-secondary transition-colors">
                                        9880972626
                                    </a>
                                    <a href="tel:9113668982" className="text-gray-300 hover:text-secondary transition-colors">
                                        9113668982
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Kabbalamma Boys PG. All rights reserved.</p>
                    <p className="mt-2">Best PG in Chandralayout, Bangalore</p>
                </div>
            </div>
        </footer>
    );
}
