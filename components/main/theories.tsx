'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Theory {
  _id: string;
  title: string;
  content: string;
  image?: string;
  createdAt: string;
}

interface TheoriesProps {
  theories?: Theory[];
}

const Theories = ({ theories = [] }: TheoriesProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-play du slider toutes les 5 secondes
  useEffect(() => {
    if (theories.length <= 1) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, theories.length]);

  const nextSlide = () => {
    if (isAnimating || theories.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % theories.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating || theories.length <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + theories.length) % theories.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  if (theories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-center mb-8">
          <h1 className="text-white text-4xl font-bold mb-4">Les théories</h1>
          <p className="text-gray-400 text-xl">Aucune théorie pour le moment</p>
        </div>
        <Link href="/theories/add">
          <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Créer la première théorie
          </button>
        </Link>
      </div>
    );
  }

  const currentTheory = theories[currentIndex];

  return (
    <div className="flex flex-col items-center min-h-screen pt-[8rem] px-8">
      {/* Titre principal */}
      <div className="mb-8">
        <h1 className=" pt-[3rem] pb-[3rem] text-white text-5xl font-bold">Les théories</h1>
      </div>

      {/* Titre de la théorie actuelle */}
      <div className="mb-12 text-center">
        <h2 className="text-white pb-[1rem] pt-[1rem] text-3xl">{currentTheory.title}</h2>
      </div>

      {/* Image centrée avec navigation */}
      <div className="relative mb-12">
        <Link href={`/theories/single?id=${currentTheory._id}`}>
          <div className="relative w-[500px] h-[400px] cursor-pointer group">
            {currentTheory.image ? (
              <>
                <Image
                  src={currentTheory.image}
                  alt={currentTheory.title}
                  height={800}
                  width={800}
                  className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                  priority
                />
                {/* Overlay au hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-lg flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg font-semibold">
                    Voir la théorie
                  </span>
                </div>
              </>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 rounded-lg" />
            )}
          </div>
        </Link>

        {/* Flèches de navigation */}
        {theories.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl hover:bg-white/20 transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
              aria-label="Théorie précédente"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-3xl hover:bg-white/20 transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
              aria-label="Théorie suivante"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Indicateurs de pagination */}
      {theories.length > 1 && (
        <div className="flex space-x-3 mb-8">
          {theories.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'w-10 h-3 bg-white'
                  : 'w-3 h-3 bg-white/40 hover:bg-white/60'
              } disabled:cursor-not-allowed`}
              aria-label={`Aller à la théorie ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Compteur */}
      {theories.length > 1 && (
        <div className="text-white  text-sm mb-8">
          {currentIndex + 1} / {theories.length}
        </div>
      )}

      {/* Bouton Créer une théorie - ORIGINAL */}
      <div className="mt-auto mb-[5rem]">
        <Link href="/theories/add">
          <button className="text-white px-[1.5rem] py-[0.8rem] rounded-lg border border-gray-300 hover:bg-blue-500 transition">
            Créer une théorie
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Theories;