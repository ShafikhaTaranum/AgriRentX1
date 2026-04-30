import React, { useState, useRef, useEffect } from 'react';
import Header from '../components/Header';
import { CreditCard, Download, Search, Filter, ArrowUpRight, CheckCircle2, Clock, XCircle, FileText, ChevronDown } from 'lucide-react';

export default function PaymentHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);
  
  // Close filter dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Mock data
  const payments = [
    { id: 'TRX-98241', date: '2026-03-18', machine: 'Mahindra 575 DI XP Plus', owner: 'Ramesh Patil', amount: 3250, status: 'completed', hours: 5 },
    { id: 'TRX-98102', date: '2026-03-15', machine: 'John Deere 5310 GearPro', owner: 'Suresh Kumar', amount: 5400, status: 'completed', hours: 6 },
    { id: 'TRX-97855', date: '2026-03-10', machine: 'Rotavator Implement', owner: 'Amit Singh', amount: 1800, status: 'completed', hours: 4 },
    { id: 'TRX-97500', date: '2026-03-02', machine: 'Swaraj 855 FE', owner: 'Vijay Mehta', amount: 3750, status: 'failed', hours: 5 },
    { id: 'TRX-97120', date: '2026-02-25', machine: 'Claas Lexion 770', owner: 'Kisan Agro', amount: 19200, status: 'completed', hours: 4 }
  ];

  const getStatusBadge = (status) => {
    switch(status) {
      case 'completed': return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 shadow-sm border border-green-100"><CheckCircle2 className="w-3.5 h-3.5" /> Completed</span>;
      case 'pending': return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-700 shadow-sm border border-orange-100"><Clock className="w-3.5 h-3.5" /> Pending</span>;
      case 'failed': return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 shadow-sm border border-red-100"><XCircle className="w-3.5 h-3.5" /> Failed</span>;
      default: return null;
    }
  };

  const filteredPayments = payments.filter(p => {
    const matchesSearch = p.machine.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || p.status === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const totalSpent = payments.filter(p => p.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0);

  const exportCSV = () => {
    const headers = ['Transaction ID', 'Date', 'Machine', 'Owner', 'Hours', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...filteredPayments.map(p => `${p.id},${p.date},"${p.machine}","${p.owner}",${p.hours},${p.amount},${p.status}`)
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `payment_history_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadReceipt = (p) => {
    const receiptContent = `========================================
           AGRIRENTX RECEIPT
========================================
Transaction ID : ${p.id}
Date           : ${p.date}
Machine        : ${p.machine}
Owner          : ${p.owner}
Duration       : ${p.hours} hours
Status         : ${p.status.toUpperCase()}
----------------------------------------
TOTAL AMOUNT   : Rs. ${p.amount.toLocaleString()}
========================================
Thank you for using AgriRentX!
`;
    const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `receipt_${p.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Header activePage="rentals" />
      
      <div className="max-w-7xl mx-auto px-6 pt-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-2">Payment History</h1>
            <p className="text-slate-500 font-bold">Track your expenses and download receipts for your rentals.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="relative" ref={filterRef}>
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold hover:border-slate-300 transition flex items-center gap-2"
              >
                <Filter className="w-5 h-5" /> 
                {filterStatus === 'All' ? 'Filter' : filterStatus}
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              
              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                  {['All', 'Completed', 'Pending', 'Failed'].map(status => (
                    <button
                      key={status}
                      onClick={() => { setFilterStatus(status); setIsFilterOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-sm font-bold hover:bg-slate-50 transition ${filterStatus === status ? 'text-green-600 bg-green-50' : 'text-slate-700'}`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button 
              onClick={exportCSV}
              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition shadow-lg shadow-slate-200 flex items-center gap-2"
            >
              <Download className="w-5 h-5" /> Export CSV
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-[100px] -z-10"></div>
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
              <CreditCard className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Total Spent (Year)</p>
            <h2 className="text-4xl font-black text-slate-900">₹{totalSpent.toLocaleString()}</h2>
          </div>
          
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
            <div className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
              <ArrowUpRight className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Active Rentals / Unpaid</p>
            <h2 className="text-4xl font-black text-white">₹0</h2>
            <p className="text-xs text-slate-400 mt-2 font-bold">All past invoices settled.</p>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
            <h3 className="text-lg font-black text-slate-900">Recent Transactions</h3>
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search by ID or Machine..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 font-bold"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-black border-b border-slate-100">
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Machine & Owner</th>
                  <th className="px-6 py-4">Details</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredPayments.length > 0 ? (
                  filteredPayments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition duration-150">
                      <td className="px-6 py-5 font-bold text-slate-900 text-sm whitespace-nowrap">{p.id}</td>
                      <td className="px-6 py-5 font-bold text-slate-600 text-sm whitespace-nowrap">{new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <p className="font-bold text-slate-900 text-sm">{p.machine}</p>
                        <p className="font-bold text-slate-400 text-xs">Owner: {p.owner}</p>
                      </td>
                      <td className="px-6 py-5 font-bold text-slate-600 text-sm whitespace-nowrap">{p.hours} hours</td>
                      <td className="px-6 py-5 font-black text-slate-900 text-sm whitespace-nowrap">₹{p.amount.toLocaleString()}</td>
                      <td className="px-6 py-5 whitespace-nowrap">{getStatusBadge(p.status)}</td>
                      <td className="px-6 py-5 text-right whitespace-nowrap">
                        {p.status === 'completed' ? (
                          <button 
                            onClick={() => downloadReceipt(p)}
                            className="text-green-600 hover:text-green-800 hover:bg-green-50 p-2 rounded-lg transition" 
                            title="Download Receipt"
                          >
                            <FileText className="w-5 h-5" />
                          </button>
                        ) : (
                          <span className="text-slate-300">-</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-slate-500 font-bold">
                      No transactions match your search or filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 border-t border-slate-100 flex justify-center bg-slate-50/50">
            <button className="text-sm font-bold text-green-600 hover:text-green-700 disabled:opacity-50">Load More Transactions</button>
          </div>
        </div>

      </div>
    </div>
  );
}
