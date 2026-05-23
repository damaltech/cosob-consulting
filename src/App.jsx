import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Insights from './pages/Insights'
import OurWork from './pages/OurWork'
import WhoWeAre from './pages/WhoWeAre'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Navigate to="/who-we-are" replace />} />
        <Route path="who-we-are" element={<WhoWeAre />} />
        <Route path="our-work" element={<OurWork />} />
        <Route path="insights" element={<Insights />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
