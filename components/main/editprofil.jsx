'use client';

import { useEffect, useState } from 'react';

export default function EditProfil() {
  const [pseudo, setPseudo] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [password, setPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/user', { cache: 'no-store' })
      .then(res => res.json())
      .then(data => {
        setPseudo(data.pseudo || '');
        setEmail(data.email || '');
        const avatarUrl = data.avatar || '/icone.png';
        setAvatarPreview(`${avatarUrl}?t=${Date.now()}`);
      })
      .catch(() => {
        setError('Impossible de charger le profil');
      });
  }, []);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData();
    formData.append('pseudo', pseudo);
    if (password) formData.append('password', password);
    if (avatar) formData.append('avatar', avatar);

    try {
      const res = await fetch('/api/user', {
        method: 'PUT',
        body: formData,
      });

      if (!res.ok) throw new Error();

      // Recharger les données utilisateur pour obtenir l'avatar mis à jour
      const updatedData = await res.json();
      setPseudo(updatedData.user.pseudo);
      setEmail(updatedData.user.email);
      const avatarUrl = updatedData.user.avatar || '/icone.png';
      setAvatarPreview(`${avatarUrl}?t=${Date.now()}`);

      setSuccess(true);
      setPassword('');
      setAvatar(null);
      
      // Recharger la page après 1 seconde pour s'assurer que l'image est mise à jour
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch {
      setError('Erreur lors de la mise à jour du profil');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 text-white">
      <form
        onSubmit={handleSubmit}
        className="text-black rounded-2xl shadow-lg py-[4rem] px-[2rem] w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center mb-8 text-white">
          Modifier le profil
        </h1>

        <div className="pb-[1.5rem]">
          <label className="block text-sm font-medium mb-2 text-white">Email</label>
          <input
            type="email"
            value={email}
            disabled
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
        </div>

        <div className="pb-[1.5rem]">
          <label className="block text-sm font-medium mb-2 text-white">Pseudo</label>
          <input
            type="text"
            value={pseudo}
            onChange={e => setPseudo(e.target.value)}
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
        </div>

        <div className="pb-[1.5rem]">
          <label className="block text-sm font-medium mb-2 text-white">Photo de profil</label>
          {avatarPreview && (
            <div className="mt-2 mb-4">
              <img src={avatarPreview} alt="Aperçu avatar" className="w-24 h-24 rounded-full mx-auto object-cover" />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="w-full text-sm text-gray-400"
          />
        </div>

        <div className="pb-[2rem]">
          <label className="block text-sm font-medium mb-2 text-white">
            Nouveau mot de passe
          </label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Laisser vide pour ne pas changer"
            className="w-full bg-gray-50 text-gray-900 border border-gray-300 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block py-[0.5rem] placeholder-gray-400"
          />
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        {success && (
          <p className="text-green-400 text-sm text-center mb-4">
            Profil mis à jour
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-[0.75rem] rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium"
        >
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </form>
    </section>
  );
}
