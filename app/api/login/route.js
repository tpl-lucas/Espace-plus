import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/mongodb'
import { User } from '@/model/User'

export async function POST(req) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ message: 'Données manquantes' }, { status: 400 })
    }

    await connectDB()

    const user = await User.findOne({ email })

    if (!user) {
      return NextResponse.json({ message: 'Utilisateur introuvable' }, { status: 404 })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return NextResponse.json({ message: 'Mot de passe incorrect' }, { status: 401 })
    }

    // On crée la réponse de succès
    const response = NextResponse.json(
      { message: 'Connexion réussie', user: { id: user._id, email: user.email, name: user.name } },
      { status: 200 }
    )

    // On pose le cookie de session sur la réponse
    // httpOnly empêche JavaScript d'y accéder (sécurité)
    response.cookies.set('session', user._id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // HTTPS uniquement en prod
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 jours
      path: '/',
    })

    return response

  } catch (error) {
    console.error('[login]', error)
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 })
  }
}