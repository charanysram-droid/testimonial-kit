import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Collect from './pages/Collect';
import Wall from './pages/Wall';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/collect/:slug" element={<Collect />} />
          <Route path="/wall/:slug" element={<Wall />} />
          <Route path="/demo" element={<Wall />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
