import React from 'react';
import { Map, ShoppingBag, Radio } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      id: 1,
      title: 'Offline Desert Maps',
      description: 'Navigate the vast dunes confidently. Our high-precision GPS works without signal from Tan-Tan to Lagouira.',
      icon: Map,
      color: 'bg-orange-50 text-orange-600'
    },
    {
      id: 2,
      title: 'Digital Souk',
      description: 'Buy and sell authentic Sahrawi crafts, Melhfa, Daraa, and dates directly from local artisans.',
      icon: ShoppingBag,
      color: 'bg-amber-50 text-amber-600'
    },
    {
      id: 3,
      title: 'Hassani Culture',
      description: 'Stream local poetry, music, and news. Stay connected to the heritage of the region wherever you go.',
      icon: Radio,
      color: 'bg-indigo-50 text-indigo-600'
    }
  ];

  return (
    <div className="py-20 bg-white relative">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tailored for the Sahara</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Rimal isn't just an app; it's a lifeline designed for the unique geography and culture of the Moroccan South.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
           {/* Connecting Line (Desktop Only) */}
           <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-orange-100 -z-10 transform -translate-y-12"></div>

           {features.map((feature) => (
             <div key={feature.id} className="flex flex-col items-center bg-white p-6 rounded-2xl transition-transform hover:-translate-y-2 border border-transparent hover:border-orange-100 hover:shadow-lg">
                <div className="h-48 w-full flex items-center justify-center mb-6 bg-white rounded-xl relative">
                  {/* Mocking the phone illustration with icons */}
                  <div className={`w-20 h-36 border-4 border-gray-800 rounded-2xl flex items-center justify-center relative bg-white`}>
                     <div className="absolute top-2 w-8 h-1 bg-gray-800 rounded-full"></div>
                     <feature.icon className={`w-8 h-8 ${feature.color.split(' ')[1]}`} />
                     {/* Decorative Elements */}
                     <div className={`absolute -right-6 top-10 w-8 h-8 rounded-full ${feature.color} opacity-20 animate-bounce`}></div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>

                <div className="w-10 h-10 rounded-full bg-white border-2 border-orange-100 shadow-sm flex items-center justify-center text-orange-600 font-bold">
                  {feature.id}
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Features;