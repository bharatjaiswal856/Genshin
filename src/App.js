import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CharacterDetail from './components/CharacterDetail';
import Weapons from './components/Weapons';
import WeaponDetail from './components/WeaponDetails';
import Bosses from './components/Bosses';
import BossDetail from './components/BossDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes> 
            <Route path="/" element={<Home />} />
            <Route path="/character/:characterName" element={<CharacterDetail />} />

            <Route path="/weapons" element={<Weapons />} />
            <Route path="/weapons/:weaponName" element={<WeaponDetail />} />

            {/* 2. Add the new routes for the bosses list and details */}
            <Route path="/bosses" element={<Bosses />} />
            <Route path="/bosses/:bossName" element={<BossDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;