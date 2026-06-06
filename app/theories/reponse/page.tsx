import { connectDB } from '@/lib/mongodb'
import Theory from '@/model/Theory'
import ResponseModel from '@/model/Response'
import { redirect } from 'next/navigation'
import Link from "next/link";

async function getTheory(id: string) {
  try {
    await connectDB()
    const theory = await Theory.findById(id).lean()
    if (theory) return JSON.parse(JSON.stringify(theory))
    return null
  } catch (error) {
    return null
  }
}

async function saveResponse(formData: FormData) {
  'use server'

  const theoryId = formData.get('theoryId')
  const content = formData.get('content')

  if (!theoryId || !content) return

  try {
    await connectDB()
    await ResponseModel.create({ theoryId, content })
  } catch (error) {
    console.error("Erreur", error)
    throw new Error("Erreur sauvegarde")
  }
  
  // Redirection après sauvegarde
  redirect(`/theories/single?id=${theoryId}`)
}

export default async function ResponsePage({
  searchParams,
}: {
  searchParams: Promise<{ id: string }>
}) {
  const resolvedParams = await searchParams
  const theoryId = resolvedParams.id
  
  const theory = await getTheory(theoryId)

  if (!theory) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white text-xl">Théorie introuvable.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-12">
      <div className="w-full max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-10">
          <Link
            href={`/theories/single?id=${theory._id}`}
            className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center mb-[2rem] text-[22px]"
          >
            revenir en arrière
          </Link>
          
          <h1 className="text-5xl mb-[2rem] mt-[2rem] font-bold text-orange-600 ">
            Répondre à la théorie
          </h1>
          <p className="text-white mb-[2rem] mt-[2rem] text-3xl">
            {theory.title}
          </p>
        </div>

        {/* Formulaire */}
        <form action={saveResponse} className="space-y-10">
          <input type="hidden" name="theoryId" value={theory._id} />

          {/* Zone de texte */}
          <div className="w-full max-w-4xl mx-auto p-8 rounded-2xl bg-gray-900/80 backdrop-blur-lg">
            <label
              htmlFor="content"
              className="block text-white text-2xl font-bold mb-5 text-center"
            >
              Votre réponse
            </label>

            <textarea
              name="content"
              id="content"
              rows={5}
              placeholder="Exprimez votre point de vue..."
              className="w-full min-h-[180px] rounded-xl p-5 text-white bg-transparent border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              required
            />
          </div>

          {/* GROS BOUTONS CENTRÉS */}
          <div className="flex justify-center gap-8">
            <button
              type="submit"
              className="bg-blue-800 pr-[5rem] pl-[5rem] mt-[3rem] text-white text-3xl font-bold rounded-xl hover:bg-blue-700 transition-all"
            >
              Publier
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}