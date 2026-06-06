'use client'

import { useState } from 'react'

export default function Register() {
  const [pseudo, setPseudo] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [message, setMessage] = useState('')

  const [pseudoError, setPseudoError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Reset erreurs
    setPseudoError('')
    setEmailError('')
    setPasswordError('')
    setMessage('')

    let hasError = false

    // ✅ Validation pseudo (caractères)
    const pseudoRegex = /^[a-zA-Z0-9_-]{3,10}$/
    if (!pseudoRegex.test(pseudo)) {
      setPseudoError("Le pseudo doit contenir 3 à 10 caractères et uniquement lettres, chiffres, _ ou -.")
      hasError = true
    }

    // ✅ Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setEmailError("L'email n'est pas valide.")
      hasError = true
    }



    // ✅ Validation mot de passe
    const passwordRegex = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/
    if (!passwordRegex.test(password)) {
      setPasswordError("Le mot de passe doit contenir 12 caractères minimum, avec 1 chiffre et 1 caractère spécial.")
      hasError = true
    }

    // ✅ Vérifier correspondance des mots de passe
    if (password !== repeatPassword) {
      setPasswordError("Les mots de passe ne correspondent pas.")
      hasError = true
    }

    if (hasError) return

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pseudo, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        // ✅ Gestion séparée
        if (data.message === 'Pseudo déjà utilisé') {
          setPseudoError("Ce pseudo est déjà pris. Choisissez-en un autre.")
        } else if (data.message === 'Email déjà utilisé') {
          setEmailError("Cet email est déjà utilisé.")
        } else if (data.message?.includes('mot de passe')) {
          setPasswordError(data.message)
        } else {
          setMessage(data.message || "Erreur inconnue.")
        }
        return
      }

      setMessage(data.message)
    } catch (err) {
      setMessage("Erreur lors de l'inscription")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center text-white px-4">
      <form
        onSubmit={handleSubmit}
        className="text-black rounded-2xl shadow-lg py-[4rem] px-[2rem] w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center py-[4rem] orangetext">Créer un compte</h2>

        {/* ✅ Pseudo */}
        <div className="py-[1rem]">
          <label htmlFor="pseudo" className="block text-sm font-medium mb-2 text-white py-[1rem]">
            Nom d'utilisateur
          </label>
          <input
            type="text"
            id="pseudo"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            placeholder="Entrez votre pseudo"
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
          {pseudoError && <p className="text-red-500 text-sm mt-1">{pseudoError}</p>}
        </div>

        {/* ✅ Email */}
        <div className="py-[1.5rem]">
          <label htmlFor="email" className="block text-sm font-medium mb-2 text-white py-[1rem]">
            Votre email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@flowbite.com"
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
          {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
        </div>

        {/* ✅ Mot de passe */}
        <div className="py-[1.5rem]">
          <label htmlFor="password" className="block text-sm font-medium mb-2 text-white py-[1rem]">
            Votre mot de passe
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
          {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
        </div>

        {/* ✅ Confirmation mot de passe */}
        <div className="py-[2rem]">
          <label htmlFor="repeat-password" className="block text-sm font-medium mb-2 text-white py-[1rem]">
            Confirmer le mot de passe
          </label>
          <input
            type="password"
            id="repeat-password"
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
            placeholder="********"
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
        </div>

        {/* ✅ Bouton */}
        <button
          type="submit"
          className="w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-[0.5rem] text-center text-white"
        >
          S'inscrire
        </button>

        {/* ✅ Message global */}
        {message && (
          <p className="mt-4 text-green-500 font-semibold text-center">{message}</p>
        )}
      </form>
    </div>
  )
}
