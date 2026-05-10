import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Import Real Pages
import Home from './pages/Home';
import Astrologers from './pages/Astrologers';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Call from './pages/Call';
import Wallet from './pages/Wallet';
import Kundli from './pages/Kundli';
import Horoscope from './pages/Horoscope';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AstrologerDashboard from './pages/AstrologerDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="astrologers" element={<Astrologers />} />
          <Route path="astrologer/:id" element={<Profile />} />
          <Route path="chat" element={<Chat />} />
          <Route path="call" element={<Call />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="kundli" element={<Kundli />} />
          <Route path="horoscope" element={<Horoscope />} />
          <Route path="user/dashboard" element={<UserDashboard />} />
          <Route path="astrologer/dashboard" element={<AstrologerDashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
        <Route path="login" element={<Login />} />
        {/* Signup uses the same Login component for now as it handles OTP flow */}
        <Route path="signup" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
