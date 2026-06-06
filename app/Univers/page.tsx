import Univers from '@/components/main/Univers'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

async function checkAuthentication() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')
  
  if (!sessionCookie) {
    return false
  }
  
  return true
}

export default async function UniversPage() {


  return <Univers />
}