import React, { useState } from 'react';
import Header from '../components/Header';
import { Briefcase, ArrowRight, Star, X, Send, CheckCircle2 } from 'lucide-react';

export default function Careers() {
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');
  const [applyState, setApplyState] = useState('form'); // form | sent

  const openings = [
    { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Remote (India)', type: 'Full-time' },
    { title: 'Agricultural Logistics Manager', dept: 'Operations', location: 'Pune, MH', type: 'Full-time' },
    { title: 'Product Designer', dept: 'Design', location: 'Remote', type: 'Contract' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hero Section */}
      <div className="bg-slate-900 pt-20 pb-24 text-center px-6 relative">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <h1 className="text-5xl font-black text-white mb-6 relative z-10">Join the AgriRentX Team</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto relative z-10">
          Help us build the most accessible and powerful agricultural technology platform.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-[2rem] shadow-xl p-10 border border-slate-100">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black text-slate-900">Open Positions</h2>
          </div>
          
          <div className="space-y-4">
            {openings.map((job, idx) => (
              <div 
                key={idx} 
                onClick={() => { setSelectedJob(job.title); setApplyState('form'); setIsApplyOpen(true); }}
                className="border border-slate-100 p-6 rounded-2xl hover:border-green-500 hover:shadow-lg transition cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-green-600 transition">{job.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded-md">{job.dept}</span>
                    <span className="bg-blue-50 text-blue-600 text-xs font-bold px-2 py-1 rounded-md">{job.location}</span>
                    <span className="bg-orange-50 text-orange-600 text-xs font-bold px-2 py-1 rounded-md">{job.type}</span>
                  </div>
                </div>
                <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center group-hover:bg-green-50 group-hover:text-green-600 transition">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center">
            <Star className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <h4 className="font-bold text-slate-900 mb-2">Don't see a fit?</h4>
            <p className="text-slate-500 text-sm mb-4">We're always looking for talented individuals passionate about agriculture.</p>
            <button 
              onClick={() => { setSelectedJob('General Application'); setApplyState('form'); setIsApplyOpen(true); }}
              className="text-green-600 font-bold hover:underline"
            >
              Send us your resume
            </button>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {isApplyOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 flex-shrink-0">
              <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <Briefcase className="text-green-600 w-6 h-6" /> 
                {selectedJob === 'General Application' ? 'General Application' : 'Apply for Role'}
              </h3>
              <button 
                onClick={() => setIsApplyOpen(false)} 
                className="w-8 h-8 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto">
              {applyState === 'sent' ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-2">Application Submitted!</h4>
                  <p className="text-slate-500 font-medium max-w-xs mx-auto">
                    We've received your application for <strong>{selectedJob}</strong>. Our hiring team will review it and get back to you soon.
                  </p>
                  <button 
                    onClick={() => setIsApplyOpen(false)}
                    className="mt-8 bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition shadow-lg"
                  >
                    Return to Careers
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setApplyState('sent');
                  }} 
                  className="space-y-5"
                >
                  {selectedJob !== 'General Application' && (
                    <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl mb-6">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Applying For</p>
                      <p className="font-bold text-slate-900 text-lg">{selectedJob}</p>
                    </div>
                  )}
                  
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input type="text" required placeholder="Jane Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:ring-2 focus:ring-green-500 focus:outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                      <input type="email" required placeholder="jane@example.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:ring-2 focus:ring-green-500 focus:outline-none" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">LinkedIn Profile (Optional)</label>
                    <input type="url" placeholder="https://linkedin.com/in/janedoe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:ring-2 focus:ring-green-500 focus:outline-none" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Resume / CV</label>
                    <div className="w-full border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition cursor-pointer relative">
                      <input type="file" required accept=".pdf,.doc,.docx" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                      <p className="font-bold text-slate-700">Click to upload or drag & drop</p>
                      <p className="text-xs text-slate-500 mt-1 font-medium">PDF, DOC, or DOCX up to 10MB</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Cover Letter (Optional)</label>
                    <textarea rows={4} placeholder="Why are you a great fit?" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-medium focus:ring-2 focus:ring-green-500 focus:outline-none resize-none" />
                  </div>
                  
                  <button 
                    type="submit" 
                    className="w-full bg-slate-900 text-white px-6 py-4 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg mt-4 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" /> Submit Application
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
