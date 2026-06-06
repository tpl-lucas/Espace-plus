"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  slideInFromLeft,
  slideInFromTop,
  slideInFromRight,
} from "@/utils/motion";
import Link from "next/link";

const SpaceContent = () => {
  return (
    <>
      <div className="relative h-screen w-[1950px] z-[20] overflow-hidden">
        <motion.div
          variants={slideInFromLeft(0.8)}
          initial="hidden"
          animate="visible"
          className="absolute top-1/2 left-0 -translate-y-1/2 pl-[2rem]"
        >
          <div className="space-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9] max-w-[600px]">
            <h1 className="text-[40px] leading-snug text-white">
              <span className="space-welcome">
                ici découvrez tout ce <br />
                que l'on connaît dans <br />
                <span className="orangetext">l'univers</span> <br />
                comme leurs sons ou encore <br />
                des théories – et les actualités
              </span>
            </h1>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromTop}
          initial="hidden"
          animate="visible"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="space-box flex flex-col items-center justify-center text-center max-w-[600px]">
            <h1 className="text-[40px] leading-snug text-white">
              <span className="space-welcome">
                Bienvenue à <span className="orangetext">Espace-plus</span> <br />
                l'endroit pour tous les fans de <br />
                <span className="orangetext">Notre belle univers</span>
              </span>
            </h1>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.8)}
          initial="hidden"
          animate="visible"
          className="absolute top-1/2 right-1/39 -translate-y-1/2 w-[600px]"
        >
          <div className="space-box bg-black ml-4  text-center ">
            <Link href="/theories">
              <h1 className="text-[40px] leading-snug text-white space-welcome hover:text-orange-400 transition-colors cursor-pointer">
                Les Theories
              </h1>
            </Link>
            <span className="text-[20px] leading-snug block orangetext">
              Ici vous allez trouver toutes les théories ou vous pouvez créer vos Theories
            </span>

            <Link href="/actualite">
              <h1 className="mt-8 text-[40px] leading-snug text-white space-welcome hover:text-orange-400 transition-colors cursor-pointer">
                Les Actualite
              </h1>
            </Link>
            <span className="text-[20px] leading-snug block orangetext">
              Ici vous allez trouver toute les infos de l'astronomie
            </span>

            <Link href="/sons">
              <h1 className="mt-8 text-[40px] leading-snug text-white space-welcome hover:text-orange-400 transition-colors cursor-pointer">
                Les sons
              </h1>
            </Link>
            <span className="text-[20px] leading-snug block orangetext">
              Oui vous avez bien entendu, grâce aux ondes électromagnétiques on peut faire des sons, 
              parfois magnifiques, calmes, d'autres flippants. Vous voulez découvrir ? Cliquez sur le lien.
            </span>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-row justify-between items-center w-full h-[400px] pt-[25rem] pb-[35rem] bg-black relative z-10 px-10">
        <motion.div
          variants={slideInFromLeft(0.8)}
          initial="hidden"
          animate="visible"
          className="w-[500px] opacity-70 relative left-[4rem]"
        >
          <img src="/planets.png" alt="Planets" className="w-full h-auto" />
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.8)}
          initial="hidden"
          animate="visible"
          className="max-w-xl pl-6 pr-16 shadow-box flex flex-col gap-8 bg-gray-900/70 relative right-[15rem]"
        >
          <h1 className="orangetext text-3xl font-semibold flex items-center gap-2">
            Qui-somme-nous <span className="fleche">→</span>
          </h1>

          <div className="flex flex-col items-start gap-4">
            <p className="space-welcome text-[30px] font-bold leading-[1.8]">
              Nous sommes
            </p>

            <p className="space-welcome text-[30px] font-bold leading-[1.8] orangetext">
              la communauté de l'astronomie
            </p>

            <span className="block w-[100px] h-[4px] bg-orange-500 rounded-full"></span>

            <p className="space-welcome text-base leading-[1.8]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>
        </motion.div>
      </div>


<div className="relative w-full  py-24 px-12 flex flex-row justify-between items-start">
  {/* Colonne gauche : Texte */}
<div className="pb-[15rem] pl-[3rem] flex flex-col gap-6 max-w-xl">
  <h2 className="text-3xl font-bold orangetext leading-tight text-center">
    l’univers est<br />Facisnant →
  </h2>

  <p className="space-welcome text-base leading-relaxed text-white text-center pt-[3rem]">
    Beaucoup d’humains se fascinent et théorisent sur l’univers.
    Peut-être serait-ce l’occasion pour nous de les rejoindre
  </p>

  <div className="w-[100px] h-[2px] bg-orange-500 mx-auto"></div>

  <p className="space-welcome text-sm text-white/80 leading-snug text-center max-w-[420px] mx-auto pt-[3rem]">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
    labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
    laboris nisi ut aliquip ex ea commodo consequat.
    <br />
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
    mollit anim id est laborum.
  </p>
</div>

  {/* Colonne droite : images positionnées en absolute */}
  <div className="relative w-[500px] h-[450px] right-[25rem] top-[-5rem] ">
    <div className="absolute top-[-12rem] right-[10px] w-[270px] h-[210px] rounded-xl overflow-hidden">
      <img src="/alien.png" alt="alien" className="w-full h-full object-cover" />
    </div>

    <div className="absolute top-0 right-[50px] w-[550px] h-[400px] rounded-xl overflow-hidden z-10">
      <img src="/neuf.png" alt="planète bleue" className="w-full h-full object-cover" />
    </div>

    <div className="absolute bottom-[-3rem] left-[15rem] w-[270px] h-[210px] rounded-xl overflow-hidden">
      <img src="/trou-vert.png" alt="trou vert" className="w-full h-full object-cover" />
    </div>
  </div>
</div>





    </>
  );
};

export default SpaceContent;
