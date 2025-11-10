import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'

function Home() {
    return (
      <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-28">

          <h1 className="flex justify-center text-4xl font-bold text-dark">
            Bienvenue sur E-TODO
          </h1>
          
      </div>
    )
}

function App() {
    return (
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    )
}

export default App