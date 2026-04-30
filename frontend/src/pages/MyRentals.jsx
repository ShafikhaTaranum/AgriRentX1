import { useState, useEffect } from 'react';
import { 
  Calendar, Package, History, ArrowLeft, Info, Settings, RefreshCw, Clock, Search, Bell, User, CreditCard, ChevronRight
} from 'lucide-react';
import api from '../services/api';
import logo from '../assets/logo.png';
import Header from '../components/Header';
import bgImage from '../assets/background.jpeg';

export default function MyRentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('Current');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          window.location.href = '/login';
          return;
        }
        const userData = JSON.parse(userStr);
        setUser(userData);
        
        // Fetch Booking History
        const bookingsRes = await api.get(`/bookings/user/${userData.id}`);
        setRentals(bookingsRes.data);
      } catch (error) {
        console.error('Error fetching history:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getStatus = (rental) => {
    const start = new Date(rental.start_time);
    const end = new Date(rental.end_time);
    
    if (rental.status === 'cancelled') return 'CANCELLED';
    if (rental.status === 'pending') return 'PENDING APPROVAL';
    if (rental.status === 'accepted') return 'ACCEPTED';
    if (rental.status === 'rejected') return 'REJECTED';
    if (rental.status === 'completed' || end < today) return 'COMPLETED';
    if (start <= today && end >= today) return 'ACTIVE';
    if (start > today) return 'UPCOMING';
    return rental.status.toUpperCase();
  };

  const currentRentals = rentals.filter(r => {
    const status = getStatus(r);
    return status === 'ACTIVE' || status === 'UPCOMING' || status === 'PENDING APPROVAL' || status === 'ACCEPTED' || status === 'REJECTED' || (status === 'COMPLETED' && (new Date(r.end_time) > new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000))); // Show completed from last 7 days in Current
  });

  const pastRentals = rentals.filter(r => {
    const status = getStatus(r);
    return status === 'COMPLETED' || status === 'CANCELLED';
  });

  const activeRentals = activeTab === 'Current' ? currentRentals : pastRentals;

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-700 border-green-200';
      case 'UPCOMING': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'PENDING APPROVAL': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'ACCEPTED': return 'bg-green-100 text-green-700 border-green-300 ring-2 ring-green-100';
      case 'REJECTED': return 'bg-red-50 text-red-600 border-red-100';
      case 'COMPLETED': return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'CANCELLED': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-50 pb-20 font-sans"
    >
      {/* Top Navigation - Standardized */}
      <Header activePage="rentals" />

      <div className="max-w-[480px] mx-auto pt-10 px-6">
        {/* Centered Tabs */}
        <div className="flex justify-center gap-12 mb-10 relative">
          {['Current', 'Past'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-lg font-bold transition-all relative ${
                activeTab === tab ? 'text-green-700' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-600 rounded-full transition-all duration-300" />
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="bg-white h-40 rounded-3xl animate-pulse border border-slate-100 shadow-sm"></div>
            ))}
          </div>
        ) : activeRentals.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-50">
              <Package className="w-10 h-10 text-slate-200" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">No {activeTab} Rentals</h3>
            <p className="text-slate-400 text-sm max-w-[240px] mx-auto leading-relaxed">
              Looks like you haven't made any bookings in this category yet.
            </p>
            <button 
              onClick={() => window.location.href = '/browse'}
              className="mt-8 bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-green-100"
            >
              Browse Equipment
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {activeTab === 'Current' && activeRentals.find(r => getStatus(r) === 'COMPLETED') && (
               <div className="flex items-center gap-4 mb-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-[#F1F5F9] px-3 py-1 rounded-full">Completed Recently</span>
                  <div className="h-px bg-slate-100 flex-1"></div>
               </div>
            )}
            
            {activeRentals.map((rental) => {
              const status = getStatus(rental);
              const isCompletedRecently = activeTab === 'Current' && status === 'COMPLETED';
              
              return (
                <div 
                  key={rental.id} 
                  className={`bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 ${isCompletedRecently ? 'opacity-80' : ''}`}
                >
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[9px] font-bold mb-3 ${getStatusColor(status)}`}>
                        {status}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">
                        {rental.equipment_name}
                      </h3>
                      <div className="flex items-center gap-2 text-slate-400 text-[11px] font-medium">
                        <Calendar className="w-3.5 h-3.5 text-green-600" />
                        <span>
                          {new Date(rental.start_time).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(rental.end_time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    
                    <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm border border-slate-50">
                      <img 
                        src={rental.image_url || 'https://images.unsplash.com/photo-1594494424758-000c28340d87?w=200'} 
                        alt={rental.equipment_name} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-0.5">Total Cost</p>
                      <p className="text-xl font-black text-green-700">₹{rental.total_cost.toLocaleString()}</p>
                    </div>

                    {status === 'ACTIVE' && (
                      <button className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all shadow-lg shadow-green-50">
                        <Info className="w-4 h-4" /> Details
                      </button>
                    )}
                    {status === 'PENDING APPROVAL' && (
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest animate-pulse">Waiting for Owner...</span>
                        <button className="flex items-center gap-2 border-2 border-slate-100 text-slate-400 font-bold py-2 px-5 rounded-xl text-sm cursor-not-allowed">
                          <Clock className="w-4 h-4" /> Pending
                        </button>
                      </div>
                    )}
                    {status === 'ACCEPTED' && (
                      <button 
                        onClick={() => alert('Redirecting to secure payment...')}
                        className="flex items-center gap-2 bg-[#EF5B13] hover:bg-[#d44e0f] text-white font-black py-2.5 px-6 rounded-xl text-sm transition-all shadow-xl shadow-orange-100"
                      >
                        <CreditCard className="w-4 h-4" /> Pay Now <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                    {status === 'REJECTED' && (
                      <button 
                        onClick={() => window.location.href = '/browse'}
                        className="flex items-center gap-2 bg-slate-900 text-white font-bold py-2.5 px-6 rounded-xl text-sm hover:bg-black transition-all"
                      >
                        Find Another
                      </button>
                    )}
                    {status === 'UPCOMING' && (
                      <button className="flex items-center gap-2 border-2 border-slate-100 hover:border-slate-200 text-slate-600 font-bold py-2 px-5 rounded-xl text-sm transition-all">
                        <Settings className="w-4 h-4" /> Manage
                      </button>
                    )}
                    {status === 'COMPLETED' && (
                      <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 px-5 rounded-xl text-sm transition-all">
                        <RefreshCw className="w-4 h-4" /> Re-book
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        body {
          background-color: #F8FAFC;
        }
      `}</style>
    </div>
  );
}
