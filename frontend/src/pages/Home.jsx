import { useState } from 'react';
import { Search, Shield, Calendar, HeadphonesIcon, Star, ArrowRight, Check, Tractor, Combine, Bell, User } from 'lucide-react';
import logo from '../assets/logo.png';
import Header from '../components/Header';
import tractorVideo from '../assets/tractor.mp4';
// Machinery images moved to public folder for universal access
const mahi = "/mahi.jpeg";
const john = "/john.jpeg";
const claas = "/class.jpeg";
const swaraj = "/swaraj.jpeg";
const eicher = "/eicher1.jpeg";
const kubota = "/kubota.webp";
const preet = "/preet.jpg.jpeg";
const mss = "/mss.jpeg";
const sonalika = "/sonalika.jpeg";
const kartar = "/kartar.jpeg";
const massey = "/massey.jpeg";
const superImg = "/super.jpeg";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const equipment = [
    {
      id: 1,
      name: 'Mahindra 575 DI XP Plus',
      price: '₹650',
      period: 'per hr',
      location: 'Sangli, MH',
      image: mahi,
      rating: 4.9,
      reviews: 48
    },
    {
      id: 2,
      name: 'Claas Lexion 770',
      price: '₹4,800',
      period: 'per hr',
      location: 'Pune, MH',
      image: claas,
      rating: 4.8,
      reviews: 32
    },
    {
      id: 3,
      name: 'John Deere 5310 GearPro',
      price: '₹900',
      period: 'per hr',
      location: 'Satara, MH',
      image: john,
      rating: 4.7,
      reviews: 25
    },
    {
      id: 4,
      name: 'Swaraj 855 FE',
      price: '₹750',
      period: 'per hr',
      location: 'Kolhapur, MH',
      image: swaraj,
      rating: 4.8,
      reviews: 56
    },
    {
      id: 5,
      name: 'Kubota MU4501 WD',
      price: '₹700',
      period: 'per hr',
      location: 'Nashik, MH',
      image: kubota,
      rating: 4.9,
      reviews: 18
    },
    {
      id: 6,
      name: 'Massey Ferguson 9500 Smart',
      price: '₹600',
      period: 'per hr',
      location: 'Nagpur, MH',
      image: mss,
      rating: 4.6,
      reviews: 42
    },
    {
      id: 13,
      name: 'Eicher 551 Super Plus',
      price: '₹550',
      period: 'per hr',
      location: 'Baramati, MH',
      image: eicher,
      rating: 4.7,
      reviews: 29
    },
    {
      id: 7,
      name: 'Kartar 4000 Self Propelled',
      price: '₹3,100',
      period: 'per hr',
      location: 'Sangli, MH',
      image: kartar,
      rating: 4.8,
      reviews: 15
    },
    {
      id: 8,
      name: 'Preet 987 Combine',
      price: '₹2,900',
      period: 'per hr',
      location: 'Pune, MH',
      image: preet,
      rating: 4.7,
      reviews: 21
    },
    {
      id: 12,
      name: 'Sonalika Tiger DI 65',
      price: '₹850',
      period: 'per hr',
      location: 'Solapur, MH',
      image: sonalika,
      rating: 4.8,
      reviews: 35
    },
    {
      id: 15,
      name: 'Standard S-450 Harvester',
      price: '₹4,200',
      period: 'per hr',
      location: 'Satara, MH',
      image: superImg,
      rating: 4.9,
      reviews: 12
    }
  ];

  const testimonials = [
    {
      name: 'John Martinez',
      farm: 'Martinez Family Farms',
      text: '"AgriRent saved our harvest last year when our own harvester broke down. Within hours, we had a top-tier machine in the field."',
      initials: 'JM'
    },
    {
      name: 'Sarah Chen',
      farm: 'Chen Family Agriculture',
      text: '"Listing my tractor on AgriRent has turned it from a cost into a revenue stream during the off-season. Very easy platform to use."',
      initials: 'SC'
    },
    {
      name: 'David Johnson',
      farm: 'Johnson Valley',
      text: '"The level of maintenance on the equipment I\'ve rented has been outstanding. Professional service and very reliable machinery."',
      initials: 'DJ'
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <Header activePage="home" />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider mb-6">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Accessible & Affordable
              </div>

              <h1 className="text-6xl font-black mb-8 text-slate-900 leading-[1.1]">
                Modern Farming <br />
                Equipment at Your <br />
                <span className="text-green-600">Fingertips.</span>
              </h1>

              <p className="text-slate-500 text-xl mb-10 leading-relaxed max-w-lg">
                Rent high-quality tractors and harvesters from local owners. Boost your farm's productivity while saving on capital costs.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => window.location.href = '/browse'}
                  className="bg-green-600 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-green-700 transition-all hover:scale-105 shadow-xl shadow-green-100 flex items-center gap-2"
                >
                  Browse Equipment <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => window.location.href = '/owner'}
                  className="bg-white text-slate-700 border-2 border-slate-200 px-10 py-4 rounded-full text-lg font-bold hover:border-green-600 transition-all"
                >
                  List Your Gear
                </button>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full bg-slate-200 border-4 border-white overflow-hidden shadow-sm">
                      <img src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <p className="text-slate-900 font-bold">Joined by 2,300+ farmers nationwide</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"></div>
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group aspect-[4/3]">
                <video src={tractorVideo} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" autoPlay muted loop />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-8 text-white">
                  <p className="font-bold flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div> Now available in your region</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-2">Featured Machinery</h2>
              <p className="text-slate-500 font-bold">The most reliable equipment for your next harvest.</p>
            </div>
            <button
              onClick={() => window.location.href = '/browse'}
              className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition group"
            >
              View All Listings <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {equipment.map((item) => (
              <div key={item.id} className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500">
                <div className="relative overflow-hidden h-64">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg flex items-center gap-1.5 border border-white/20">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-black text-slate-900">{item.rating}</span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-700 transition mb-1">{item.name}</h3>
                    <p className="text-slate-400 text-sm flex items-center gap-1.5 font-bold">
                      <Shield className="w-4 h-4 text-green-600" /> Fully Insured & Verified
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                    <div>
                      <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">Rent for</p>
                      <p className="text-2xl font-black text-slate-900 tracking-tight">{item.price}<span className="text-slate-400 text-sm font-bold ml-1">{item.period}</span></p>
                    </div>
                    <button onClick={() => window.location.href = '/browse'} className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-green-600 transition shadow-lg shadow-slate-100">
                      Rent Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[3rem] p-16 text-center relative overflow-hidden group border border-white/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>
          <h2 className="text-5xl font-black text-white mb-6">Ready to save on your next <br /><span className="text-green-500 font-black">harvest?</span></h2>
          <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto">Join the biggest agri-network and access modern tech today.</p>
          <button
            onClick={() => window.location.href = '/signup'}
            className="bg-green-600 text-white px-12 py-5 rounded-2xl text-lg font-black hover:bg-green-700 transition shadow-2xl shadow-green-900/20"
          >
            Join the Community
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16 px-6 text-slate-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => window.location.href = '/'}>
                <img src={logo} alt="AgriRentX" className="w-8 h-8 rounded-full border border-green-600" />
                <h3 className="text-slate-900 font-bold text-xl">AgriRentX</h3>
              </div>
              <p className="text-sm border-l-2 border-green-600 pl-4">Empowering farmers through technology and sharing.</p>
            </div>

            {[
              { title: "Browse", links: [
                { name: "Tractors", path: "/browse" },
                { name: "Harvesters", path: "/browse" },
                { name: "Catalog", path: "/browse" }
              ] },
              { title: "Owner", links: [
                { name: "List Machinery", path: "/list-equipment" },
                { name: "Earnings Calculator", path: "/earnings-calculator" },
                { name: "Owner Guide", path: "/owner" }
              ] },
              { title: "Rentals", links: [
                { name: "Active Bookings", path: "/my-rentals" },
                { name: "Payment History", path: "/payment-history" }
              ] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-4 text-sm font-bold">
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
          <div className="border-t border-slate-100 pt-8 flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
            <p>&copy; 2024 AgriRentX. Developed with farmers in mind.</p>
            <div className="flex gap-8">
              <span onClick={() => window.location.href = '/privacy'} className="hover:text-green-600 cursor-pointer">Privacy</span>
              <span onClick={() => window.location.href = '/terms'} className="hover:text-green-600 cursor-pointer">Terms</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
