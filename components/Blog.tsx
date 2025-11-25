import React from 'react';
import { ArrowRight } from 'lucide-react';
import image1 from '../images/1.jpg';
import image2 from '../images/2.jpg';
import image3 from '../images/3.jpg';

const Blog: React.FC = () => {
  const posts = [
    {
      title: 'Guelmim: Gateway to Digital Growth',
      category: 'Innovation',
      date: '12 Oct 2023',
      author: 'Amine Salhi',
      image: image1
    },
    {
      title: 'Preserving Hassani Poetry in the Digital Age',
      category: 'Culture',
      date: '28 Nov 2023',
      author: 'Mohamed Ali',
      image: image2
    },
    {
      title: 'Dakhla: Where the Desert Meets the Ocean',
      category: 'Tourism',
      date: '05 Nov 2023',
      author: 'Sarah Bensouda',
      image: image3
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Latest from the Region</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Insights, stories, and updates from the vibrant communities of the Moroccan Sahara.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
              <div className="relative overflow-hidden h-64 bg-gray-50">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded shadow-md">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center text-xs text-gray-400 mb-3">
                   <span>{post.date}</span>
                   <span className="mx-2">•</span>
                   <span>{post.author}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 leading-snug group-hover:text-orange-600 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-500 text-sm mb-6 line-clamp-3 flex-1">
                   Discover how the traditions of the Sahara are blending with modern opportunities to create a unique future for the region...
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-sm font-semibold text-gray-600">Read Article</span>
                  <button className="text-orange-600 hover:text-orange-800 transition-colors">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;