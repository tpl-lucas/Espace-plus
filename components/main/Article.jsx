"use client";

import { useEffect, useState } from "react";

export default function Article() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const res = await fetch("/api/actualite");
        if (!res.ok) return;

        const data = await res.json();
        if (!Array.isArray(data)) return;

        // On garde tout mais on trie du plus récent (2026+) au plus ancien
        const sorted = [...data].sort(
          (a, b) => (b.disc_year ?? 0) - (a.disc_year ?? 0)
        );

        setArticles(sorted);
      } catch {
        // silence total
      }
    }

    fetchArticles();
  }, []);

  if (articles.length === 0) {
    return (
      <p className="text-center text-gray-400">
        Aucune exoplanète chargée
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap justify-center gap-6">
        {articles.map((planet, index) => (
          <div
            key={index}
            className="
              w-[260px]
              border border-white/10
              rounded-xl
              p-4
              text-white
              shadow-md
              hover:border-purple-500
              hover:shadow-purple-500/20
              transition
            "
          >
            <h2 className="text-lg font-bold mb-1">
              {planet.pl_name}
            </h2>

            <p className="text-sm text-gray-400">
              Découverte : {planet.disc_year ?? "Inconnue"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}