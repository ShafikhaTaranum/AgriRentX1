import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Calendar, Clock, ChevronRight, CheckCircle2, Tractor, BarChart3, AlertCircle } from 'lucide-react';
import Header from '../components/Header';

export default function EarningsCalculator() {
  const [machineType, setMachineType] = useState('Tractor');
  const [hourlyRate, setHourlyRate] = useState(700);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);

  const calculateEarnings = () => {
    const weekly = hourlyRate * hoursPerWeek;
    const monthly = weekly * 4;
    const yearly = monthly * 12;
    return { weekly, monthly, yearly };
  };

  const earnings = calculateEarnings();

  const presets = [
    { type: 'Tractor (50+ HP)', rate: 850 },
    { type: 'Tractor (Under 50 HP)', rate: 600 },
    { type: 'Harvester', rate: 3500 },
    { type: 'Rotavator', rate: 450 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header activePage="owner" />
      
      {/* Hero Section */}
      <div className="bg-slate-900 text-white pt-20 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider mb-6 border border-green-500/30">
            <Calculator className="w-4 h-4" /> Owner Tools
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            Calculate Your <br/><span className="text-green-500">Potential Earnings</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            See how much you could earn by listing your idle machinery on AgriRentX. Turn downtime into revenue.
          </p>
        </div>
      </div>

      {/* Calculator Section */}
      <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-20 pb-24">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 border border-slate-100 flex flex-col lg:flex-row gap-16">
          
          {/* Controls */}
          <div className="flex-1 space-y-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <Tractor className="w-8 h-8 text-green-600 bg-green-50 p-1.5 rounded-xl" /> 
                Equipment Details
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">Machine Preset</label>
                  <div className="grid grid-cols-2 gap-3">
                    {presets.map(p => (
                      <button 
                        key={p.type}
                        onClick={() => { setMachineType(p.type); setHourlyRate(p.rate); }}
                        className={`py-3 px-4 rounded-xl text-sm font-bold text-left transition ${machineType === p.type ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'}`}
                      >
                        {p.type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">Hourly Rate (₹)</label>
                    <span className="font-black text-green-600">₹{hourlyRate}</span>
                  </div>
                  <input 
                    type="range" min="100" max="5000" step="50"
                    value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400 font-bold mt-2">
                    <span>₹100</span>
                    <span>₹5000</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-700">Estimated Hours Rented per Week</label>
                    <span className="font-black text-green-600">{hoursPerWeek} hrs</span>
                  </div>
                  <input 
                    type="range" min="1" max="60" step="1"
                    value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400 font-bold mt-2">
                    <span>1 hr</span>
                    <span>60 hrs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 bg-slate-900 rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl group-hover:bg-green-500/30 transition duration-500"></div>
            
            <h3 className="text-xl font-bold text-slate-300 mb-8 flex items-center gap-3 relative z-10">
              <BarChart3 className="w-6 h-6 text-green-400" /> Estimated Revenue
            </h3>

            <div className="space-y-8 relative z-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Weekly Earnings</p>
                <p className="text-4xl font-black text-white">₹{earnings.weekly.toLocaleString()}</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Monthly Earnings</p>
                <p className="text-4xl font-black text-green-400">₹{earnings.monthly.toLocaleString()}</p>
              </div>

              <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 shadow-2xl shadow-green-900/50">
                <p className="text-sm font-bold text-green-100 uppercase tracking-widest mb-2">Projected Yearly</p>
                <p className="text-5xl font-black text-white mb-4">₹{earnings.yearly.toLocaleString()}</p>
                
                <button 
                  onClick={() => window.location.href = '/list-equipment'}
                  className="w-full bg-white text-green-800 py-4 rounded-xl font-black mt-4 hover:bg-slate-50 transition shadow-lg flex items-center justify-center gap-2"
                >
                  List Machinery Now <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-8 font-bold flex gap-2 items-start relative z-10">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              This is an estimate. Actual earnings depend on demand, location, season, and machine condition. AgriRentX takes a small platform fee not accounted for here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
