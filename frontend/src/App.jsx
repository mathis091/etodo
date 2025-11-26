import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
import TodoCard from './components/TodoCard'
import Dashboard from './pages/Dashboard'

function Home() {
    return (
      <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-28">

          <h1 className="flex justify-center text-4xl font-ligth text-dark">
            Bienvenue sur <span className="font-semibold ml-2">Super Task</span>
          </h1>
          
          <h2 className="">Le site web N°1 pour la gestion de tableau</h2>
      </div>
    )
}

function App() {
    return (
      <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/todo" element={<Dashboard />} />
        </Routes>
        <Footer/>
      </div>
      </BrowserRouter>
    )
}

export default App