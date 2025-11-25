import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Nomad',
      price: isYearly ? 120 : 15,
      features: ['Offline Maps Access', 'Basic Souk Listing', 'Community Support', 'Travel Alerts'],
      popular: false
    },
    {
      name: 'Oasis',
      price: isYearly ? 150 : 15,
      features: ['Priority GPS', 'Advanced Storefront', '24/7 Local Support', 'Inventory Management'],
      popular: true
    },
    {
      name: 'Caravan',
      price: isYearly ? 180 : 18,
      features: ['Multi-User Access', 'Cross-City Logistics', 'Finance Dashboard', 'Satellite Sync'],
      popular: false
    },
    {
      name: 'Sultan',
      price: isYearly ? 250 : 25,
      features: ['Enterprise API', 'Dedicated Account Manager', 'Custom Analytics', 'Unlimited Cloud Storage'],
      popular: false
    }
  ];

  return (
    <div className="py-20 bg-white relative">
        {/* Background Decorative Elements */}
       <div className="absolute top-10 left-10 text-orange-200 text-6xl opacity-50">☀</div>
       <div className="absolute top-20 right-20 text-indigo-100 text-6xl opacity-50">☾</div>

      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Plans for Every Journey</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-8">
          From solo travelers to growing enterprises, choose the package that fits your path across the Sahara.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center mb-12">
          <span className={`mr-3 font-medium ${!isYearly ? 'text-gray-900' : 'text-gray-400'}`}>Monthly</span>
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="w-14 h-8 bg-orange-100 rounded-full relative focus:outline-none transition-colors"
          >
            <div className={`w-6 h-6 bg-orange-600 rounded-full absolute top-1 transition-all duration-300 shadow-md ${isYearly ? 'left-7' : 'left-1'}`}></div>
          </button>
          <span className={`ml-3 font-medium ${isYearly ? 'text-gray-900' : 'text-gray-400'}`}>Yearly</span>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-2xl p-8 border transition-all duration-300 relative group hover:-translate-y-2 hover:shadow-xl ${
                plan.popular ? 'border-orange-200 shadow-xl ring-1 ring-orange-100' : 'border-gray-100 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg z-10">
                  Best Value
                </div>
              )}
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{plan.name}</h3>
              
              <div className="flex justify-center items-start mb-6 text-orange-600">
                <span className="text-2xl font-bold mt-1">$</span>
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-400 text-sm mt-4 ml-1">/ {isYearly ? 'Yr' : 'Mo'}</span>
              </div>
              
              <p className="text-gray-500 text-sm mb-8 italic">Grow with the sands</p>

              <ul className="space-y-4 mb-8 text-left">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-sm text-gray-600">
                    <Check size={16} className="text-orange-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-full font-bold text-sm transition-colors ${
                plan.popular 
                  ? 'bg-orange-600 text-white hover:bg-orange-700' 
                  : 'bg-orange-50 text-orange-600 hover:bg-orange-100'
              }`}>
                CHOOSE PLAN
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;