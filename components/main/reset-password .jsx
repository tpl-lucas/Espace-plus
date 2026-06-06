'use client'

import React, { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'

function ResetPassword() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get('token')

  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setPasswordError('')
    setMessage('')

    if (!password) {
      setPasswordError('Le mot de passe est requis.')
      return
    }

    try {
      const res = await fetch('/api/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setMessage(data.message || 'Une erreur est survenue.')
        return
      }

      setSuccess(true)
      setMessage('Mot de passe modifié avec succès.')
      setTimeout(() => router.push('/login'), 2000)
    } catch {
      setMessage('Erreur lors de la réinitialisation.')
    }
  }



  return (
    <div className="min-h-screen flex items-center justify-center text-white px-4">
      <form
        onSubmit={handleSubmit}
        className="text-black rounded-2xl shadow-lg py-[4rem] px-[2rem] w-full max-w-md bg-black/20 backdrop-blur-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-8 text-white uppercase tracking-wider">
          Nouveau mot de passe
        </h2>

        <div className="pb-[2rem]">
          <label htmlFor="password" className="block text-sm font-medium mb-2 text-white">
            Nouveau mot de passe
          </label>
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
          {passwordError && (
            <p className="text-red-500 text-sm mt-1">{passwordError}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-[2rem] py-[1.0rem] text-center text-white transition-all uppercase"
        >
          Réinitialiser
        </button>

        {message && (
          <p
            className={`mt-4 text-sm text-center ${
              success ? 'text-green-400' : 'text-red-500'
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  )
}

export default ResetPassword
