import { useState, useEffect } from 'react';
import { 
  ArrowLeft, Camera, ChevronRight, Rocket, 
  HelpCircle, ChevronDown, CheckCircle2 
} from 'lucide-react';
import api from '../services/api';
import logo from '../assets/logo.png';

export default function ListEquipment() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    type: 'Tractors',
    hourly_rate: '',
    location: '', // Default from user or hidden
    description: 'A well-maintained agricultural machine ready for field work.',
    image_url: 'https://images.unsplash.com/photo-1594494424758-000c28340d87?auto=format&fit=crop&q=80&w=800',
    min_rental_period: 1,
    total_days_available: 30,
    weekend_availability: true
  });

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
      setFormData(prev => ({ ...prev, location: JSON.parse(userStr).location || 'Punjab, India' }));
    } else {
      window.location.href = '/login';
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleToggle = () => {
    setFormData(prev => ({ ...prev, weekend_availability: !prev.weekend_availability }));
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      // Create a local URL for preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        // For now, setting image_url to preview string to simulate upload
        setFormData(prev => ({ ...prev, image_url: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!user) return;

      const response = await api.post('/equipment', {
        ...formData,
        owner_id: user.id
      });

      setSuccess(true);
      setTimeout(() => window.location.href = '/owner', 2500);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to list equipment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl text-center border border-gray-100">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 border-4 border-green-100">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Machine Listed!</h2>
          <p className="text-slate-500 font-medium mb-8 leading-relaxed">Your machine is now live on AgriRentX. You'll be notified of new booking requests.</p>
          <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
            <div className="bg-green-600 h-full animate-progress-fast"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Reference Match: Dark Green Header */}
      <header className="bg-[#2D4628] text-white px-6 py-4 sticky top-0 z-50 shadow-md">
        <div className="max-w-lg mx-auto flex items-center gap-4">
          <button onClick={() => window.location.href = '/owner'} className="hover:bg-white/10 p-1 rounded-lg transition">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold tracking-tight">List Your Equipment</h1>
        </div>
      </header>

      <main className="max-w-lg mx-auto py-8 px-5">
        <form onSubmit={handleSubmit} className="space-y-10">
          
          {/* Step 1: Photo Upload */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#2D4628] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-black">1</span>
              <h2 className="text-lg font-black text-gray-800 tracking-tight">Photo Upload</h2>
            </div>
            
            <div 
              onClick={() => document.getElementById('imageInput').click()}
              className="border-2 border-dashed border-gray-200 rounded-3xl bg-white p-10 text-center space-y-4 group hover:border-green-600 transition-all cursor-pointer overflow-hidden relative"
            >
              {imagePreview ? (
                <div className="absolute inset-0 w-full h-full">
                  <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <Camera className="w-10 h-10 text-white" />
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-400 group-hover:bg-green-50 group-hover:text-green-600 transition">
                    <Camera className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-gray-900">Add Equipment Photos</h3>
                    <p className="text-gray-400 text-xs mt-1">Clear images help renters trust your listing.</p>
                  </div>
                </>
              )}
              <input 
                id="imageInput"
                type="file" 
                accept="image/*"
                className="hidden" 
                onChange={handleImageSelect}
              />
              <button type="button" className="bg-[#4C6444] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-md hover:bg-[#3d5136] transition relative z-10">
                {imagePreview ? 'Change Image' : 'Select Images'}
              </button>
            </div>
          </section>

          {/* Step 2: Equipment Details */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#2D4628] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-black">2</span>
              <h2 className="text-lg font-black text-gray-800 tracking-tight">Equipment Details</h2>
            </div>
            
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#4C6444] ml-1">Equipment Title & Model</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Deere 5075E Utility Tractor"
                  className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition text-sm font-medium"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#4C6444] ml-1">Category</label>
                <div className="relative">
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-green-600/20 focus:border-green-600 transition text-sm font-medium appearance-none"
                  >
                    <option>Tractors</option>
                    <option>Harvesting</option>
                    <option>Soil Preparation</option>
                    <option>Seeders & Planters</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </section>

          {/* Step 3: Pricing */}
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#2D4628] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-black">3</span>
              <h2 className="text-lg font-black text-gray-800 tracking-tight">Pricing</h2>
            </div>

            <div className="bg-green-50/30 border border-green-100 rounded-[2rem] p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-[#4C6444] ml-1">Daily Rental Rate (₹)</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 font-bold">₹</span>
                  <input 
                    type="number"
                    name="hourly_rate"
                    value={formData.hourly_rate}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full bg-white border border-gray-100 rounded-2xl py-5 pl-10 pr-6 focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-green-600 transition text-2xl font-black text-slate-800"
                    required
                  />
                </div>
              </div>
              <div className="flex items-start gap-3 px-2">
                <div className="p-1 bg-green-100 rounded-full mt-0.5">
                  <HelpCircle className="w-3 h-3 text-green-600" />
                </div>
                <p className="text-[11px] font-medium text-green-800 leading-relaxed">
                  Suggested range for similar models: <span className="font-black">₹1,500 - ₹3,500 / day</span>
                </p>
              </div>
            </div>
          </section>

          {/* Step 4: Availability & Rules */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-[#2D4628] text-white w-7 h-7 rounded-full flex items-center justify-center text-xs font-black">4</span>
              <h2 className="text-lg font-black text-gray-800 tracking-tight">Availability & Rules</h2>
            </div>

            <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">Weekend Availability</h3>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Allow rentals on Sat/Sun</p>
                </div>
                <button 
                  type="button"
                  onClick={handleToggle}
                  className={`w-14 h-8 rounded-full transition-all duration-300 relative ${formData.weekend_availability ? 'bg-green-600' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 ${formData.weekend_availability ? 'left-7' : 'left-1'}`}></div>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-50">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#4C6444]">Min. Rental Period</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      name="min_rental_period"
                      value={formData.min_rental_period}
                      onChange={handleChange}
                      className="w-20 bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-center font-bold focus:outline-none focus:border-green-600 transition"
                    />
                    <span className="text-xs font-bold text-gray-400">Days</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#4C6444]">Total Days Available</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      name="total_days_available"
                      value={formData.total_days_available}
                      onChange={handleChange}
                      className="w-20 bg-gray-50 border border-gray-100 rounded-xl py-3 px-4 text-center font-bold focus:outline-none focus:border-green-600 transition"
                    />
                    <span className="text-xs font-bold text-gray-400">Days</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <div className="pt-6 space-y-4">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#2D4628] hover:bg-[#1a2d18] text-white font-black py-4.5 rounded-2xl transition-all shadow-xl shadow-green-100 flex items-center justify-center gap-3 text-base group disabled:opacity-70"
            >
              {loading ? 'Processing...' : (
                <>
                  List Equipment Now <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-500" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-gray-400 font-medium px-4 leading-relaxed">
              By listing, you agree to AgriRentX's <a href="#" className="underline font-bold text-slate-500">Owner Terms & Conditions</a>.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-black text-center border border-red-100">
              {error}
            </div>
          )}

        </form>
      </main>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-progress-fast {
          animation: progress 2.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
