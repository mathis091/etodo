import { Link } from 'react-router-dom'
import { AlertCircle, Home } from 'lucide-react'

function NotFound() {
    return (
        <div className="flex-1 bg-gray-100 flex items-center justify-center">
            <div className="text-center">
                <AlertCircle size={80} className="text-red-500 mx-auto mb-4"/>
                <h1 className="text-6xl font-bold text-gray-800 mb-2">404</h1>
                <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page non trouvée</h2>
                <p className="text-gray-600 mb-8">La page que vous cherchez n'existe pas</p>
                <Link to="/" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded flex items-center justify-center gap-2 w-fit mx-auto">
                <Home size={20}/>
                Retour a l'accueil
                </Link>
            </div>
        </div>
    )
}

export default NotFound