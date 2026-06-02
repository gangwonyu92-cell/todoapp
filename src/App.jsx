import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import TopAppBar from './components/TopAppBar'
import BottomNavbar from './components/BottomNavbar'
import Home from './pages/Home'
import Fridge from './pages/Fridge'
import Scan from './pages/Scan'
import Recipe from './pages/Recipe'

function AppContent() {
  const location = useLocation()
  const isCameraPage = location.pathname === '/scan'

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      {!isCameraPage && <TopAppBar />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fridge" element={<Fridge />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/recipe" element={<Recipe />} />
      </Routes>

      {!isCameraPage && <BottomNavbar />}
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
