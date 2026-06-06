import { connectDB } from '@/lib/mongodb'
import Theory from '@/model/Theory'
import ResponseModel from '@/model/Response'
import Image from 'next/image'
import Link from 'next/link'
import { revalidatePath } from 'next/cache'

async function getTheory(id: string) {
  try {
    await connectDB()
    const theory = await Theory.findById(id).lean()
    return JSON.parse(JSON.stringify(theory))
  } catch (error) {
    console.error('Erreur lors de la récupération de la théorie:', error)
    return null
  }
}

async function getResponses(theoryId: string) {
  try {
    await connectDB()
    const responses = await ResponseModel.find({ theoryId })
      .sort({ createdAt: -1 })
      .lean()
    return JSON.parse(JSON.stringify(responses))
  } catch (error) {
    console.error('Erreur lors de la récupération des réponses:', error)
    return []
  }
}

async function likeTheory(formData: FormData) {
  'use server'
  
  const theoryId = formData.get('theoryId') as string
  
  try {
    await connectDB()
    // Incrémenter le nombre de likes
    await Theory.findByIdAndUpdate(
      theoryId,
      { $inc: { likes: 1 } },
      { new: true }
    )
    
    // Revalider la page pour afficher le nouveau nombre de likes
    revalidatePath(`/theories/single?id=${theoryId}`)
  } catch (error) {
    console.error('Erreur lors du like:', error)
  }
}

export default async function SingleTheoryPage({
  searchParams,
}: {
  searchParams: Promise<{ id: string }>
}) {
  const { id } = await searchParams
  
  const theory = await getTheory(id)
  const responses = await getResponses(id)

  if (!theory) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white">
        <p>Théorie introuvable.</p>
      </div>
    )
  }

  return (
    <main className="pt-[12rem] px-8 flex flex-col items-center justify-center">
      <section className="">
        {/* ====== Titre ====== */}
        <h1 className="text-white text-center text-2xl mb-[3rem]">{theory.title}</h1>

        {/* ====== Contenu + Image côte à côte ====== */}
        <div className="flex items-start justify-between gap-[12rem]">
          {/* Contenu à gauche */}
          {theory.content && (
            <article className="w-[250px] text-white text-[30px] leading-relaxed ">
              <p>{theory.content}</p>
            </article>
          )}

          {/* Image à droite */}
          {theory.image && (
            <div className="relative w-96 h-64 flex-shrink-0">
              <Image
                src={theory.image}
                alt={theory.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
          )}
        </div>

        {/* ====== Boutons ====== */}
        <div className="flex justify-center gap-4 pt-[8rem] pb-[8rem]">
          <form action={likeTheory}>
            <input type="hidden" name="theoryId" value={theory._id} />
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-[1rem] py-[1rem] rounded-lg transition flex items-center gap-2"
            >
              <span>❤️</span>
              <span>aimez la théorie</span>
              {theory.likes > 0 && (
                <span className="bg-blue-800 px-2 py-1 rounded-full text-sm">
                  {theory.likes}
                </span>
              )}
            </button>
          </form>

          <Link
            href={`/theories/reponse?id=${theory._id}`}
            className="bg-gray-600 hover:bg-gray-700 text-white px-[1rem] py-[1rem] rounded-lg transition"
          >
            partager vos réponse
          </Link>
        </div>
      </section>

      {/* ====== Section Commentaires ====== */}
      <section className="w-full max-w-4xl mt-[2rem] mb-[3rem]">
        <h2 className="text-white text-3xl pb-[3rem]  font-bold mb-8 text-center">
          Commentaires ({responses.length})
        </h2>

        {responses.length === 0 ? (
          <div className="text-center text-gray-400 text-lg py-12">
            <p>Aucun commentaire pour le moment.</p>
            <p className="mt-2">Soyez le premier à partager votre avis !</p>
          </div>
        ) : (
          <div className="">
            {responses.map((response: any) => (
              <div 
                key={response._id} 
                className=" mb-[3rem] rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition"
              >
                <div className="flex items-start gap-4 pt-[3rem]">
                  {/* Avatar */}
                  <div className="w-12 h-12 flex items-center justify-center ">
                    <span className="text-white font-bold text-lg">U</span>
                  </div>

                  {/* Contenu du commentaire */}
                  <div className="flex-1 mb-[2rem]">
                    <div className="flex items-center gap-2 mb-[1rem]">
                      <span className="text-gray-300 font-semibold">Utilisateur</span>
                      <span className="text-gray-500 text-sm">
                        {new Date(response.createdAt).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      {response.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}