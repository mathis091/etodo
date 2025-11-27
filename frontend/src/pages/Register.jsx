import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import api from '../services/api'



function Register() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [name, setNom] = useState("");
  const [firstname, setPrenom] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  // input manquant
  if (!email || !password || !name || !firstname) {
    setError("Veuillez remplir tous les champs");
    return;
  }

  // @ manquant
  if (!email.includes('@')) {
    setError("Email invalide");
    return;
  }

  // longueur mdp min 5
  if (password.length < 5) {
    setError("Votre mot de passe doit contenir au moins 5 caractères")
    return;
  }

  try {
    const response = await api.post("/register", {
      email,
      password,
      name,
      firstname
    })

    console.log("Inscription réussie !", response.data);
    setSuccess("Inscription réussie ! 🎉")

    // Redirection vers la page d'accueil après 1 seconde
    setTimeout(() => {
      window.location.href = '/login'
    }, 1500)

  } catch (error) {
    if (error.response) {
      if (error.response.data.msg == "Account already exists") {
        setError("Cet email est déjà utilisé")
      }
    } else {
      setError('Impossible de contacter le serveur')
    }
    
    console.error('Erreure inscription: ', error)
  }
};

  return (
    <div className="flex-1 dark-item4 dark-text2 flex items-center justify-center p-4">
      <div className="dark-item5 rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 dark-text mb-6 text-center">
          Inscription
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
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Nom
              </label>
              <input
                value={name}
                onChange={(e) => setNom(e.target.value)}
                type="text"
                className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Blanc"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Prénom
              </label>
              <input
                value={firstname}
                onChange={(e) => setPrenom(e.target.value)}
                type="text"
                className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Michel"
              />
            </div>
          </div>
      
          <div>
            <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
              Email
            </label>
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="nom@exemple.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
              Mot de passe
            </label>
            <input
                value={password}
                onChange={(e) => setPass(e.target.value)}
              type="password"
              className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="SuperMotdePasse34!"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">            S'inscrire
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Vous avez déjà un compte ?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register