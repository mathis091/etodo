import React from "react";
import { Link } from "react-router-dom"
import { Linkedin, Instagram, Youtube, Twitter } from "lucide-react"

function Footer() {
    return (
      <footer className="dark-item5 dark-text dark-border2 border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                {/* Section gauche : Liens légaux */}
                <nav>
                    <ul className="flex flex-wrap items-center gap-3 text-sm">
                        <li className="dark-text2">
                            &copy; <time dateTime="2025">2025</time> SuperTask, Inc.
                        </li>
                        <li>
                            <Link to="/terms" className="dark-text2 hover:text-blue-600 transition">
                                Conditions
                            </Link>
                        </li>
                        <li>
                            <Link to="/privacy" className="dark-text2 hover:text-blue-600 transition">
                                Confidentialité
                            </Link>
                        </li>
                        <li>
                            <Link to="/sitemap" className="dark-text2 hover:text-blue-600 transition">
                                Plan du site
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="dark-text2 hover:text-blue-600 transition">
                                À propos
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Section droite : Réseaux sociaux */}
                <nav className="flex items-center gap-3 mt-3 md:mt-0">
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="dark-text2 hover:text-blue-600 transition">
                        <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="dark-text2 hover:text-blue-600 transition">
                        <Instagram className="h-5 w-5" />
                    </a>
                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="dark-text2 hover:text-blue-600 transition">
                        <Youtube className="h-5 w-5" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="dark-text2 hover:text-blue-600 transition">
                        <Twitter className="h-5 w-5" />
                    </a>
                </nav>
            </div>
        </div>
      </footer>
    )
}

export default Footer