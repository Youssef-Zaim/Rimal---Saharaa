import React from 'react';
import { Play, MapPin } from 'lucide-react';
import image1 from '../images/1.jpg';
import image2 from '../images/2.jpg';
import image3 from '../images/3.jpg';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen pt-24 md:pt-32 pb-20 flex items-center overflow-hidden">
      {/* Background Shapes - Desert Sunset Theme */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-orange-100 to-transparent -z-10 rounded-bl-[50%]" />
      <div className="absolute top-0 right-[-10%] w-[50%] h-[80%] bg-gradient-to-b from-orange-600/10 to-indigo-900/5 rounded-bl-[100%] rounded-tl-[50%] -z-10 blur-3xl" />
      
      {/* Abstract Dune Shape */}
      <div className="absolute top-0 right-0 w-[600px] h-[700px] bg-gradient-to-br from-orange-500 to-amber-700 rounded-bl-[200px] opacity-90 -z-20 transform translate-x-1/4 -translate-y-1/4" style={{ borderRadius: '40% 0 0 60%'}}></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="w-full md:w-1/2 mb-12 md:mb-0 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-orange-50 px-4 py-1.5 rounded-full border border-orange-100">
              <span className="bg-orange-600 text-white text-xs font-bold px-2 py-0.5 rounded">#1 in Morocco</span>
              <span className="text-orange-800 text-sm font-medium">Guelmim • Laayoune • Dakhla</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900">
              The Digital Heart of <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">The Sahara</span>
            </h1>
            
            <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
              Connecting the Southern Provinces like never before. From the gateway of Guelmim to the pearls of Dakhla, Rimal empowers local commerce, tourism, and community.
            </p>
            
            <div className="flex items-center space-x-4 pt-4">
              <button className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:opacity-90 transition-all transform hover:-translate-y-1">
                Explore Rimal
              </button>
              
              <button className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-orange-200 text-orange-600 hover:bg-orange-50 transition-colors">
                 <Play size={20} fill="currentColor" />
              </button>
            </div>
          </div>

          {/* Hero Image / Phone Mockup */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
            <div className="relative w-[300px] h-[600px] bg-white rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden transform rotate-[-6deg] hover:rotate-0 transition-all duration-500">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-20"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-gray-50 flex flex-col relative">
                {/* Header inside phone */}
                <div className="h-44 bg-gradient-to-br from-indigo-900 to-indigo-800 p-6 pt-12 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500 rounded-full blur-2xl opacity-20"></div>
                  <div className="flex justify-between items-center mb-6">
                     <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-orange-400"/>
                        <span className="text-sm font-medium">Dakhla, Morocco</span>
                     </div>
                     <div className="w-8 h-8 rounded-full bg-indigo-700 border border-indigo-500 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Profile" className="w-full h-full object-cover" />
                     </div>
                  </div>
                  <h3 className="text-2xl font-bold">Salam, Karim</h3>
                  <p className="text-indigo-200 text-sm">Discover the magic of the desert.</p>
                </div>
                
                {/* Body inside phone */}
                <div className="flex-1 p-4 space-y-4 -mt-6 relative z-10">
                   {/* Card 1 */}
                   <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                      <div>
                        <p className="text-xs text-gray-400">Rimal Wallet</p>
                        <p className="text-xl font-bold text-gray-800">12,450 <span className="text-xs font-normal">MAD</span></p>
                      </div>
                      <span className="text-orange-600 text-xs font-bold bg-orange-50 px-2 py-1 rounded">Souk Balance</span>
                   </div>

                   {/* Card 2 */}
                   <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                       <p className="text-sm font-bold text-gray-800 mb-3">Popular Destinations</p>
                       <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
                          {/* Merzouga */}
                          <div className="flex-shrink-0 w-24 h-24 bg-orange-100 rounded-lg flex flex-col items-center justify-center text-center p-0 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                             <img src={image1} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" alt="Merzouga Dunes" />
                             <span className="relative z-20 text-white text-xs font-bold mt-auto pb-2">Merzouga</span>
                          </div>
                          
                          {/* Dakhla */}
                          <div className="flex-shrink-0 w-24 h-24 bg-blue-100 rounded-lg flex flex-col items-center justify-center text-center p-0 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                             <img src={image2} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" alt="Dakhla Lagoon" />
                             <span className="relative z-20 text-white text-xs font-bold mt-auto pb-2">Dakhla</span>
                          </div>
                          
                          {/* Guelmim */}
                           <div className="flex-shrink-0 w-24 h-24 bg-amber-100 rounded-lg flex flex-col items-center justify-center text-center p-0 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                             <img src={image3} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" alt="Guelmim Gateway" />
                             <span className="relative z-20 text-white text-xs font-bold mt-auto pb-2">Guelmim</span>
                          </div>

                          {/* Laayoune */}
                           <div className="flex-shrink-0 w-24 h-24 bg-amber-100 rounded-lg flex flex-col items-center justify-center text-center p-0 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                             <img src={image1} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" alt="Laayoune City" />
                             <span className="relative z-20 text-white text-xs font-bold mt-auto pb-2">Laayoune</span>
                          </div>
                       </div>
                   </div>
                   
                   {/* Card 3 */}
                   <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-lg">
                          🐪
                       </div>
                       <div>
                          <p className="text-sm font-bold text-gray-800">Desert Tour</p>
                          <p className="text-xs text-gray-400">Tomorrow • 09:00 AM</p>
                       </div>
                   </div>
                </div>

                {/* Bottom Nav inside phone */}
                <div className="h-16 bg-white border-t flex justify-around items-center px-4">
                   <div className="w-6 h-6 rounded bg-orange-600"></div>
                   <div className="w-6 h-6 rounded bg-gray-200"></div>
                   <div className="w-6 h-6 rounded bg-gray-200"></div>
                   <div className="w-6 h-6 rounded bg-gray-200"></div>
                </div>
              </div>
            </div>
            
            {/* Decorative circles behind phone */}
            <div className="absolute top-1/3 right-10 w-32 h-32 bg-amber-300 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="absolute bottom-10 left-0 w-40 h-40 bg-orange-500 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;