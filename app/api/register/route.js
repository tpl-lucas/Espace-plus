import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { connectDB } from '@/lib/mongodb'
import { User } from '@/model/User'

export async function POST(req) {
  try {
    const { pseudo, email, password } = await req.json()

    if (!pseudo || !email || !password) {
      return NextResponse.json({ message: 'Tous les champs sont requis' }, { status: 400 })
    }

    // ✅ Validation du pseudo (3-10 caractères, lettres, chiffres, _ et - autorisés)
    const pseudoRegex = /^[a-zA-Z0-9_-]{3,10}$/
    if (!pseudoRegex.test(pseudo)) {
      return NextResponse.json(
        { message: 'Le pseudo doit faire entre 3 et 10 caractères et contenir uniquement des lettres, chiffres, _ ou -.' },
        { status: 400 }
      )
    }

    // ✅ Vérification mot de passe
    const passwordRegex = /^(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/
    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        { message: 'Le mot de passe doit contenir au moins 12 caractères, un chiffre et un caractère spécial.' },
        { status: 400 }
      )
    }

    await connectDB()

    // ✅ Vérifier si le pseudo existe déjà
    const existingPseudo = await User.findOne({ pseudo })
    if (existingPseudo) {
      return NextResponse.json({ message: 'Pseudo déjà utilisé' }, { status: 409 })
    }

    // ✅ Vérifier si l'email existe déjà
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ message: 'Email déjà utilisé' }, { status: 409 })
    }

    // ✅ Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10)

    // ✅ Créer un nouvel utilisateur
    const newUser = new User({
      pseudo,
      email,
      password: hashedPassword,
    })

    await newUser.save()

    return NextResponse.json({ message: 'Inscription réussie' }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: 'Erreur serveur', error: error.message }, { status: 500 })
  }
}
