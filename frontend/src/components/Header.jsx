import { useState } from 'react';
import { 
  Search, Bell, User, LogOut, Settings, 
  CreditCard, ChevronRight, CheckCircle2, 
  DollarSign, XCircle, Clock, ShieldCheck,
  XCircle as XCircleIcon
} from 'lucide-react';
import logo from '../assets/logo.png';

export default function Header({ 
  searchValue, 
  onSearchChange, 
  onSearchKeyDown, 
  activePage = 'home' 
}) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Notifications as State
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'status', title: 'Booking Confirmed', text: 'Your Mahindra Tractor is ready for pickup.', time: '2h ago', read: false, icon: 'check' },
    { id: 2, type: 'payment', title: 'Payment Received', text: 'Received ₹12,400 for John Deere rental.', time: '5h ago', read: true, icon: 'dollar' },
    { id: 3, type: 'request', title: 'New Booking Request', text: 'Rajesh Kumar wants to rent your Harvester.', time: '10h ago', read: false, icon: 'request', ownerOnly: true },
    { id: 4, type: 'update', title: 'Request Accepted!', text: 'Your request for Power Tiller was accepted. Pay now to secure.', time: '1d ago', read: false, icon: 'accepted' },
    { id: 5, type: 'update', title: 'Machine Unavailable', text: 'Owner rejected your request for Mini Tractor.', time: '2d ago', read: true, icon: 'rejected' }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (iconType) => {
    switch (iconType) {
      case 'check': return <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600"><CheckCircle2 className="w-5 h-5" /></div>;
      case 'dollar': return <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><DollarSign className="w-5 h-5" /></div>;
      case 'request': return <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600"><Clock className="w-5 h-5" /></div>;
      case 'accepted': return <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600"><ShieldCheck className="w-5 h-5" /></div>;
      case 'rejected': return <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center text-red-600"><XCircleIcon className="w-5 h-5" /></div>;
      default: return <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><Bell className="w-5 h-5" /></div>;
    }
  };

  const toggleNotif = () => {
    setIsNotifOpen(!isNotifOpen);
    setIsProfileOpen(false);
  };

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
    setIsNotifOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Brand & Navigation */}
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '/'}>
            <img src={logo} alt="AgriRentX" className="w-10 h-10 rounded-full border-2 border-green-600" />
            <h1 className="text-2xl font-bold flex">
              <span className="text-green-700">AgriRent</span>
              <span className="text-orange-500">X</span>
            </h1>
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500">
            <button 
              onClick={() => window.location.href = '/browse'} 
              className={`${activePage === 'catalog' ? 'text-slate-900 border-b-2 border-green-600 pb-1' : 'hover:text-slate-900 transition'}`}
            >
              Catalog
            </button>
            <button 
              onClick={() => window.location.href = '/owner'} 
              className={`${activePage === 'owner' ? 'text-slate-900 border-b-2 border-green-600 pb-1' : 'hover:text-slate-900 transition'}`}
            >
              Owner Benefits
            </button>
            <button 
              onClick={() => window.location.href = '/my-rentals'} 
              className={`${activePage === 'rentals' ? 'text-slate-900 border-b-2 border-green-600 pb-1' : 'hover:text-slate-900 transition'}`}
            >
              My Rentals
            </button>
          </div>
        </div>

        {/* Right Content: Search, Notifications, Profile */}
        <div className="flex items-center gap-6">
          <div className="relative hidden lg:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              placeholder="Search..."
              className="bg-slate-100 rounded-xl py-2.5 pl-12 pr-6 w-64 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              value={searchValue}
              onChange={onSearchChange}
              onKeyDown={onSearchKeyDown}
            />
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button 
              onClick={toggleNotif}
              className="relative cursor-pointer group p-2 hover:bg-slate-50 rounded-full transition"
            >
              <Bell className={`w-6 h-6 ${isNotifOpen ? 'text-green-600' : 'text-slate-400'} group-hover:text-green-600 transition`} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">{unreadCount}</span>
              )}
            </button>

            {isNotifOpen && (
              <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-100 rounded-[1.5rem] shadow-2xl p-4 z-50">
                <div className="flex justify-between items-center mb-4 px-2">
                  <h3 className="font-bold text-slate-800">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllRead} 
                      className="text-xs text-green-600 font-bold hover:underline bg-green-50 px-2 py-1 rounded-md"
                    >
                      Mark read
                    </button>
                  )}
                </div>
                <div className="space-y-1 max-h-[400px] overflow-y-auto pr-1">
                  {notifications.map(n => (
                    <div 
                      key={n.id} 
                      onClick={() => {
                        setNotifications(notifications.map(x => x.id === n.id ? {...x, read: true} : x));
                        window.location.href = '/notifications'; 
                      }}
                      className={`p-3 rounded-2xl cursor-pointer transition flex gap-3 items-start ${n.read ? 'hover:bg-slate-50 opacity-70' : 'bg-green-50/50 hover:bg-green-50'}`}
                    >
                      <div className="mt-1 flex-shrink-0">{getNotificationIcon(n.icon)}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                           <p className={`text-sm ${n.read ? 'font-medium' : 'font-black text-slate-900'}`}>{n.title}</p>
                           {!n.read && <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>}
                        </div>
                        <p className={`text-xs mt-0.5 line-clamp-2 ${n.read ? 'text-slate-500' : 'text-slate-700 font-medium'}`}>{n.text}</p>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => window.location.href = '/notifications'}
                  className="w-full mt-4 py-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                >
                  View All
                </button>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <div 
              onClick={toggleProfile}
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${isProfileOpen ? 'border-green-600 bg-green-50 text-green-600' : 'border-slate-200 bg-slate-50 text-slate-400 hover:border-green-200 hover:text-green-600'}`}
            >
              <User className="w-6 h-6" />
            </div>

            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-100 rounded-[1.5rem] shadow-2xl overflow-hidden z-50">
                <div className="p-6 bg-slate-50/50 border-b border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">User Account</p>
                  <p className="font-black text-slate-900 truncate">Mohammed Rafi</p>
                </div>
                <div className="p-2">
                  <button 
                    onClick={() => window.location.href = '/profile'}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition text-sm font-bold text-slate-700"
                  >
                    <User className="w-5 h-5 text-slate-400" /> My Profile
                  </button>
                  <button 
                    onClick={() => window.location.href = '/settings'}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition text-sm font-bold text-slate-700"
                  >
                    <Settings className="w-5 h-5 text-slate-400" /> Settings
                  </button>
                  <div className="h-px bg-slate-100 my-2 mx-2"></div>
                  <button 
                    onClick={() => {
                        localStorage.removeItem('user');
                        window.location.href = '/login';
                    }}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition text-sm font-bold text-red-600"
                  >
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
