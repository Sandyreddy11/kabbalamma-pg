import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FadeIn from "@/components/FadeIn";
import { Clock, Drumstick, ChefHat, Map, Heart, Leaf } from "lucide-react";

export const metadata = {
    title: "Food Menu - Kabbalamma Boys PG",
    description: "Nutritious and hygienic meals served 3 times a day. We offer both North and South Indian cuisine with weekly non-veg specials.",
};

export default function FoodMenuPage() {
    const features = [
        {
            icon: <Clock className="w-10 h-10 text-accent" />,
            title: "3 Meals Daily",
            description: "Breakfast, Lunch, and Dinner served every day."
        },
        {
            icon: <Drumstick className="w-10 h-10 text-accent" />,
            title: "Weekly Non-Veg",
            description: "Special non-vegetarian dishes and eggs served once a week."
        },
        {
            icon: <ChefHat className="w-10 h-10 text-accent" />,
            title: "Hygienic Kitchen",
            description: "Food prepared in a clean and sanitized environment."
        },
        {
            icon: <Map className="w-10 h-10 text-accent" />,
            title: "Pan-India Cuisine",
            description: "Dishes suitable for people from all parts of India."
        },
        {
            icon: <Heart className="w-10 h-10 text-accent" />,
            title: "Healthy & Nutritious",
            description: "Balanced meals to keep you healthy and energetic."
        },
        {
            icon: <Leaf className="w-10 h-10 text-accent" />,
            title: "Vegetarian Options",
            description: "Delicious vegetarian options available for every meal."
        }
    ];

    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <div className="bg-secondary text-white py-16 text-center">
                <FadeIn>
                    <h1 className="text-4xl font-bold mb-4">Food & Dining</h1>
                    <p className="text-xl opacity-90">Nutritious Meals, Three Times Daily</p>
                </FadeIn>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Banner Section */}
                <FadeIn className="bg-orange-50 border-l-4 border-secondary p-8 mb-16 rounded-r-lg">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="mb-4 md:mb-0">
                            <h2 className="text-2xl font-bold text-neutral mb-2">Detailed Menu Coming Soon!</h2>
                            <p className="text-gray-600">We are currently updating our weekly menu card.</p>
                        </div>
                        <a
                            href="https://wa.me/919880972626?text=Hi, can you share the food menu?"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-secondary text-white px-6 py-2 rounded-md font-semibold hover:bg-orange-600 transition-colors"
                        >
                            Ask for Menu
                        </a>
                    </div>
                </FadeIn>

                {/* Content Section */}
                <FadeIn delay={0.2} className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl font-bold text-neutral mb-6">Home-Cooked Style Food</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        At Kabbalamma Boys PG, we serve wholesome, home-cooked meals three times a day.
                        Our menu features healthy food prepared with hygiene in the kitchen, suitable for
                        people from all parts of India. We serve non-vegetarian dishes and eggs once a week,
                        ensuring variety and nutrition in every meal.
                    </p>
                </FadeIn>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FadeIn key={index} delay={0.3 + (index * 0.1)} className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-start">
                            <div className="bg-green-50 p-3 rounded-lg mr-4 flex-shrink-0">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-neutral mb-2">{feature.title}</h3>
                                <p className="text-gray-600 text-sm">{feature.description}</p>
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
