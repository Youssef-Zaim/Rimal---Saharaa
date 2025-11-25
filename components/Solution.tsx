import React from 'react';
import { CheckCircle, TrendingUp, Users, Package, ArrowUpRight } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <div className="py-20 bg-orange-50/30 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Phone Mockup Left */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start relative">
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/50 rounded-full blur-3xl"></div>
            
            <div className="relative w-[280px] h-[560px] bg-white rounded-[2.5rem] border-8 border-gray-900 shadow-2xl overflow-hidden transform rotate-[15deg] md:rotate-12 translate-x-10 md:translate-x-0">
               {/* Screen Header */}
               <div className="h-32 bg-orange-600 p-6 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-20"></div>
                  <div className="relative z-10 text-white">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-orange-100 text-xs font-medium bg-orange-700/50 px-2 py-1 rounded">Business Account</span>
                        <div className="p-1.5 bg-white/20 rounded-lg">
                            <TrendingUp size={16} />
                        </div>
                      </div>
                      <h4 className="text-3xl font-bold">28,450 <span className="text-sm font-medium opacity-80">MAD</span></h4>
                      <div className="flex items-center gap-1 text-orange-100 text-xs mt-1">
                          <span className="bg-green-500/20 text-green-100 px-1.5 py-0.5 rounded flex items-center">
                            <ArrowUpRight size={10} className="mr-0.5"/> 12%
                          </span>
                          <span>vs last month</span>
                      </div>
                  </div>
               </div>
               
               {/* Screen Body */}
               <div className="p-4 bg-gray-50 h-full">
                  <div className="flex justify-between items-center mb-4">
                      <h5 className="font-bold text-gray-800 text-sm">Recent Activity</h5>
                      <span className="text-xs text-orange-600 font-medium cursor-pointer">View All</span>
                  </div>

                  <div className="space-y-3">
                      {/* Transaction 1 */}
                      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                              <Users size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">Kite Lesson</p>
                              <p className="text-xs text-gray-400 truncate">Ahmed Benali</p>
                          </div>
                          <span className="text-sm font-bold text-green-600">+450</span>
                      </div>

                      {/* Transaction 2 */}
                      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                              <Package size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">Wool Rug #24</p>
                              <p className="text-xs text-gray-400 truncate">Sarah Miller</p>
                          </div>
                          <span className="text-sm font-bold text-green-600">+1,200</span>
                      </div>

                      {/* Transaction 3 */}
                      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                              <Users size={18} />
                          </div>
                          <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">Group Tour</p>
                              <p className="text-xs text-gray-400 truncate">Pending...</p>
                          </div>
                          <span className="text-sm font-bold text-gray-400">...</span>
                      </div>
                  </div>

                  <div className="mt-6 bg-gray-900 text-white rounded-xl py-3 px-4 text-center text-sm font-bold shadow-lg hover:bg-gray-800 transition-colors cursor-pointer flex items-center justify-center gap-2">
                      New Invoice
                  </div>
               </div>
            </div>
             
             {/* Floating Card */}
             <div className="absolute bottom-20 -right-4 md:right-20 bg-white p-4 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Transaction</p>
                    <p className="font-bold text-gray-800">Payment Received</p>
                  </div>
                </div>
             </div>
          </div>

          {/* Content Right */}
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Bridging Distances <br className="hidden md:block"/>
              Empowering The South
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Whether you are a kitesurfing instructor in Dakhla, a cooperative member in Smara, or a trader in Guelmim, Rimal provides the tools you need to grow. Manage inventory, process payments, and connect with customers across the region effortlessly.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We understand the challenges of the desert. That's why Rimal is optimized for low-bandwidth environments, ensuring you stay connected even when the dunes are high.
            </p>
            
            <div className="flex gap-4">
               <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-medium shadow-md hover:bg-orange-700 transition-colors">
                 Start Your Journey
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;