import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Kabbalamma Boys PG - Best PG near Chandralayout, Bangalore | 1-6 Sharing",
  description: "Affordable boys PG in Maruthinagar, Chandralayout with WiFi, food, parking, CCTV. 1-6 sharing rooms available. Call 9880972626",
  keywords: "Best PG in Bangalore, Boys PG near Chandralayout, PG in Maruthinagar, Affordable PG Bangalore, Boys hostel Chandralayout, PG with food in Bangalore, Best boys PG Bangalore, PG near Chandralayout Bangalore, Sharing PG Bangalore, Boys accommodation Bangalore",
  openGraph: {
    title: "Kabbalamma Boys PG - Best PG near Chandralayout",
    description: "Affordable boys PG in Maruthinagar, Chandralayout with WiFi, food, parking, CCTV.",
    url: "https://kabbalamma-pg.vercel.app",
    siteName: "Kabbalamma Boys PG",
    images: [
      {
        url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kabbalamma Boys PG - Best PG near Chandralayout",
    description: "Affordable boys PG in Maruthinagar, Chandralayout with WiFi, food, parking, CCTV.",
    images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Hostel",
              "name": "Kabbalamma Boys PG",
              "image": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
              "description": "Affordable boys PG in Maruthinagar, Chandralayout with WiFi, food, parking, CCTV. 1-6 sharing rooms available.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "#18, 3rd Cross, Maruthinagar",
                "addressLocality": "Chandralayout, Bangalore",
                "postalCode": "560072",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 12.971619,
                "longitude": 77.512613
              },
              "telephone": "+919880972626",
              "priceRange": "₹5000 - ₹10000",
              "amenityFeature": [
                { "@type": "LocationFeatureSpecification", "name": "WiFi", "value": "True" },
                { "@type": "LocationFeatureSpecification", "name": "Washing Machine", "value": "True" },
                { "@type": "LocationFeatureSpecification", "name": "CCTV", "value": "True" }
              ]
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
