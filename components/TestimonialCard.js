import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ name, text, rating = 5 }) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md relative">
            <Quote className="absolute top-6 right-6 text-orange-100 w-12 h-12 -z-0" />
            <div className="relative z-10">
                <div className="flex mb-4">
                    {[...Array(rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{text}"</p>
                <div className="font-bold text-gray-900">{name}</div>
            </div>
        </div>
    );
}
