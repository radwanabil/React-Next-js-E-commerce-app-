import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | E-commerce Store - Our Story & Mission',
  description: 'Learn about our e-commerce store mission, values, and commitment to quality. Founded in 2024, we provide high-quality products with exceptional customer service and fast shipping.',
  keywords: 'about us, our story, mission, values, ecommerce store, quality products, customer service',
  robots: 'index, follow',
  authors: [{ name: 'E-commerce Store' }],
  openGraph: {
    title: 'About Us | E-commerce Store - Our Story & Mission',
    description: 'Learn about our e-commerce store mission, values, and commitment to quality.',
    type: 'website',
    url: 'https://ecommerce-store.com/about-us',
    siteName: 'E-commerce Store',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | E-commerce Store',
    description: 'Learn about our mission and values',
    creator: '@ecommercestore',
  },
  alternates: {
    canonical: 'https://ecommerce-store.com/about-us',
  },
};

export default function AboutUs() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">About Us</h1>
        <p className="text-gray-600">Discover our story and what drives us</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to provide the highest quality products at competitive prices, 
            delivered with exceptional customer service. We believe in making online shopping 
            an easy, enjoyable, and secure experience for everyone.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Founded in 2024, our e-commerce store started as a small passion project and 
            has grown into a trusted online destination. We carefully curate our collection 
            to ensure that every item meets our strict standards for quality and design.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3 text-gray-800">Why Choose Us?</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2 leading-relaxed">
            <li>High-quality products curated by experts</li>
            <li>Fast and reliable shipping</li>
            <li>24/7 dedicated customer support</li>
            <li>Secure and seamless checkout process</li>
          </ul>
        </section>
      </div>
    </main>
  );
}