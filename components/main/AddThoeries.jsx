'use client'
import React, { useState, useRef } from 'react';

const AddThoeries = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setErrors(prev => ({ ...prev, image: undefined }));

    if (!f) { setImage(null); return; }

    const okTypes = ['image/jpeg', 'image/png'];
    const okExts  = ['.jpg', '.jpeg', '.png'];
    const ext = f.name.toLowerCase().slice(f.name.lastIndexOf('.'));

    if (!okTypes.includes(f.type) || !okExts.includes(ext)) {
      setErrors(prev => ({ ...prev, image: 'Seuls les fichiers JPG et PNG sont autorisés.' }));
      setImage(null);
      e.target.value = '';
      return;
    }

    setImage(f);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess('');

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      const res = await fetch('/api/theories', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          if (data.errors.image && fileInputRef.current) fileInputRef.current.value = '';
          if (data.errors.image) setImage(null);
        } else {
          setErrors({ global: data.error || 'Erreur inconnue' });
        }
        return;
      }

      setSuccess(data.message || 'Théorie créée avec succès');
      setTitle('');
      setContent('');
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setErrors({ global: 'Erreur serveur, veuillez réessayer.' });
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen pt-[12rem] px-[2rem]">
      <h1 className="text-white text-2xl mb-[4rem]">Créer vos théories</h1>

      <div className="flex flex-row gap-[4rem]">
        <div className="text-blue-400 py-[1.5rem] text-[1.5rem] max-w-[25rem]">
          Attention : ne soyez pas haineux, raciste, misogyne ou homophobe.
          Tout le monde doit être respecté. Les théories ne respectant pas ces règles seront refusées.
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col">

          {/* Titre */}
          <div className="flex flex-col items-center pb-[2rem]">
            {errors.title && <p className="text-red-500 pb-[0.5rem]">{errors.title}</p>}
            <label className="block text-white pb-[0.8rem]">Nom de la théorie</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={150}
              className={`px-[1.2rem] py-[0.8rem] rounded-md bg-gray-200 text-black focus:outline-none mx-auto ${
                errors.title ? 'border border-red-500' : ''
              }`}
            />
          </div>

          {/* Contenu */}
          <div className="flex flex-col items-center pb-[2rem]">
            {errors.content && <p className="text-red-500 pb-[0.5rem]">{errors.content}</p>}
            <label className="block text-white pb-[0.8rem]">Contenu de votre théorie</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className={`px-[1.2rem] py-[0.8rem] rounded-md bg-gray-200 text-black resize-none focus:outline-none mx-auto ${
                errors.content ? 'border border-red-500' : ''
              }`}
            />
          </div>

          {/* Image */}
          <div className="flex flex-col items-center pb-[2rem]">
            {errors.image && <p className="text-red-500">{errors.image}</p>}

            
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />

            
            <label
              htmlFor="file-upload"
              className="cursor-pointer bg-gray-800 text-white px-[1.5rem] py-[0.8rem] rounded-lg hover:bg-gray-700 transition"
            >
              Choisir une image
            </label>

            {/* Affichage nom fichier sélectionné */}
            {image && <p className="text-white pt-[0.8rem]">{image.name}</p>}

            <button
              type="submit"
              className="mt-[1.5rem] bg-white text-black px-[1.5rem] py-[0.8rem] rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Envoyer
            </button>
          </div>

          {/* Messages globaux */}
          {errors.global && <p className="text-center text-red-500 ">{errors.global}</p>}
          {success && <p className="text-green-500 pt-[2rem]">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default AddThoeries;
