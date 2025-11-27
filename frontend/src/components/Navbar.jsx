import { Link, useNavigate } from 'react-router-dom'
import React, { useState, useEffect, useRef } from 'react'
import { User, Settings, LogOut } from 'lucide-react'
import { isAuthenticated, logout } from '../utils/auth'

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()
  const toggleDarkMode = () => {
    document.body.classList.toggle("dark");
  }

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(isAuthenticated())
    }
    checkAuth()
  }, [])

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
    logout()
    setIsLoggedIn(false)
    setIsMenuOpen(false)
    window.location.href = '/'
  }

  return (

    <nav className="sticky z-50 top-0 bg-white dark-item shadow-lg">
      <div className="w-full">
        <div className="items-center hidden md:flex justify-between h-16 px-4">

          <Link to="/" className="flex items-center gap-3 group flex-1">
            <span className="text-2xl dark-text font-medium text-[#515151]">
              SuperTask
            </span>
          </Link>
          <div className="flex-1 dark-item justify-center hidden md:flex sm:gap-4 md:gap-16">
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Découvrir
            </Link>
            <Link to="/todo" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Créer
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              À propos
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Contact
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 flex-1 justify-end">
            {!isLoggedIn ? (
              <>
                <button
                  onClick={toggleDarkMode}
                  className="dark-color-text">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1c71d8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>
                </button>
                <Link to="/login" className="text-[#515151] dark-text  hover:text-[#777777] font-medium transition">
                  Connexion
                </Link>

                <Link to="/register" className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition">
                  Inscription
                </Link>
              </>
            ) : (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center justify-center w-13 h-13 hover hover:text-gray-500 rounded-full text-gray-700 font-medium transition"
                >
                  <User className="h-7 w-7" />
                </button>


                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    <button
                      onClick={() => navigate('/settings')}
                      className="w-full text-left px-4 py-2 text-[#515151] hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <Settings className="h-4 w-4" />
                      Paramètres
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-[#515151] hover:bg-gray-100 transition flex items-center gap-2"
                    >
                      <LogOut className="h-4 w-4" />
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="md:hidden flex items-center justify-end px-4 pb-4 mt-4">
        <Link to="/" className="flex items-center gap-3 group flex-1">
          <span className="text-2xl dark-text font-medium text-[#515151]">
            SuperTask
          </span>
        </Link>
        <button onClick={toggleDarkMode} className="dark-color-text">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1c71d8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" /></svg>
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(prev => !prev)}
          className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 md:hidden" // decale pas tout le site
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="ml-auto h-full w-64 max-w-[80%] dark-item shadow-xl p-6 flex flex-col gap-4" // menu qui slide a droite
            onClick={(e) => e.stopPropagation()} // si on clique dnas le menu y se ferme pas
          >
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-600 hover:text-gray-800"
              >
                ✕
              </button>
            </div>

            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Découvrir
            </Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Créer
            </Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              À propos
            </Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Contact
            </Link>

            <hr className="border-gray-300 my-2" />

            <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Connexion
            </Link>

            <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="bg-blue-500 hover:bg-blue-600 text-white text-center px-4 py-2 rounded-lg font-medium">
              Inscription
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
