import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Karim El Idrissi',
      role: 'Tour Operator, Merzouga',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
      text: 'Rimal has transformed how I manage my desert bivouac bookings. The offline mode is a lifesaver when I am deep in the dunes with tourists.'
    },
    {
      name: 'Fatima Mint Ahmed',
      role: 'Artisan, Laayoune',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=150',
      text: 'Selling my hand-woven rugs and Melhfas through the Digital Souk has opened doors to customers from Casablanca to Paris. Shukran Rimal!'
    },
    {
      name: 'Omar Dakhli',
      role: 'Fisheries Manager, Dakhla',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      text: 'Logistics in the south can be tricky. This app connects me instantly with transporters and suppliers. It is essential for modern Saharan business.'
    }
  ];

  return (
    <div className="py-20 bg-orange-50/20 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gradient-to-l from-orange-400 to-amber-300 rounded-full opacity-10 blur-3xl -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Community Stories</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
             Trusted by thousands of locals, entrepreneurs, and travelers across the Southern Provinces.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {testimonials.map((t, i) => (
             <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex-1 relative hover:shadow-lg transition-shadow">
                <Quote className="absolute top-8 right-8 text-orange-100 w-10 h-10" />
                <div className="flex items-center mb-6">
                  <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-orange-200" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-xs text-orange-600 uppercase font-medium">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{t.text}"
                </p>
             </div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 space-x-2">
           <span className="w-3 h-3 rounded-full bg-orange-600 cursor-pointer"></span>
           <span className="w-3 h-3 rounded-full bg-orange-200 cursor-pointer hover:bg-orange-400"></span>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;