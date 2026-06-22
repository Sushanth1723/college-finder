import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { api, College } from '../services/api';

export const Compare: React.FC = () => {
  const { compareIds, clearCompare, toggleCompare } = useCompare();
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCompareSet = async () => {
      if (compareIds.length === 0) {
        setColleges([]);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const fetched = await Promise.all(compareIds.map(id => api.getCollegeById(id).then(res => res.data)));
        setColleges(fetched);
      } catch (err) {
        console.error('Error rendering dynamic aggregate comparison matrices matrix context:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompareSet();
  }, [compareIds]);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500 font-medium">Assembling operational matrices dashboard view...</div>;

  if (colleges.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Your Comparison Pool is Empty</h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto">Select up to three college listings from the exploratory catalog search page to generate structural comparisons.</p>
        <Link to="/" className="inline-block bg-indigo-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow hover:bg-indigo-700 transition-colors">Browse Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Side-by-Side Analysis</h1>
          <p className="text-sm text-slate-500">Comparing {colleges.length} institutional matrix datasets configuration maps.</p>
        </div>
        <button onClick={clearCompare} className="text-sm font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-4 py-2 rounded-xl hover:bg-rose-100 transition-colors">
          Clear All Entries
        </button>
      </div>

      {/* Compare Matrix Grid Layout Block */}
      <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
        <table className="w-full table-fixed min-w-[700px] border-collapse text-left text-sm text-slate-600">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="w-1/4 p-5 font-bold text-slate-900 bg-slate-50/70 sticky left-0 z-10 backdrop-blur-sm">Criteria Attribute Matrix</th>
              {colleges.map(college => (
                <th key={college._id} className="p-5 font-black text-slate-900 relative">
                  <div className="pr-6">
                    <p className="font-extrabold text-base text-slate-900 line-clamp-1">{college.name}</p>
                    <p className="text-xs text-slate-400 font-medium font-mono truncate">{college.location}</p>
                  </div>
                  <button 
                    onClick={() => toggleCompare(college._id)}
                    className="absolute top-5 right-4 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Remove item slot position"
                  >
                    ✕
                  </button>
                </th>
              ))}
              {/* Padding configurations slots matching design patterns boundary */}
              {[...Array(3 - colleges.length)].map((_, index) => (
                <th key={`empty-th-${index}`} className="p-5 text-slate-300 font-mono text-xs font-normal border-l border-slate-100 bg-slate-50/30">Vacant Grid Selection Slot</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {/* Row 1: Overall Quality Rating */}
            <tr>
              <td className="p-5 font-bold text-slate-900 bg-slate-50/50 font-medium sticky left-0 z-10 backdrop-blur-sm">Quality Rating Score</td>
              {colleges.map(c => (
                <td key={c._id} className="p-5"><span className="bg-amber-50 text-amber-700 font-black px-2 py-1 rounded border border-amber-200 text-xs">⭐ {c.rating.toFixed(1)}</span></td>
              ))}
              {[...Array(3 - colleges.length)].map((_, i) => <td key={`empty-r1-${i}`} className="p-5 bg-slate-50/10 border-l border-slate-100" />)}
            </tr>
            {/* Row 2: Fees Matrix Comparison */}
            <tr>
              <td className="p-5 font-bold text-slate-900 bg-slate-50/50 font-medium sticky left-0 z-10 backdrop-blur-sm">Annual Base Fees</td>
              {colleges.map(c => (
                <td key={c._id} className="p-5 font-bold text-slate-900">${c.fees.toLocaleString()} <span className="text-xs text-slate-400 font-normal">/ yr</span></td>
              ))}
              {[...Array(3 - colleges.length)].map((_, i) => <td key={`empty-r2-${i}`} className="p-5 bg-slate-50/10 border-l border-slate-100" />)}
            </tr>
            {/* Row 3: Average Compensation Metrics */}
            <tr>
              <td className="p-5 font-bold text-slate-900 bg-slate-50/50 font-medium sticky left-0 z-10 backdrop-blur-sm">Average Placements Package</td>
              {colleges.map(c => (
                <td key={c._id} className="p-5 font-bold text-emerald-600 font-mono">${c.placements.averageSalary.toLocaleString()}</td>
              ))}
              {[...Array(3 - colleges.length)].map((_, i) => <td key={`empty-r3-${i}`} className="p-5 bg-slate-50/10 border-l border-slate-100" />)}
            </tr>
            {/* Row 4: Maximum Package Tier */}
            <tr>
              <td className="p-5 font-bold text-slate-900 bg-slate-50/50 font-medium sticky left-0 z-10 backdrop-blur-sm">Highest Compensation Tier</td>
              {colleges.map(c => (
                <td key={c._id} className="p-5 font-black text-indigo-600 font-mono">${c.placements.highestSalary.toLocaleString()}</td>
              ))}
              {[...Array(3 - colleges.length)].map((_, i) => <td key={`empty-r4-${i}`} className="p-5 bg-slate-50/10 border-l border-slate-100" />)}
            </tr>
            {/* Row 5: Structural Enterprise Partnerships Placement Core */}
            <tr>
              <td className="p-5 font-bold text-slate-900 bg-slate-50/50 font-medium sticky left-0 z-10 backdrop-blur-sm">Top Enterprise Partners</td>
              {colleges.map(c => (
                <td key={c._id} className="p-5">
                  <div className="flex flex-wrap gap-1">
                    {c.placements.topRecruiters.map((r, i) => (
                      <span key={i} className="bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded text-xs whitespace-nowrap">{r}</span>
                    ))}
                  </div>
                </td>
              ))}
              {[...Array(3 - colleges.length)].map((_, i) => <td key={`empty-r5-${i}`} className="p-5 bg-slate-50/10 border-l border-slate-100" />)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
