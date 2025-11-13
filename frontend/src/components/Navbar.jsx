import { Link, useNavigate } from 'react-router-dom'
import React, { useState, useEffect, useRef } from 'react'
import { User, Settings, LogOut } from 'lucide-react'

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)
  }, [])

  // pour fermer le menu n'importe où
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setIsMenuOpen(false)
    window.location.href = '/'
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-3 group flex-1">
            <span className="text-2xl font-medium text-[#515151]">
              SuperTask
            </span>
          </Link>

          <div className="flex-1 flex justify-center gap-16">
            <Link to="/" className="text-[#515151] hover:text-[#777777] font-medium transition">
              Découvrir
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] font-medium transition">
              Créer
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] font-medium transition">
              À propos
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] font-medium transition">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-6 flex-1 justify-end">
            {!isLoggedIn ? (
              <>
                <Link to="/login" className="text-[#515151] hover:text-[#777777] font-medium transition">
                  Connexion
                </Link>

                <Link to="/register" className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition">
                  Inscription
                </Link>
              </>
            ) : (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center justify-center w-13 h-13 hover hover:text-gray-500 rounded-full text-gray-700 font-medium transition"
                >
                  <User className="h-7 w-7"/>
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    <button
                      onClick={() => navigate('/parametres')}
                      className="w-full text-left px-4 py-2 text-[#515151] hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <Settings className="h-4 w-4"/>
                      Paramètres
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-[#515151] hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <LogOut className="h-4 w-4"/>
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
