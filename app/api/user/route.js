import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { User } from '@/model/User';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import bcrypt from 'bcrypt';

export async function GET(request) {
  await connectDB();

  const session = request.cookies.get('session')?.value;
  if (!session) {
    return NextResponse.json(
      { message: 'Non authentifié' },
      { status: 401 }
    );
  }

  const user = await User.findById(session).select('-password');

  if (!user) {
    return NextResponse.json(
      { message: 'Aucun utilisateur' },
      { status: 404 }
    );
  }

  return NextResponse.json(user);
}

export async function PUT(request) {
  try {
    await connectDB();

    const session = request.cookies.get('session')?.value;
    if (!session) {
      return NextResponse.json(
        { message: 'Non authentifié' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const pseudo = formData.get('pseudo');
    const password = formData.get('password');
    const avatar = formData.get('avatar');

    const user = await User.findById(session);

    if (!user) {
      return NextResponse.json(
        { message: 'Utilisateur non trouvé' },
        { status: 404 }
      );
    }

    if (pseudo && pseudo !== '') user.pseudo = pseudo;
    if (password && password !== '') {
      user.password = await bcrypt.hash(password, 10);
    }
    
    if (avatar && avatar.size > 0) {
      console.log('Avatar reçu:', avatar.name, avatar.size);
      const bytes = await avatar.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      // Créer un nom de fichier unique
      const timestamp = Date.now();
      const filename = `${user._id}_${timestamp}.png`;
      const filepath = join(process.cwd(), 'public/uploads', filename);
      
      console.log('Sauvegarde avatar à:', filepath);
      // Sauvegarder le fichier
      await writeFile(filepath, buffer);
      
      // Sauvegarder le chemin dans la base de données
      user.avatar = `/uploads/${filename}`;
      console.log('Avatar mis à jour:', user.avatar);
    }

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    return NextResponse.json({
      message: 'Profil mis à jour',
      user: userResponse
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: 'Erreur serveur', error: error.message },
      { status: 500 }
    );
  }
}
