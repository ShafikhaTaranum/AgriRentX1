import React, { useState } from 'react';
import Header from '../components/Header';
import { Bell, CheckCircle2, Clock, DollarSign, ShieldCheck, XCircle } from 'lucide-react';

export default function Notifications() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'status', title: 'Booking Confirmed', text: 'Your Mahindra Tractor is ready for pickup at Sangli hub.', time: '2 hours ago', read: false, icon: 'check' },
    { id: 2, type: 'payment', title: 'Payment Received', text: 'Successfully received ₹12,400 for John Deere 5310 GearPro rental (ID: TRX-98102).', time: '5 hours ago', read: true, icon: 'dollar' },
    { id: 3, type: 'request', title: 'New Booking Request', text: 'Rajesh Kumar wants to rent your Harvester for 3 days starting March 25th.', time: '10 hours ago', read: false, icon: 'request' },
    { id: 4, type: 'update', title: 'Request Accepted!', text: 'Your request for Power Tiller was accepted by the owner. Pay the deposit now to secure the booking.', time: '1 day ago', read: false, icon: 'accepted' },
    { id: 5, type: 'update', title: 'Machine Unavailable', text: 'Owner rejected your request for Mini Tractor as it is undergoing unscheduled maintenance.', time: '2 days ago', read: true, icon: 'rejected' }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getNotificationIcon = (iconType) => {
    switch (iconType) {
      case 'check': return <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600"><CheckCircle2 className="w-6 h-6" /></div>;
      case 'dollar': return <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600"><DollarSign className="w-6 h-6" /></div>;
      case 'request': return <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600"><Clock className="w-6 h-6" /></div>;
      case 'accepted': return <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600"><ShieldCheck className="w-6 h-6" /></div>;
      case 'rejected': return <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600"><XCircle className="w-6 h-6" /></div>;
      default: return <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400"><Bell className="w-6 h-6" /></div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      <div className="max-w-4xl mx-auto px-6 mt-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-black text-slate-900 flex items-center gap-3 mb-2">
              <Bell className="text-green-600 w-8 h-8" /> All Notifications
            </h1>
            <p className="text-slate-500 font-bold">Stay updated on your rentals and listings.</p>
          </div>
          <button 
            onClick={markAllRead}
            className="text-green-600 font-bold hover:bg-green-50 px-4 py-2 rounded-xl transition border border-transparent hover:border-green-100"
          >
            Mark all as read
          </button>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
          <div className="divide-y divide-slate-100">
            {notifications.map(n => (
              <div 
                key={n.id} 
                className={`p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start transition cursor-pointer hover:bg-slate-50/50 ${n.read ? 'opacity-80' : 'bg-green-50/20 shadow-inner'}`}
                onClick={() => markAsRead(n.id)}
              >
                <div className="flex-shrink-0">
                  {getNotificationIcon(n.icon)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`text-xl font-bold ${n.read ? 'text-slate-800' : 'text-slate-900'}`}>{n.title}</h3>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{n.time}</span>
                  </div>
                  <p className={`text-lg leading-relaxed ${n.read ? 'text-slate-500' : 'text-slate-700 font-medium'}`}>{n.text}</p>
                  
                  {!n.read && (
                    <div className="mt-4 flex gap-3">
                      <button className="bg-slate-900 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-slate-800 transition">View Details</button>
                    </div>
                  )}
                </div>
                {!n.read && (
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
