import { useState, useEffect } from 'react';
import { 
  Search, Filter, Grid, List, ChevronDown, Bell, Heart, Star, 
  Tractor, Sprout, Combine, Droplets, ArrowLeft, ArrowRight, User 
} from 'lucide-react';
import api from '../services/api';
import logo from '../assets/logo.png';
import Header from '../components/Header';

export default function BrowseEquipment() {
  const [view, setView] = useState('grid');
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'All Equipment',
    min_price: 500,
    max_price: 5000,
    available_now: true,
    upcoming: false,
    query: '',
    sort: 'Most Popular'
  });

  const categories = [
    { name: 'All Equipment', icon: <Grid className="w-5 h-5" /> },
    { name: 'Tractors', icon: <Tractor className="w-5 h-5" /> },
    { name: 'Harvesting', icon: <Combine className="w-5 h-5" /> }
  ];

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const response = await api.get('/equipment', {
        params: {
          type: filters.type === 'All Equipment' ? '' : filters.type,
          query: filters.query,
          min_price: filters.min_price,
          max_price: filters.max_price,
          sort: filters.sort
        }
      });
      setEquipment(response.data);
    } catch (error) {
      console.error('Error fetching equipment:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, [filters.type, filters.sort, filters.min_price, filters.max_price]);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      fetchEquipment();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Top Navigation */}
      <Header 
        activePage="catalog" 
        searchValue={filters.query}
        onSearchChange={(e) => setFilters({...filters, query: e.target.value})}
        onSearchKeyDown={handleSearch}
      />

      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8">
        {/* Left Sidebar Filters */}
        <aside className="w-72 flex-shrink-0 space-y-10">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Categories</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button 
                  key={cat.name}
                  onClick={() => setFilters({...filters, type: cat.name})}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-bold transition-all ${filters.type === cat.name ? 'bg-green-50 text-green-700 shadow-sm shadow-green-100' : 'text-slate-500 hover:bg-white hover:text-slate-900 shadow-transparent hover:shadow-lg hover:shadow-slate-200/50'}`}
                >
                  <span className={filters.type === cat.name ? 'text-green-600' : 'text-slate-400'}>{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Price Range (Daily)</h3>
            <div className="px-2">
              <input 
                type="range" 
                min="0" max="10000" 
                step="500"
                value={filters.max_price}
                onChange={(e) => setFilters({...filters, max_price: parseInt(e.target.value)})}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-500 mb-4"
              />
              <div className="flex justify-between gap-4">
                <div className="flex-1 bg-white border border-slate-200 rounded-xl py-2 px-4 text-center">
                  <span className="text-[10px] block text-slate-400 font-bold uppercase">Min</span>
                  <span className="text-sm font-black">₹500</span>
                </div>
                <div className="flex-1 bg-white border border-slate-200 rounded-xl py-2 px-4 text-center">
                  <span className="text-[10px] block text-slate-400 font-bold uppercase">Max</span>
                  <span className="text-sm font-black">₹{filters.max_price}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Availability</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${filters.available_now ? 'bg-green-600 border-green-600 text-white' : 'border-slate-200 group-hover:border-green-400'}`}>
                  {filters.available_now && <Sprout className="w-4 h-4 fill-current" />}
                </div>
                <input 
                  type="checkbox" className="hidden" 
                  checked={filters.available_now} 
                  onChange={() => setFilters({...filters, available_now: !filters.available_now})}
                />
                <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900">Available Now</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${filters.upcoming ? 'bg-green-600 border-green-600 text-white' : 'border-slate-200 group-hover:border-green-400'}`}>
                  {filters.upcoming && <Sprout className="w-4 h-4 fill-current" />}
                </div>
                <input 
                  type="checkbox" className="hidden" 
                  checked={filters.upcoming} 
                  onChange={() => setFilters({...filters, upcoming: !filters.upcoming})}
                />
                <span className="text-sm font-bold text-slate-600 group-hover:text-slate-900">Upcoming (Next 7 days)</span>
              </label>
            </div>
          </div>

          <button 
            onClick={fetchEquipment}
            className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition shadow-xl shadow-green-100 hover:scale-[1.02] active:scale-[0.98]"
          >
            Apply Filters
          </button>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          <header className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900">Equipment Catalog</h2>
              <p className="text-slate-400 text-sm font-bold">Found {equipment.length} items for your current selection</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-white border text-slate-400 border-slate-200 p-1.5 rounded-xl flex gap-1">
                <button 
                  onClick={() => setView('grid')}
                  className={`p-2 rounded-lg transition ${view === 'grid' ? 'bg-green-600 text-white' : 'hover:bg-slate-100'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setView('list')}
                  className={`p-2 rounded-lg transition ${view === 'list' ? 'bg-green-600 text-white' : 'hover:bg-slate-100'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <div className="relative group">
                <button className="bg-white border border-slate-200 px-6 py-3 rounded-xl text-sm font-bold text-slate-700 flex items-center gap-3 hover:border-green-500 transition shadow-sm">
                  Sort by: {filters.sort} <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 z-10">
                  {['Most Popular', 'Price: Low to High', 'Price: High to Low'].map(s => (
                    <button 
                      key={s}
                      onClick={() => setFilters({...filters, sort: s})}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-green-50 hover:text-green-700 transition"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </header>

          {/* Grid Container */}
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-white rounded-3xl h-96 animate-pulse border border-slate-100"></div>
              ))}
            </div>
          ) : (
            <div className={view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
              {equipment.map((item) => (
                <div key={item.id} className={`group bg-white rounded-[2rem] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 ${view === 'list' ? 'flex items-center gap-8 pr-8' : ''}`}>
                  <div 
                    onClick={() => window.location.href = `/equipment/${item.id}`}
                    className="cursor-pointer"
                  >
                    <div className={`relative overflow-hidden ${view === 'list' ? 'w-80 h-48 flex-shrink-0' : 'h-64'}`}>
                      <img 
                        src={item.image_url || 'https://images.unsplash.com/photo-1594494424758-000c28340d87?auto=format&fit=crop&q=80&w=800'} 
                        alt={item.name} 
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                         <div className="bg-green-100/90 backdrop-blur-md text-green-700 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 border border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            Available
                         </div>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); /* Favorite logic */ }}
                        className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg text-slate-400 hover:text-red-500 hover:scale-110 transition active:scale-95"
                      >
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="p-8 flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-green-600 mb-1">{item.type}</p>
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-700 transition">{item.name}</h3>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-black">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {Number(item.average_rating || 4.5).toFixed(1)}
                        </div>
                      </div>

                      <div className={`flex justify-between items-end border-t border-slate-50 pt-6 ${view === 'list' ? 'mt-4' : ''}`}>
                        <div>
                          <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">Daily Rate</p>
                          <p className="text-3xl font-black text-slate-900 tracking-tight">
                            ₹{item.hourly_rate}<span className="text-slate-400 text-sm font-bold">/hr</span>
                          </p>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); window.location.href = `/equipment/${item.id}`; }}
                          className="bg-green-600 text-white px-8 py-3 rounded-2xl text-sm font-black hover:bg-green-700 transition shadow-lg shadow-green-100 hover:scale-105 active:scale-95"
                        >
                          Rent Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-16 flex justify-center items-center gap-2">
            <button className="p-3 rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:text-slate-900 transition"><ArrowLeft className="w-5 h-5" /></button>
            {[1, 2, 3, '...', 12].map((n, i) => (
              <button key={i} className={`w-12 h-12 rounded-xl text-sm font-bold transition ${n === 1 ? 'bg-green-600 text-white shadow-xl shadow-green-100' : 'text-slate-500 hover:bg-white hover:text-slate-900'}`}>{n}</button>
            ))}
            <button className="p-3 rounded-xl border border-slate-200 text-slate-400 hover:bg-white hover:text-slate-900 transition"><ArrowRight className="w-5 h-5" /></button>
          </div>
        </main>
      </div>
    </div>
  );
}
