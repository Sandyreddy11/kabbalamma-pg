import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FadeIn from "@/components/FadeIn";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata = {
    title: "Contact Us - Kabbalamma Boys PG",
    description: "Get in touch with Kabbalamma Boys PG. Call us at 9880972626 or visit us at Maruthinagar, Chandralayout, Bangalore.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <div className="bg-neutral text-white py-16 text-center">
                <FadeIn>
                    <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
                    <p className="text-xl opacity-90">We'd love to hear from you</p>
                </FadeIn>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-neutral mb-8">Contact Information</h2>

                        <div className="space-y-8">
                            <div className="flex items-start">
                                <div className="bg-blue-50 p-4 rounded-full mr-6">
                                    <MapPin className="w-8 h-8 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-neutral mb-2">Our Location</h3>
                                    <p className="text-gray-600 text-lg">
                                        #18, 3rd Cross, Maruthinagar,<br />
                                        Chandralayout, Bangalore 560072
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-orange-50 p-4 rounded-full mr-6">
                                    <Phone className="w-8 h-8 text-secondary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-neutral mb-2">Phone Numbers</h3>
                                    <div className="flex flex-col space-y-2">
                                        <a href="tel:9880972626" className="text-gray-600 text-lg hover:text-primary transition-colors">
                                            +91 9880972626
                                        </a>
                                        <a href="tel:9113668982" className="text-gray-600 text-lg hover:text-primary transition-colors">
                                            +91 9113668982
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <div className="bg-green-50 p-4 rounded-full mr-6">
                                    <Mail className="w-8 h-8 text-accent" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-neutral mb-2">WhatsApp</h3>
                                    <p className="text-gray-600 text-lg mb-4">
                                        Chat with us directly for quick queries and room photos.
                                    </p>
                                    <a
                                        href="https://wa.me/919880972626?text=Hi, I'm interested in Kabbalamma Boys PG"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block bg-green-500 text-white px-6 py-3 rounded-md font-bold hover:bg-green-600 transition-colors"
                                    >
                                        Chat on WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Map */}
                    <FadeIn delay={0.2} className="h-[400px] lg:h-auto bg-gray-200 rounded-xl overflow-hidden shadow-md">
                        <iframe
                            src="https://maps.google.com/maps?q=40%2F179%2F3349%2C%20Nagarabhavi%20Main%20Rd%2C%20near%20ICICI%20Bank%20ATM%2C%202nd%20Block%2C%20Maruthi%20Nagar%2C%20Attiguppe%2C%20Bengaluru%2C%20Karnataka%20560072&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Kabbalamma PG Location"
                        ></iframe>
                    </FadeIn>
                </div>
            </div>

            <Footer />
            <WhatsAppButton />
        </main>
    );
}
