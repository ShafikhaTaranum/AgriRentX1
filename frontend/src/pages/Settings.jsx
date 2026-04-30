import React, { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import { Settings as SettingsIcon, Bell, Lock, CreditCard, HelpCircle, Save, ShieldCheck, Laptop, AlertTriangle, ExternalLink, Mail, MessageSquare, X, Send } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('help');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'agent', text: 'Hello! How can we assist you with AgriRentX today?', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const [emailForm, setEmailForm] = useState({ subject: '', message: '' });
  const [emailSent, setEmailSent] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    // Add user message
    const newMsg = { id: Date.now(), sender: 'user', text: chatInput, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');
    
    // Simulate agent reply
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        sender: 'agent', 
        text: 'Thanks for reaching out! A support agent will be with you shortly to look into this.', 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      <div className="max-w-6xl mx-auto px-6 mt-12 grid md:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <SettingsIcon className="text-green-600" /> Settings
          </h2>
          
          {[
            { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
            { id: 'security', label: 'Security & Password', icon: <Lock className="w-5 h-5" /> },
            { id: 'billing', label: 'Billing & Payouts', icon: <CreditCard className="w-5 h-5" /> },
            { id: 'help', label: 'Help & Support', icon: <HelpCircle className="w-5 h-5" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl font-bold transition-all ${activeTab === tab.id ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-100'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-[2rem] shadow-xl p-8 md:p-12 border border-slate-100 min-h-[500px]">
            
            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-black text-slate-900 mb-8">Notification Preferences</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Booking Requests', desc: 'Get notified when someone requests to rent your equipment.' },
                    { title: 'Payment Updates', desc: 'Alerts regarding successful payouts or issues.' },
                    { title: 'Message Alerts', desc: 'Receive a notification when a user messages you.' },
                    { title: 'Marketing & Offers', desc: 'Occasional promotional emails and platform updates.' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-100 hover:border-green-200 transition gap-4">
                      <div>
                        <p className="font-bold text-slate-900 text-lg">{item.title}</p>
                        <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                        <input type="checkbox" className="sr-only peer" defaultChecked={idx !== 3} />
                        <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
                <div className="mt-10 pt-8 border-t border-slate-100 flex justify-end">
                  <button className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg flex items-center gap-2">
                    <Save className="w-5 h-5" /> Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-black text-slate-900 mb-8">Security & Password</h3>
                
                {/* Change Password */}
                <div className="mb-10">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Change Password</h4>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-green-500 focus:border-green-500 block p-3 font-bold" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-green-500 focus:border-green-500 block p-3 font-bold" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-xl focus:ring-green-500 focus:border-green-500 block p-3 font-bold" />
                    </div>
                    <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-lg mt-2 inline-block">
                      Update Password
                    </button>
                  </div>
                </div>

                {/* 2FA */}
                <div className="mb-10 pt-8 border-t border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border-2 border-green-100 bg-green-50/30 gap-4">
                    <div className="flex items-start gap-4">
                      <ShieldCheck className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold text-slate-900 text-lg">Two-Factor Authentication (2FA)</p>
                        <p className="text-sm text-slate-500 font-medium">Add an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  </div>
                </div>

                {/* Active Sessions */}
                <div className="pt-8 border-t border-slate-100">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Active Sessions</h4>
                      <p className="text-sm text-slate-500 font-medium mt-1">Devices currently logged into your account.</p>
                    </div>
                    <button className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition text-sm flex items-center gap-2">
                       <AlertTriangle className="w-4 h-4" /> Log out all other devices
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                          <Laptop className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Windows PC • Chrome</p>
                          <p className="text-xs text-green-600 font-bold mt-0.5">Active Now • Pune, IN</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Billing Tab */}
            {activeTab === 'billing' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-black text-slate-900 mb-8">Billing & Payouts</h3>
                
                <div className="grid md:grid-cols-2 gap-8 mb-10">
                  {/* Payment Methods (For Renting) */}
                  <div className="border border-slate-200 rounded-3xl p-6 bg-slate-50">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-black text-slate-900 text-lg">Payment Methods</h4>
                        <p className="text-sm text-slate-500 font-medium mt-1">For renting equipment</p>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between mb-4 shadow-sm hover:border-green-300 transition cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-blue-900 rounded-md flex items-center justify-center text-white font-black text-xs italic">VISA</div>
                        <div>
                          <p className="font-bold text-slate-900">•••• 4242</p>
                          <p className="text-xs text-slate-500 font-medium">Expires 12/26</p>
                        </div>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Default</span>
                    </div>
                    <button className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 font-bold hover:border-green-500 hover:text-green-600 transition flex items-center justify-center gap-2">
                       + Add New Card
                    </button>
                  </div>

                  {/* Payout Methods (For Owners) */}
                  <div className="border border-slate-200 rounded-3xl p-6 bg-green-50/30">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-black text-slate-900 text-lg">Payout Account</h4>
                        <p className="text-sm text-slate-500 font-medium mt-1">Where your earnings go</p>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between mb-4 shadow-sm hover:border-green-300 transition cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-700">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">HDFC Bank</p>
                          <p className="text-xs text-slate-500 font-medium">Account ending in 8899</p>
                        </div>
                      </div>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Linked</span>
                    </div>
                    <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition shadow-lg">
                       Update Bank Account
                    </button>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest">Recent Activity</h4>
                    </div>
                    <button onClick={() => window.location.href = '/payment-history'} className="text-green-600 font-bold hover:underline text-sm flex items-center gap-1">
                       View All <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-center py-6 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                    <p className="text-slate-500 font-medium">Head over to the <a href="/payment-history" className="text-green-600 font-bold hover:underline">Payment History</a> page to see detailed transactions.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Help Tab */}
            {activeTab === 'help' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="text-2xl font-black text-slate-900 mb-8">Help & Support</h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-10">
                  <div 
                    className="border border-slate-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition cursor-pointer bg-white group"
                    onClick={() => setIsEmailOpen(true)}
                  >
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
                      <Mail className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Email Support</h4>
                    <p className="text-sm text-slate-500 font-medium mb-4">Reach out to our team directly. We typically respond within 24 hours.</p>
                    <span className="text-blue-600 font-bold text-sm flex items-center gap-1">support@agrirentx.com <ExternalLink className="w-3 h-3" /></span>
                  </div>
                  
                  <div 
                    className="border border-slate-200 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition cursor-pointer bg-white group"
                    onClick={() => setIsChatOpen(true)}
                  >
                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">Live Chat</h4>
                    <p className="text-sm text-slate-500 font-medium mb-4">Chat with our agricultural equipment experts for immediate help.</p>
                    <span className="text-green-600 font-bold text-sm flex items-center gap-1">Start a Conversation <ExternalLink className="w-3 h-3" /></span>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Quick Links</h4>
                  <div className="space-y-3">
                    <button onClick={() => window.location.href = '/owner#how-it-works'} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition font-bold text-slate-700">
                      How AgriRentX Works
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </button>
                    <button onClick={() => window.location.href = '/privacy'} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition font-bold text-slate-700">
                      Privacy Policy
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </button>
                    <button onClick={() => window.location.href = '/terms'} className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition font-bold text-slate-700">
                      Terms of Service
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </div>

      </div>

      {/* Live Chat Floating Widget */}
      {isChatOpen && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 max-h-[80vh] bg-white rounded-[2rem] shadow-2xl border border-slate-200 flex flex-col overflow-hidden z-[100] animate-in slide-in-from-bottom-10 fade-in duration-300">
          <div className="bg-green-600 p-4 flex justify-between items-center text-white flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold">AgriRentX Support</h4>
                <p className="text-xs text-green-100 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <button type="button" onClick={() => setIsChatOpen(false)} className="text-white/70 hover:text-white transition p-1 rounded-lg hover:bg-white/10 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto bg-slate-50 p-4 flex flex-col gap-4 min-h-[300px]">
            {chatMessages.map(msg => (
              <div key={msg.id} className={`flex max-w-[80%] ${msg.sender === 'user' ? 'ml-auto' : 'mr-auto'}`}>
                <div className={`p-3 rounded-2xl text-sm ${msg.sender === 'user' ? 'bg-green-600 text-white rounded-tr-sm' : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm'}`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-green-200' : 'text-slate-400'}`}>{msg.time}</p>
                </div>
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>
          
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button type="submit" className="bg-green-600 text-white p-2.5 rounded-xl hover:bg-green-700 transition flex items-center justify-center">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Email Support Modal */}
      {isEmailOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 relative">
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <Mail className="text-blue-600 w-6 h-6" /> Contact Support
              </h3>
              <button 
                onClick={() => { setIsEmailOpen(false); setEmailSent(false); }} 
                className="w-8 h-8 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 md:p-8">
              {emailSent ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-2">Message Sent!</h4>
                  <p className="text-slate-500 font-medium">Thank you for reaching out. Our support team will respond to your registered email address within 24 hours.</p>
                  <button 
                    onClick={() => { setIsEmailOpen(false); setEmailSent(false); }}
                    className="mt-8 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-lg"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if(emailForm.subject && emailForm.message) {
                      setEmailSent(true);
                      setEmailForm({ subject: '', message: '' });
                    }
                  }} 
                  className="space-y-5"
                >
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                    <input 
                      type="text" 
                      required
                      value={emailForm.subject}
                      onChange={e => setEmailForm({...emailForm, subject: e.target.value})}
                      placeholder="What do you need help with?" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                    <textarea 
                      required
                      rows={5}
                      value={emailForm.message}
                      onChange={e => setEmailForm({...emailForm, message: e.target.value})}
                      placeholder="Describe your issue in detail..." 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 mt-2 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
