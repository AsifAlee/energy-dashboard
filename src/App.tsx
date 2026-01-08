import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { SiteDetails } from './pages/SiteDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/site/:id" element={<SiteDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
