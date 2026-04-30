import React from 'react';
import Header from '../components/Header';
import { Shield, Eye, Share2, Lock, Mail, Users, Database } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections = [
    {
      icon: <Database className="w-6 h-6" />,
      title: '1. Information We Collect',
      content: 'At AgriRentX, we collect information to provide better services to all our users. We may collect personal information such as your name, email address, phone number, and location when you register for an account, rent machinery, or list your equipment. Additional usage data, like search history and platform interactions, helps us refine your experience.'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: '2. How We Use Information',
      content: 'We use the information we collect from all our services for the following purposes:',
      list: [
        'To provide, maintain, and improve our platform operations.',
        'To process transactions and send related information, including confirmations and receipts.',
        'To verify identity, establish trust, and prevent fraud.',
        'To communicate with you about products, services, offers, and events offered by AgriRentX.'
      ]
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: '3. Sharing of Information',
      content: 'We do not share your personal information with companies, organizations, or individuals outside of AgriRentX except in the following cases:',
      list: [
        'With your consent: We will share personal information with outside parties when we have your explicit consent.',
        'For legal reasons: We will share personal information if we have a good-faith belief that access, use, preservation, or disclosure of the information is reasonably necessary to meet any applicable law, regulation, legal process, or enforceable governmental request.',
        'Between users: When you book equipment, certain information (like your name and contact details) is shared with the equipment owner to facilitate the rental, and vice versa.'
      ]
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: '4. Data Security',
      content: 'We work hard to protect AgriRentX and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We implement industry-standard encryption for data in transit and at rest. However, no method of transmission over the Internet or method of electronic storage is 100% secure.'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: '5. Your Privacy Rights',
      content: 'Depending on your location, you may have the right to request access to, correction of, or deletion of your personal data. You may also have the right to object to or restrict processing of your data, or to request data portability. You can exercise these rights through your account settings.'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: '6. Contact Us',
      content: 'If you have any questions or concerns about this Privacy Policy or our data practices, please contact our dedicated privacy team.',
      action: 'privacy@agrirentx.com'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="" />
      
      {/* Hero Section */}
      <div className="bg-slate-900 pt-24 pb-32 text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
            <Shield className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">Privacy Policy</h1>
          <p className="text-xl text-slate-400">
            We are committed to protecting your personal data and respecting your privacy while you connect with the farming community.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span className="text-sm font-bold text-slate-300 tracking-wide">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 -mt-16 relative z-20">
        <div className="space-y-6">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 p-8 md:p-10 border border-slate-100 hover:border-green-200 transition-colors">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 mb-4">{section.title}</h2>
                  <p className="text-slate-600 leading-relaxed font-medium">{section.content}</p>
                  
                  {section.list && (
                    <ul className="mt-6 space-y-3">
                      {section.list.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-600 font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.action && (
                    <div className="mt-6 pt-6 border-t border-slate-100">
                      <a href={`mailto:${section.action}`} className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 hover:bg-green-50 px-4 py-2 rounded-lg transition-colors">
                        <Mail className="w-4 h-4" /> {section.action}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
