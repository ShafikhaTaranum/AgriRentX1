import React from 'react';
import Header from '../components/Header';
import { FileSignature, Scale, AlertTriangle, CreditCard, ShieldAlert, Edit, Building2 } from 'lucide-react';

export default function TermsOfService() {
  const sections = [
    {
      icon: <Scale className="w-6 h-6" />,
      title: '1. Acceptance of Terms',
      content: 'By accessing or using the AgriRentX platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service. These terms constitute a legally binding agreement between you and AgriRent Technologies Inc.'
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: '2. Description of Service',
      content: 'AgriRentX provides an online platform that connects owners of agricultural machinery with individuals seeking to rent such machinery. We do not own, create, sell, resell, or manage any of the equipment listed on our platform and are not a party to any rental agreements between users.'
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: '3. User Responsibilities',
      content: 'Both owners and renters have specific obligations to ensure a safe and trustworthy community:',
      list: [
        'Account Creation: You must provide accurate and complete information when creating an account and keep this information up to date.',
        'Safety & Compliance: Renters must operate machinery safely and in compliance with all local laws and regulations. Owners must ensure their machinery is well-maintained, safe for use, and legally compliant.',
        'Prohibited Conduct: You agree not to use the platform for any unlawful purpose, to harass others, or in any way that interrupts, damages, or impairs the service.'
      ]
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: '4. Payments and Fees',
      content: 'Renters agree to pay all fees associated with renting equipment, including the rental rate, insurance fees, and any applicable taxes. AgriRentX may charge a service fee for facilitating the transaction, which will be clearly presented before booking. Payments are held in escrow and released to the owner upon successful completion of the rental.'
    },
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: '5. Limitation of Liability',
      content: 'In no event shall AgriRentX, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service, or any conduct of a third party on the Service.'
    },
    {
      icon: <Edit className="w-6 h-6" />,
      title: '6. Modifications to Terms',
      content: 'We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hero Section */}
      <div className="bg-slate-900 pt-24 pb-32 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
            <FileSignature className="w-8 h-8 text-orange-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Terms of Service</h1>
          <p className="text-xl text-slate-400">
            Please read these terms carefully before using the AgriRentX platform. They outline your rights and responsibilities.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
            <span className="text-sm font-bold text-slate-300 tracking-wide">Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-20">
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 p-8 md:p-10 border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 mb-4">{section.title}</h2>
                  <p className="text-slate-600 leading-relaxed font-medium">{section.content}</p>
                  
                  {section.list && (
                    <ul className="mt-6 space-y-4">
                      {section.list.map((item, i) => {
                        const [boldMatch, normalMatch] = item.split(': ');
                        return (
                          <li key={i} className="flex gap-3 text-slate-600 font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2.5 flex-shrink-0"></div>
                            <span className="leading-relaxed">
                              {normalMatch ? (
                                <>
                                  <strong className="text-slate-900">{boldMatch}:</strong> {normalMatch}
                                </>
                              ) : (
                                item
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center p-8 bg-slate-900 rounded-[2rem] text-white">
          <h3 className="text-2xl font-black mb-4">Questions about these Terms?</h3>
          <p className="text-slate-400 mb-6 font-medium">Our legal team is available to help clarify any of the points above.</p>
          <button 
            onClick={() => window.location.href = `mailto:legal@agrirentx.com`}
            className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition shadow-lg inline-flex items-center gap-2"
          >
            <Edit className="w-4 h-4" /> Contact Legal Support
          </button>
        </div>
      </div>
    </div>
  );
}
