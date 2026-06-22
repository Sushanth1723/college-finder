import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api, College } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import { useCompare } from '../context/CompareContext';

export const CollegeSearch: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { compareIds, toggleCompare } = useCompare();

  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Sync state with URL params
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [minFee, setMinFee] = useState(searchParams.get('minFee') || '');
  const [maxFee, setMaxFee] = useState(searchParams.get('maxFee') || '');
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const debouncedSearch = useDebounce(search, 300);

  const fetchColleges = useCallback(async () => {
    try {
      setLoading(true);
      const params: Record<string, string> = { page: String(page), limit: '6' };
      if (debouncedSearch) params.search = debouncedSearch;
      if (location) params.location = location;
      if (minFee) params.minFee = minFee;
      if (maxFee) params.maxFee = maxFee;
      if (minRating) params.minRating = minRating;

      const response = await api.getColleges(params);
      setColleges(response.data.colleges);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error('Failed fetching college payload:', error);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, location, minFee, maxFee, minRating, page]);

  useEffect(() => {
    const params: Record<string, string> = { page: String(page) };
    if (search) params.search = search;
    if (location) params.location = location;
    if (minFee) params.minFee = minFee;
    if (maxFee) params.maxFee = maxFee;
    if (minRating) params.minRating = minRating;
    setSearchParams(params);

    fetchColleges();
  }, [debouncedSearch, location, minFee, maxFee, minRating, page, setSearchParams, fetchColleges]);

  const clearFilters = () => {
    setSearch('');
    setLocation('');
    setMinFee('');
    setMaxFee('');
    setMinRating('');
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-1/4 bg-white p-6 rounded-xl border border-slate-200 h-fit space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Filters</h2>
            <button onClick={clearFilters} className="text-sm text-indigo-600 hover:underline">Clear All</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Search</label>
              <input
                type="text"
                placeholder="Name or keywords..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Location</label>
              <select
                value={location}
                onChange={(e) => { setLocation(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">All Locations</option>
                <option value="New York, NY">New York, NY</option>
                <option value="Boston, MA">Boston, MA</option>
                <option value="Stanford, CA">Stanford, CA</option>
                <option value="Pasadena, CA">Pasadena, CA</option>
                <option value="Berkeley, CA">Berkeley, CA</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Max Annual Fees ($)</label>
              <input
                type="number"
                placeholder="e.g. 60000"
                value={maxFee}
                onChange={(e) => { setMaxFee(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Minimum Rating</label>
              <select
                value={minRating}
                onChange={(e) => { setMinRating(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Any Rating</option>
                <option value="4.0">4.0+ ⭐</option>
                <option value="4.5">4.5+ ⭐</option>
                <option value="4.8">4.8+ ⭐</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Content Listings Grid */}
        <main className="flex-1 space-y-6">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse bg-slate-100 h-64 rounded-xl border border-slate-200" />
              ))}
            </div>
          ) : colleges.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
              <p className="text-slate-500 text-lg">No colleges match your active filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {colleges.map((college) => {
                  const isCompared = compareIds.includes(college._id);
                  return (
                    <div key={college._id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{college.name}</h3>
                          <span className="bg-amber-50 text-amber-700 font-semibold text-sm px-2 py-0.5 rounded flex items-center gap-1">
                            ⭐ {college.rating.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-slate-500 text-sm mb-4">{college.location}</p>
                        <div className="space-y-2 text-sm text-slate-600 mb-6">
                          <div className="flex justify-between"><span>Annual Fees:</span><span className="font-semibold text-slate-900">${college.fees.toLocaleString()}</span></div>
                          <div className="flex justify-between"><span>Avg Placement:</span><span className="font-semibold text-emerald-600">${college.placements.averageSalary.toLocaleString()}</span></div>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 pt-4 border-t border-slate-100">
                        <Link to={`/colleges/${college._id}`} className="flex-1 text-center py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors">
                          View Profile
                        </Link>
                        <button
                          onClick={() => toggleCompare(college._id)}
                          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isCompared 
                              ? 'bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-100' 
                              : 'bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100'
                          }`}
                        >
                          {isCompared ? 'Remove Compare' : 'Add to Compare'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 pt-6">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(p => Math.max(p - 1, 1))}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white hover:bg-slate-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white hover:bg-slate-50 disabled:opacity-50"
