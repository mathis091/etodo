import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'

function Home() {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl">
          <h1 className="flex justify-center text-4xl font-bold text-blue-600 mb-4">
            Bienvenue sur E-TODO
          </h1>
          <p className="text-gray-700 text-lg">
            PAGE INDEX
          </p>
        </div>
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