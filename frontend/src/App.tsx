import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout & Global Components
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';

// Page Views
import { CollegeSearch } from './pages/CollegeSearch';
import { CollegeDetail } from './pages/CollegeDetail';
import { Compare } from './pages/Compare';
import { DiscussionForum } from './pages/DiscussionForum';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CompareProvider>
        <Router>
          <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
            <Navbar />
            
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                {/* Public Discovery Routes */}
                <Route path="/" element={<Navigate to="/search" replace />} />
                <Route path="/search" element={<CollegeSearch />} />
                <Route path="/college/:id" element={<CollegeDetail />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/forum" element={<DiscussionForum />} />

                {/* Authentication Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Fallback 404 */}
                <Route path="*" element={
                  <div className="text-center py-20">
                    <h2 className="text-2xl font-bold">404 - Page Not Found</h2>
                    <p className="text-slate-500 mt-2">The campus you're looking for doesn't exist yet.</p>
                  </div>
                } />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </CompareProvider>
    </AuthProvider>
  );
};

export default App;
