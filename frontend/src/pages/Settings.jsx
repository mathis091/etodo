import { useState, useEffect } from 'react'
import api from '../services/api'

function Settings() {
  // fonction pour modifier user
  const [user, setUser] = useState({
    email: '',
    firstname: '',
    name: '',
    created_at: ''
  })
  // gestion erreur / gestion mode lecture-edit
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  // variable pour les données de l'user
  const [formData, setFormData] = useState({
    email: '',
    firstname: '',
    name: '',
    password: ''
  })

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await api.get('/user')
      setUser(response.data)
      setFormData({
        email: response.data.email,
        firstname: response.data.firstname,
        name: response.data.name,
        password: ''
      })
    } catch (err) {
      console.error('Erreur:', err)
      setError('Impossible de charger les informations')
    }
  }

  // quand l'user tape dans un input on met a jour formData
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // verif que tout les champs sont bien remplis
    if (!formData.email || !formData.firstname || !formData.name || !formData.password) {
      setError('Veuillez remplir tous les champs')
      return
    }

    // verif qu'il y a bien un @
    if (!formData.email.includes('@')) {
      setError('Veuillez rentrer un email valide')
      return
    }

    try {
      // envoie au srv les modifs
      await api.put(`/users/${user.id}`, {
        email: formData.email,
        firstname: formData.firstname,
        name: formData.name,
        password: formData.password
      })

      // si sa marche msg de success
      setSuccess('Informations mises à jour avec succès !')
      setIsEditing(false)

      setTimeout(() => {
        fetchUserData()
      }, 1000)
    } catch (err) {
      console.error('Erreur lors de la sauvegarde:', err)
      setError('Impossible de mettre à jour les informations')
    }
  }

  return (
    <div className="flex-1 dark-item4 flex items-center justify-center p-4 py-8">
      <div className="dark-item5 rounded-lg shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 dark-text mb-6 text-center">
          Paramètres du compte
        </h1>

        {error && (
          <div className="bg-red-500 text-white p-3 rounded mb-4 flex justify-center">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-400 text-black p-3 rounded mb-4 flex justify-center">
            {success}
          </div>
        )}

        {!isEditing ? (
          // MODE LECTURE
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Email
              </label>
              <div className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg">
                {user.email}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Prénom
              </label>
              <div className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg">
                {user.firstname}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Nom
              </label>
              <div className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg">
                {user.name}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Date de création
              </label>
              <div className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg">
                {user.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : 'Non disponible'}
              </div>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="w-full bg-blue-600 cursor-pointer text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium mt-6"
            >
              Modifier les informations
            </button>
          </div>
        ) : (
          // MODE ÉDITION
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="nom@exemple.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Prénom
              </label>
              <input
                type="text"
                name="firstname"
                value={formData.firstname}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Jean"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Nom
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Dupont"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark-text2 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border cursor-pointer dark-item3 dark-border2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="SuperMotdePasse34!"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 cursor-pointer bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
              >
                Enregistrer
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 cursor-pointer bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition duration-200 font-medium"
              >
                Annuler
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default Settings