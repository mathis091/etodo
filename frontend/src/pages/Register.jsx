import { Link } from 'react-router-dom'
import React, { useState } from 'react';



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
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password,
        name: name,
        firstname: firstname,
      }),
    });

    // Redirection vers la page d'accueil après 1 seconde
    setTimeout(() => {
      window.location.href = '/login'
    }, 800)
    
    const data = await response.json(); // convertit la réponse en objet js
    console.log("Réponse du serveur:", data);
    if (response.ok) {
      console.log("Inscription réussie !", data);
      setSuccess("Inscription réussie ! 🎉") 
    } else if (data.msg === "Account already exists") {
      setError("Ce compte existe déjà")
    } else {
      setError(data.msg || "Une erreur est survenue")
    }

  } catch (error) {
    // gestion erreur
    setError("Impossible de contacter le serveur");
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom
              </label>
              <input
                value={name}
                onChange={(e) => setNom(e.target.value)}
                type="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Blanc"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prénom
              </label>
              <input
                value={firstname}
                onChange={(e) => setPrenom(e.target.value)}
                type="name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Michel"
              />
            </div>
          </div>
      
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="nom@exemple.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
                value={password}
                onChange={(e) => setPass(e.target.value)}
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="SuperMotdePasse34!"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium">            S'inscrire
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