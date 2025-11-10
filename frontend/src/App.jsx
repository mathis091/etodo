import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'

function Home() {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            E-TODO
          </h1>
          <p className="text-gray-700 mb-6">
            Bienvenue sur ton gestionnaire de tâches !
          </p>
          <Link 
            to="/login"
            className="block w-full bg-blue-600 text-white text-center py-2 
  rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
          >
            Se connecter
          </Link>
        </div>
      </div>
    )
}

function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    )
}

export default App