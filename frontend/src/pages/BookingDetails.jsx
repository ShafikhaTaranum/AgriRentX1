import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, MapPin, Truck, Store, 
  Info, ShieldCheck, CheckCircle2, ChevronRight,
  ChevronLeft, X, Star, FileText, AlertCircle
} from 'lucide-react';
import api from '../services/api';
import logo from '../assets/logo.png';

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [equipment, setEquipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  
  // Helpers
  const getISODate = (date) => date.toISOString().split('T')[0];
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    // Handle ISO strings correctly
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Step 1: Dates & Type
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [rentalType, setRentalType] = useState('daily'); // 'daily' or 'hourly'
  const [startDate, setStartDate] = useState(getISODate(tomorrow));
  const [daysCount, setDaysCount] = useState(5);
  const [hoursCount, setHoursCount] = useState(4);
  
  // Step 2: Logistics
  const [deliveryType, setDeliveryType] = useState('delivery'); // 'delivery' or 'pickup'
  const [address, setAddress] = useState('');

  // Step 3: Agreement
  const [isAgreed, setIsAgreed] = useState(false);

  // Booking status
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await api.get(`/equipment/${id}`);
        setEquipment(response.data);
      } catch (error) {
        console.error('Error fetching equipment:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const calculateEndDate = () => {
    const end = new Date(startDate);
    if (rentalType === 'daily') {
      end.setDate(end.getDate() + daysCount);
    } else {
      // Hourly bookings usually end same day or after N hours
      const h = parseInt(hoursCount) || 1;
      if (h > 24) {
        end.setDate(end.getDate() + Math.floor(h / 24));
      }
    }
    return getISODate(end);
  };

  const handleConfirmBooking = async () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }

    if (!isAgreed) {
      alert("Please agree to the rental contract before proceeding.");
      return;
    }

    setBookingLoading(true);
    try {
      const totalUnits = rentalType === 'daily' ? daysCount : hoursCount;
      const baseRate = rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate;
      const totalCost = (baseRate * totalUnits) + (deliveryType === 'delivery' ? 45 : 0) + 25;

      await api.post('/bookings', {
        equipment_id: id,
        renter_id: user.id,
        start_time: startDate,
        end_time: calculateEndDate(), 
        total_cost: totalCost,
        contract_agreed: 1,
        status: 'pending'
      });
      setShowSuccess(true);
      setTimeout(() => navigate('/my-rentals'), 3000);
    } catch (error) {
      alert(error.response?.data?.error || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/equipment/${id}`)}>
          <img src={logo} className="w-8 h-8 rounded-full border border-green-100" alt="Logo" />
          <span className="font-bold text-slate-800">AgriRent</span>
        </div>
        <button 
          onClick={() => navigate(`/equipment/${id}`)}
          className="p-2 bg-slate-50 rounded-xl hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5 text-slate-500" />
        </button>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Booking Details</h1>
          <p className="text-slate-500 font-semibold mt-1">Review your rental terms and complete checkout</p>
          
          {/* Progress Indicator */}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-green-600">Step {step} of 4</span>
            <div className="flex-1 mx-6 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="bg-green-500 h-full transition-all duration-500" 
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Step 1: Select Dates */}
          <div className={`bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm ${step !== 1 ? 'opacity-60 grayscale pointer-events-none' : ''}`}>
             <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-green-50 rounded-2xl">
                 <Calendar className="w-6 h-6 text-green-600" />
               </div>
                <h2 className="text-xl font-black text-slate-900">Step 1: Select Rental Period</h2>
             </div>

             {/* Rental Type Toggle */}
             <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8 max-w-sm">
                <button 
                  onClick={() => setRentalType('daily')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${rentalType === 'daily' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Daily
                </button>
                <button 
                  onClick={() => setRentalType('hourly')}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${rentalType === 'hourly' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Hourly
                </button>
             </div>
             
             {/* Calendar with real logic */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                   <div className="flex items-center justify-between text-slate-400 text-xs font-black uppercase tracking-widest">
                     <ChevronLeft className="w-4 h-4 cursor-pointer" />
                     <span>{new Date(startDate).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
                     <ChevronRight className="w-4 h-4 cursor-pointer" />
                   </div>
                   <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black text-slate-300">
                     <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                   </div>
                   <div className="grid grid-cols-7 gap-2">
                     {[...Array(31)].map((_, i) => {
                       const day = i + 1;
                       const startDay = new Date(startDate).getDate();
                       const durationInDays = rentalType === 'daily' ? daysCount : Math.floor((hoursCount - 1) / 24);
                       const endDay = startDay + durationInDays;
                       const isSelected = day >= startDay && day <= endDay;
                       const isEdge = day === startDay || day === endDay;
                       return (
                         <div 
                           key={i}
                           className={`h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all
                             ${isSelected ? 'bg-green-100 text-green-700' : 'text-slate-600'}
                             ${isEdge ? 'bg-green-600 text-white shadow-lg shadow-green-100' : ''}
                           `}
                         >
                           {day}
                         </div>
                       );
                     })}
                   </div>
                </div>

                <div className="bg-slate-50 rounded-3xl p-8 space-y-6">
                   <div className="flex justify-between items-start">
                     <div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</span>
                       <div className="text-2xl font-black text-slate-900">
                         {rentalType === 'daily' ? `${daysCount} Days` : `${hoursCount} Hours`}
                       </div>
                     </div>
                     <div className="text-right">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Rate</span>
                       <div className="text-lg font-black text-green-600">
                         ₹{rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate}/{rentalType === 'daily' ? 'day' : 'hr'}
                       </div>
                     </div>
                   </div>

                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Specify {rentalType === 'daily' ? 'Days' : 'Hours'}</label>
                      <div className="flex items-center gap-4">
                        <button 
                          onClick={() => rentalType === 'daily' ? setDaysCount(Math.max(1, daysCount - 1)) : setHoursCount(Math.max(1, hoursCount - 1))}
                          className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center font-bold hover:bg-slate-50 transition shadow-sm"
                        >
                          -
                        </button>
                        <input 
                          type="number" 
                          value={rentalType === 'daily' ? daysCount : hoursCount}
                          onChange={(e) => {
                            const val = Math.max(1, parseInt(e.target.value) || 1);
                            rentalType === 'daily' ? setDaysCount(val) : setHoursCount(val);
                          }}
                          className="w-20 h-10 bg-white rounded-xl border border-slate-200 text-center font-bold outline-none focus:ring-2 focus:ring-green-500/20"
                        />
                        <button 
                          onClick={() => rentalType === 'daily' ? setDaysCount(daysCount + 1) : setHoursCount(hoursCount + 1)}
                          className="w-10 h-10 bg-white rounded-xl border border-slate-200 flex items-center justify-center font-bold hover:bg-slate-50 transition shadow-sm"
                        >
                          +
                        </button>
                      </div>
                   </div>

                   <div className="pt-4 space-y-3 border-t border-slate-200">
                     <div className="flex justify-between text-xs font-bold text-slate-500">
                       <span>Starts:</span>
                       <span className="text-slate-900">{formatDate(startDate)}</span>
                     </div>
                     <div className="flex justify-between text-xs font-bold text-slate-500">
                       <span>Ends:</span>
                       <span className="text-slate-900">{formatDate(calculateEndDate())}</span>
                     </div>
                   </div>
                </div>
             </div>
             {step === 1 && (
               <button onClick={() => setStep(2)} className="w-full mt-10 bg-green-600 text-white font-black py-5 rounded-2xl hover:bg-green-700 transition shadow-xl shadow-green-100">
                 Continue to Logistics
               </button>
             )}
          </div>

          {/* Step 2: Logistics */}
          <div className={`bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm ${step !== 2 ? 'opacity-60 grayscale pointer-events-none' : ''}`}>
             <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-green-50 rounded-2xl">
                 <Truck className="w-6 h-6 text-green-600" />
               </div>
               <h2 className="text-xl font-black text-slate-900">Step 2: Logistics</h2>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div 
                 onClick={() => setDeliveryType('delivery')}
                 className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all ${deliveryType === 'delivery' ? 'border-green-600 bg-green-50/50 shadow-lg shadow-green-50' : 'border-slate-100 hover:border-slate-200'}`}
               >
                 <div className="flex justify-between items-start mb-4">
                   <div className="p-3 bg-white rounded-2xl shadow-sm">
                     <Truck className={`w-5 h-5 ${deliveryType === 'delivery' ? 'text-green-600' : 'text-slate-400'}`} />
                   </div>
                   <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryType === 'delivery' ? 'border-green-600' : 'border-slate-300'}`}>
                     {deliveryType === 'delivery' && <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>}
                   </div>
                 </div>
                 <h3 className="font-black text-slate-900">On-site Delivery</h3>
                 <p className="text-[10px] text-slate-500 font-bold mt-1">We bring the equipment directly to your farm. Flat rate + mileage.</p>
               </div>

               <div 
                 onClick={() => setDeliveryType('pickup')}
                 className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all ${deliveryType === 'pickup' ? 'border-green-600 bg-green-50/50 shadow-lg shadow-green-50' : 'border-slate-100 hover:border-slate-200'}`}
               >
                 <div className="flex justify-between items-start mb-4">
                   <div className="p-3 bg-white rounded-2xl shadow-sm">
                     <Store className={`w-5 h-5 ${deliveryType === 'pickup' ? 'text-green-600' : 'text-slate-400'}`} />
                   </div>
                   <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${deliveryType === 'pickup' ? 'border-green-600' : 'border-slate-300'}`}>
                     {deliveryType === 'pickup' && <div className="w-2.5 h-2.5 bg-green-600 rounded-full"></div>}
                   </div>
                 </div>
                 <h3 className="font-black text-slate-900">Self-Pickup</h3>
                 <p className="text-[10px] text-slate-500 font-bold mt-1">Pick up from our depot. No additional delivery charges.</p>
               </div>
             </div>

             <div className="mt-8 transition-all duration-300">
                {deliveryType === 'delivery' ? (
                  <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                    <label className="text-xs font-black text-slate-900 mb-3 block">Delivery Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input 
                        type="text" 
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 py-5 pl-16 pr-6 rounded-2xl outline-none focus:ring-2 focus:ring-green-500/20 text-sm font-bold"
                        placeholder="Enter farm address or pin code"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Pickup Location</label>
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-xl shadow-sm text-green-600">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900">{equipment?.location || 'Main Depot - Sangli Terminal'}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5">Please bring a valid ID and confirmation code.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

             <div className="flex gap-4 mt-10">
               <button onClick={() => setStep(1)} className="flex-1 bg-slate-100 text-slate-900 font-black py-5 rounded-2xl hover:bg-slate-200 transition">Back</button>
               <button onClick={() => setStep(3)} className="flex-[2] bg-green-600 text-white font-black py-5 rounded-2xl hover:bg-green-700 transition shadow-xl shadow-green-100">Continue to Agreement</button>
             </div>
          </div>

          {/* Step 3: Rental Agreement */}
          <div className={`bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm ${step !== 3 ? 'opacity-60 grayscale pointer-events-none' : ''}`}>
             <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-green-50 rounded-2xl">
                 <FileText className="w-6 h-6 text-green-600" />
               </div>
               <h2 className="text-xl font-black text-slate-900">Step 3: Rental Agreement</h2>
             </div>

             <div className="bg-slate-50 rounded-3xl p-8 max-h-80 overflow-y-auto mb-8 border border-slate-100">
                <div className="prose prose-slate prose-sm font-semibold text-slate-600">
                  <h4 className="text-slate-900 font-black">1. Liability for Damages</h4>
                  <p>The Renter assumes full financial responsibility for any damage, loss, or theft of the equipment during the rental period. This includes accidental damage beyond normal wear and tear.</p>
                  
                  <h4 className="text-slate-900 font-black mt-4">2. Proper Usage</h4>
                  <p>Equipment must be used only for its intended purpose and by qualified operators. Any misuse that leads to mechanical failure will be billed to the Renter at full repair cost.</p>
                  
                  <h4 className="text-slate-900 font-black mt-4">3. Legal Protection</h4>
                  <p>In case of significant damage, the Renter agrees to pay the amount determined by an authorized service center within 7 days of the claim. Failure to do so may result in legal action.</p>
                  
                  <h4 className="text-slate-900 font-black mt-4">4. Insurance Coverage</h4>
                  <p>The included protection plan covers minor repairs (up to ₹5,000). Costs exceeding this amount are the sole responsibility of the Renter.</p>
                </div>
             </div>

             <label className="flex items-start gap-4 p-6 bg-green-50/50 rounded-2xl border-2 border-green-100 cursor-pointer group transition-all hover:bg-green-50">
                <div className="relative mt-1">
                  <input 
                    type="checkbox" 
                    checked={isAgreed}
                    onChange={(e) => setIsAgreed(e.target.checked)}
                    className="w-5 h-5 border-2 border-green-200 rounded text-green-600 focus:ring-green-500 cursor-pointer"
                  />
                </div>
                <div className="text-sm">
                  <p className="font-black text-slate-900">I agree to the Legal Rental Contract</p>
                  <p className="text-xs font-bold text-slate-500 mt-1">By checking this, I acknowledge that I am legally responsible for any damage to the machine during the rental period.</p>
                </div>
             </label>

             {!isAgreed && step === 3 && (
               <div className="flex items-center gap-2 mt-4 text-orange-600 bg-orange-50 p-4 rounded-xl border border-orange-100 animate-in fade-in zoom-in duration-300">
                 <AlertCircle className="w-4 h-4" />
                 <p className="text-[10px] font-black uppercase tracking-widest">Action Required: You must agree to the terms</p>
               </div>
             )}

             <div className="flex gap-4 mt-10">
               <button onClick={() => setStep(2)} className="flex-1 bg-slate-100 text-slate-900 font-black py-5 rounded-2xl hover:bg-slate-200 transition">Back</button>
               <button 
                 disabled={!isAgreed}
                 onClick={() => setStep(4)} 
                 className={`flex-[2] font-black py-5 rounded-2xl transition shadow-xl ${isAgreed ? 'bg-green-600 text-white hover:bg-green-700 shadow-green-100' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
               >
                 Continue to Summary
               </button>
             </div>
          </div>

          {/* Step 4: Summary */}
          <div className={`bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm ${step !== 4 ? 'opacity-60 grayscale pointer-events-none' : ''}`}>
             <div className="flex items-center gap-4 mb-8">
               <div className="p-3 bg-green-50 rounded-2xl">
                 <ShieldCheck className="w-6 h-6 text-green-600" />
               </div>
               <h2 className="text-xl font-black text-slate-900">Step 4: Review & Confirm</h2>
             </div>

             <div className="flex flex-col md:flex-row gap-6 p-6 bg-slate-50 rounded-3xl mb-10">
               <img src={equipment.image_url} className="w-24 h-24 object-cover rounded-2xl" alt={equipment.name} />
               <div className="flex-1">
                 <h4 className="font-black text-slate-900">{equipment.name}</h4>
                 <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{equipment.type}</p>
                 <div className="flex items-center gap-1 mt-2 text-orange-500 font-black text-sm">
                   <Star className="w-3.5 h-3.5 fill-current" /> 4.9 <span className="text-slate-400 font-bold ml-1">(124 reviews)</span>
                 </div>
               </div>
                <div className="md:text-right">
                   <p className="text-xs text-slate-400 font-bold">₹{rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate}/{rentalType === 'daily' ? 'day' : 'hr'}</p>
                   <p className="text-xl font-black text-slate-900 mt-1">₹{(rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate) * (rentalType === 'daily' ? daysCount : hoursCount)}</p>
                </div>
             </div>

             <div className="space-y-4 pb-8 border-b border-slate-50">
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Logistics ({deliveryType === 'delivery' ? 'On-site Delivery' : 'Self-Pickup'})</span>
                  <span className="text-slate-900">{deliveryType === 'delivery' ? (address || 'To be provided') : 'Main Depot'}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Dates</span>
                  <span className="text-slate-900">{formatDate(startDate)} - {formatDate(calculateEndDate())}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Contract Status</span>
                  <span className="text-green-600 font-black flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Signed & Agreed</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Rental Subtotal ({rentalType === 'daily' ? `${daysCount} days` : `${hoursCount} hours`})</span>
                  <span className="text-slate-900">₹{(rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate) * (rentalType === 'daily' ? daysCount : hoursCount)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>{deliveryType === 'delivery' ? 'Delivery Fee' : 'Service Fee'}</span>
                  <span className="text-slate-900">₹{deliveryType === 'delivery' ? '45.00' : '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>Insurance & Protection</span>
                  <span className="text-slate-900">₹25.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-8">
                <span className="text-xl font-black text-slate-900">Total</span>
                <span className="text-3xl font-black text-green-600 tracking-tighter">
                  ₹{((rentalType === 'daily' ? equipment.hourly_rate * 8 : equipment.hourly_rate) * (rentalType === 'daily' ? daysCount : hoursCount)) + (deliveryType === 'delivery' ? 45 : 0) + 25}
                </span>
              </div>

             <div className="flex flex-col sm:flex-row gap-4">
               <button onClick={() => setStep(3)} className="flex-1 bg-slate-100 text-slate-900 font-black py-5 rounded-2xl hover:bg-slate-200 transition">Back</button>
               <button 
                 onClick={handleConfirmBooking}
                 disabled={bookingLoading}
                 className="flex-[2] bg-green-600 text-white font-black py-5 rounded-2xl hover:bg-green-700 transition shadow-xl shadow-green-100 flex items-center justify-center gap-3 disabled:opacity-70"
               >
                  {bookingLoading ? (
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>Confirm and Request <ChevronRight className="w-5 h-5" /></>
                   )}
               </button>
               <button className="flex-1 border-2 border-slate-100 text-slate-500 font-black py-5 rounded-2xl hover:bg-slate-50 transition">Save Draft</button>
             </div>
             
             <p className="text-[10px] text-center text-slate-400 font-bold mt-8 uppercase tracking-[1px] max-w-sm mx-auto leading-relaxed">
                Legally binding contract and damage waiver policies applied. Your card will be authorized for a $500 security deposit.
             </p>
          </div>
        </div>

        {/* Footer info matching layout */}
        <div className="mt-20 flex flex-col items-center space-y-4">
           <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest text-slate-400">
             <button className="hover:text-green-600">Help Center</button>
             <button className="hover:text-green-600">Safety Tips</button>
             <button className="hover:text-green-600">Privacy</button>
           </div>
           <p className="text-[10px] font-bold text-slate-400">© 2026 AgriRentX Inc. All rights reserved.</p>
        </div>
      </main>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-6">
          <div className="bg-white rounded-[4rem] p-12 max-w-sm w-full text-center shadow-2xl scale-in-center">
             <div className="w-32 h-32 bg-green-50 rounded-[3rem] flex items-center justify-center mx-auto mb-8 border-4 border-green-100 text-green-600 shadow-xl shadow-green-100/50">
                <CheckCircle2 className="w-16 h-16" />
             </div>
             <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Request Sent!</h3>
             <p className="text-slate-500 font-semibold mb-10 leading-relaxed text-sm">
               Your booking request has been sent to the owner for approval. Redirecting you shortly...
             </p>
             <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden shadow-inner">
                <div className="bg-green-600 h-full w-full animate-progress-modal"></div>
             </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes progress-modal { 0% { width: 0%; } 100% { width: 100%; } }
        .animate-progress-modal { animation: progress-modal 3s ease-in-out forwards; }
        .scale-in-center { animation: scale-in-center 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
        @keyframes scale-in-center { 0% { transform: scale(0); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}
