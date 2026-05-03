import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Quran from './pages/Quran';
import SurahPage from './pages/SurahPage';
import Hadith from './pages/Hadith';
import Azkar from './pages/Azkar';
import AzkarCategory from './pages/AzkarCategory';
import Tafseer from './pages/Tafseer';
import TafseerSurah from './pages/TafseerSurah';
import PrayerTimes from './pages/PrayerTimes';
import PrayerTracker from './pages/PrayerTracker';
import Qibla from './pages/Qibla';
import Notifications from './pages/Notifications';
import DailyQuote from './pages/DailyQuote';
import Sunan from './pages/Sunan';
import AsmaAlHusna from './pages/AsmaAlHusna';
import useAppStore from './store/useAppStore';
import useGeolocation from './hooks/useGeolocation';

function App() {
  const { theme } = useAppStore();

  // Initialize geolocation
  useGeolocation();

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public Routes - No Layout */}
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* App Routes - With Layout */}
        <Route path="/dashboard" element={<Layout><Home /></Layout>} />
        <Route path="/quran" element={<Layout><Quran /></Layout>} />
        <Route path="/quran/:surahId" element={<Layout><SurahPage /></Layout>} />
        <Route path="/hadith" element={<Layout><Hadith /></Layout>} />
        <Route path="/azkar" element={<Layout><Azkar /></Layout>} />
        <Route path="/azkar/:categoryId" element={<Layout><AzkarCategory /></Layout>} />
        <Route path="/tafseer" element={<Layout><Tafseer /></Layout>} />
        <Route path="/tafseer/:surahId" element={<Layout><TafseerSurah /></Layout>} />
        <Route path="/prayer" element={<Layout><PrayerTimes /></Layout>} />
        <Route path="/prayer-tracker" element={<Layout><PrayerTracker /></Layout>} />
        <Route path="/qibla" element={<Layout><Qibla /></Layout>} />
        <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
        <Route path="/daily-quote" element={<Layout><DailyQuote /></Layout>} />
        <Route path="/sunan" element={<Layout><Sunan /></Layout>} />
        <Route path="/asma-al-husna" element={<Layout><AsmaAlHusna /></Layout>} />
        <Route path="/more" element={<Layout><Home /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
