import React, { useState, useRef } from 'react';
import Header from '../components/Header';
import { User, Mail, MapPin, Phone, Shield, Edit2, Save, X, Camera } from 'lucide-react';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  
  // Profile Data States
  const [profileData, setProfileData] = useState({
    name: 'Mohammed Rafi',
    email: 'mohammed.rafi@example.com',
    phone: '+91 98765 43210',
    address: 'Pune, Maharashtra, India',
    coverPhoto: null, // null means use default gradient
    avatar: null      // null means use default icon
  });

  // Temp state for editing
  const [editData, setEditData] = useState({ ...profileData });

  // Refs for hidden file inputs
  const coverInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel edit - revert changes
      setEditData({ ...profileData });
    }
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    setProfileData({ ...editData });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      if (type === 'cover') {
        setProfileData(prev => ({ ...prev, coverPhoto: imageUrl }));
        setEditData(prev => ({ ...prev, coverPhoto: imageUrl }));
      } else if (type === 'avatar') {
        setProfileData(prev => ({ ...prev, avatar: imageUrl }));
        setEditData(prev => ({ ...prev, avatar: imageUrl }));
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hidden File Inputs */}
      <input 
        type="file" 
        accept="image/*" 
        ref={coverInputRef} 
        onChange={(e) => handleFileChange(e, 'cover')} 
        className="hidden" 
      />
      <input 
        type="file" 
        accept="image/*" 
        ref={avatarInputRef} 
        onChange={(e) => handleFileChange(e, 'avatar')} 
        className="hidden" 
      />

      <div className="max-w-4xl mx-auto px-6 mt-12">
        <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden relative">
          
          {/* Cover */}
          <div 
            className="h-48 md:h-64 relative bg-cover bg-center"
            style={profileData.coverPhoto ? { backgroundImage: `url(${profileData.coverPhoto})` } : { backgroundImage: 'linear-gradient(to right, #16a34a, #2563eb)' }}
          >
            <button 
              onClick={() => coverInputRef.current.click()}
              className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white backdrop-blur-sm px-4 py-2 rounded-lg font-bold transition flex items-center gap-2 text-sm z-10"
            >
              <Camera className="w-4 h-4" /> Edit Cover
            </button>
          </div>
          
          <div className="px-8 pb-12">
            {/* Avatar & Info Header */}
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-20 md:-mt-24 mb-10 relative z-20">
              {/* Avatar Box */}
              <div className="w-40 h-40 bg-white rounded-full p-2 shadow-2xl flex-shrink-0">
                <div 
                  className="w-full h-full bg-slate-200 rounded-full overflow-hidden flex items-center justify-center relative group bg-cover bg-center cursor-pointer"
                  style={profileData.avatar ? { backgroundImage: `url(${profileData.avatar})` } : {}}
                  onClick={() => avatarInputRef.current.click()}
                >
                  {!profileData.avatar && <User className="w-16 h-16 text-slate-400" />}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <Camera className="text-white w-8 h-8" />
                  </div>
                </div>
              </div>

              {/* Name & Title */}
              <div className="flex-1 text-center md:text-left mb-2">
                {isEditing ? (
                  <input 
                    type="text" 
                    name="name"
                    value={editData.name} 
                    onChange={handleChange}
                    className="text-3xl md:text-4xl font-black text-slate-900 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 w-full md:w-3/4 focus:ring-2 focus:ring-green-500 focus:outline-none mb-2"
                  />
                ) : (
                  <h1 className="text-3xl md:text-4xl font-black text-slate-900 flex items-center justify-center md:justify-start gap-3">
                    {profileData.name}
                    <Shield className="w-6 h-6 text-green-500 flex-shrink-0" />
                  </h1>
                )}
                <p className="text-slate-500 font-bold mt-1">Verified Equipment Owner & Renter</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 w-full md:w-auto">
                {isEditing ? (
                  <>
                    <button 
                      onClick={handleEditToggle}
                      className="bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition flex-1 md:flex-none flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                    <button 
                      onClick={handleSave}
                      className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-lg shadow-green-200 flex-1 md:flex-none flex items-center justify-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Save
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={handleEditToggle}
                    className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg w-full md:w-auto flex items-center justify-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" /> Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Column 1: Contact Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    {/* Email */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50">
                      <div className="mt-0.5"><Mail className="text-slate-400 w-5 h-5 flex-shrink-0" /></div>
                      <div className="flex-1 w-full">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Email Address</p>
                        {isEditing ? (
                          <input 
                            type="email" 
                            name="email"
                            value={editData.email}
                            onChange={handleChange}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-green-500 focus:outline-none"
                          />
                        ) : (
                          <p className="font-bold text-slate-900 truncate">{profileData.email}</p>
                        )}
                      </div>
                    </div>
                    {/* Phone */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50">
                      <div className="mt-0.5"><Phone className="text-slate-400 w-5 h-5 flex-shrink-0" /></div>
                      <div className="flex-1 w-full">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Phone Number</p>
                        {isEditing ? (
                          <input 
                            type="text" 
                            name="phone"
                            value={editData.phone}
                            onChange={handleChange}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-green-500 focus:outline-none"
                          />
                        ) : (
                          <p className="font-bold text-slate-900">{profileData.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: Location & Security */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">Location & Activity</h3>
                  <div className="space-y-4">
                    {/* Address */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50">
                      <div className="mt-0.5"><MapPin className="text-slate-400 w-5 h-5 flex-shrink-0" /></div>
                      <div className="flex-1 w-full">
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Primary Address</p>
                        {isEditing ? (
                          <textarea 
                            name="address"
                            value={editData.address}
                            onChange={handleChange}
                            rows={2}
                            className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-green-500 focus:outline-none resize-none"
                          />
                        ) : (
                          <p className="font-bold text-slate-900">{profileData.address}</p>
                        )}
                      </div>
                    </div>
                    {/* Account Status - Not Editable */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-green-100 bg-green-50 shadow-inner">
                      <div className="mt-0.5"><Shield className="text-green-600 w-5 h-5 flex-shrink-0" /></div>
                      <div className="flex-1">
                        <p className="text-xs text-green-600 font-bold uppercase mb-1">Account Status</p>
                        <p className="font-black text-green-700">Fully Verified</p>
                        <p className="text-xs text-green-600/80 mt-1 font-medium">Identity and contact details confirmed.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
