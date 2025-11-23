import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FadeIn from "@/components/FadeIn";
import { Wifi, Camera, Car, Droplets, Sun, Users, Shirt } from "lucide-react";

export const metadata = {
    title: "Facilities & Amenities - Kabbalamma Boys PG",
    description: "Explore our top-notch facilities including high-speed WiFi, washing machine, CCTV security, parking, and solar water heaters.",
};

export default function FacilitiesPage() {
    const facilities = [
        {
            icon: <Wifi className="w-12 h-12 text-primary" />,
            title: "High-Speed WiFi",
            description: "Stay connected with our reliable high-speed internet connection, perfect for students and working professionals."
        },
        {
            icon: <Shirt className="w-12 h-12 text-primary" />,
            title: "Washing Machine",
            description: "Self-service laundry facilities available for all residents to keep your clothes clean and fresh."
        },
        {
            icon: <Camera className="w-12 h-12 text-primary" />,
            title: "24/7 CCTV Security",
            description: "Your safety is our priority. Our premises are monitored 24/7 by CCTV cameras for a secure living environment."
        },
        {
            icon: <Car className="w-12 h-12 text-primary" />,
            title: "Ample Parking",
            description: "Secure parking space available for your two-wheelers and cars within the premises."
        },
        {
            icon: <Droplets className="w-12 h-12 text-primary" />,
            title: "Hot Water",
            description: "24/7 hot water supply in all bathrooms for your comfort and convenience."
        },
        {
            icon: <Sun className="w-12 h-12 text-primary" />,
            title: "Solar Power",
            description: "Eco-friendly solar water heaters ensure you have hot water while being environmentally conscious."
        }
    ];

    const roomTypes = [1, 2, 3, 4, 5, 6];

    return (
        <main className="min-h-screen flex flex-col bg-light-gray">
            <Navbar />

            <div className="bg-primary text-white py-16 text-center">
                <FadeIn>
                    <h1 className="text-4xl font-bold mb-4">PG Facilities & Amenities</h1>
                    <p className="text-xl opacity-90">Everything you need for comfortable living</p>
                </FadeIn>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {facilities.map((facility, index) => (
                        <FadeIn key={index} delay={index * 0.1} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
                            <div className="bg-blue-50 p-4 rounded-full mb-6">
                                {facility.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-neutral">{facility.title}</h3>
                            <p className="text-gray-600">{facility.description}</p>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn>
                    <h2 className="text-3xl font-bold text-neutral text-center mb-12">Room Options</h2>
                </FadeIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {roomTypes.map((sharing, index) => (
                        <FadeIn key={sharing} delay={index * 0.1} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-transparent hover:border-primary group">
                            <div className="h-48 bg-gray-200 relative">
                                {/* Placeholder for room image */}
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-100">
                                    <Users className="w-16 h-16 opacity-20" />
                                    <span className="ml-2 font-semibold">Photo Coming Soon</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-xl font-bold text-neutral">{sharing} Sharing Room</h3>
                                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">Available</span>
                                </div>
                                <ul className="space-y-2 mb-6 text-gray-600 text-sm">
                                    <li className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Individual Cupboard</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Attached Bathroom</li>
                                    <li className="flex items-center"><span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Daily Cleaning</li>
                                </ul>
                                <a
                                    href="https://wa.me/919880972626?text=Hi, I'm interested in room pricing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white py-2 rounded-md font-semibold transition-colors"
                                >
                                    Contact for Pricing
                                </a>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>

            <Footer />
            <WhatsAppButton />
        </main>
    );
}
