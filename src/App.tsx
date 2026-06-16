import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Complication from './pages/Complication';
import Resolution from './pages/Resolution';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/complication" element={<Complication />} />
        <Route path="/resolution" element={<Resolution />} />
      </Routes>
    </Router>
  );
}

export default App;
