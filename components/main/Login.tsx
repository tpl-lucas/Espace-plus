'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [isForgotMode, setIsForgotMode] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError('')
    setMessage('')

    // On vérifie que l'email est rempli avant d'envoyer quoi que ce soit
    if (!email) {
      setEmailError("L'email est requis pour la récupération.")
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/Forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (res.ok) {
        // L'email a bien été envoyé, on passe en mode "succès"
        setIsEmailSent(true)
        setMessage('Lien envoyé ! Vérifiez vos e-mails.')
      } else {
        setMessage(data.message || 'Une erreur est survenue.')
      }
    } catch {
      setMessage("Erreur lors de l'envoi de l'email.")
    } finally {
      // Dans tous les cas, on retire le loader
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEmailError('')
    setPasswordError('')
    setMessage('')

    // On valide les champs avant d'appeler l'API
    let hasError = false
    if (!email) {
      setEmailError("L'email est requis.")
      hasError = true
    }
    if (!password) {
      setPasswordError('Le mot de passe est requis.')
      hasError = true
    }
    if (hasError) return

    setIsLoading(true)

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        // On affiche l'erreur sur le bon champ selon ce que renvoie l'API
        if (data.message === 'Utilisateur introuvable') {
          setEmailError('Aucun compte trouvé avec cet email.')
        } else if (data.message === 'Mot de passe incorrect') {
          setPasswordError('Mot de passe incorrect.')
        } else {
          setMessage(data.message || 'Erreur inconnue.')
        }
        return
      }

      // Connexion réussie — on notifie les autres composants et on redirige
      window.dispatchEvent(new CustomEvent('sessionChange', { detail: true }))
      router.push('/')
    } catch {
      setMessage('Erreur lors de la connexion.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSwitchToForgot = () => {
    setIsForgotMode(true)
    setMessage('')
    setEmailError('')
    setPasswordError('')
  }

  const handleBackToLogin = () => {
    setIsForgotMode(false)
    setIsEmailSent(false)
    setMessage('')
    setEmailError('')
  }

  return (
    <div className="min-h-screen flex items-center justify-center text-white px-4">
      <form
        onSubmit={isForgotMode ? handleForgotPassword : handleSubmit}
        className="text-black rounded-2xl shadow-lg py-[4rem] px-[2rem] w-full max-w-md bg-black/20 backdrop-blur-sm"
      >
        {/* Titre dynamique selon le mode */}
        <h2 className="text-2xl font-bold text-center mb-8 text-white uppercase tracking-wider">
          {isForgotMode ? 'Récupération' : 'Connexion'}
        </h2>

        {/* Champ email — présent dans les deux modes */}
        <div className="pb-[1.5rem]">
          <label htmlFor="email" className="block text-sm font-medium mb-2 text-white">
            Votre email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@exemple.com"
            disabled={isEmailSent} // On bloque le champ une fois l'email envoyé
            className={`w-full bg-gray-50 text-gray-900 border ${
              emailError ? 'border-red-500' : 'border-gray-300'
            } text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] px-3 placeholder-gray-400 disabled:opacity-50 disabled:cursor-not-allowed`}
          />
          {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
        </div>

        {/* Champ mot de passe — uniquement en mode connexion */}
        {!isForgotMode && (
          <div className="pb-[2rem]">
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="password" className="block text-sm font-medium text-white">
                Votre mot de passe
              </label>
              {/* Bouton pour basculer vers le mode récupération */}
              <button
                type="button"
                onClick={handleSwitchToForgot}
                className="text-xs text-blue-400 hover:underline transition-all font-bold uppercase"
              >
                Oublié ?
              </button>
            </div>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className={`w-full bg-gray-50 text-gray-900 border ${
                passwordError ? 'border-red-500' : 'border-gray-300'
              } text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] px-3 placeholder-gray-400`}
            />
            {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
          </div>
        )}

        {/* Bouton principal — désactivé pendant le chargement ou après envoi de l'email */}
        <button
          type="submit"
          disabled={isLoading || isEmailSent}
          className={`w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-[2rem] py-[1.0rem] text-center text-white transition-all uppercase ${
            isLoading || isEmailSent ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isLoading
            ? 'Chargement...'
            : isForgotMode
            ? 'Envoyer le lien'
            : 'Se connecter'}
        </button>

        {/* Message de succès (vert) ou d'erreur (rouge) */}
        {message && (
          <p
            className={`mt-4 text-sm text-center ${
              isEmailSent ? 'text-green-400' : 'text-red-500'
            }`}
          >
            {message}
          </p>
        )}

        {/* Bouton retour — uniquement en mode récupération */}
        {isForgotMode && (
          <button
            type="button"
            onClick={handleBackToLogin}
            className="w-full mt-6 text-sm text-gray-400 hover:text-white transition-all underline"
          >
            Retour à la connexion
          </button>
        )}
      </form>
    </div>
  )
}

export default Login