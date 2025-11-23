"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-[70px] items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold text-primary">
                            Kabbalamma PG
                        </Link>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link href="/" className="text-gray-700 hover:text-primary transition-colors font-medium">Home</Link>
                        <Link href="/facilities" className="text-gray-700 hover:text-primary transition-colors font-medium">Facilities</Link>
                        <Link href="/food-menu" className="text-gray-700 hover:text-primary transition-colors font-medium">Food Menu</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-primary transition-colors font-medium">Contact</Link>
                        <a
                            href="https://wa.me/919880972626?text=Hi, I'm interested in Kabbalamma Boys PG"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-accent text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors font-medium"
                        >
                            WhatsApp
                        </a>
                    </div>
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-primary focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link
                            href="/"
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/facilities"
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Facilities
                        </Link>
                        <Link
                            href="/food-menu"
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Food Menu
                        </Link>
                        <Link
                            href="/contact"
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Contact
                        </Link>
                        <a
                            href="https://wa.me/919880972626?text=Hi, I'm interested in Kabbalamma Boys PG"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block px-3 py-2 rounded-md text-base font-medium text-accent hover:text-green-600 hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            WhatsApp Us
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
