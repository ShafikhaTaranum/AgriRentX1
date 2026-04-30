import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import OwnerPage from './pages/OwnerPage';
import ListEquipment from './pages/ListEquipment';
import BrowseEquipment from './pages/BrowseEquipment';
import MyRentals from './pages/MyRentals';
import EquipmentDetail from './pages/EquipmentDetail';
import BookingDetails from './pages/BookingDetails';
import PaymentHistory from './pages/PaymentHistory';
import EarningsCalculator from './pages/EarningsCalculator';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import AboutUs from './pages/AboutUs';
import Sustainability from './pages/Sustainability';
import Careers from './pages/Careers';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Notifications from './pages/Notifications';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Start with the Welcome screen */}
        <Route path="/welcome" element={<Welcome />} />
        
        {/* Protected Dashboard */}
        <Route path="/" element={<Home />} />
        
        <Route path="/owner" element={<OwnerPage />} />
        <Route path="/list-equipment" element={<ListEquipment />} />
        <Route path="/browse" element={<BrowseEquipment />} />
        <Route path="/equipment/:id" element={<EquipmentDetail />} />
        <Route path="/booking/:id" element={<BookingDetails />} />
        <Route path="/my-rentals" element={<MyRentals />} />
        <Route path="/payment-history" element={<PaymentHistory />} />
        <Route path="/earnings-calculator" element={<EarningsCalculator />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        
        {/* Auth Screens */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        
        {/* Redirect empty path to welcome if not logged in (logic to be added), 
            for now just defaulting to welcome for the cinematic intro */}
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
