import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
import mathis from "./assets/mathis.jpeg"
import kilian from "./assets/kilian.jpeg"
import gabriel from "./assets/gabriel.jpeg"
import { useEffect } from "react"   

import TodoCard from './components/TodoCard'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

function Home() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-show")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.7 }
    )

    reveals.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
  return (
    <main className="dark-item">
      <section id="home" className="bg-blue-600 dark-color py-30 text-white">
        <div className="">
          <div className="space-y-4">
            <h1 className="text-3xl text-center  md:text-4xl reveal font-semibold">
              Bienvenue sur <span className="font-bold">SuperTask</span>
            </h1>
            <p className="text-center reveal text-3xl  font-semibold">
              Le site web n°1 pour la gestion de tableau
            </p>
          </div>
          <p className="max-w-xl mx-auto reveal text-center  text-sm  mt-5 ">
            organisez vos tâches efficacement avec notre interface intuitive et nos fonctionnalités avancées. 
          </p>
        </div>  
        <div className="py-10 flex justify-center">
          <button onClick={() => document.getElementById("decouvrir").scrollIntoView({ behavior: "smooth" })}
          className="px-6 py-3 cursor-pointer reveal dark-color-text bg-white text-blue-600 rounded-full font-medium hover:scale-105 transition-all duration-300"
          >
            Découvrir
          </button>
        </div>
      </section>


      <section id="decouvrir" className="py-24 dark-item bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-sm reveal dark-color-text font-semibold tracking-wide text-blue-500 uppercase">
              Pensé pour votre productivité
            </p>
            <h2 className="text-3xl md:text-4xl dark-text reveal font-semibold text-gray-900 mb-4">
              Tout ce dont vous avez besoin pour organiser vos tableaux
            </h2>
            <p className="text-gray-600 text-lg dark-text max-w-2xl mx-auto reveal">
              SuperTask vous aide à structurer vos tâches, collaborer avec votre équipe
              et garder une vue claire sur vos projets, le tout en quelques clics.
            </p>
          </div>

          <div className="grid gap-4 md:gap-8 dark-item md:grid-cols-3">
            <div className="bg-white dark-item dark-border transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex reveal items-center justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days">
                  <path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>
                </svg>
              </div>
              <h3 className="font-semibold text-lg dark-text reveal mb-2">Gestion des tâches</h3>
              <p className="text-gray-600 dark-text reveal text-sm">
                Créez, organisez et suivez vos tâches facilement grâce à une interface claire.
              </p>
            </div> 

            <div className="bg-white dark-border dark-item transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex reveal items-center justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain">
                  <path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/>
                </svg> 
              </div>
              <h3 className="font-semibold dark-text text-lg reveal mb-2">Rappels intelligents</h3>
              <p className="text-gray-600 dark-text reveal text-sm">
                Ne manquez plus aucune échéance grâce à nos notifications personnalisées.
              </p>
            </div>

            <div className="bg-white dark-border dark-item transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex reveal items-center justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>
                </svg>
              </div>
              <h3 className="font-semibold dark-text text-lg reveal mb-2">Collaboration d'équipe</h3>
              <p className="text-gray-600 dark-text reveal text-sm">
                Travaillez ensemble efficacement avec des espaces partagés et des permissions.
              </p>
            </div>

            <div className="bg-white dark-item dark-border transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex items-center reveal justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tablet-smartphone">
                  <rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4"/><path d="M8 18h.01"/>
                </svg>
              </div>
              <h3 className="font-semibold dark-text text-lg reveal mb-2">Multi-support</h3>
              <p className="text-gray-600 reveal dark-text text-sm">
                Accédez à vos tâches depuis n'importe quel appareil, où que vous soyez.
              </p>
            </div>

            <div className="bg-white dark-item dark-border transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex reveal items-center justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tag">
                  <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>
                </svg> 
              </div>
              <h3 className="font-semibold dark-text text-lg reveal mb-2">Catégories & tags</h3>
              <p className="text-gray-600 reveal dark-text text-sm">
                Organisez vos projets avec des étiquettes et catégories personnalisées.
              </p>
            </div>

            <div className="bg-white dark-item dark-border transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-300 flex reveal items-center justify-center mb-4 text-xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-list-check">
                  <path d="M16 5H3"/><path d="M16 12H3"/><path d="M11 19H3"/><path d="m15 18 2 2 4-4"/>
                </svg>
              </div>
              <h3 className="font-semibold dark-text text-lg reveal mb-2">Suivi de progression</h3>
              <p className="text-gray-600 reveal dark-text text-sm">
                Visualisez l'avancement de vos projets en temps réel avec des statistiques détaillées.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto dark-item px-2 py-24">
        <div className="max-w-4xl dark-item mx-auto text-center px-4">
          <h2 className="text-2xl reveal md:text-3xl dark-text font-semibold text-gray-900 mb-2">
            Tous les professionnels l'adorent
          </h2>
          <p className="text-gray-600 reveal dark-text mb-12">
            Regardez ce que les utilisateurs de SuperTask disent après l'avoir utilisé pour gérer leurs projets.
          </p>
        </div>

        <div className="grid gap-6 dark-item md:grid-cols-3 px-4">
          <div className="bg-white dark-border dark-item transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-5">
              <img src={mathis} alt="Gabriel L." className="w-12 reveal h-12 rounded-full object-cover"/>
              <div className="flex flex-col">
                <h3 className="font-semibold reveal dark-text text-lg">Gabriel L.</h3>
                <h4 className="font-normal text-gray-500 reveal dark-text text-sm">Développeur Web</h4>
              </div>
            </div>
            <p className="text-gray-600 reveal dark-text text-sm">
              SuperTask a transformé ma façon de travailler. 
              Grâce à ses fonctionnalités intuitives, j'ai pu augmenter ma productivité et mieux gérer mon temps.
            </p>
          </div>

          <div className="bg-white dark-border dark-item transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-5">
              <img src={kilian} alt="Kilian P." className="w-12 h-12 reveal rounded-full object-cover" />
              <div className="flex flex-col">
                <h3 className="font-semibold reveal dark-text text-lg">Kilian P.</h3>
                <h4 className="font-normal text-gray-500 reveal dark-text text-sm">Manager</h4>
              </div>
            </div>
            <p className="text-gray-600 reveal dark-text text-sm">
              J'adore utiliser SuperTask pour organiser mes idées et projets. 
              C'est un outil puissant qui m'aide à rester concentré et productif.
            </p>
          </div>

          <div className="bg-white dark-border dark-item transition-transform duration-150 hover:scale-105 rounded-2xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-5">
              <img src={gabriel} alt="Mathis M." className="w-12 h-12 reveal rounded-full object-cover"/>
              <div className="flex flex-col">
                <h3 className="font-semibold reveal dark-text text-lg">Mathis M.</h3>
                <h4 className="font-normal text-gray-500 reveal dark-text text-sm">Designer UX/UI</h4>
              </div>
            </div>
            <p className="text-gray-600 reveal dark-text text-sm">
              SuperTask m'a permis de collaborer efficacement avec mon équipe. 
              Les fonctionnalités de partage et de suivi des tâches sont excellentes.
            </p>
          </div>
        </div>
      </section>  

      <section className="dark-color py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl reveal md:text-3xl text-white font-semibold mb-4">
            Prêt à booster votre productivité ?
          </h2>
          <p className=" reveal font-light text-white mb-8">
            Rejoignez des milliers d'utilisateurs satisfaits qui ont transformé 
            leur gestion de tâches avec SuperTask.
          </p>
          <button
            onClick={() => window.location.href = '/register'}
            className="px-8 py-3 cursor-pointer reveal bg-white text-blue-600 rounded-2xl font-medium hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Commencez votre essai gratuit
          </button>
        </div>
      </section>
    </main>
  ) 
}

function App() {
  return (    
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/settings" element={<ProtectedRoute page={<Settings />} />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/todo" element={<ProtectedRoute page={<Dashboard />} />} />
        </Routes>
        <Footer/>
      </div>
    </BrowserRouter>
  )
}

export default App