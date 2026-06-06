'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null)
  const [userAvatar, setUserAvatar] = useState<string>('/icone.png')
  const router = useRouter()

  const checkSession = async () => {
    try {
      const res = await fetch('/api/session', { cache: 'no-store' })
      const data = await res.json()
      setIsLoggedIn(data.loggedIn)
      
     
      if (data.loggedIn) {
        const userRes = await fetch('/api/user', { cache: 'no-store' })
        const userData = await userRes.json()
        const avatarUrl = userData.avatar || '/icone.png'
        setUserAvatar(`${avatarUrl}?t=${Date.now()}`)
      }
    } catch {
      setIsLoggedIn(false)
    }
  }

  useEffect(() => {
    checkSession()

    const handleSessionChange = (e: CustomEvent) => {
      setIsLoggedIn(e.detail)
      if (e.detail) {
        // Recharger l'avatar si reconnexion
        checkSession()
      }
    }
    window.addEventListener('sessionChange', handleSessionChange as EventListener)

    return () => {
      window.removeEventListener('sessionChange', handleSessionChange as EventListener)
    }
  }, [])

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST' })
    window.dispatchEvent(new CustomEvent('sessionChange', { detail: false }))
    router.push('/login')
  }

  if (isLoggedIn === null) return null

  return (
    <div className="w-full h-[65px] fixed top-0 bg-[#03001417] backdrop-blur-md shadow-lg shadow-[#2A0E61]/50 z-50 px-10 flex items-center">
      <Link href="/" className="flex items-center pl-[4rem]">
        <span className="font-bold text-lg md:text-xl text-white text-[30px]">Espace-plus</span>
      </Link>

      <div className="flex-grow flex justify-center">
        <div className="flex items-center gap-[3rem] bg-[#0300145e] px-[20px] py-[10px] rounded-full text-gray-200">
          <Link href="/Univers" className="cursor-pointer hover:text-[#FF8000]">L'univers</Link>
          <Link href="/actualite" className="cursor-pointer hover:text-[#FF8000]"> ExoPlanete</Link>          
    <Link href="/theories" className="cursor-pointer hover:text-[#FF8000]">Les Théories</Link>

          <Link href="/register" className="cursor-pointer hover:text-[#FF8000]">Inscription</Link>

          {!isLoggedIn ? (
            <Link href="/login" className="cursor-pointer hover:text-[#FF8000]">Connexion</Link>
          ) : (
            <>
              <button
                onClick={handleLogout}
                className="cursor-pointer hover:text-[#FF8000] bg-transparent border-none"
              >
                Déconnexion
              </button>
              <Link href="/profil" className="flex items-center gap-2 cursor-pointer hover:text-[#FF8000]">
                <img src={userAvatar} alt="Avatar profil" className="w-8 h-8 rounded-full border border-white" />
                <span className="hidden sm:block">Profil</span>
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="w-[120px]" />
    </div>
  )
}
