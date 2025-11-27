import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import api from '../services/api'
import { Eye, EyeOff } from 'lucide-react'

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false)

const handleSubmit = async (e) => {
  e.preventDefault()
  setError("");
  setSuccess("");

  // input manquant
  if (!email || !password) {
    setError("Veuillez remplir tout les champs");
    return;
  }

  // @ manquant
  if (!email.includes('@')) {
    setError("Veuillez rentrer une email valide");
    return;
  }

  try {
    const response = await api.post("/login", {
      email,
      password
    })

    console.log("Connection réussie !", response.data)
    localStorage.setItem("token", response.data.token)
    setSuccess("Connexion réussie ! 🎉")

    setTimeout(() => {
      window.location.href = '/'
    }, 500)

    if (response.ok) {
      console.log("Connexion réussie !", data);
      setSuccess("Connexion réussie !")
      // save le token
      localStorage.setItem("token", data.token);

      // redirection vers la page d'accueil après 0.5s
      setTimeout(() => {
        window.location.href = '/'
      }, 500)

    } else if (data.msg === "Invalid credentials") {
      setError("Email ou mot de passe incorrect");
    } else {
      setError(data.msg || "Une erreur est survenue")
    }
  } catch (error) {
    if (error.response) {
      if (error.response.data.msg === "Invalid credentials") {
        setError("Email ou mot de passe incorrect")
      } else {
        setError("Impossible de contacter le serveur")
      }
    }
    
    console.error("Erreur de connection", error)
  }
};

  return (
    <div className="flex-1 dark-item4 dark-text2 flex items-center justify-center p-4">
      <div className="dark-item5 rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 dark-text mb-6 text-center">
          Connexion
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {success && (
            <div className="bg-green-400 p-3 rounded mb-4 text-black flex justify-center">
              {success}
            </div>
          )}
          {error && (
            <div className="bg-red-500 p-3 rounded mb-4 flex justify-center text-black">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
              Email
            </label>
            <input
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              type="email"
              className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="nom@exemple.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
              Mot de passe
            </label>
            <div className="relative">
                <input
                  value={password}
                  onChange={(e) => setPass(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="SuperMotdePasse34!"            
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute cursor-pointer right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark-text2"  
                >
                  {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}

                </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
          >
            Se connecter
          </button>
        </form>

        <p className="text-center text-gray-600 dark-text2 mt-4">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-blue-600 dark-color-text hover:underline">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
