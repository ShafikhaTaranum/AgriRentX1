import { useState, useEffect } from 'react';
import { Shield, CheckCircle, HelpCircle, ArrowRight, DollarSign, Users, Calendar, Star, PieChart, Info, Search, Bell, User, Check, X, Clock } from 'lucide-react';
import logo from '../assets/logo.png';
import ownerHero from '../assets/owner_hero.png';
import calculatorBg from '../assets/calculator_bg.png';
import Header from '../components/Header';

export default function OwnerPage() {
  const [equipmentType, setEquipmentType] = useState('Tractor (100+ HP)');
  const [rentDays, setRentDays] = useState(15);

  const earningsMap = {
    'Tractor (100+ HP)': 8000,
    'Harvester': 15000,
    'Rotary Tiller': 4000,
    'Backhoe Loader': 12000,
    'Seed Drill': 6000
  };

  const [pendingRequests, setPendingRequests] = useState([
    { id: 1, machine: 'Mahindra 575 DI', renter: 'Rajesh Kumar', dates: 'Mar 20 - Mar 22', price: '₹4,500', location: 'Sangli, MH' },
    { id: 2, machine: 'John Deere 5050', renter: 'Suresh Patil', dates: 'Mar 25', price: '₹1,500', location: 'Satara, MH' }
  ]);

  const handleAccept = (id) => {
    setPendingRequests(prev => prev.filter(req => req.id !== id));
    // In real app, call API to update status to 'accepted'
    alert('Request Accepted! Renter will be notified.');
  };

  const handleReject = (id) => {
    setPendingRequests(prev => prev.filter(req => req.id !== id));
    // In real app, call API to update status to 'rejected'
    alert('Request Rejected.');
  };

  const potentialEarnings = (earningsMap[equipmentType] || 200) * rentDays;

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <Header activePage="owner" />

      {/* Hero Section */}
      <section className="pt-20 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Owner Platform
            </div>
            <h1 className="text-6xl font-black leading-[1.1] mb-8 text-slate-900">
              Turn Your Idle <br />
              Machinery into <br />
              <span className="text-green-600">Revenue.</span>
            </h1>
            <p className="text-slate-500 text-xl mb-10 leading-relaxed max-w-lg">
              Join thousands of owners earning passive income by renting out tractors, harvesters, and specialized gear to verified local farmers.
            </p>
            <div className="flex flex-wrap gap-4 items-center mb-12">
              <button 
                onClick={() => window.location.href = '/list-equipment'}
                className="bg-green-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-green-700 transition-all hover:scale-105 shadow-xl shadow-green-100 flex items-center gap-2"
              >
                List Your Equipment <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-slate-700 border-2 border-slate-200 px-10 py-4 rounded-full text-lg font-bold hover:border-green-600 transition-all"
              >
                How It Works
              </button>
            </div>
            <div className="flex items-center gap-4 border-t border-slate-100 pt-8 mt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full bg-slate-200 border-4 border-white overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-slate-900 font-bold">Joined by 1,200+ equipment owners this month.</p>
                <div className="flex text-yellow-400 gap-0.5">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl"></div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
              <img src={ownerHero} alt="Owner Hero" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute bottom-8 left-8 right-8 bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-white/10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex justify-between items-center text-white mb-4">
                  <h4 className="font-bold">Latest Listings Activity</h4>
                  <span className="bg-green-500 text-[10px] px-2 py-1 rounded-full font-bold uppercase">Live</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-slate-300 text-sm">John D. just rented a <span className="text-white font-medium">Mahindra 575</span></p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <p className="text-slate-300 text-sm">New inquiry from <span className="text-white font-medium">Borden Dairy Farms</span></p>
                  </div>
                </div>
              </div>
            </div>
            {/* Top Earners Overlay Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-5 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-4 animate-bounce-slow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <PieChart className="text-green-600" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Top Earners</p>
                <p className="text-2xl font-black text-slate-900">₹8,50,000 <span className="text-green-500 text-sm font-bold">/mo</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pending Requests Section */}
      {pendingRequests.length > 0 && (
        <section className="py-16 px-6 bg-green-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Pending Rental Requests</h2>
                <p className="text-slate-500 font-medium mt-1">Review and approve requests for your machinery.</p>
              </div>
              <div className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest animate-pulse">
                {pendingRequests.length} New Requests
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pendingRequests.map(req => (
                <div key={req.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/50 group animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-green-600 group-hover:scale-110 transition">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                      <Clock className="w-3 h-3" /> 2h ago
                    </div>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-1">{req.machine}</h3>
                  <p className="text-sm font-bold text-slate-500 mb-6">Request from <span className="text-green-600 underline underline-offset-4 cursor-pointer">{req.renter}</span></p>

                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400 uppercase tracking-widest">Rental Period</span>
                      <span className="text-slate-900">{req.dates}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400 uppercase tracking-widest">Total Earnings</span>
                      <span className="text-green-600 font-black text-sm">{req.price}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-400 uppercase tracking-widest">Location</span>
                      <span className="text-slate-900">{req.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => handleAccept(req.id)}
                      className="bg-green-600 text-white font-black py-4 rounded-2xl text-xs hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-lg shadow-green-100"
                    >
                      <Check className="w-4 h-4" /> Accept
                    </button>
                    <button 
                      onClick={() => handleReject(req.id)}
                      className="bg-slate-100 text-slate-400 font-black py-4 rounded-2xl text-xs hover:bg-red-50 hover:text-red-500 transition flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-black mb-4">How It Works for Owners</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Listing your equipment is fast and easy. We handle the logistics so you can focus on your farm.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {[
            { step: 1, title: "List Your Gear", text: "Upload photos and set your daily rate. Our team helps you optimize your listing for maximum visibility.", icon: <Calendar className="w-6 h-6" /> },
            { step: 2, title: "Approve Rentals", text: "Review renter profiles and ratings. You have 100% control over who uses your equipment and when.", icon: <CheckCircle className="w-6 h-6" /> },
            { step: 3, title: "Get Paid", text: "Payments are processed automatically. Funds are deposited directly into your account after each successful rental.", icon: <DollarSign className="w-6 h-6" /> }
          ].map((item, idx) => (
            <div key={idx} className="relative group text-center">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center mx-auto mb-8 transition-all group-hover:scale-110 group-hover:rotate-3">
                <div className="text-green-600">{item.icon}</div>
              </div>
              <h3 className="text-xl font-bold mb-4">{item.step}. {item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Earnings Calculator Section */}
      <section className="py-24 px-6 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={calculatorBg} alt="Farmland" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl font-black text-white mb-6">Estimate Your Potential Earnings</h2>
            <p className="text-slate-400 text-lg mb-10">
              See how much you could be making with your idle fleet. Select your equipment type and estimated rental days per month.
            </p>
            
            <div className="space-y-8 bg-slate-800/50 backdrop-blur-md p-8 rounded-3xl border border-white/5">
              <div>
                <label className="block text-slate-300 text-sm font-bold uppercase tracking-wider mb-4">Equipment Type</label>
                <select 
                  className="w-full bg-slate-900 text-white border-2 border-slate-700 px-6 py-4 rounded-xl focus:outline-none focus:border-green-500 transition"
                  value={equipmentType}
                  onChange={(e) => setEquipmentType(e.target.value)}
                >
                  {Object.keys(earningsMap).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-slate-300 text-sm font-bold uppercase tracking-wider">Potential days per month: <span className="text-green-400 font-black ml-2">{rentDays}</span></label>
                </div>
                <input 
                  type="range" 
                  min="1" max="30" 
                  value={rentDays} 
                  onChange={(e) => setRentDays(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                />
              </div>

              <div className="pt-6 border-t border-slate-700">
                <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Potential Monthly Income</p>
                <p className="text-6xl font-black text-green-400 tracking-tight">
                  ₹{potentialEarnings.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
             <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-slate-800 aspect-video w-full group">
                <img src="https://images.unsplash.com/photo-1594494424758-000c28340d87?auto=format&fit=crop&q=80&w=800" alt="Landscape" className="w-full h-full object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                  <p className="text-white font-bold text-lg mb-2 italic">"My earnings from AgriRent paid for my son's tuition this semester."</p>
                  <p className="text-green-400 font-bold uppercase text-xs tracking-widest">— Robert Vance, Owner since 2023</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Peace of Mind / Trust Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h2 className="text-4xl font-black mb-4">Peace of Mind for Every Listing</h2>
          <p className="text-slate-500 max-w-2xl text-lg mb-16">
            We've built a platform that protects you and your high-value assets at every step.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 w-full">
            {[
              { icon: <Shield />, title: "Premium Insurance", text: "Every rental is covered by our $1M equipment protection plan. Your assets are guarded against accidental damage." },
              { icon: <Users />, title: "Verified Renters", text: "We conduct identity and credit checks on all renters. You're only renting to trusted, experienced operators." },
              { icon: <Calendar />, title: "Flexible Scheduling", text: "Have your equipment for your own harvest! Easily block out dates on our calendar so it's always ready when you need it." }
            ].map((item, idx) => (
              <div key={idx} className="p-10 rounded-3xl border border-slate-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-left">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6 font-black">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6">{item.text}</p>
                <div className="flex items-center text-green-600 font-bold gap-2 cursor-pointer hover:underline">
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-white text-center mb-16">Stories from Our Owners</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                text: "Listing my tractor on AgriRent has turned it from a cost into a revenue stream during the off-season. Very easy platform to use and payments are always on time.", 
                author: "David Chen", 
                role: "Midwest Agriculture", 
                avatar: "https://i.pravatar.cc/150?u=david" 
              },
              { 
                text: "I was hesitant about renting my combine, but the $1M insurance coverage gave me the confidence I needed. It's been a great experience so far!", 
                author: "Anna Miller", 
                role: "Miller Family Farms", 
                avatar: "https://i.pravatar.cc/150?u=anna" 
              }
            ].map((t, i) => (
              <div key={i} className="bg-slate-800 p-10 rounded-3xl border border-slate-700 hover:border-green-500 transition-colors">
                <div className="flex text-yellow-500 gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-slate-300 text-lg italic mb-8 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.author} className="w-14 h-14 rounded-full border-2 border-green-500" />
                  <div>
                    <h4 className="text-white font-bold">{t.author}</h4>
                    <p className="text-slate-500 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-agri-gradient rounded-[3rem] p-16 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl transition-transform duration-1000 group-hover:scale-150"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <h2 className="text-5xl font-black text-white mb-6 relative z-10">Ready to list your machinery?</h2>
          <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto relative z-10">
            Start earning extra income today. Join the largest community of equipment owners in the country.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center relative z-10">
            <button 
              onClick={() => window.location.href = '/list-equipment'}
              className="bg-slate-900 text-white px-12 py-5 rounded-2xl text-lg font-black hover:bg-black transition-all hover:scale-105 shadow-xl shadow-black/20"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16 px-6 text-slate-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <img src={logo} alt="AgriRentX" className="w-8 h-8 rounded-full border border-green-600" />
                <h3 className="text-slate-900 font-bold text-lg tracking-tight">AgriRentX</h3>
              </div>
              <p className="text-sm leading-relaxed mb-6">Empowering the farming community through sustainable and efficient equipment sharing.</p>
              <div className="flex gap-4">
                {['fb', 'tw', 'ig'].map(s => (
                  <div 
                    key={s} 
                    onClick={() => window.location.href = '#'}
                    className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-xs font-bold uppercase transition hover:bg-green-600 hover:text-white cursor-pointer"
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
            
            {[
              { title: "Platform", links: [
                  { name: "Browse Machinery", path: "/browse" },
                  { name: "How it Works", path: "/owner#how-it-works" }
              ]},
              { title: "Company", links: [
                  { name: "About Us", path: "/about" },
                  { name: "Sustainability", path: "/sustainability" },
                  { name: "Careers", path: "/careers" }
              ]}
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-4 text-sm">
                  {col.links.map(l => (
                    <li 
                      key={l.name} 
                      onClick={() => window.location.href = l.path}
                      className="hover:text-green-600 transition cursor-pointer"
                    >
                      {l.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-medium tracking-tight">
            <p>&copy; 2024 AgriRent Technologies Inc. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <span onClick={() => window.location.href = '/privacy'} className="hover:text-slate-900 cursor-pointer">Privacy Policy</span>
              <span onClick={() => window.location.href = '/terms'} className="hover:text-slate-900 cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
