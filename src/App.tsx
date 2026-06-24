import { Routes, Route, Outlet } from 'react-router-dom';
import TopBar from './components/layout/top-bar';
import BottomDock from './components/layout/bottom-dock';
import Footer from './components/layout/footer';
import AdminLayout from './components/layout/admin-layout';
import { PageTransition } from './components/ui/page-transitions';
import Home from './pages/Home';
import About from './pages/About';
import Programmes from './pages/Programmes';
import Events from './pages/Events';
import News from './pages/News';
import Brainiacs from './pages/Brainiacs';
import Admissions from './pages/Admissions';
import Donate from './pages/Donate';
import Achievements from './pages/Achievements';
import Showcase from './pages/Showcase';
import Subscribe from './pages/Subscribe';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';

function AppLayout() {
  return (
    <>
      <TopBar />
      <PageTransition>
        <div className="pb-16 md:pb-20">
          <Outlet />
        </div>
      </PageTransition>
      <BottomDock />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/events" element={<Events />} />
        <Route path="/news" element={<News />} />
        <Route path="/brainiacs" element={<Brainiacs />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/showcase" element={<Showcase />} />
        <Route path="/subscribe" element={<Subscribe />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Admin />} />
      </Route>
    </Routes>
  );
}
