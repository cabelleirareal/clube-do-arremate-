import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';

// Pages (to be created)
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Opportunities from './pages/Opportunities';
import DossierPage from './pages/DossierPage';
import Favorites from './pages/Favorites';
import History from './pages/History';
import Reports from './pages/Reports';
import Billing from './pages/Billing';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';

// Components
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-off-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-gold"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-brand-off-white flex">
        {user && <Sidebar />}
        <div className="flex-1 flex flex-col">
          {user && <Navbar user={user} />}
          <main className={user ? "p-6" : ""}>
            <Routes>
              <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
              <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
              <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/opportunities" element={user ? <Opportunities /> : <Navigate to="/login" />} />
              <Route path="/dossier/:id" element={user ? <DossierPage /> : <Navigate to="/login" />} />
              <Route path="/favorites" element={user ? <Favorites /> : <Navigate to="/login" />} />
              <Route path="/history" element={user ? <History /> : <Navigate to="/login" />} />
              <Route path="/reports" element={user ? <Reports /> : <Navigate to="/login" />} />
              <Route path="/billing" element={user ? <Billing /> : <Navigate to="/login" />} />
              <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
              <Route path="/admin" element={user ? <Admin /> : <Navigate to="/login" />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
