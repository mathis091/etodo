import { Link, useNavigate } from 'react-router-dom'
import React, { useState, useEffect, useRef } from 'react'
import { User, Settings, LogOut } from 'lucide-react'
import { isAuthenticated, logout } from '../utils/auth'

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileProfileOpen, setIsMobileProfileOpen] = useState(false)
  const menuRef = useRef(null)
  const mobileMenuRef = useRef(null)
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(false)

  const toggleDarkMode = () => {
  document.body.classList.toggle("dark")
  setIsDark(prev => !prev)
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

  useEffect(() => {
    setIsDark(document.body.classList.contains("dark"))
  }, [])


  // pour fermer le menu n'importe où
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false)
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileProfileOpen(false)
      }
    }

    if (isMenuOpen || isMobileProfileOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen, isMobileProfileOpen])

  const handleLogout = () => {
    logout()
    setIsLoggedIn(false)
    setIsMenuOpen(false)
    window.location.href = '/'
  }

  return (

    <nav className="sticky z-50 top-0 bg-white dark-item shadow-lg">
      <div className="w-full">
        <div className="hidden lg:flex items-center justify-between h-16 px-6">
          <Link to="/" className="flex items-center gap-3">
            <span className="text-2xl dark-text font-medium text-[#515151]">
              SuperTask
            </span>
          </Link>
          
          <div className="flex dark-item items-center gap-8 xl:gap-12">
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Découvrir
            </Link>
            <Link to="/todo" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Créer
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition whitespace-nowrap">
              À propos
            </Link>
            <Link to="/" className="text-[#515151] hover:text-[#777777] dark-text font-medium transition">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <button
            onClick={toggleDarkMode}
            className="dark-color-text cursor-pointer"
            >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e5a50a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun-icon lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a5fb4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>
              )}
            </button>

            {!isLoggedIn ? (
              <>
                <Link to="/login" className="text-[#515151] dark-text hover:text-[#777777] font-medium transition">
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
                  className="flex cursor-pointer items-center gap-2 hover:text-gray-500 text-gray-700 font-medium transition"
                >
                  <User className="h-7 w-7 dark-text" />
                </button>

                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark-item rounded-lg shadow-lg py-2 z-50">
                    <button
                      onClick={() => navigate('/settings')}
                      className="w-full cursor-pointer text-left px-4 py-2 text-[#515151] dark-text dark-hover transition flex items-center gap-2"
                    >
                      <Settings className="h-4 w-4" />
                      Paramètres
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full cursor-pointer text-left px-4 py-2 text-[#515151] dark-text dark-hover transition flex items-center gap-2"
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
      
      
      <div className="lg:hidden flex items-center justify-between px-4 h-16">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-2xl dark-text font-medium text-[#515151]">
            SuperTask
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDarkMode}
            className="dark-color-text"
            >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e5a50a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun-icon lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a5fb4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon-icon lucide-moon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>
              )}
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
      </div>

      <div
        className={`fixed inset-0 z-50 bg-black/30 lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`ml-auto h-full w-64 max-w-[80%] dark-item shadow-xl p-6 flex flex-col gap-4 transition-transform duration-300 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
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
            <Link to="/todo" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Créer
            </Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              À propos
            </Link>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text font-medium hover:text-[#777777]">
              Contact
            </Link>
          
            <hr className="border-gray-300 my-2 justify-center flex" />
            {!isLoggedIn ? (
              <>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-[#515151] dark-text px-5  hover:text-[#777777] font-medium transition">
                  Connexion
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition">
                  Inscription
                </Link>
              </>
            ) : (
              <div className="relative" ref={mobileMenuRef}>
                <button
                  onClick={() => setIsMobileProfileOpen(!isMobileProfileOpen)}
                  className="flex items-center gap-2 hover:text-gray-500 text-gray-700 font-medium transition"
                >
                  <User className="h-7 w-7" />
                  <span className="dark-text">Mon profil</span>
                </button>

                {isMobileProfileOpen && (
                  <div className="mt-2 w-full bg-white dark-item rounded-lg shadow-lg py-2 z-50">
                    <button
                      onClick={() => {
                        navigate('/settings')
                        setIsMobileMenuOpen(false)
                        setIsMobileProfileOpen(false)
                      }}
                      className="w-full text-left px-4 py-2 text-[#515151] dark-text hover:bg-gray-200 transition flex items-center gap-2"
                    >
                      <Settings className="h-4 w-4" />
                      Paramètres
                    </button>
                    <button
                      onClick={() => {
                        handleLogout()
                        setIsMobileMenuOpen(false)
                      }}
                      className="w-full text-left px-4 py-2 text-[#515151] dark-text hover:bg-gray-200 transition flex items-center gap-2"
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
    </nav>
  )
}

export default Navbar
