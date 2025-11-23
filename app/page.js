import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TestimonialCard from "@/components/TestimonialCard";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { Wifi, Utensils, MapPin, ShieldCheck, Home, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-[70vh] flex items-center justify-center text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>

        <FadeIn className="relative z-10 px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Kabbalamma Boys PG</h1>
          <p className="text-xl md:text-2xl mb-8">Your Home Away From Home in Bangalore</p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <Link
              href="/contact"
              className="bg-secondary hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/919880972626?text=Hi, I'm interested in Kabbalamma Boys PG"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors"
            >
              WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base font-medium">
            <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">1-6 Sharing</span>
            <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">3 Meals Daily</span>
            <span className="bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">24/7 Security</span>
          </div>
        </FadeIn>
      </section>

      {/* Information Section */}
      <section className="py-16 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl font-bold text-neutral mb-6">About Kabbalamma Boys PG</h2>
              <p className="text-gray-600 mb-6 text-lg">
                Located in the heart of Chandralayout, we provide comfortable and affordable accommodation for students and working professionals. Our PG is designed to feel like a home, with all the amenities you need for a hassle-free stay.
              </p>

              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <h3 className="font-semibold text-lg mb-3">Sharing Options</h3>
                <div className="flex flex-wrap gap-3">
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <span key={num} className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold">
                      {num}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2 text-primary" />
                <span>#18, 3rd Cross, Maruthinagar, Chandralayout</span>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FadeIn delay={0.1} className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <Wifi className="w-10 h-10 text-primary mb-3" />
                <h3 className="font-semibold mb-1">WiFi & Amenities</h3>
                <p className="text-sm text-gray-500">High-speed internet & modern facilities</p>
              </FadeIn>
              <FadeIn delay={0.2} className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <Utensils className="w-10 h-10 text-primary mb-3" />
                <h3 className="font-semibold mb-1">Nutritious Food</h3>
                <p className="text-sm text-gray-500">3 times daily, hygienic & tasty</p>
              </FadeIn>
              <FadeIn delay={0.3} className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <MapPin className="w-10 h-10 text-primary mb-3" />
                <h3 className="font-semibold mb-1">Prime Location</h3>
                <p className="text-sm text-gray-500">Accessible to bus stops & metro</p>
              </FadeIn>
              <FadeIn delay={0.4} className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
                <ShieldCheck className="w-10 h-10 text-primary mb-3" />
                <h3 className="font-semibold mb-1">24/7 Security</h3>
                <p className="text-sm text-gray-500">CCTV surveillance & secure entry</p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Our Priority Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold text-neutral text-center mb-12">Our Three Priorities</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1} className="bg-white border border-gray-100 p-8 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Home className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Good Facilities</h3>
              <p className="text-gray-600">
                We ensure all rooms are well-ventilated, clean, and equipped with necessary furniture for a comfortable stay.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-white border border-gray-100 p-8 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Utensils className="w-10 h-10 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Healthy Food</h3>
              <p className="text-gray-600">
                Home-cooked style meals prepared with hygiene. We serve variety to keep you healthy and happy.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="bg-white border border-gray-100 p-8 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Neat Maintenance</h3>
              <p className="text-gray-600">
                Daily cleaning of common areas and regular maintenance of all facilities to ensure a pleasant environment.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold text-neutral text-center mb-12">What Our Residents Say</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn delay={0.1}>
              <TestimonialCard
                name="Abhishek D R Kalajji"
                text="The food quality at Kabbalamma PG is exceptional, and the rooms are always clean. The management is very responsive and ensures all facilities are well-maintained. Highly recommended for anyone looking for a comfortable stay."
                rating={5}
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <TestimonialCard
                name="Manoj"
                text="I've been staying here for over a year and it truly feels like home. The WiFi is reliable, the location is convenient, and the homely food makes all the difference. Great value for money!"
                rating={5}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white text-center">
        <FadeIn className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make This Your Home?</h2>
          <p className="text-xl opacity-90 mb-8">Contact us today for room availability and pricing.</p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:9880972626"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-md font-bold text-lg transition-colors"
            >
              Call Now
            </a>
            <a
              href="https://wa.me/919880972626?text=Hi, I'm interested in Kabbalamma Boys PG"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-md font-bold text-lg transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </FadeIn>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
