function Login() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex
   items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Connexion
          </h1>

          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg 
  focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="nom@exemple.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg 
  focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg 
  hover:bg-blue-700 transition duration-200 font-medium"
            >
              Se connecter
            </button>
          </form>

          <p className="text-center text-gray-600 mt-4">
            Pas encore de compte ?{' '}
            <a href="/register" className="text-blue-600 hover:underline">
              S'inscrire
            </a>
          </p>
        </div>
      </div>
    )
}
export default Login