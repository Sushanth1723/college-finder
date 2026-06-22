import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api, College } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const CollegeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, token } = useAuth();
  const [college, setCollege] = useState<College | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'placements'>('overview');

  useEffect(() => {
    const loadDetails = async () => {
      if (!id) return;
      try {
        const response = await api.getCollegeById(id);
        setCollege(response.data);
        if (user?.savedColleges && id) {
          setIsSaved(user.savedColleges.includes(id));
        }
      } catch (err) {
        console.error('Error fetching structural college item profile:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
  }, [id, user]);

  const handleToggleSave = async () => {
    if (!token || !id) {
      alert('Authentication required to save items.');
      return;
    }
    try {
      const response = await api.toggleSaveCollege(id, token);
      setIsSaved(response.data.saved);
    } catch (err) {
        console.error('Error updates toggle save collection mutation framework:', err);
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500 font-medium">Loading metrics view profile...</div>;
  if (!college) return <div className="max-w-7xl mx-auto px-4 py-16 text-center text-rose-500 font-medium">Requested college dataset profile item could not be retrieved.</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Profile Hero Card Banner Container */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{college.name}</h1>
            <span className="bg-amber-50 text-amber-700 text-sm font-bold px-2 py-0.5 rounded border border-amber-200">⭐ {college.rating.toFixed(1)}</span>
          </div>
          <p className="text-slate-500 text-base font-medium">{college.location}</p>
        </div>
        
        <button
          onClick={handleToggleSave}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm ${
            isSaved 
              ? 'bg-slate-900 text-white hover:bg-slate-800' 
              : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-5'
          }`}
                  >
          {isSaved ? '✓ Added to Profile List' : '♥ Save to Bookmarks'}
        </button>
      </div>

      {/* Structural Micro View Tab Controls Row */}
      <div className="border-b border-slate-200 flex gap-6 text-sm font-medium">
        {(['overview', 'courses', 'placements'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 capitalize transition-all border-b-2 font-bold ${
              activeTab === tab ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Panel View Interchanger Content Body Context */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-h-[300px]">
        {activeTab === 'overview' && (
                     <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">About Institution</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{college.overview}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="p-4 bg-slate-50 rounded-xl"><p className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Annual Fee Benchmark</p><p className="text-xl font-bold text-slate-900">${college.fees.toLocaleString()}</p></div>
              <div className="p-4 bg-slate-50 rounded-xl"><p className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Geographic Location</p><p className="text-xl font-bold text-slate-900">{college.location}</p></div>
            </div>
          </div>
        )}

        {activeTab === 'courses' && (
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">Available Degrees & Intake Cap</h3>
            <div className="divide-y divide-slate-100">
              {college.courses.map((course, index) => (
                <div key={index} className="py-3 flex justify-between items-center text-sm">
                  <span className="font-semibold text-slate-800">{course.name}</span>
                  <span className="text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full text-xs font-medium">Cap: {course.duration}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'placements' && (
                     <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-slate-100 rounded-xl bg-gradient-to-br from-emerald-50/40 to-transparent">
                <p className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Average Placement Salary</p>
                <p className="text-2xl font-black text-emerald-600">${college.placements.averageSalary.toLocaleString()}</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl bg-gradient-to-br from-indigo-50/40 to-transparent">
                <p className="text-xs text-slate-400 font-bold tracking-wider uppercase mb-1">Highest Salary Tracked</p>
                <p className="text-2xl font-black text-indigo-600">${college.placements.highestSalary.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Top Recruiting Organizations</h4>
              <div className="flex flex-wrap gap-2">
                {college.placements.topRecruiters.map((recruiter, idx) => (
                  <span key={idx} className="bg-slate-100 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200">{recruiter}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};