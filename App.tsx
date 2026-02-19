
import React, { useState, useEffect, useCallback } from 'react';
import { School, CityName, INDIAN_CITIES } from './types';
import { getSchools } from './services/schoolService';
import { getCityInsights } from './services/geminiService';
import { exportSchoolsToExcel } from './utils/excelExport';

const App: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityName>('All Cities');
  const [schools, setSchools] = useState<School[]>([]);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [insight, setInsight] = useState<string>('');
  const [insightLoading, setInsightLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setInsightLoading(true);
    try {
      const data = await getSchools(selectedCity);
      setSchools(data);
      
      if (selectedCity !== 'All Cities') {
        const aiInsight = await getCityInsights(selectedCity);
        setInsight(aiInsight);
      } else {
        setInsight('');
      }
    } catch (error) {
      console.error("Failed to fetch data", error);
    } finally {
      setLoading(false);
      setInsightLoading(false);
    }
  }, [selectedCity]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleExport = () => {
    setExporting(true);
    const fileName = `Schools_${selectedCity.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}`;
    
    // Artificial delay to show progress state
    setTimeout(() => {
      exportSchoolsToExcel(schools, fileName);
      setExporting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-500 rounded-lg">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">School Export Hub</h1>
              <p className="text-indigo-200 text-xs">Educational Database v2.1</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value as CityName)}
                className="bg-indigo-700 text-white rounded-md px-4 py-2 border border-indigo-500 outline-none focus:ring-2 focus:ring-white transition-all appearance-none pr-10 cursor-pointer"
              >
                <option value="All Cities">All Cities</option>
                {INDIAN_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <button
              onClick={handleExport}
              disabled={loading || exporting || schools.length === 0}
              className={`flex items-center gap-2 px-6 py-2 rounded-md font-semibold shadow-sm transition-all ${
                exporting 
                ? 'bg-slate-400 cursor-not-allowed' 
                : 'bg-emerald-500 hover:bg-emerald-600 active:scale-95'
              }`}
            >
              {exporting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Exporting...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export {schools.length} Schools
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Info & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-slate-800">
              <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
              Selected Data View: {selectedCity}
            </h2>
            {insightLoading ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-3 bg-slate-200 rounded w-full"></div>
                <div className="h-3 bg-slate-200 rounded w-5/6"></div>
              </div>
            ) : insight ? (
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 italic text-indigo-800 text-sm">
                " {insight} "
                <p className="mt-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">— AI Powered Insights</p>
              </div>
            ) : (
              <p className="text-slate-500 text-sm">Select a specific city to see AI-generated insights about the educational landscape.</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col justify-center">
            <p className="text-slate-500 text-sm font-medium uppercase tracking-tight">Total Schools Found</p>
            <p className="text-4xl font-bold text-indigo-600 mt-1">
              {loading ? '---' : schools.length.toLocaleString()}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <div className="flex -space-x-1">
                {['CBSE', 'ICSE', 'State'].map(b => (
                  <span key={b} className="bg-slate-100 px-2 py-1 rounded border border-slate-200">{b}</span>
                ))}
              </div>
              <span>Multi-board verified</span>
            </div>
          </div>
        </div>

        {/* Preview Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-semibold text-slate-700">Preview (First 10 records)</h3>
            <span className="text-xs text-slate-400 bg-slate-50 px-2 py-1 rounded">Displaying 10 of {schools.length}</span>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-600 border-t-transparent"></div>
                <p className="mt-4 text-slate-500 animate-pulse">Scanning school database...</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Board</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Website</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {schools.slice(0, 10).map((school) => (
                    <tr key={school.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-slate-900">{school.name}</div>
                        <div className="text-xs text-slate-500 font-mono">{school.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-600 line-clamp-1">{school.address}</div>
                        <div className="text-xs text-slate-400">{school.city}, {school.pincode}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          school.type === 'Govt' ? 'bg-amber-100 text-amber-800' : 
                          school.type === 'Private' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-800'
                        }`}>
                          {school.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {school.board}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {school.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <a href={`https://${school.website}`} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-900 transition-colors">
                          Visit Site
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          <div className="bg-slate-50 px-6 py-3 text-center border-t border-slate-200">
            <p className="text-xs text-slate-500">This table is a preview. The full dataset is only available via Excel export to ensure performance.</p>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm text-center">
             <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
               <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </div>
             <h4 className="font-bold text-slate-800">Verified Data</h4>
             <p className="text-xs text-slate-500 mt-1">Cross-referenced with educational directories.</p>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm text-center">
             <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
               <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
             </div>
             <h4 className="font-bold text-slate-800">Instant Export</h4>
             <p className="text-xs text-slate-500 mt-1">Generate large datasets in seconds locally.</p>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm text-center">
             <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
               <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
             </div>
             <h4 className="font-bold text-slate-800">AI Analysis</h4>
             <p className="text-xs text-slate-500 mt-1">Gemini-powered insights for every city.</p>
           </div>
           <div className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm text-center">
             <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
               <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
             </div>
             <h4 className="font-bold text-slate-800">Secure Access</h4>
             <p className="text-xs text-slate-500 mt-1">Client-side processing for data privacy.</p>
           </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">© 2024 School Export Hub. All Rights Reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="text-slate-300 hover:text-indigo-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-300 hover:text-indigo-500 transition-colors">Documentation</a>
            <a href="#" className="text-slate-300 hover:text-indigo-500 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
