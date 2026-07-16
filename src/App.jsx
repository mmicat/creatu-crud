import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import CreateCreatu from './pages/CreateCreatu'
import CreatuGallery from './pages/CreatuGallery'
import CreatuDetails from './pages/CreatuDetails'
import EditCreatu from './pages/EditCreatu'
import './App.css'

function App() {
  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/create">Create a Creatu!</Link></li>
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateCreatu />} />
        <Route path="/gallery" element={<CreatuGallery />} />
        <Route path="/creatu/:id" element={<CreatuDetails />} />
        <Route path="/edit/:id" element={<EditCreatu />} />
      </Routes>
    </div>
  )
}

export default App
