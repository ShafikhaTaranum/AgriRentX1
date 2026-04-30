import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, Heart, MapPin, Calendar, 
  Info, ShieldCheck, CheckCircle2, ChevronRight,
  MessageSquare, Share2, MoreHorizontal, ChevronLeft
} from 'lucide-react';
import api from '../services/api';
import logo from '../assets/logo.png';

export default function EquipmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [equipment, setEquipment] = useState(null);
  const [relatedEquipment, setRelatedEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
   const [activeImageIndex, setActiveImageIndex] = useState(0);
   const [rentalType, setRentalType] = useState('daily'); // 'daily' or 'hourly'
   const [hoursCount, setHoursCount] = useState(4);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/equipment/${id}`);
        const data = response.data;
        
        // Parse gallery images if they exist
        if (data.gallery_images) {
           try {
             data.gallery = JSON.parse(data.gallery_images);
           } catch (e) {
             data.gallery = [data.image_url];
           }
        } else {
           data.gallery = [data.image_url];
        }
        
        setEquipment(data);
        setActiveImageIndex(0);

        // Fetch related equipment (same type, excluding current)
        const relatedResponse = await api.get('/equipment', {
          params: { type: data.type }
        });
        setRelatedEquipment(relatedResponse.data.filter(item => item.id !== parseInt(id)).slice(0, 3));
        
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
    window.scrollTo(0, 0);
  }, [id]);

  const handleRentNow = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/booking/${id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 font-bold animate-pulse text-sm uppercase tracking-widest">Loading Premium Specs...</p>
        </div>
      </div>
    );
  }

  if (!equipment) return <div className="p-10 text-center">Equipment not found</div>;

  const gallery = equipment.gallery || [equipment.image_url];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Premium Navbar */}
      <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-[100] transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('/')}>
              <div className="relative group-hover:rotate-[360deg] transition-transform duration-700">
                <img src={logo} alt="AgriRentX" className="w-10 h-10 rounded-full border-2 border-green-600 shadow-lg shadow-green-100" />
                <div className="absolute inset-0 bg-green-400/20 rounded-full animate-ping group-hover:hidden"></div>
              </div>
              <h1 className="text-2xl font-bold flex tracking-tight">
                <span className="text-green-700">AgriRent</span>
                <span className="text-orange-500">X</span>
              </h1>
            </div>
            <div className="hidden md:flex gap-8 text-[11px] font-black uppercase tracking-widest text-slate-400">
              <button onClick={() => navigate('/browse')} className="hover:text-green-600 transition">Catalog</button>
              <button onClick={() => navigate('/my-rentals')} className="hover:text-green-600 transition">My Rentals</button>
              <button className="hover:text-green-600 transition">Support</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button className="bg-slate-50 p-2.5 rounded-2xl text-slate-400 hover:text-slate-900 hover:bg-white hover:shadow-xl transition-all duration-300">
               <Share2 className="w-5 h-5" />
             </button>
             <button className="bg-slate-50 p-2.5 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-white hover:shadow-xl transition-all duration-300">
               <Heart className="w-5 h-5" />
             </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumbs Match Reference */}
        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-8">
          <span className="cursor-pointer hover:text-green-600 transition" onClick={() => navigate('/browse')}>Farming Equipment</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="cursor-pointer hover:text-green-600 transition">{equipment.type}</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900">{equipment.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: Multi-Angle Gallery */}
          <div className="lg:col-span-8 space-y-8">
            <div className="relative rounded-[3rem] overflow-hidden bg-white aspect-[16/10] group shadow-2xl shadow-slate-200 border border-slate-100">
              <img 
                src={gallery[activeImageIndex]} 
                alt={equipment.name} 
                className="w-full h-full object-cover transition duration-1000 group-hover:scale-105"
              />
              
              {/* Navigation Arrows */}
              <button 
                onClick={() => setActiveImageIndex((activeImageIndex - 1 + gallery.length) % gallery.length)}
                className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setActiveImageIndex((activeImageIndex + 1) % gallery.length)}
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="absolute bottom-8 right-8 bg-black/60 backdrop-blur-xl text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/20">
                {activeImageIndex + 1} / {gallery.length}
              </div>
            </div>

            {/* Thumbnails - Ajio/Flipkart Style */}
            <div className="grid grid-cols-4 md:grid-cols-5 gap-6">
              {gallery.map((img, i) => (
                <div 
                  key={i} 
                  onClick={() => setActiveImageIndex(i)}
                  className={`aspect-square rounded-3xl overflow-hidden border-4 transition-all duration-500 cursor-pointer shadow-lg ${i === activeImageIndex ? 'border-green-600 scale-105 shadow-green-100' : 'border-white hover:border-slate-200 opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Angle ${i + 1}`} />
                </div>
              ))}
              {gallery.length < 5 && (
                <div className="aspect-square rounded-3xl bg-slate-100 border-4 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 gap-2 opacity-50 cursor-not-allowed">
                   <MoreHorizontal className="w-6 h-6" />
                   <span className="text-[9px] font-black uppercase">Coming Soon</span>
                </div>
              )}
            </div>

            {/* About & Specs */}
            <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-sm space-y-16">
              <section className="space-y-6">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                  About this Equipment
                  <div className="h-1 w-20 bg-green-600 rounded-full mt-1"></div>
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed font-semibold">
                  {equipment.description || "Premium agricultural solution for high-yield farming."}
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  {['OPS Ready', 'IVT Transmission', 'ILS Front Axle', 'Climate Control'].map(tag => (
                    <div key={tag} className="flex items-center gap-2 bg-slate-50 text-slate-600 px-6 py-3 rounded-2xl text-xs font-black border border-slate-100 transition-colors hover:bg-green-50 hover:text-green-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full shadow-sm shadow-green-100"></div>
                      {tag}
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-10">
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Technical Specifications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                  <SpecRow label="Horsepower" value={equipment.horsepower || "410 hp"} />
                  <SpecRow label="Fuel Type" value={equipment.fuel_type || "Diesel / DEF"} />
                  <SpecRow label="Year" value={equipment.year || "2023"} />
                  <SpecRow label="Drive Type" value={equipment.drive_type || "MFWD"} />
                  <SpecRow label="Usage Hours" value={(equipment.hours || "450") + " hrs"} />
                  <SpecRow label="Weight" value={equipment.weight || "32,500 lbs"} />
                </div>
              </section>
            </div>

            {/* Related Equipment Section */}
            <section className="space-y-8 pt-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Related Equipment</h2>
                <button 
                  onClick={() => navigate('/browse')}
                  className="text-green-600 text-sm font-black uppercase tracking-widest hover:translate-x-2 transition-transform inline-flex items-center gap-2"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedEquipment.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => navigate(`/equipment/${item.id}`)}
                    className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden group cursor-pointer hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500"
                  >
                    <div className="h-48 relative overflow-hidden">
                      <img src={item.image_url} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={item.name} />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-slate-100">
                        {item.type}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-black text-slate-900 group-hover:text-green-600 transition text-sm mb-2">{item.name}</h4>
                      <p className="text-lg font-black text-slate-900">₹{item.hourly_rate}<span className="text-slate-400 text-[10px] font-bold">/hr</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: Booking Sidebar */}
          <div className="lg:col-span-4">
            <aside className="sticky top-28 space-y-8">
              <div className="bg-white rounded-[3.5rem] border border-slate-100 p-10 shadow-2xl shadow-slate-200/50 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-50 rounded-full opacity-50 blur-3xl"></div>
                
                <div className="relative z-10">
                   <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-5xl font-black text-slate-900 tracking-tighter">
                        ₹{rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate}
                      </p>
                      <p className="text-slate-400 text-xs font-black mt-2 uppercase tracking-[3px]">/ {rentalType === 'daily' ? 'Day' : 'Hour'}</p>
                    </div>
                    <div className="bg-green-100/80 backdrop-blur-md text-green-700 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-green-200 shadow-sm shadow-green-50 flex items-center gap-2">
                       <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                       Available
                    </div>
                  </div>

                  <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8">
                     <button 
                       onClick={() => setRentalType('daily')}
                       className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${rentalType === 'daily' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-400'}`}
                     >
                       Daily
                     </button>
                     <button 
                       onClick={() => setRentalType('hourly')}
                       className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${rentalType === 'hourly' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-400'}`}
                     >
                       Hourly
                     </button>
                  </div>

                  <div className="space-y-5">
                    <div 
                      onClick={() => navigate(`/booking/${id}`)}
                      className="bg-slate-50/80 rounded-3xl p-6 border border-slate-100 group cursor-pointer hover:bg-white transition-all hover:shadow-xl hover:shadow-slate-100"
                    >
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">Rental Period</label>
                      <div className="flex items-center justify-between text-sm font-black">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-green-600" />
                          <span>
                            {new Date(Date.now() + 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} - {new Date(Date.now() + 2 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-green-600 transition transform group-hover:translate-x-1" />
                      </div>
                    </div>

                    <div 
                      onClick={() => navigate(`/booking/${id}`)}
                      className="bg-slate-50/80 rounded-3xl p-6 border border-slate-100 group cursor-pointer hover:bg-white transition-all hover:shadow-xl hover:shadow-slate-100"
                    >
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-3">Service Location</label>
                      <div className="flex items-center gap-3 text-sm font-black">
                         <MapPin className="w-5 h-5 text-orange-500" />
                         <span>{equipment.location}</span>
                      </div>
                    </div>
                  </div>

                   <div className="mt-10 pt-10 border-t border-slate-50 space-y-5">
                    <PriceRow 
                      label={rentalType === 'daily' ? `₹${equipment.hourly_rate * 8} × 1 day` : `₹${equipment.hourly_rate} × ${hoursCount} hours`} 
                      value={`₹${rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate * hoursCount}`} 
                    />
                    <PriceRow label="Premium Insurance" value="₹120" />
                    <PriceRow label="Eco Cleaning Fee" value="₹85" />
                    <div className="flex justify-between items-center pt-4">
                      <span className="text-xl font-black text-slate-900">Total Price</span>
                      <span className="text-3xl font-black text-green-600 tracking-tighter">
                        ₹{(rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate * hoursCount) + 205}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={handleRentNow}
                    disabled={bookingLoading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-6 rounded-3xl mt-12 transition-all shadow-2xl shadow-green-100 flex items-center justify-center gap-4 disabled:opacity-70 group active:scale-95"
                  >
                    {bookingLoading ? (
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <ShieldCheck className="w-6 h-6 group-hover:scale-110 transition" /> 
                        Rent Now
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-center text-slate-400 font-bold mt-6 uppercase tracking-[2px]">
                    Price includes GST & Platform Fee
                  </p>
                </div>
              </div>

              {/* Enhanced Owner Profile */}
              <div className="bg-white rounded-[3rem] border border-slate-100 p-8 flex flex-col items-center text-center group transition-all shadow-sm hover:shadow-2xl hover:shadow-slate-200">
                <div className="w-24 h-24 bg-green-50 rounded-[2rem] p-1.5 mb-6 border-2 border-slate-50 shadow-inner group-hover:rotate-12 transition-transform duration-500">
                  <img src={`https://i.pravatar.cc/150?u=${equipment.owner_id}`} className="w-full h-full object-cover rounded-[1.8rem]" alt="Owner" />
                </div>
                <h4 className="font-black text-slate-900 text-lg mb-1">{equipment.owner_name || "Premium Farmer"}</h4>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Verified Equipment Owner</p>
                
                <div className="flex gap-8 mb-8 w-full">
                  <div className="flex-1 text-center">
                    <p className="text-sm font-black text-slate-900">24</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Listings</p>
                  </div>
                  <div className="h-8 w-px bg-slate-100"></div>
                  <div className="flex-1 text-center text-orange-500">
                    <p className="text-sm font-black flex items-center justify-center gap-1">4.9 <Star className="w-3 h-3 fill-current" /></p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Rating</p>
                  </div>
                </div>

                <div className="flex w-full gap-4">
                  <button className="flex-1 bg-slate-50 text-slate-900 font-black py-4 rounded-2xl text-xs hover:bg-slate-100 transition flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" /> Message
                  </button>
                  <button className="flex-1 bg-green-50 text-green-700 font-black py-4 rounded-2xl text-xs hover:bg-green-100 transition">
                    Profile
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white rounded-[4rem] p-12 max-w-sm w-full text-center shadow-2xl scale-in-center">
             <div className="w-32 h-32 bg-green-50 rounded-[3rem] flex items-center justify-center mx-auto mb-8 border-4 border-green-100 text-green-600 shadow-xl shadow-green-100/50">
                <CheckCircle2 className="w-16 h-16" />
             </div>
             <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Booking Sent!</h3>
             <p className="text-slate-500 font-semibold mb-10 leading-relaxed text-sm">
               The owner has been notified of your request. Redirecting you shortly...
             </p>
             <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden shadow-inner">
                <div className="bg-green-600 h-full w-full animate-progress-modal"></div>
             </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes progress-modal { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progress-modal { animation: progress-modal 2s ease-in-out forwards; }
        .scale-in-center { animation: scale-in-center 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
        @keyframes scale-in-center { 0% { transform: scale(0); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}

function SpecRow({ label, value }) {
  return (
    <div className="flex justify-between items-center group py-4 border-b border-slate-50 hover:border-green-100 transition-colors">
      <span className="text-[11px] font-black text-slate-400 uppercase tracking-[2px]">{label}</span>
      <span className="text-base font-black text-slate-800 transition-colors group-hover:text-green-600 underline decoration-slate-100 decoration-4 underline-offset-4">{value}</span>
    </div>
  );
}

function PriceRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm font-bold text-slate-500 transition-colors hover:text-slate-900">
      <span className="flex items-center gap-2">
        <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
        {label}
      </span>
      <span className="text-slate-900">{value}</span>
    </div>
  );
}
