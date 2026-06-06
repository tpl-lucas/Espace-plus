import Theories from '@/components/main/theories'
import { connectDB } from '@/lib/mongodb'
import Theory from '@/model/Theory'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

async function getTheories() {
  try {
    await connectDB()
    const theories = await Theory.find({})
      .sort({ createdAt: -1 })
      .lean()
    
    return JSON.parse(JSON.stringify(theories))
  } catch (error) {
    console.error('Erreur lors de la récupération des théories:', error)
    return []
  }
}

async function checkAuthentication() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')
  
  if (!sessionCookie) {
    return false
  }
  
  return true
}

export default async function TheoriesPage() {
  const isAuthenticated = await checkAuthentication()
  
  if (!isAuthenticated) {
    redirect('/register')
  }
  
  const theories = await getTheories()
  
  return <Theories theories={theories} />
}