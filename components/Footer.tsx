import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-indigo-950 text-white pt-32 pb-10 overflow-hidden">
      {/* Curved Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[100px] text-white fill-current">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".10"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".25"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="space-y-6">
               <h2 className="text-3xl font-bold tracking-tight">Rimal.</h2>
               <p className="text-indigo-200 text-sm leading-relaxed">
                 The first digital ecosystem built for the Moroccan Sahara. Empowering people, celebrating culture, and driving growth from the Atlantic to the dunes.
               </p>
               <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-orange-600 transition-all">
                     <Facebook size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-orange-600 transition-all">
                     <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-orange-600 transition-all">
                     <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-orange-600 transition-all">
                     <Linkedin size={18} />
                  </a>
               </div>
            </div>

            {/* Links Column */}
            <div>
               <h3 className="text-xl font-bold mb-6">Company</h3>
               <ul className="space-y-3 text-indigo-200 text-sm">
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Partners</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Our Story</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Careers in the South</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Press</a></li>
               </ul>
            </div>

            {/* Links Column */}
            <div>
               <h3 className="text-xl font-bold mb-6">Explore</h3>
               <ul className="space-y-3 text-indigo-200 text-sm">
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Marketplace</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Desert Guides</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Community Forum</a></li>
                  <li><a href="#" className="hover:text-orange-400 hover:translate-x-1 transition-all inline-block">Investment</a></li>
               </ul>
            </div>

            {/* Contact Info */}
            <div>
               <h3 className="text-xl font-bold mb-6">Visit Us</h3>
               <ul className="space-y-4 text-indigo-200 text-sm">
                  <li className="flex items-start">
                     <MapPin size={18} className="mr-3 mt-1 flex-shrink-0 text-orange-500" />
                     <span>Av. Makkah Al Mukarramah, Laayoune, Morocco</span>
                  </li>
                  <li className="flex items-center">
                     <Mail size={18} className="mr-3 flex-shrink-0 text-orange-500" />
                     <span>salam@rimal-app.ma</span>
                  </li>
                  <li className="flex items-center">
                     <Phone size={18} className="mr-3 flex-shrink-0 text-orange-500" />
                     <span>+212 528 89 00 00</span>
                  </li>
               </ul>
            </div>
         </div>

         <div className="border-t border-indigo-800 pt-8 text-center text-indigo-300 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Rimal Digital Solutions. Made with ❤️ in Laayoune.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white">Privacy Policy</a>
               <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
         </div>
      </div>
    </footer>
  );
};

export default Footer;