import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4">
          <Link to="/" className="flex items-center gap-3 group flex-1">
            <span className="text-2xl font-medium text-[#515151]">
              SuperTask
            </span>
          </Link>

          <div className="flex-1 flex justify-center">
            <Link
              to="/"
              className="text-[#515151] hover:text-[#777777] font-medium transition"
            >
              Découvrir
            </Link>
          </div>

          <div className="flex-1 flex justify-center">
            <Link
              to="/"
              className="text-[#515151] hover:text-[#777777] font-medium transition"
            >
              Créer
            </Link>
          </div>

          <div className="flex-1 flex justify-center">
            <Link
              to="/"
              className="text-[#515151] hover:text-[#777777] font-medium transition"
            >
              À propos
            </Link>
          </div>

          <div className="flex-1 flex justify-center">
            <Link
              to="/"
              className="text-[#515151] hover:text-[#777777] font-medium transition"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-6 flex-1 justify-end">
            <Link
              to="/login"
              className="text-[#515151] hover:text-[#777777] font-medium transition"
            >
              Connexion
            </Link>

            <Link
              to="/register"
              className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition"
            >
              Inscription
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
