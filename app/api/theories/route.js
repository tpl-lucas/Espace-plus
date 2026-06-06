import { NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { connectDB } from '@/lib/mongodb';
import Theory from '@/model/Theory';

export const runtime = 'nodejs';

// Liste des mots interdits
const BANNED = [
  'negre', 'negro', 'sous-race', 'raton', 'bicot', 'bougnoule', // racisme
  'pede', 'pd', 'tapette', 'tafiole', 'gouine', 'fag', 'dyke',  // homophobie
  'islam', 'coran', 'chretien', 'catholique', 'bible', 'juif', 'torah',
  'dieu', 'jesus', 'satan', 'tout-puissant'                     // croyances
];

// Normalisation du texte
const norm = s => (s ?? '').toString()
  .normalize('NFD')
  .replace(/\p{Diacritic}/gu, '')
  .toLowerCase()
  .replace(/[^a-z0-9\s]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const hasBan = s => {
  const cleaned = ` ${norm(s)} `;
  return BANNED.some(w => cleaned.includes(` ${norm(w)} `));
};

// GET – Récupération des théories
export async function GET() {
  try {
    await connectDB();
    const items = await Theory.find({})
      .sort({ createdAt: -1, _id: -1 })
      .select('title content image createdAt')
      .lean();

    return NextResponse.json(items, { status: 200 });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// POST – Création
export async function POST(req) {
  try {
    await connectDB();

    const f = await req.formData();
    const title = f.get('title')?.toString().trim();
    const content = f.get('content')?.toString().trim();
    const file = f.get('image');

    const errors = {};

    if (!title || !content) {
      errors.global = 'Les champs sont vides.';
      return NextResponse.json({ errors }, { status: 400 });
    }
    if (title.length < 5 || title.length > 150) {
      errors.title = 'Le titre doit contenir entre 5 et 150 caractères.';
    }

    const errMsg =
      'Ce contenu n’est pas autorisé. Nous veillons à ce que chacun soit respecté.';
    if (title && hasBan(title)) errors.title = errMsg;
    if (content && hasBan(content)) errors.content = errMsg;

    if (file && 'arrayBuffer' in file) {
      const imagetype = ['image/jpeg', 'image/png'];
      const imageExts = ['.jpg', '.jpeg', '.png'];
      const ext = path.extname(file.name || '').toLowerCase();

      if (!imagetype.includes(file.type) || !imageExts.includes(ext)) {
        errors.image = 'Seuls les fichiers JPG et PNG sont autorisés.';
      }
    }

    if (Object.keys(errors).length) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    let image = null;
    if (file && 'arrayBuffer' in file) {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });

      const name =
        crypto.randomBytes(16).toString('hex') +
        (path.extname(file.name || '') || '');

      await writeFile(
        path.join(uploadDir, name),
        Buffer.from(await file.arrayBuffer())
      );

      image = `/uploads/${name}`;
    }

    const doc = await Theory.create({ title, content, image });

    return NextResponse.json(
      { id: doc._id.toString(), image },
      { status: 201 }
    );
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
