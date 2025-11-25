import React from 'react';
import { Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-20 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
           {/* Illustration Left */}
           <div className="w-full lg:w-1/2 relative">
              <div className="bg-orange-50 rounded-[3rem] p-12 relative z-10">
                 {/* Abstract representation of illustration in design */}
                 <div className="w-full aspect-square relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        {/* Placeholder for vector illustration */}
                        <div className="w-64 h-64 bg-orange-100 rounded-full flex items-center justify-center relative">
                            {/* Represents a traditional Khaima (Tent) shape abstraction */}
                            <div className="absolute bottom-10 w-40 h-32 bg-orange-600 rounded-t-full mx-auto left-0 right-0 clip-path-tent"></div>
                            <div className="absolute top-10 right-10 w-16 h-16 bg-amber-400 rounded-full shadow-lg animate-pulse flex items-center justify-center">
                            </div>
                            <div className="absolute bottom-20 -left-6 w-40 h-10 bg-white rounded-full shadow-lg flex items-center px-4 space-x-2">
                               <div className="w-2 h-2 rounded-full bg-green-500"></div>
                               <div className="text-xs font-bold text-gray-600">Support Online</div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
              {/* Background Blob */}
              <div className="absolute top-0 -left-20 w-full h-full bg-amber-50 rounded-full blur-3xl -z-10 transform scale-110"></div>
           </div>

           {/* Contact Form Right */}
           <div className="w-full lg:w-1/2">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Connect With Us</h2>
                <p className="text-gray-500">
                  Have questions about using Rimal in your region? Want to partner with us in the South? Drop us a message.
                </p>
              </div>

              <form className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm"
                    />
                    <input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm"
                    />
                 </div>
                 <input 
                    type="text" 
                    placeholder="Subject (e.g., Merchant Support)" 
                    className="w-full px-6 py-4 rounded-full bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm"
                  />
                 <textarea 
                    rows={4} 
                    placeholder="Message" 
                    className="w-full px-6 py-4 rounded-3xl bg-gray-50 border border-gray-100 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm resize-none"
                  ></textarea>

                 <button 
                   type="button" 
                   className="bg-gradient-to-r from-orange-600 to-amber-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:opacity-90 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                 >
                    Send Message <Send size={18} />
                 </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;