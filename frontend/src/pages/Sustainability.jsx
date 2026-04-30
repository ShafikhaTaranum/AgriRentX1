import React from 'react';
import Header from '../components/Header';
import { Leaf, Recycle, Globe } from 'lucide-react';

export default function Sustainability() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hero Section */}
      <div className="bg-green-900 pt-20 pb-24 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
        <h1 className="text-5xl font-black text-white mb-6 relative z-10">Farming for Tomorrow</h1>
        <p className="text-xl text-green-100 max-w-2xl mx-auto relative z-10 font-medium">
          Sharing equipment isn't just good for your wallet; it's essential for our planet. Discover our commitment to sustainable agriculture.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-[2rem] shadow-xl p-10 border border-slate-100 space-y-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                <Recycle className="w-16 h-16" />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Reducing Embedded Carbon</h2>
              <p className="text-slate-600 text-lg">Manufacturing a single tractor produces a massive amount of carbon dioxide. By maximizing the lifespan and utilization rate of existing machinery through the AgriRentX platform, we significantly reduce the need for new manufacturing, directly slashing embedded carbon emissions in the agricultural sector.</p>
            </div>
          </div>
          
          <div className="h-px bg-slate-100"></div>

          <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                <Globe className="w-16 h-16" />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Precision Agriculture for All</h2>
              <p className="text-slate-600 text-lg">Advanced machinery allows for precision farming—using the exact right amount of water, seeds, and fertilizer. By giving small farms access to this expensive tech, we're promoting sustainable practices globally that reduce chemical runoff and conserve water.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
