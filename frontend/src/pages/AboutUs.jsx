import React from 'react';
import Header from '../components/Header';
import { Users, Target, Leaf } from 'lucide-react';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hero Section */}
      <div className="bg-slate-900 pt-20 pb-24 text-center px-6">
        <h1 className="text-5xl font-black text-white mb-6">Empowering the Future of Farming</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          We believe in a world where modern agricultural technology is accessible to everyone, not just the largest farms.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-[2rem] shadow-xl p-10 md:p-16 border border-slate-100 grid md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">Our Community</h3>
            <p className="text-slate-500 font-medium">By connecting equipment owners directly with farmers in need, we build stronger local agricultural communities that thrive together.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-500 font-medium">To democratize access to high-quality farming machinery, reducing friction, lowering costs, and increasing overall crop yields.</p>
          </div>
          <div>
            <div className="w-16 h-16 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-500 font-medium">A sustainable future where idle machinery is a thing of the past, reducing carbon footprints through shared resources.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
