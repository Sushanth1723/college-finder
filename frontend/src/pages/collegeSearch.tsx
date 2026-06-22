return (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div className="flex flex-col lg:flex-row gap-8">

      {/* Filters Sidebar */}
      <aside className="w-full lg:w-1/4 bg-white p-6 rounded-xl border border-slate-200 h-fit space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">Filters</h2>
          <button
            onClick={clearFilters}
            className="text-sm text-indigo-600 hover:underline"
          >
            Clear All
          </button>
        </div>

        <div className="space-y-4">

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Search
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              placeholder="Name or keywords..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => { setLocation(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="">All Locations</option>
              <option value="New York, NY">New York, NY</option>
              <option value="Boston, MA">Boston, MA</option>
              <option value="Stanford, CA">Stanford, CA</option>
              <option value="Berkeley, CA">Berkeley, CA</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">
              Max Fees
            </label>
            <input
              type="number"
              value={maxFee}
              onChange={(e) => { setMaxFee(e.target.value); setPage(1); }}
              className="w-full px-3 py-2 border rounded-lg text-sm"
              placeholder="e.g. 60000"
            />
          </div>

        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 space-y-6">

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : colleges.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border">
            No colleges found
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {colleges.map((college) => {
                const isCompared = compareIds.includes(college._id);

                return (
                  <div
                    key={college._id}
                    className="bg-white border rounded-xl p-6 flex flex-col justify-between"
                  >

                    <div>
                      <div className="flex justify-between">
                        <h3 className="font-bold text-lg">
                          {college.name}
                        </h3>
                        <span>⭐ {college.rating.toFixed(1)}</span>
                      </div>

                      <p className="text-sm text-gray-500">
                        {college.location}
                      </p>

                      <div className="mt-3 text-sm">
                        <p>Fees: ${college.fees.toLocaleString()}</p>
                        <p>
                          Placement: ${college.placements.averageSalary.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Link
                        to={`/colleges/${college._id}`}
                        className="flex-1 text-center border py-2 rounded"
                      >
                        View
                      </Link>

                      <button
                        onClick={() => toggleCompare(college._id)}
                        className={`flex-1 py-2 rounded ${
                          isCompared
                            ? "bg-red-100 text-red-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {isCompared ? "Remove" : "Compare"}
                      </button>
                    </div>

                  </div>
                );
              })}

            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-3 pt-6">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="px-4 py-2 border rounded disabled:opacity-50"
                >
                  Prev
                </button>

                <span className="px-4 py-2 bg-gray-100 rounded">
                  {page} / {totalPages}
                </span>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  className="px-4 py-2 border rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}

          </>
        )}

      </main>

    </div>
  </div>
);