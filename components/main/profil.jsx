'use client';

import { useEffect, useState } from 'react';

export default function Profil() {
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/user', { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => {
        setProfil(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center text-white">
        Chargement du profil…
      </div>
    );
  }

  if (error || !profil) {
    return (
      <div className="relative z-10 min-h-screen flex items-center justify-center text-red-400">
        Impossible de charger le profil
      </div>
    );
  }

 return (
  <section className="relative z-10 min-h-screen flex items-center justify-center px-4 text-white">
    <div className="w-full max-w-md bg-black/60 backdrop-blur-xl rounded-2xl shadow-2xl p-8">

      {/* AVATAR */}
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold shadow-lg">
          {profil.pseudo?.[0]?.toUpperCase()}
        </div>

        <h1 className="mt-4 text-xl font-semibold">
          {profil.pseudo}
        </h1>

        <p className="text-sm text-gray-400">
          {profil.email}
        </p>
      </div>

      {/* ACTIONS */}
      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={() => window.location.href = '/profil/edit'}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold"
        >
          Modifier le profil
        </button>

        <button
          onClick={async () => {
            await fetch('/api/logout', { method: 'POST' });
            window.location.href = '/login';
          }}
          className="w-full py-3 rounded-xl bg-red-600/20 hover:bg-red-600/30 transition text-red-400 font-semibold"
        >
          Déconnexion
        </button>
      </div>

    </div>
  </section>
);

}
